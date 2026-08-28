"use client";

import { cities } from "@/content/offices";
import { SectionHeading } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";

export function Locations() {
  const row = [...cities, ...cities];

  return (
    <section 
      className="relative overflow-hidden bg-ink pb-12 md:pb-16 min-h-[300px] flex flex-col justify-between"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 55%, rgba(180,154,106,0.06), transparent 70%), radial-gradient(ellipse 50% 45% at 80% 35%, rgba(140,115,80,0.05), transparent 65%)",
        }}
      />

      {/* ── FOREGROUND LAYER — Text details and marquee ────────── */}
      <div className="shell pt-12 md:pt-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          
          {/* Headline & Description Block */}
          <div className="flex-1 max-w-xl">
            <SectionHeading index="02" eyebrow="Presence" />
            <h2 className="display text-[clamp(2.1rem,4.2vw,3.5rem)] max-w-[20ch] text-balance mt-4 text-ivory leading-tight">
              Serving eight major cities <span className="italic text-gold">across India.</span>
            </h2>

            <div className="mt-4">
              <p className="font-sans text-[13px] text-fog/60 leading-relaxed">
                Juridico Consultancy &amp; Partners operates across key commercial cities.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Marquee strip bottom */}
      <FadeIn className="marquee-hover mt-8 border-y border-line relative z-10">
        <div
          className="marquee-track flex w-max items-center animate-marquee py-6 md:py-8"
          aria-label="Cities where Juridico operates"
        >
          {row.map((c, i) => (
            <span key={i} aria-hidden={i >= cities.length} className="flex items-center">
              <span
                className="display whitespace-nowrap px-6 text-[clamp(1.8rem,4vw,3.5rem)] uppercase tracking-[0.02em] text-ivory/90 transition-colors duration-500 hover:text-gold md:px-10"
              >
                {c.name}
              </span>
              <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold/70" />
            </span>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}