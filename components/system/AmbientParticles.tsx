"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, useRef } from "react";

export function AmbientParticles({
  count = 10,
  className,
  color = "gold",
  opacity = 0.25,
  sizeRange = [1.5, 4],
  speedRange = [15, 30],
}: {
  count?: number;
  className?: string;
  color?: "gold" | "bronze" | "ivory";
  opacity?: number;
  sizeRange?: [number, number];
  speedRange?: [number, number];
}) {
  const reduce = useReducedMotion();
  const [particles, setParticles] = useState<
    Array<{
      x: number;
      y: number;
      delay: number;
      duration: number;
      size: number;
      driftX: number;
      driftY: number;
      repeatDelay: number;
    }>
  >([]);
  const initialized = useRef(false);

  useEffect(() => {
    if (reduce || initialized.current) return;
    initialized.current = true;

    const newParticles = Array.from({ length: count }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 20,
      duration: speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]),
      size: sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]),
      driftX: -20 + Math.random() * 40,
      driftY: -30 + Math.random() * 20,
      repeatDelay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, [count, reduce, speedRange, sizeRange]);

  if (reduce || particles.length === 0) return null;

  const colorMap = {
    gold: `rgba(180, 154, 106, ${opacity})`,
    bronze: `rgba(140, 115, 80, ${opacity})`,
    ivory: `rgba(243, 239, 231, ${opacity})`,
  };

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: colorMap[color],
            willChange: "transform, opacity",
            filter: "blur(0.5px)",
            zIndex: 10,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, opacity, opacity * 0.6, 0],
            y: [0, p.driftY * 0.5, p.driftY, p.driftY * 1.5],
            x: [0, p.driftX * 0.3, p.driftX, p.driftX * 1.2],
            scale: [0.3, 1, 1.2, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: p.repeatDelay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}