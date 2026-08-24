import type { Metadata } from "next";
import { getPractice } from "@/content/practices";
import { PracticeHero } from "@/components/practice/PracticeHero";
import { ComplianceMatrix } from "@/components/practice/ComplianceMatrix";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Compliance Management",
  description:
    "Effective compliance management systems — company, LLP, partnership and proprietorship registration, licensing and approvals, ESIC, GST registration, trade licenses, FSSAI and hotel & restaurant licenses.",
  alternates: { canonical: "/compliance-management" },
};

const p = getPractice("/compliance-management");

export default function ComplianceManagementPage() {
  return (
    <>
      <PracticeHero index={p.index} title={p.title} intro={p.intro} image={"/practice/compliance-management.jpg"} />
      <ComplianceMatrix />
      <CtaBanner />
    </>
  );
}
