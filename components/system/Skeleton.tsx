"use client";

import { motion } from "motion/react";

export function Skeleton({ className, variant = "text", width, height }: {
  className?: string;
  variant?: "text" | "card" | "circle" | "rect";
  width?: string;
  height?: string;
}) {
  const baseStyles = {
    background: "linear-gradient(90deg, var(--color-soot) 25%, var(--color-coal) 50%, var(--color-soot) 75%)",
    backgroundSize: "200% 100%",
    borderRadius: variant === "circle" ? "9999px" : variant === "card" ? "12px" : "4px",
  };

  const variants = {
    text: { height: "1rem", width: "100%", ...baseStyles },
    card: { height: "200px", width: "100%", ...baseStyles, borderRadius: "12px" },
    circle: { height: "48px", width: "48px", ...baseStyles },
    rect: { height: height || "100px", width: width || "100%", ...baseStyles },
  };

  return (
    <motion.div
      className={className}
      style={{ ...variants[variant], width: width || variants[variant].width, height: height || variants[variant].height }}
      animate={{ backgroundPosition: ["-200%", "200%"] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
    />
  );
}

export function PracticeRowSkeleton() {
  return (
    <li className="grid grid-cols-[70px_1fr_auto_auto] items-center gap-x-8 py-7 border-t border-line-dark">
      <Skeleton variant="circle" className="w-10 h-10" />
      <div className="space-y-2">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
      </div>
      <Skeleton variant="rect" width="48px" height="48px" className="rounded-full border border-line-dark-strong" />
    </li>
  );
}

export function TeamCardSkeleton() {
  return (
    <li>
      <div className="aspect-[3/4] w-full">
        <Skeleton variant="card" />
      </div>
      <div className="mt-3.5 w-full flex items-start justify-between gap-3 border-t border-line pt-2.5">
        <div className="space-y-1">
          <Skeleton variant="text" width="70%" />
          <Skeleton variant="text" width="40%" />
        </div>
        <Skeleton variant="circle" className="w-10 h-10" />
      </div>
    </li>
  );
}

export function TestimonialSkeleton() {
  return (
    <figure className="max-w-4xl space-y-8">
      <div className="space-y-3">
        <Skeleton variant="text" width="90%" />
        <Skeleton variant="text" width="70%" />
        <Skeleton variant="text" width="50%" />
      </div>
      <figcaption className="flex items-center gap-5">
        <Skeleton variant="rect" width="48px" height="1px" />
        <div className="space-y-1.5">
          <Skeleton variant="text" width="50%" />
          <Skeleton variant="text" width="35%" />
        </div>
      </figcaption>
    </figure>
  );
}