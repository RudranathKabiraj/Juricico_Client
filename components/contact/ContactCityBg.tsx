"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function ContactCityBg() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const reduceMotion = useReducedMotion();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { scale }}
      >
        <Image
          src="/contact-city-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={75}
          className="pointer-events-none select-none object-cover opacity-20"
          style={{ objectPosition: "50% 40%" }}
        />
      </motion.div>
      {/* dark gradient overlay */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,9,0.92) 0%, rgba(10,10,9,0.72) 40%, rgba(10,10,9,0.82) 70%, rgba(10,10,9,0.97) 100%)",
        }}
      />
    </div>
  );
}
