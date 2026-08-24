"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useArm } from "./useArm";

const variants: Variants = {
  hidden: {},
  visible: (delay: number = 0) => ({
    transition: { staggerChildren: 0.08, delayChildren: delay },
  }),
};

const child: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

function useFailsafe() {
  const [failsafe, setFailsafe] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFailsafe(true), 4000);
    return () => clearTimeout(t);
  }, []);
  return failsafe;
}

const TAGS = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  span: motion.span,
  figure: motion.figure,
} as const;

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span" | "figure";
}) {
  const reduce = useReducedMotion();
  const armed = useArm();
  const failsafe = useFailsafe();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const hidden = armed && !inView && !failsafe;
  const MotionTag = TAGS[as];

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <MotionTag
      ref={ref as never}
      className={cn(className)}
      variants={variants}
      custom={delay}
      initial={false}
      animate={hidden ? "hidden" : "visible"}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "figure";
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  const MotionTag = TAGS[as];
  return (
    <MotionTag className={cn(className)} variants={child}>
      {children}
    </MotionTag>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 32,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const armed = useArm();
  const failsafe = useFailsafe();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const hidden = armed && !inView && !failsafe;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={reduce || !hidden ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: hidden ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
