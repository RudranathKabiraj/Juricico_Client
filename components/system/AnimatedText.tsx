"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useArm } from "./useArm";

const EASE = [0.16, 1, 0.3, 1] as const;

type InViewMargin = NonNullable<Parameters<typeof useInView>[1]>["margin"];

function useRevealGate<T extends HTMLElement>(margin?: InViewMargin) {
  const ref = useRef<T | null>(null);
  const armed = useArm();
  const inView = useInView(ref, { once: true, margin: margin ?? ("0px 0px -10% 0px" as InViewMargin) });
  const [failsafe, setFailsafe] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFailsafe(true), 4000);
    return () => clearTimeout(t);
  }, []);

  return { ref, hidden: armed && !inView && !failsafe };
}

export function AnimatedLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.08,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const { ref, hidden } = useRevealGate<HTMLSpanElement>();

  if (reduce) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <span key={i} className={`block ${lineClassName ?? ""}`}>
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={ref} className={`block overflow-hidden ${className ?? ""}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block will-change-transform ${lineClassName ?? ""}`}
            initial={{ y: "110%" }}
            animate={{ y: hidden ? "110%" : "0%" }}
            transition={{
              duration: 0.7,
              ease: EASE,
              delay: hidden ? 0 : delay + i * stagger,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function ScrollIllumination({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const { ref, hidden } = useRevealGate<HTMLParagraphElement>("-18% 0px");

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const progress = i / words.length;
        const dim = progress < 0.45;
        const lit = !hidden || !dim;
        return (
          <motion.span
            key={i}
            initial={false}
            animate={{ opacity: lit ? 1 : 0.28 }}
            transition={{ duration: 0.4, ease: "linear" }}
            className="inline-block"
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </p>
  );
}
