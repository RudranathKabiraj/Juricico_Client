import type { Metadata } from "next";
import { getPractice } from "@/content/practices";
import { PracticeHero } from "@/components/practice/PracticeHero";
import { ServiceIndex } from "@/components/practice/ServiceIndex";
import { CtaBanner } from "@/components/home/CtaBanner";
import { FadeIn } from "@/components/system/Reveal";
import { Diamond } from "@/components/system/icons";

export const metadata: Metadata = {
  title: "Litigation",
  description:
    "Dedicated litigation attorneys for original and appellate side matters — commercial, criminal, civil, family, labour, consumer, writs, arbitration, insolvency, banking and IP litigation, plus complete litigation drafting services.",
  alternates: { canonical: "/litigation" },
};

const p = getPractice("/litigation");

export default function LitigationPage() {
  const [representation, drafting] = p.groups;

  return (
    <>
      <PracticeHero index={p.index} title={p.title} intro={p.intro} image={"/practice/litigation.jpg"} />
      <ServiceIndex groups={[representation]} />

      <section className="bg-ivory text-ink">
        <div className="shell py-24 md:py-32">
          <div className="flex items-center gap-4 text-bronze">
            <span className="label-sm tabular-nums">§ {drafting.title}</span>
            <span className="h-px w-10 bg-line-dark" aria-hidden />
            <span className="label-sm">{drafting.items.length} instruments</span>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <FadeIn>
              <h2 className="display max-w-[12ch] text-balance text-[clamp(2rem,4vw,3.4rem)] text-ink">
                Drafting, executed with care.
              </h2>
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ink/70">
                Agreements, deeds, bonds and settlements — prepared with an eye for detail so there are no surprise
                elements when they matter most.
              </p>
            </FadeIn>

            <ol className="grid gap-x-12 sm:grid-cols-2">
              {drafting.items.map((item, i) => (
                <li
                  key={item}
                  className="group flex items-baseline gap-4 border-b border-line-dark py-3.5 transition-colors duration-300 hover:border-bronze"
                >
                  <span className="label-sm shrink-0 tabular-nums text-smoke transition-colors group-hover:text-bronze">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[14.5px] text-ink/85 transition-transform duration-300 group-hover:translate-x-1">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <FadeIn delay={0.1}>
            <div className="mt-16 border border-line-dark-strong bg-bone px-7 py-8 md:px-10 md:py-10">
              <p className="label-sm mb-4 flex items-center gap-3 text-bronze">
                <Diamond /> Court Documentation
              </p>
              <p className="max-w-4xl font-display text-[clamp(1.15rem,2.2vw,1.55rem)] leading-relaxed text-ink/90">
                Drafting of Complaint, Suit, written statement, reply, affidavit, written argument, evidence and other litigation drafting which support in courts matter.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
