"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { useArm } from "@/components/system/useArm";

const NODES = [
  { label: "Legal", angle: -90 },
  { label: "Business", angle: -18 },
  { label: "Technology", angle: 54 },
  { label: "Compliance", angle: 126 },
  { label: "Strategy", angle: 198 },
];

const R = 168;
const CX = 250;
const CY = 250;

function nodePos(angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: CX + R * Math.cos(rad), y: CY + R * Math.sin(rad) };
}

const PILLARS = [
  {
    title: "Multidisciplinary expertise",
    copy: "Professionals from various fields attaining the highest quality of expertise — legal, secretarial, financial and technological.",
  },
  {
    title: "In-house corporate experience",
    copy: "Many of our lawyers have held key in-house positions across corporates and transnational organisations.",
  },
  {
    title: "Innovation at work",
    copy: "We use innovation-at-work approaches to provide one-stop solutions for our clientele.",
  },
];

export function ArchitectureDiagram() {
  const reduce = useReducedMotion();
  const armed = useArm();
  const svgRef = useRef<HTMLDivElement>(null);
  const inView = useInView(svgRef, { once: true, margin: "0px 0px -15% 0px" });
  const [failsafe, setFailsafe] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFailsafe(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const shown = reduce || inView || failsafe;
  const drawn = !armed || shown;

  return (
    <section className="relative overflow-hidden bg-bone">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 30% 40%, rgba(180,154,106,0.10), transparent 70%), radial-gradient(ellipse 50% 50% at 75% 65%, rgba(140,115,80,0.07), transparent 65%)",
        }}
      />
      <div className="shell py-10 md:py-12">
        <EyebrowRow dark={false} left="05 — Why Juridico" right="The architecture of counsel" />

        <div className="mt-8 grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          <FadeIn className="order-2 lg:order-1">
            <div ref={svgRef} className="relative mx-auto aspect-square w-full max-w-[480px]">
              <svg viewBox="0 0 500 500" className="h-full w-full" role="img" aria-label="Diagram: Juridico at the center of legal, business, technology, compliance and strategy">
                <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgb(11 11 10 / 0.12)" strokeDasharray="2 7" />
                <circle cx={CX} cy={CY} r={R + 52} fill="none" stroke="rgb(11 11 10 / 0.05)" />

                {NODES.map((n) => {
                  const p = nodePos(n.angle);
                  return (
                    <motion.line
                      key={n.label}
                      x1={CX}
                      y1={CY}
                      x2={p.x}
                      y2={p.y}
                      stroke="#8c7350"
                      strokeWidth="1"
                      initial={false}
                      animate={{ pathLength: drawn ? 1 : 0, opacity: drawn ? 0.65 : 0 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: armed && inView ? 0.35 : 0 }}
                    />
                  );
                })}

                <motion.circle
                  cx={CX}
                  cy={CY}
                  r="64"
                  fill="#131210"
                  stroke="#8c7350"
                  initial={false}
                  animate={{ scale: drawn ? 1 : 0.6, opacity: drawn ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
                <text x={CX} y={CY + 5} textAnchor="middle" fill="#f3efe7" fontSize="17" letterSpacing="4" fontFamily="var(--font-manrope), sans-serif">
                  JURIDICO
                </text>

                {NODES.map((n, i) => {
                  const p = nodePos(n.angle);
                  return (
                    <motion.g
                      key={n.label}
                      initial={false}
                      animate={{ opacity: drawn ? 1 : 0, scale: drawn ? 1 : 0.7 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: armed && inView ? 0.55 + i * 0.09 : 0 }}
                      style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                    >
                      <circle cx={p.x} cy={p.y} r="46" fill="#0b0b0a" stroke="rgb(140 115 80 / 0.5)" />
                      <text
                        x={p.x}
                        y={p.y + 4}
                        textAnchor="middle"
                        fill="#e7dfd0"
                        fontSize="12.5"
                        letterSpacing="2"
                        fontFamily="var(--font-manrope), sans-serif"
                      >
                        {n.label.toUpperCase()}
                      </text>
                    </motion.g>
                  );
                })}
              </svg>
            </div>
          </FadeIn>

          <div className="order-1 lg:order-2">
            <h2 className="display max-w-[14ch] text-balance text-[clamp(2.2rem,4.6vw,4rem)] text-ink">
              One firm. <span className="italic text-bronze">Every dimension</span> of the matter.
            </h2>
            <ul className="mt-5 space-y-0 border-t border-line-dark">
              {PILLARS.map((pillar, i) => (
                <li key={pillar.title}>
                  <FadeIn delay={i * 0.08} y={20}>
                    <div className="flex gap-6 border-b border-line-dark py-3 md:py-4">
                      <span className="label-sm shrink-0 pt-1 tabular-nums text-bronze">0{i + 1}</span>
                      <div>
                        <h3 className="text-[16.5px] font-semibold tracking-wide text-ink">{pillar.title}</h3>
                        <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-smoke">{pillar.copy}</p>
                      </div>
                    </div>
                  </FadeIn>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
