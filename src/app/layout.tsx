import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import { practice } from "@/lib/site-data";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#193e3a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(practice.domain),
  title: {
    default: `${practice.name} | Family & Cosmetic Dentist in ${practice.address.city}, ${practice.address.state}`,
    template: `%s | ${practice.name}`,
  },
  description: `${practice.name} provides gentle general, cosmetic, implant, and emergency dentistry for families in ${practice.address.city}, ${practice.address.state}. Same-day emergency appointments available.`,
  applicationName: practice.name,
  keywords: [
    "dentist",
    `dentist in ${practice.address.city}`,
    "family dentistry",
    "cosmetic dentistry",
    "dental implants",
    "emergency dentist",
    practice.name,
  ],
  authors: [{ name: practice.name }],
  creator: practice.name,
  manifest: "/manifest.webmanifest",
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: practice.name,
  image: `${practice.domain}/opengraph-image`,
  url: practice.domain,
  telephone: practice.phone,
  email: practice.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${practice.address.line1}, ${practice.address.line2}`,
    addressLocality: practice.address.city,
    addressRegion: practice.address.state,
    postalCode: practice.address.zip,
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday"],
      opens: "08:00",
      closes: "14:00",
    },
  ],
  sameAs: [practice.social.facebook, practice.social.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${lora.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={organizationJsonLd} />
        <TopBar />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
