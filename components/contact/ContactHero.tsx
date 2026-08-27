"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { EyebrowRow } from "@/components/system/SectionHeading";

export function ContactHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const reduceMotion = useReducedMotion();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);

  return (
    <section ref={containerRef} className="relative overflow-hidden border-b border-line bg-ink">
      {/* Scroll-Zoomed Background Image */}
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { scale }}
      >
        <Image
          src="/contact-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className="pointer-events-none select-none object-cover opacity-35"
          style={{ objectPosition: "50% 50%" }}
        />
      </motion.div>

      {/* Grid and Linear-gradient overlay */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,11,10,0.85) 0%, rgba(11,11,10,0.6) 45%, rgba(11,11,10,0.96) 100%)",
        }}
      />
      <div
        aria-hidden
        className="grid-bg absolute inset-0 opacity-40"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      <div className="shell relative z-10 pb-20 pt-36 md:pb-28 md:pt-44">
        <EyebrowRow left="Contact" right="New Delhi · Delhi NCR" />
        <h1 className="display mt-12 max-w-[15ch] text-balance text-[clamp(2.8rem,7.5vw,6.5rem)] text-ivory">
          <AnimatedLines
            lines={[
              <Fragment key="line-1">Start a</Fragment>,
              <Fragment key="line-2">
                <em className="italic text-gold">conversation.</em>
              </Fragment>,
            ]}
          />
        </h1>
      </div>
    </section>
  );
}
