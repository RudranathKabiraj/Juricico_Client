import type { Metadata } from "next";
import { Fragment } from "react";
import { PracticeRows } from "@/components/home/PracticeRows";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { practices } from "@/content/practices";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Litigation, debt recovery, intellectual property and compliance management — the four pillars of Juridico's corporate, commercial and legal practice.",
  alternates: { canonical: "/practice" },
};

export default function PracticePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-ink">
        <div
          aria-hidden
          className="grid-bg absolute inset-0 opacity-50"
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
        <div className="shell relative pb-20 pt-36 md:pb-28 md:pt-44">
          <EyebrowRow left="Practice" right={`${practices.length} core areas`} />
          <h1 className="display mt-12 max-w-[14ch] text-balance text-[clamp(2.8rem,7.5vw,6.5rem)] text-ivory">
            <AnimatedLines
              lines={[
                <Fragment key="line-1">Four pillars of</Fragment>,
                <Fragment key="line-2">
                  <em className="italic text-gold">counsel.</em>
                </Fragment>,
              ]}
            />
          </h1>
          <FadeIn delay={0.25}>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-bone/75">
              From the courtroom to the boardroom — Juridico&apos;s practice is organized around the matters that shape
              modern business.
            </p>
          </FadeIn>
        </div>
      </section>

      <PracticeRows heading={false} />

      <CtaBanner />
    </>
  );
}
