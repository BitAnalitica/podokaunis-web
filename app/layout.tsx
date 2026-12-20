import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { BIZ, SITE_URL } from "@/lib/info";
import { MotionProvider } from "@/components/MotionProvider";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap", axes: ["opsz", "SOFT"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });

const title = "PodoKaunis · Podología en San Miguel, Lima";
const description =
  "PodoKaunis, podología en Intisuyo 258, San Miguel, Lima. Atención podológica y cuidado del bienestar de tus pies. Atendemos todos los días de 8:00 a. m. a 8:00 p. m. Agenda tu cita por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: BIZ.short,
  keywords: ["podología San Miguel", "podólogo San Miguel", "podología Lima", "cuidado de los pies San Miguel", "PodoKaunis"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "es_PE", siteName: BIZ.name },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#F5F8F7", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${SITE_URL}/#clinica`,
  name: BIZ.name,
  description: "Podología en San Miguel, Lima.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero.webp`,
  telephone: BIZ.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: BIZ.street,
    addressLocality: BIZ.locality,
    addressRegion: "Lima",
    postalCode: BIZ.postalCode,
    addressCountry: BIZ.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: BIZ.lat, longitude: BIZ.lng },
  hasMap: BIZ.maps,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
