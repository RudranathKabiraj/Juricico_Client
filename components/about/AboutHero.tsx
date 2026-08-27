"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { EyebrowRow } from "@/components/system/SectionHeading";

export function AboutHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const reduceMotion = useReducedMotion();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);

  return (
    <section ref={containerRef} className="relative overflow-hidden border-b border-line bg-ink">
      {/* Parallax hero image — will-change promotes to its own GPU layer */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={reduceMotion ? undefined : { scale }}
      >
        <Image
          src="/about-boardroom-new.jpg"
          alt="Modern law firm boardroom"
          fill
          priority
          sizes="(min-width: 1536px) 1536px, 100vw"
          quality={85}
          className="pointer-events-none select-none object-cover brightness-[0.55]"
          style={{ objectPosition: "50% 38%" }}
        />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 40% at 24% 64%, rgb(180 154 106 / 0.10), transparent 70%), linear-gradient(to bottom, rgb(11 11 10 / 0.88), rgb(11 11 10 / 0.55) 46%, rgb(11 11 10 / 0.96) 100%)",
        }}
      />
      <div className="shell relative pb-20 pt-36 md:pb-28 md:pt-44">
        <EyebrowRow left="About" right="Juridico Consultancy & Partners" />
        <h1 className="display mt-12 max-w-[25ch] text-balance text-[clamp(2.8rem,7.5vw,6.5rem)] text-ivory">
          {/*
           * Pure CSS rise-line — no JS gate, no useArm() wait.
           * Text is server-rendered and animated via CSS only.
           * This makes the h1 the LCP element at ~100ms instead of ~4s.
           */}
          <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
            <span className="rise-line block">
              Your legal <em className="italic text-gold">partner.</em>
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
}
