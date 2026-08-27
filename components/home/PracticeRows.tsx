"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { practices } from "@/content/practices";
import { ArrowUpRight } from "@/components/system/icons";
import { PracticeMotif } from "@/components/backgrounds/PracticeMotif";
import { Reveal, RevealItem } from "@/components/system/Reveal";
import { Skeleton, PracticeRowSkeleton } from "@/components/system/Skeleton";
import { cn } from "@/lib/utils";

export function PracticeRows({ heading = true, demo = false }: { heading?: boolean; demo?: boolean }) {
  const [activeMobileIndex, setActiveMobileIndex] = useState<string | null>(null);
  const [showSkeleton, setShowSkeleton] = useState(demo);

  useEffect(() => {
    let ticking = false;
    // Only track scroll center on mobile/tablet viewports
    const handleScroll = () => {
      if (window.innerWidth >= 1024) {
        setActiveMobileIndex(null);
        return;
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rows = document.querySelectorAll("[data-practice-row]");
          let closestRowId: string | null = null;
          let minDistance = Infinity;
          const viewportCenter = window.innerHeight / 2;

          rows.forEach((row) => {
            const rect = row.getBoundingClientRect();
            const rowCenter = rect.top + rect.height / 2;
            const distance = Math.abs(rowCenter - viewportCenter);

            if (distance < minDistance) {
              minDistance = distance;
              closestRowId = row.getAttribute("data-practice-row");
            }
          });

          // Activate if the row is within 150px of the vertical center of the screen
          if (minDistance < 150) {
            setActiveMobileIndex(closestRowId);
          } else {
            setActiveMobileIndex(null);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initially to set active state on load
    handleScroll();

    // Check on resize as well
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (demo) {
      const t = setTimeout(() => setShowSkeleton(false), 2000);
      return () => clearTimeout(t);
    }
  }, [demo]);

  if (showSkeleton) {
    return (
      <section className="relative overflow-hidden bg-ivory text-ink">
        <div className="shell py-10 md:py-12">
          {heading ? (
            <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
              <div className="flex items-center gap-4 text-bronze">
                <Skeleton variant="text" width="80px" />
                <Skeleton variant="rect" width="40px" height="1px" />
                <Skeleton variant="text" width="100px" />
              </div>
              <Skeleton variant="text" width="60%" className="max-w-none md:text-right" />
            </div>
          ) : null}
          <Reveal>
            <ul>
              {[1, 2, 3, 4, 5].map((i) => (
                <RevealItem key={i} as="li" className="border-t border-line-dark last:border-b">
                  <PracticeRowSkeleton />
                </RevealItem>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-ivory text-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 30% 40%, rgba(180,154,106,0.10), transparent 70%), radial-gradient(ellipse 50% 50% at 75% 65%, rgba(140,115,80,0.07), transparent 65%)",
        }}
      />
      <div className="shell py-10 md:py-12">
        {heading ? (
          <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-4 text-bronze">
              <span className="label-sm tabular-nums">03</span>
              <span className="h-px w-10 bg-line-dark" aria-hidden />
              <span className="label-sm">Practice Areas</span>
            </div>
            <h2 className="display max-w-none text-balance text-ink md:text-right text-[clamp(2.2rem,4.6vw,4rem)]">
              The matters we <span className="italic text-bronze">handle.</span>
            </h2>
          </div>
        ) : null}

        <Reveal>
          <ul>
            {practices.map((p) => {
              const isActiveMobile = activeMobileIndex === p.slug;
              return (
                <RevealItem
                  key={p.slug}
                  as="li"
                  className="border-t border-line-dark last:border-b"
                >
                  <Link
                    href={p.slug}
                    data-practice-row={p.slug}
                    className={cn(
                      "group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 overflow-hidden py-5 transition-colors duration-500 hover:bg-bone/60 md:grid-cols-[70px_1fr_auto_auto] md:gap-x-8 md:py-7",
                      isActiveMobile && "bg-bone/45"
                    )}
                  >
                    {/* Animated Motif Background (Hover on Desktop, Active-Scroll on Mobile) */}
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute right-0 top-0 h-full w-[180px] sm:w-[240px] md:w-[340px] translate-y-4 items-center justify-center opacity-0 transition-all duration-700 ease-[var(--ease-precise)] group-hover:translate-y-0 group-hover:opacity-100 flex",
                        isActiveMobile ? "translate-y-0 opacity-40 scale-100" : "hidden lg:flex"
                      )}
                    >
                      <PracticeMotif index={p.index} className="w-full" />
                    </span>

                    <span
                      className={cn(
                        "label-sm pl-1 tabular-nums text-bronze transition-transform duration-500 ease-[var(--ease-precise)] group-hover:translate-x-1.5 md:pl-3",
                        isActiveMobile && "translate-x-1"
                      )}
                    >
                      {p.index}
                    </span>

                    <span
                      className={cn(
                        "display min-w-0 pr-2 text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.02] text-ink transition-transform duration-500 ease-[var(--ease-precise)] group-hover:translate-x-2 md:group-hover:translate-x-4",
                        isActiveMobile && "translate-x-1.5"
                      )}
                    >
                      {p.title}
                    </span>

                    <span className="hidden max-w-xs pb-1 text-[13px] leading-relaxed text-smoke lg:block xl:max-w-sm">
                      {p.short}
                    </span>

                    <span
                      className="mr-1 flex h-10 w-10 items-center justify-center rounded-full border border-line-dark-strong text-ink transition-all duration-500 group-hover:border-bronze group-hover:bg-bronze group-hover:text-ivory md:mr-3 md:h-12 md:w-12"
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45 md:h-5 md:w-5"
                      />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
