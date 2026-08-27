"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";

type TeamHeroProps = {
  teamMembers: Array<{ name: string; slug: string }>;
};

export function TeamHero({ teamMembers }: TeamHeroProps) {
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
          src="/team-hero-bg-new.jpg"
          alt="Law firm interior hallway"
          fill
          priority
          sizes="(min-width: 1536px) 1536px, 100vw"
          className="pointer-events-none select-none object-cover opacity-35"
          style={{ objectPosition: "50% 50%" }}
        />
      </motion.div>

      {/* Grid overlay */}
      <div
        aria-hidden
        className="grid-bg absolute inset-0 opacity-40"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      <div className="shell relative z-10 pb-20 pt-36 md:pb-28 md:pt-44">
        <EyebrowRow left="Team" right="Counsel & Counselors" />
        <h1 className="display mt-12 max-w-[16ch] text-balance text-[clamp(2.8rem,7vw,6.25rem)] text-ivory">
          {/* Pure CSS animation — no JS gate — text is LCP-visible immediately on first paint */}
          <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
            <span className="rise-line block">People behind</span>
          </span>
          <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
            <span className="rise-line block" style={{ animationDelay: "0.08s" }}>
              the <em className="italic text-gold">counsel.</em>
            </span>
          </span>
        </h1>
        <FadeIn delay={0.2}>
          <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-bone/75">
            This firm is managed by highly qualified, highly skilled and trained legal professionals who have
            acquired their legal degrees from eminent law schools in India, backed by exposures and experiences in
            both Indian and international environments. The partners are a group of young, committed and extremely
            dedicated attorneys reputed for excellent knowledge and experience in their fields of practice.
          </p>
        </FadeIn>

        <nav aria-label="Team members" className="mt-12 flex flex-wrap gap-x-6 gap-y-1">
          {teamMembers.map((m) => (
            <a key={m.slug} href={`#${m.slug}`} className="label-sm link-line text-fog hover:text-gold transition-colors py-3 px-1 inline-block">
              {m.name}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
