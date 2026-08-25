"use client";

import Link from "next/link";
import { practices } from "@/content/practices";
import { ArrowUpRight } from "@/components/system/icons";
import { PracticeMotif } from "@/components/backgrounds/PracticeMotif";
import { Reveal, RevealItem } from "@/components/system/Reveal";

export function PracticeRows({ heading = true }: { heading?: boolean }) {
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
            <h2 className="display max-w-[12ch] text-balance text-ink md:text-right text-[clamp(2.1rem,3.8vw,3.3rem)]">
              The matters we <span className="italic text-bronze">handle.</span>
            </h2>
          </div>
        ) : null}

        <Reveal>
          <ul>
            {practices.map((p) => (
              <RevealItem
                key={p.slug}
                as="li"
                className="border-t border-line-dark last:border-b"
              >
                <Link
                  href={p.slug}
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 overflow-hidden py-5 transition-colors duration-500 hover:bg-bone/60 md:grid-cols-[70px_1fr_auto_auto] md:gap-x-8 md:py-7"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-0 top-0 hidden h-full w-[340px] translate-y-4 items-center justify-center opacity-0 transition-all duration-700 ease-[var(--ease-precise)] group-hover:translate-y-0 group-hover:opacity-100 lg:flex"
                  >
                    <PracticeMotif motif={p.motif} className="w-full" />
                  </span>

                  <span className="label-sm pl-1 tabular-nums text-bronze transition-transform duration-500 ease-[var(--ease-precise)] group-hover:translate-x-1.5 md:pl-3">
                    {p.index}
                  </span>

                  <span className="display min-w-0 pr-2 text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.02] text-ink transition-transform duration-500 ease-[var(--ease-precise)] group-hover:translate-x-2 md:group-hover:translate-x-4">
                    {p.title}
                  </span>

                  <span className="hidden max-w-xs pb-1 text-[13px] leading-relaxed text-smoke lg:block xl:max-w-sm">
                    {p.short}
                  </span>

                  <span className="mr-1 flex h-10 w-10 items-center justify-center rounded-full border border-line-dark-strong text-ink transition-all duration-500 group-hover:border-bronze group-hover:bg-bronze group-hover:text-ivory md:mr-3 md:h-12 md:w-12">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45 md:h-5 md:w-5" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
