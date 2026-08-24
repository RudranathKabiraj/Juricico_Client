"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useState } from "react";
import { testimonials } from "@/content/testimonials";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Testimonials() {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);
  const reduce = useReducedMotion();

  const paginate = useCallback(
    (dir: number) => {
      setIndex(([prev]) => [(prev + dir + testimonials.length) % testimonials.length, dir]);
    },
    []
  );

  const t = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-coal">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 55% at 50% 45%, rgb(180 154 106 / 0.07), transparent 65%)",
        }}
      />
      <div className="shell relative flex min-h-[500px] flex-col py-16 md:py-24">
        <div className="flex items-center justify-between gap-4 text-fog">
          <div className="flex items-center gap-4">
            <span className="label-sm tabular-nums">§ 07</span>
            <span className="h-px w-10 bg-line" aria-hidden />
            <span className="label-sm">Client Voices</span>
          </div>
          <span className="label-sm tabular-nums text-fog" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>

        <div className="relative mt-14 flex flex-1 items-start md:mt-20 min-h-[430px] sm:min-h-[380px] md:min-h-[440px]">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-2 -top-10 select-none font-display text-[9rem] italic leading-none text-gold/15 md:-top-16 md:text-[13rem]"
          >
            &ldquo;
          </span>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              initial={reduce || index === 0 ? false : { opacity: 0, y: direction >= 0 ? 60 : -60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: direction >= 0 ? -60 : 60 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative z-10 max-w-4xl"
            >
              <blockquote className="display text-[clamp(1.55rem,3.6vw,2.9rem)] font-normal leading-[1.25] text-balance text-ivory">
                {t.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-5">
                <span aria-hidden className="h-px w-12 bg-gold" />
                <div>
                  <p className="text-[15px] font-semibold tracking-wide text-gold">{t.name}</p>
                  <p className="label-sm mt-1.5 text-fog">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-14 flex items-center gap-3 border-t border-line pt-8">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-bone transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M19 12H5m6-6-6 6 6 6" strokeLinecap="square" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-bone transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="square" />
            </svg>
          </button>
          <span className="ml-auto hidden gap-2 sm:flex" aria-hidden>
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex([i, i > index ? 1 : -1])}
                className={`h-1 rounded-full transition-all duration-500 ${i === index ? "w-10 bg-gold" : "w-4 bg-line-strong hover:bg-fog"
                  }`}
              />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
