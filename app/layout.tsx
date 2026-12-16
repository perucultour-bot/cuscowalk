import type { Metadata } from "next";
import Script from "next/script";
import { Providers } from "@/components/Providers";
import { dictionary } from "@/lib/i18n";
import "./globals.css";

// Las fuentes se cargan con un <link> a Google Fonts (ver <head>). next/font/google
// dejó de compilar en Vercel por un cambio en la respuesta de Google Fonts.
const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Work+Sans:wght@400;500;600;700&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL("https://cuscowalk.com"),
  title: "Free Walking Tour Cusco | Inca & Colonial Walk | Cusco Walk",
  description:
    "Free 2-hour walking tour with a licensed local guide: Plaza de Armas, Inca walls, San Blas and a city viewpoint. Daily 10:30, 1:00 & 3:30. Book free.",
  keywords: [
    "Free Walking Tour Cusco", "Walking Tour Cusco", "Cusco Walking Tour", "Best Walking Tour Cusco",
    "Free Tour Cusco", "Cusco City Tour", "Cusco Local Guide", "Walking Tour Peru",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Cusco Walk",
    title: "Free Walking Tour Cusco | Inca & Colonial Walk",
    description: "Free 2-hour walk through Inca and colonial Cusco with a licensed local guide. Daily departures from Plaza de Armas. Book free in 1 minute.",
    locale: "en_US",
    alternateLocale: ["es_PE"],
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  verification: { google: "_dbRXc44JymqAu8mJbvFt0K3Nn1wA2xWuRq58U1S3vs" },
  themeColor: "#0B0B0C",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: "Cusco Walk — Free Walking Tour",
  description: "Free 2-hour walking tour of historic Cusco with a licensed local guide: Plaza de Armas, Hatun Rumiyoq Inca walls, San Blas and a city viewpoint.",
  provider: { "@type": "TravelAgency", name: "Cusco Walk", email: "perucultour@gmail.com", areaServed: "Cusco, Peru" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "PEN", availability: "https://schema.org/InStock" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  // Mismas preguntas que la sección FAQ en inglés, para que nunca se desincronicen.
  mainEntity: dictionary.en.faq.items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </head>
      <body className="font-sans">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VC4G8S6J0Z"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-VC4G8S6J0Z');
          `}
        </Script>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
