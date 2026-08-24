import type { Metadata } from "next";
import { getPractice } from "@/content/practices";
import { PracticeHero } from "@/components/practice/PracticeHero";
import { ServiceIndex } from "@/components/practice/ServiceIndex";
import { RecoveryPathway } from "@/components/practice/RecoveryPathway";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Debt Recovery",
  description:
    "Considerable expertise in debt recovery law for banks, financial institutions and corporates — Civil Procedure Code, Negotiable Instruments Act, banking laws, SARFAESI 2002, DRT proceedings, appeals and one-time-settlement advisory.",
  alternates: { canonical: "/debt-recovery" },
};

const p = getPractice("/debt-recovery");

export default function DebtRecoveryPage() {
  return (
    <>
      <PracticeHero index={p.index} title={p.title} intro={p.intro} image={"/practice/debt-recovery.jpg"} />
      <ServiceIndex groups={p.groups} columnsNote="Juridico Consultancy & Partners services under Debt recovery which includes law relating to :-" />
      <RecoveryPathway />
      <CtaBanner />
    </>
  );
}
