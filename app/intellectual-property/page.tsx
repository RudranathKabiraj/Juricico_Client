import type { Metadata } from "next";
import { getPractice } from "@/content/practices";
import { PracticeHero } from "@/components/practice/PracticeHero";
import { ServiceIndex } from "@/components/practice/ServiceIndex";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Intellectual Property",
  description:
    "IP management services covering generation, planning, protection, commercialization and management — trademarks, copyright, designs, geographical indications, licensing, software protection, trade secrets, due diligence and IP audit.",
  alternates: { canonical: "/intellectual-property" },
};

const p = getPractice("/intellectual-property");

export default function IntellectualPropertyPage() {
  return (
    <>
      <PracticeHero index={p.index} title={p.title} intro={p.intro} image={"/practice/intellectual-property.jpg"} />
      <ServiceIndex
        groups={p.groups}
        columnsNote="Juridico Consultancy & Partners provides services under Intellectual Property management which includes:-"
      />
      <CtaBanner />
    </>
  );
}
