"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ScrollIllumination } from "@/components/system/AnimatedText";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";

export function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ruleWidth = useTransform(scrollYProgress, [0.1, 0.5], ["8%", "100%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 75% 30%, rgba(180,154,106,0.09), transparent 65%), radial-gradient(ellipse 45% 55% at 15% 70%, rgba(140,115,80,0.07), transparent 60%)",
        }}
      />
      
      {/* Background Star layers */}
      <StarsBackground className="opacity-40" />
      <ShootingStars
        starColor="#B49A6A"
        trailColor="rgba(140,115,80,0.3)"
        minSpeed={8}
        maxSpeed={20}
        minDelay={1500}
        maxDelay={4500}
        className="opacity-60"
      />
      <div className="shell relative py-14 md:py-18 lg:py-17">
        <div className="flex items-center gap-4 text-fog">
          <span className="label-sm tabular-nums">04</span>
          <span className="h-px w-10 bg-line" aria-hidden />
          <span className="label-sm">Philosophy</span>
        </div>

        <div className="mt-10 max-w-4xl">
          <ScrollIllumination
            className="display text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] text-balance"
            text="We look at the law differently — closely understanding the problems of our clients and solving them with a unique combination of legal skill and practical execution."
          />
        </div>

        <motion.div
          aria-hidden
          className="mt-11 h-px bg-line-strong"
          style={reduce ? undefined : { width: ruleWidth }}
        />

        <div className="mt-10 grid gap-8 text-[15px] leading-relaxed text-bone/70 md:grid-cols-2 lg:gap-16">
          <p>
            At Juridico, we believe that effective legal advice begins with a thorough understanding of our client&apos;s business, objectives, challenges and the practical circumstances surrounding each matter. We work closely with our clients to understand their requirements, identify potential legal and commercial risks, and develop solutions that are legally sound, commercially viable and aligned with their business objectives.
          </p>
          <p>
            Our approach combines legal knowledge, professional experience, business understanding and practical problem-solving skills. We strive not merely to advise our clients on what the law provides, but to help them understand how legal principles can be effectively applied to address challenges, manage risks and achieve their business goals and objectives.
          </p>
        </div>
      </div>
    </section>
  );
}
