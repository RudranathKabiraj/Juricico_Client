"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowDownLeft, ArrowUpRight, Diamond } from "@/components/system/icons";
import { AmbientParticles } from "@/components/system/AmbientParticles";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const reduceMotion = useReducedMotion();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);

  return (
    <section ref={containerRef} className="relative flex min-h-svh flex-col overflow-hidden bg-ink">
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { scale }}
      >
        <Image
          src="/hero-columns-dusk.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={82}
          className="pointer-events-none select-none object-cover"
          style={{ objectPosition: "50% 38%" }}
        />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 40% at 24% 64%, rgb(180 154 106 / 0.10), transparent 70%), linear-gradient(to bottom, rgb(11 11 10 / 0.80), rgb(11 11 10 / 0.42) 46%, rgb(11 11 10 / 0.94) 100%)",
        }}
      />
      <AmbientParticles count={16} color="gold" opacity={0.18} sizeRange={[1.5, 3]} speedRange={[15, 28]} />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-5 hidden w-px bg-line sm:left-8 lg:left-14 md:block" />

      <div className="shell relative z-10 flex flex-1 flex-col justify-end pb-10 pt-28 md:pt-32 md:pb-28">
        <div className="rise mb-auto mt-4 flex items-center justify-between border-b border-line pb-5" style={{ animationDelay: "0.1s" }}>
          <span className="label text-fog">Juridico Consultancy &amp; Partners</span>
          <span className="label hidden text-fog sm:block">Legal · Corporate · Management</span>
        </div>

        <div className="mt-20 md:mt-32">
          <h1 className="display text-[clamp(3.2rem,9.5vw,9rem)] text-ivory">
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span className="rise-line block will-change-transform" style={{ animationDelay: "0.14s" }}>
                Law, built
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span className="rise-line block will-change-transform" style={{ animationDelay: "0.26s" }}>
                with <em className="font-light italic text-gold">precision.</em>
              </span>
            </span>
          </h1>

          <div className="mt-10 flex flex-col gap-10 md:mt-10 md:flex-row md:items-end md:justify-between">
            <p className="rise max-w-md text-[15.5px] leading-relaxed text-bone/80" style={{ animationDelay: "0.45s" }}>
              Corporate, commercial and legal counsel designed around the realities of modern business — from New
              Delhi to seven cities across India.
            </p>

            <div className="rise flex flex-wrap items-center gap-4" style={{ animationDelay: "0.56s" }}>
              <Link href="/practice" className="btn-solid">
                Explore Practice Areas
                <ArrowUpRight className="h-4 w-4 btn-arrow" />
              </Link>
              <Link href="/appointment" className="btn-ghost">
                Request a Consultation
                <ArrowDownLeft className="h-4 w-4 btn-arrow -scale-y-100" />
              </Link>
            </div>
          </div>
        </div>

        <div
          className="rise mt-12 md:mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6"
          aria-label="States served"
          style={{ animationDelay: "0.66s" }}
        >
          {["DL", "HR", "UP", "MH", "KA", "BR"].map((code, i) => (
            <span key={code} className="flex items-center gap-6">
              <span className="label-sm cursor-default text-fog transition-colors duration-300 hover:text-gold">{code}</span>
              {i < 5 && <Diamond className="h-1 w-1 fill-current text-line-strong" />}
            </span>
          ))}
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute bottom-8 right-6 z-10 hidden items-center gap-3 lg:flex">
        <span className="label-sm text-fog">Scroll</span>
        <span className="cue-line block h-12 w-px bg-line-strong" />
      </div>
    </section>
  );
}
