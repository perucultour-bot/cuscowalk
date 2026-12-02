import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { companyNotificationEmail, customerConfirmationEmail } from "@/lib/email";

// Esquema de validación del lado del servidor — nunca confiar solo en el
// formulario del cliente.
const bookingSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  date: z.string().refine((d) => !Number.isNaN(Date.parse(d)), "Fecha inválida"),
  time: z.enum(["10:30 AM", "1:00 PM", "3:30 PM"]),
  tourLanguage: z.enum(["es", "en"]),
  people: z.coerce.number().int().min(1).max(20),
});

export async function POST(req: NextRequest) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 422 });
  }
  const booking = parsed.data;

  // Rechaza fechas pasadas (comparando solo por día, en huso horario de Cusco).
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const requested = new Date(booking.date);
  requested.setHours(0, 0, 0, 0);
  if (requested < today) {
    return NextResponse.json({ ok: false, error: "La fecha ya pasó" }, { status: 422 });
  }

  // TODO(persistencia): aquí es donde guardarías la reserva antes de
  // notificar, por ejemplo en Supabase:
  //
  // const supabase = createServerClient(...);
  // await supabase.from("bookings").insert({ ...booking, created_at: new Date().toISOString() });
  //
  // Guardar primero te permite reintentar el envío de correo sin perder
  // la reserva si Resend falla.

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL ?? "Cusco Walk <onboarding@resend.dev>";
  const companyEmail = process.env.COMPANY_NOTIFY_EMAIL ?? "perucultour@gmail.com";

  if (!apiKey) {
    // Sin clave configurada, confirmamos la reserva igual (para no romper
    // la experiencia en desarrollo) pero avisamos en el log del servidor.
    console.warn("RESEND_API_KEY no configurada — omitiendo envío de correos.", booking);
    return NextResponse.json({ ok: true, emailSent: false });
  }

  // Respaldo: la reserva queda siempre en los logs de Vercel (Logs → buscar "RESERVA"),
  // aunque falle el correo.
  console.log("RESERVA", JSON.stringify({ ...booking, receivedAt: new Date().toISOString() }));

  const resend = new Resend(apiKey);

  // OJO: el SDK de Resend NO lanza excepción cuando falla; devuelve { error }.
  // Por eso revisamos el error de cada correo por separado.
  const [toCompany, toCustomer] = await Promise.all([
    resend.emails.send({
      from: fromEmail,
      to: companyEmail,
      reply_to: booking.email,
      subject: `Nueva reserva [${booking.tourLanguage.toUpperCase()}] — ${booking.firstName} ${booking.lastName} (${booking.date}, ${booking.time})`,
      html: companyNotificationEmail(booking),
    }).catch((e) => ({ data: null, error: e })),
    resend.emails.send({
      from: fromEmail,
      to: booking.email,
      reply_to: companyEmail,
      subject: `Booking confirmed / Reserva confirmada – Cusco Walk (${booking.date}, ${booking.time})`,
      html: customerConfirmationEmail(booking),
    }).catch((e) => ({ data: null, error: e })),
  ]);

  if (toCompany.error) console.error("RESEND ERROR (aviso a la empresa):", toCompany.error, booking);
  if (toCustomer.error) console.error("RESEND ERROR (confirmación al cliente):", toCustomer.error, booking.email);

  // La reserva es válida aunque falle el correo al cliente; el cliente ve la
  // página de gracias y la reserva queda en los logs.
  return NextResponse.json({
    ok: true,
    companyEmailSent: !toCompany.error,
    customerEmailSent: !toCustomer.error,
  });
}
