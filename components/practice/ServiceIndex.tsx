"use client";

import type { ServiceGroup } from "@/content/practices";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useInView, type Variants } from "motion/react";

// Animation Variants
const lineVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: (i: number) => ({
    scaleX: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      delay: i * 0.05,
    },
  }),
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
      delay: i * 0.05 + 0.12,
    },
  }),
};

function ServiceGroupBlock({ group, startIndex }: { group: ServiceGroup; startIndex: number }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const isTargetPage = pathname.includes("corporate-commercial");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  const formatTitle = (title: string) => {
    return title.toLowerCase().replace(/(^\w|\s\w)/g, (m) => m.toUpperCase());
  };

  return (
    <div ref={ref} className="scroll-mt-24">
      {/* Header divider */}
      <div className="flex items-baseline gap-4">
        <span className="font-display text-[22px] italic tracking-wide text-gold">
          {formatTitle(group.title)}
        </span>
        {!reduce ? (
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: inView ? 1 : 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="h-px flex-1 bg-line origin-left"
            aria-hidden
          />
        ) : (
          <span className="h-px flex-1 bg-line" aria-hidden />
        )}
        <span className="label-sm text-fog tabular-nums">{group.items.length} entries</span>
      </div>

      {/* Services Grid */}
      {reduce ? (
        <ol className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {group.items.map((item, i) => (
            <li
              key={item}
              className="group border-b border-line py-4 not-italic"
            >
              <span className="flex items-baseline gap-4">
                <span className="label-sm shrink-0 tabular-nums text-smoke">
                  {String(startIndex + i).padStart(2, "0")}
                </span>
                <span className="text-[14.5px] leading-snug text-bone/85">
                  {item}
                </span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <motion.ol
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {group.items.map((item, i) => (
            <li
              key={item}
              className="group relative py-4 transition-colors duration-300 hover:text-gold"
            >
              {/* Animated bottom border line */}
              <motion.span
                variants={lineVariants}
                custom={i}
                className="absolute bottom-0 left-0 h-px w-full bg-line origin-left group-hover:bg-gold/40 transition-colors duration-300"
                aria-hidden
              />

              {/* Animated text content */}
              <motion.span
                variants={textVariants}
                custom={i}
                className="flex items-baseline gap-4 w-full"
              >
                <span className="label-sm shrink-0 tabular-nums text-smoke transition-colors duration-300 group-hover:text-gold">
                  {String(startIndex + i).padStart(2, "0")}
                </span>
                <span className="text-[14.5px] leading-snug text-bone/85 transition-colors duration-300 group-hover:text-ivory">
                  {item}
                </span>
              </motion.span>
            </li>
          ))}
        </motion.ol>
      )}
    </div>
  );
}

export function ServiceIndex({
  groups,
  columnsNote,
}: {
  groups: ServiceGroup[];
  columnsNote?: string;
}) {
  const offsets = groups.map((_, i) =>
    groups.slice(0, i).reduce((acc, g) => acc + g.items.length, 0)
  );

  return (
    <div className="bg-transparent">
      <div className="shell space-y-20 pb-24 md:pb-32 pt-4 md:pt-8">
        {columnsNote ? (
          <p className="max-w-xl border-l border-gold/60 pl-6 text-[13px] italic leading-relaxed text-fog">
            {columnsNote}
          </p>
        ) : null}
        {groups.map((group, i) => (
          <ServiceGroupBlock key={group.title} group={group} startIndex={offsets[i] + 1} />
        ))}
      </div>
    </div>
  );
}
