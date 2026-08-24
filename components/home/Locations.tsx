import { cities } from "@/content/offices";
import { SectionHeading } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";

export function Locations() {
  const row = [...cities, ...cities];

  return (
    <section className="relative overflow-hidden bg-ink pb-16 md:pb-24">
      <div className="shell pt-16 md:pt-24">
        <SectionHeading index="02" eyebrow="Presence" />
        <h2 className="display text-[clamp(2.4rem,5.2vw,4.75rem)] max-w-[16ch] text-balance mt-6 text-ivory">
          Serving eight major cities <span className="italic text-gold">across India.</span>
        </h2>
      </div>

      <FadeIn className="marquee-hover mt-16 border-y border-line">
        <div
          className="marquee-track flex w-max items-center animate-marquee py-10 md:py-14"
          aria-label="Cities where Juridico operates"
        >
          {row.map((c, i) => (
            <span key={i} aria-hidden={i >= cities.length} className="flex items-center">
              <span
                className="display whitespace-nowrap px-8 text-[clamp(2.6rem,7vw,6.5rem)] uppercase tracking-[0.02em] text-ivory/90 transition-colors duration-500 hover:text-gold md:px-14"
              >
                {c.name}
              </span>
              <span aria-hidden className="inline-block h-2 w-2 rotate-45 bg-gold/70" />
            </span>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}