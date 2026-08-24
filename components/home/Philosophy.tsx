"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ScrollIllumination } from "@/components/system/AnimatedText";

export function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ruleWidth = useTransform(scrollYProgress, [0.1, 0.5], ["8%", "100%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-coal">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
      <div className="shell relative py-20 md:py-28">
        <div className="flex items-center gap-4 text-fog">
          <span className="label-sm tabular-nums">§ 04</span>
          <span className="h-px w-10 bg-line" aria-hidden />
          <span className="label-sm">Philosophy</span>
        </div>

        <div className="mt-14 max-w-5xl">
          <ScrollIllumination
            className="display text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.12] text-balance"
            text="We look at the law differently — closely understanding the problems of our clients and solving them with a unique combination of legal skill and practical execution."
          />
        </div>

        <motion.div
          aria-hidden
          className="mt-16 h-px bg-line-strong"
          style={reduce ? undefined : { width: ruleWidth }}
        />

        <div className="mt-12 grid gap-10 text-[15px] leading-relaxed text-bone/70 md:grid-cols-2 lg:gap-20">
          <p>
            Juridico understands the issues faced by corporate decision makers because many of our lawyers have held
            key in-house positions across various corporates and transnational organisations.
          </p>
          <p>
            We understand how economic, social and political issues affect operations because our lawyers have
            navigated complex business and regulatory environments themselves — outstanding client service that has
            withstood the test of geography, economy and time.
          </p>
        </div>
      </div>
    </section>
  );
}
