import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { FloatingContactDial } from "@/components/layout/FloatingContactDial";
import { Preloader } from "@/components/system/Preloader";
import { SmoothScroll } from "@/components/system/SmoothScroll";
import { DisclaimerModal } from "@/components/system/DisclaimerModal";
import { ScrollProgress } from "@/components/system/ScrollProgress";
import { site } from "@/content/site";
import { cities } from "@/content/offices";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Juridico Consultancy & Partners — Legal Services in Delhi NCR",
    template: "%s — Juridico Consultancy & Partners",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: "Juridico Consultancy & Partners — Legal Services in Delhi NCR",
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Juridico Consultancy & Partners",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: `+${site.phoneHref.replace("+", "")}`,
  image: `${site.url}/opengraph-image`,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: "RZF1/337, Upper Ground Floor, Rudra Apartment, Street No. 3, Mahavir Enclave",
    addressLocality: "New Delhi",
    postalCode: "110045",
    addressCountry: "IN",
  },
  areaServed: cities.map((c) => ({ "@type": "City", name: c.name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: site.socials.map((s) => s.href),
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`pre-loading ${display.variable} ${sans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ink"
        >
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <DisclaimerModal />
        <ScrollProgress />
        <Navbar />
        <main id="main" style={{ viewTransitionName: "main-content" }}>{children}</main>
        <Footer />
        <div aria-hidden className="h-[57px] lg:hidden" />
        <MobileActionBar />
        <FloatingContactDial />
      </body>
    </html>
  );
}
