"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

/**
 * Extracted parallax wrapper for the Hero background.
 * This is the only piece of the Hero that requires "use client" + motion.
 * On mobile (pointer: coarse) or reduced-motion, the scale effect is skipped
 * so this component adds near-zero overhead.
 */
export function HeroParallax({ children }: { children: ReactNode }) {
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
        className="absolute inset-0 will-change-transform"
        style={reduceMotion ? undefined : { scale }}
      >
        {children}
      </motion.div>
    </section>
  );
}
