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
