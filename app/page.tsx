import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Locations } from "@/components/home/Locations";
import { PracticeRows } from "@/components/home/PracticeRows";
import { Philosophy } from "@/components/home/Philosophy";
import { ArchitectureDiagram } from "@/components/home/ArchitectureDiagram";
import { TeamStrip } from "@/components/home/TeamStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Juridico Consultancy & Partners — Law, Built With Precision",
  description:
    "A multifaceted law firm serving corporate, commercial and legal matters across New Delhi, Gurugram, Noida, Ghaziabad, Mumbai, Bangalore, Pune and Patna. Litigation, debt recovery, intellectual property and compliance management.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* Preload optimized hero background image above-the-fold */}
      <link
        rel="preload"
        as="image"
        href="/_next/image?url=%2Fhero-columns-dusk.webp&w=1536&q=82"
        imageSrcSet="/_next/image?url=%2Fhero-columns-dusk.webp&w=640&q=82 640w, /_next/image?url=%2Fhero-columns-dusk.webp&w=1080&q=82 1080w, /_next/image?url=%2Fhero-columns-dusk.webp&w=1536&q=82 1536w"
        imageSizes="100vw"
        fetchPriority="high"
      />

      <Hero />
      <Intro />
      <Locations />
      <PracticeRows />
      <Philosophy />
      <ArchitectureDiagram />
      <TeamStrip />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
