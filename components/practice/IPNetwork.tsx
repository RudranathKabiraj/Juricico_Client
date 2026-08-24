"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { practices } from "@/content/practices";
import { Reveal, RevealItem } from "@/components/system/Reveal";

const ip = practices.find((p) => p.slug === "/intellectual-property")!;
const ITEMS = ip.groups[0].items.slice(0, 6);

export function IPNetwork() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const cx = 260;
  const cy = 260;
  const r = 170;

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-line bg-coal">
      <div className="shell grid items-center gap-16 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-4 text-fog">
            <span className="label-sm tabular-nums">§ The IP Ecosystem</span>
            <span className="h-px w-10 bg-line" aria-hidden />
          </div>
          <h2 className="display mt-8 max-w-[12ch] text-balance text-[clamp(2.2rem,4.6vw,4rem)] text-ivory">
            One asset. <span className="italic text-gold">Many dimensions.</span>
          </h2>
          <Reveal>
            <ul className="mt-10 space-y-4">
              {ITEMS.map((item, i) => (
                <RevealItem as="li" key={item} className="flex items-baseline gap-4 border-b border-line pb-4">
                  <span className="label-sm tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] text-bone/85">{item}</span>
                </RevealItem>
              ))}
            </ul>
          </Reveal>
        </div>

        <motion.div style={reduce ? undefined : { rotate }} className="relative mx-auto aspect-square w-full max-w-[520px]">
          <svg viewBox="0 0 520 520" className="h-full w-full" role="img" aria-label="Diagram of the intellectual property ecosystem: trademark, copyright, designs, geographical indications, licensing and trade secrets connected to IP management">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgb(180 154 106 / 0.35)" strokeDasharray="1.5 8" />
            <circle cx={cx} cy={cy} r={r + 46} fill="none" stroke="rgb(243 239 231 / 0.06)" />

            {[0, 60, 120, 180, 240, 300].map((deg, i) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const x = cx + r * Math.cos(rad);
              const y = cy + r * Math.sin(rad);
              return (
                <line
                  key={i}
                  x1={cx}
                  y1={cy}
                  x2={x}
                  y2={y}
                  stroke="rgb(180 154 106 / 0.3)"
                  strokeDasharray="2 5"
                />
              );
            })}

            <circle cx={cx} cy={cy} r="74" fill="#0b0b0a" stroke="#b49a6a" strokeWidth="1.25" />
            <text
              x={cx}
              y={cy + 8}
              textAnchor="middle"
              fill="#b49a6a"
              fontSize="42"
              fontFamily="var(--font-cormorant), Georgia, serif"
              fontStyle="italic"
            >
              IP
            </text>

            {[0, 60, 120, 180, 240, 300].map((deg, i) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const x = cx + r * Math.cos(rad);
              const y = cy + r * Math.sin(rad);
              const labels = ["TM", "©", "DES", "GI", "LIC", "TS"];
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="34" fill="#131210" stroke="rgb(228 210 178 / 0.45)" />
                  <text
                    x={x}
                    y={y + 5}
                    textAnchor="middle"
                    fill="#e7dfd0"
                    fontSize="13"
                    letterSpacing="1"
                    fontFamily="var(--font-manrope), sans-serif"
                  >
                    {labels[i]}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
