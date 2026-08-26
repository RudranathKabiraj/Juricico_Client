"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { FadeIn } from "@/components/system/Reveal";

export function PracticeHero({
  index,
  title,
  intro,
  image,
  children,
  blurChildren = false,
}: {
  index: string;
  title: string;
  intro?: string[];
  image?: string;
  children?: React.ReactNode;
  blurChildren?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const reduceMotion = useReducedMotion();
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [1.05, 1.8] : [1, 1.2]);

  return (
    <section ref={containerRef} className="relative overflow-hidden border-b border-line bg-ink">
      {image ? (
        <>
          <motion.div
            className="absolute inset-0"
            style={reduceMotion ? undefined : { scale }}
          >
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="100vw"
              quality={75}
              className="pointer-events-none select-none object-cover opacity-40"
              style={{ objectPosition: "50% 45%" }}
            />
          </motion.div>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,10,9,0.82) 0%, rgba(10,10,9,0.6) 45%, rgba(10,10,9,0.94) 100%)",
            }}
          />
        </>
      ) : null}
      <div
        aria-hidden
        className="grid-bg absolute inset-0 opacity-50"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />
      <div className="shell relative pb-20 pt-36 md:pb-28 md:pt-44">
        <EyebrowRow left={`Practice ${index}`} right="Juridico Consultancy & Partners" />
        <h1 className="display mt-12 text-[clamp(3rem,8.5vw,7.5rem)] text-ivory">
          <AnimatedLines lines={[title]} />
        </h1>
        {intro?.length ? (
          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-16">
            {intro.map((para, i) => (
              <FadeIn key={i} delay={0.15 + i * 0.08}>
                <p className="max-w-xl text-[14.5px] leading-relaxed text-bone/75">{para}</p>
              </FadeIn>
            ))}
          </div>
        ) : null}
      </div>

      {children ? (
        <div className={blurChildren ? "relative z-10 bg-[#0a0a09]/30 backdrop-blur-[6px]" : "relative z-10"}>
          {children}
        </div>
      ) : null}
    </section>
  );
}
