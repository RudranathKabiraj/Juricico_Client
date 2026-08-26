import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { practices, getPractice } from "@/content/practices";
import { PracticeHero } from "@/components/practice/PracticeHero";
import { ServiceIndex } from "@/components/practice/ServiceIndex";
import { RecoveryPathway } from "@/components/practice/RecoveryPathway";
import { CtaBanner } from "@/components/home/CtaBanner";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const p = getPractice(slug);
    if (!p) return {};
    return {
      title: p.title,
      description: p.short,
      alternates: { canonical: p.slug },
    };
  } catch {
    return {};
  }
}

export function generateStaticParams() {
  return practices.map((p) => ({
    slug: p.slug.replace(/^\//, ""),
  }));
}

export default async function PracticeDetailPage({ params }: Props) {
  const { slug } = await params;
  
  // Find practice by matching the slug
  let p;
  try {
    p = getPractice(slug);
  } catch {
    notFound();
  }

  if (!p) {
    notFound();
  }

  const updatedSlugs = ["family-personal-laws", "advisory-general-legal"];
  const imageSuffix = ["criminal-law", "litigation"].includes(slug) ? "-v3" : updatedSlugs.includes(slug) ? "-v2" : "";
  const isDebtRecovery = slug === "debt-recovery";

  return (
    <>
      <PracticeHero 
        index={p.index} 
        title={p.title} 
        intro={p.intro} 
        image={`/practice/${slug}${imageSuffix}.jpg`} 
        blurChildren={true}
      >
        <ServiceIndex groups={p.groups} />
      </PracticeHero>
      {isDebtRecovery && <RecoveryPathway />}
      <CtaBanner />
    </>
  );
}
