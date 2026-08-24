"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { RevealItem } from "@/components/system/Reveal";

const STEPS = [
  { label: "Claim", note: "The debt arises and remains unpaid." },
  { label: "Notice", note: "Legal notice and demand for settlement." },
  { label: "Proceedings", note: "Recovery proceedings before the competent forum — DRT, civil court or under SARFAESI." },
  { label: "Recovery", note: "Enforcement of orders, decrees and security interest." },
  { label: "Resolution", note: "Settlement or one-time-settlement (OTS) negotiated on your behalf." },
];

export function RecoveryPathway() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const lineScale = reduce ? undefined : scrollYProgress;

  return (
    <section className="bg-ink">
      <div className="shell py-24 md:py-32">
        <EyebrowRow left="The Recovery Pathway" right="Illustrative process" />

        <div ref={ref} className="relative mt-20">
          <div aria-hidden className="absolute left-[7px] top-0 h-full w-px bg-line md:left-1/2 md:-translate-x-1/2">
            <motion.div
              className="h-full w-full origin-top bg-gold"
              style={{ scaleY: lineScale ?? 1 }}
            />
          </div>

          <ol className="space-y-14 md:space-y-20">
            {STEPS.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <RevealItem
                  key={step.label}
                  as="li"
                  className={`relative grid gap-4 pl-10 md:grid-cols-2 md:gap-16 md:pl-0 ${
                    i > 0 ? "md:-mt-6" : ""
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute top-1.5 h-[15px] w-[15px] rotate-45 border border-gold bg-ink md:left-1/2 md:top-2 md:-translate-x-1/2 ${
                      left ? "left-0" : "left-0"
                    }`}
                  >
                    <span className="absolute inset-[3px] animate-pulse-dot bg-gold/80" />
                  </span>

                  <div className={left ? "md:col-start-1 md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}>
                    <p className="label-sm tabular-nums text-gold">Step {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="display mt-3 text-[clamp(1.8rem,3.6vw,2.9rem)] text-ivory">{step.label}</h3>
                    <p
                      className={`mt-3 max-w-md text-[13.5px] leading-relaxed text-fog ${
                        left ? "md:ml-auto" : ""
                      }`}
                    >
                      {step.note}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </ol>
        </div>

        <p className="mt-20 border-t border-line pt-6 text-[12px] leading-relaxed text-smoke">
          This pathway is an illustrative process visualization only. It does not constitute legal advice and is not a
          guarantee of any outcome. The applicable course of action depends on the facts and documents of each matter.
        </p>
      </div>
    </section>
  );
}
