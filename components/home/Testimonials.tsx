"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { testimonials } from "@/content/testimonials";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Testimonials() {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();

  const paginate = useCallback(
    (dir: number) => {
      setIndex(([prev]) => [(prev + dir + testimonials.length) % testimonials.length, dir]);
    },
    []
  );

  // Auto scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 8000);
    return () => clearInterval(interval);
  }, [paginate, index]);

  // Sync progress animation
  useEffect(() => {
    setProgress(0);
    const r = requestAnimationFrame(() => {
      setProgress(100);
    });
    return () => cancelAnimationFrame(r);
  }, [index]);

  const t = testimonials[index];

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
      <div className="shell relative flex min-h-[520px] md:min-h-[540px] flex-col py-10 md:py-12">
        <div className="flex items-center justify-between gap-4 text-smoke">
          <div className="flex items-center gap-4">
            <span className="label-sm tabular-nums">07</span>
            <span className="h-px w-10 bg-line-dark" aria-hidden />
            <span className="label-sm">Client Voices</span>
          </div>
          <span className="label-sm tabular-nums text-smoke" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>

        <div className="relative mt-10 flex flex-1 items-start md:mt-12 min-h-[300px] sm:min-h-[280px] md:min-h-[400px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              initial={reduce || index === 0 ? false : { opacity: 0, y: direction >= 0 ? 60 : -60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: direction >= 0 ? -60 : 60 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative z-10 max-w-4xl flex flex-col items-start"
            >
              <svg
                className="h-8 w-8 text-bronze/30 mb-3 md:mb-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.748-9.762 9-10.995l.983 1.956c-4.09 1.233-6 3.99-6 8v3.582h6.017V21H14.017Zm-12 0v-7.391c0-5.704 3.748-9.762 9-10.995l.983 1.956c-4.09 1.233-6 3.99-6 8v3.582h6.017V21H2.017Z" />
              </svg>
              <blockquote className="display text-[clamp(1.5rem,3.4vw,2.6rem)] font-normal leading-[1.25] text-balance text-ink">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-5">
                <span aria-hidden className="h-px w-12 bg-bronze" />
                <div>
                  <p className="text-[15px] font-semibold tracking-wide text-bronze">{t.name}</p>
                  <p className="label-sm mt-1.5 text-smoke">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="relative z-20 mt-10 flex items-center gap-3 border-t border-line-dark pt-6">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line-dark-strong text-ink transition-colors duration-300 hover:border-bronze hover:text-bronze"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M19 12H5m6-6-6 6 6 6" strokeLinecap="square" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line-dark-strong text-ink transition-colors duration-300 hover:border-bronze hover:text-bronze"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="square" />
            </svg>
          </button>
          <span className="ml-auto hidden gap-3 sm:flex" aria-hidden>
            {testimonials.map((_, i) => {
              const isActive = i === index;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex([i, i > index ? 1 : -1])}
                  className={`relative h-1.5 w-8 overflow-hidden rounded-full bg-line-dark-strong transition-all duration-300 ${
                    isActive ? "shadow-[0_0_6px_rgba(140,115,80,0.65)] bg-fog/30" : "hover:bg-fog/40"
                  }`}
                >
                  <div
                    style={{
                      width: `${isActive ? progress : 0}%`,
                      transition: isActive ? "width 8s linear" : "none",
                    }}
                    className="absolute inset-y-0 left-0 bg-bronze"
                  />
                </button>
              );
            })}
          </span>
        </div>
      </div>
    </section>
  );
}
