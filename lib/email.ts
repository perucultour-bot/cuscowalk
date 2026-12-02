type BookingData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  date: string;
  time: string;
  people: number;
  tourLanguage: "es" | "en";
};

const wrapper = (title: string, body: string) => `
<!DOCTYPE html>
<html>
  <body style="margin:0;background:#FAF6EC;font-family:Georgia,serif;padding:32px 0;">
    <table width="100%" style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:4px;overflow:hidden;">
      <tr>
        <td style="background:#0B0B0C;padding:28px 32px;">
          <table><tr>
            <td style="width:26px;height:26px;border-radius:50%;background:#FFD400;"></td>
            <td style="padding-left:10px;color:#FAF6EC;font-size:20px;font-weight:bold;">Cusco Walk</td>
          </tr></table>
        </td>
      </tr>
      <tr>
        <td style="padding:32px;font-family:Arial,sans-serif;color:#151513;font-size:15px;line-height:1.6;">
          <h2 style="font-family:Georgia,serif;margin-top:0;">${title}</h2>
          ${body}
        </td>
      </tr>
      <tr>
        <td style="padding:20px 32px;background:#F1EADA;color:#7C7669;font-size:12px;font-family:Arial,sans-serif;">
          Cusco Walk · Free Walking Tours · perucultour@gmail.com
        </td>
      </tr>
    </table>
  </body>
</html>`;

// Escapa texto del cliente antes de ponerlo en el HTML.
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// "2026-12-02" -> "Wed, Dec 2, 2026" / "miércoles, 2 de diciembre de 2026"
function formatDate(iso: string, locale: "en-US" | "es-PE") {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(locale, {
    weekday: locale === "en-US" ? "short" : "long",
    day: "numeric",
    month: locale === "en-US" ? "short" : "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const row = (label: string, value: string, first = false) => `
      <tr>
        <td style="padding:9px 0;color:#7C7669;${first ? "" : "border-top:1px dashed #D8D2C4;"}">${label}</td>
        <td style="padding:9px 0;text-align:right;font-weight:bold;${first ? "" : "border-top:1px dashed #D8D2C4;"}">${value}</td>
      </tr>`;

export function customerConfirmationEmail(b: BookingData) {
  const name = esc(b.firstName);
  const tourLang = b.tourLanguage === "en" ? "English 🇬🇧 / Inglés" : "Spanish 🇪🇸 / Español";
  const people = `${b.people} ${b.people === 1 ? "person / persona" : "people / personas"}`;
  const body = `
    <p style="margin-top:0;">Hi ${name}, / Hola ${name},</p>

    <table style="width:100%;border-collapse:collapse;margin:16px 0 24px;background:#FFF6D0;border-radius:4px;">
      <tr><td style="padding:16px 18px;">
        <table style="width:100%;border-collapse:collapse;">
          ${row("📅 Date / Fecha", `${formatDate(b.date, "en-US")}<br><span style="font-weight:normal;color:#7C7669;font-size:13px;">${formatDate(b.date, "es-PE")}</span>`, true)}
          ${row("🕐 Time / Hora", b.time)}
          ${row("🗣️ Tour language / Idioma", tourLang)}
          ${row("👥 Group / Grupo", people)}
          ${row("⏱️ Duration / Duración", "≈ 2 h")}
        </table>
      </td></tr>
    </table>

    <p style="margin:0 0 6px;"><strong>📍 Meeting point / Punto de encuentro</strong></p>
    <p style="margin:0 0 20px;">Plaza de Armas, Cusco — next to the Inca Fountain (Fuente Inca).<br>
    Look for the guide with the <strong>black umbrella ☂️</strong>.<br>
    <span style="color:#7C7669;">Busca al guía con el <strong>paraguas negro</strong>, junto a la Fuente Inca.</span></p>

    <h3 style="font-family:Georgia,serif;font-size:17px;margin:24px 0 8px;border-top:1px solid #E5DFD0;padding-top:20px;">🇬🇧 English</h3>
    <ul style="margin:0;padding-left:20px;">
      <li>Your booking is confirmed.</li>
      <li>Please arrive 5–10 minutes early.</li>
      <li>We finish with a tasting of a traditional local drink.</li>
      <li>Need to change or cancel? Just reply to this email.</li>
    </ul>

    <h3 style="font-family:Georgia,serif;font-size:17px;margin:24px 0 8px;">🇪🇸 Español</h3>
    <ul style="margin:0;padding-left:20px;">
      <li>Tu reserva está confirmada.</li>
      <li>Llega 5–10 minutos antes, por favor.</li>
      <li>Terminamos con una degustación de una bebida tradicional local.</li>
      <li>¿Necesitas cambiar o cancelar? Responde a este correo.</li>
    </ul>

    <p style="margin-top:24px;">See you in Cusco! / ¡Nos vemos en Cusco!<br><strong>Cusco Walk</strong></p>
  `;
  return wrapper("Booking confirmed ✓ / Reserva confirmada", body);
}

export function companyNotificationEmail(b: BookingData) {
  const langLabel = b.tourLanguage === "en" ? "INGLÉS 🇬🇧" : "ESPAÑOL 🇪🇸";
  const body = `
    <p>Nueva reserva recibida a través del sitio web:</p>
    <table style="width:100%;border-collapse:collapse;margin:20px 0;">
      <tr><td style="padding:8px 0;color:#7C7669;">Nombre</td><td style="padding:8px 0;text-align:right;font-weight:bold;">${b.firstName} ${b.lastName}</td></tr>
      <tr><td style="padding:8px 0;color:#7C7669;border-top:1px dashed #D8D2C4;">Correo</td><td style="padding:8px 0;text-align:right;font-weight:bold;border-top:1px dashed #D8D2C4;">${b.email}</td></tr>
      <tr><td style="padding:8px 0;color:#7C7669;border-top:1px dashed #D8D2C4;">WhatsApp</td><td style="padding:8px 0;text-align:right;font-weight:bold;border-top:1px dashed #D8D2C4;">${b.phone || "—"}</td></tr>
      <tr><td style="padding:8px 0;color:#7C7669;border-top:1px dashed #D8D2C4;">Fecha</td><td style="padding:8px 0;text-align:right;font-weight:bold;border-top:1px dashed #D8D2C4;">${b.date}</td></tr>
      <tr><td style="padding:8px 0;color:#7C7669;border-top:1px dashed #D8D2C4;">Hora</td><td style="padding:8px 0;text-align:right;font-weight:bold;border-top:1px dashed #D8D2C4;">${b.time}</td></tr>
      <tr><td style="padding:8px 0;background:#FFF6D0;color:#151513;border-top:1px dashed #D8D2C4;"><strong>Idioma del tour</strong></td><td style="padding:8px 0;text-align:right;font-weight:bold;background:#FFF6D0;border-top:1px dashed #D8D2C4;">${langLabel}</td></tr>
      <tr><td style="padding:8px 0;color:#7C7669;border-top:1px dashed #D8D2C4;">Participantes</td><td style="padding:8px 0;text-align:right;font-weight:bold;border-top:1px dashed #D8D2C4;">${b.people}</td></tr>
      <tr><td style="padding:8px 0;color:#7C7669;border-top:1px dashed #D8D2C4;">Recibido</td><td style="padding:8px 0;text-align:right;font-weight:bold;border-top:1px dashed #D8D2C4;">${new Date().toLocaleString("es-PE", { timeZone: "America/Lima" })}</td></tr>
    </table>
  `;
  return wrapper("Nueva reserva — Cusco Walk", body);
}
