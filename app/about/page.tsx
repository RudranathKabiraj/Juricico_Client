import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { ScrollIllumination } from "@/components/system/AnimatedText";
import { SectionHeading } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Diamond } from "@/components/system/icons";
import { cities } from "@/content/offices";

export const metadata: Metadata = {
  title: "About the Firm",
  description:
    "Juridico is a multifaceted law firm providing services in corporate, commercial and legal matters — with lawyers who have held key in-house positions across corporates and transnational organisations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const row = [...cities, ...cities];

  return (
    <>
      <AboutHero />

      <section className="relative overflow-hidden bg-ivory text-ink">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 30% 40%, rgba(180,154,106,0.10), transparent 70%), radial-gradient(ellipse 50% 50% at 75% 65%, rgba(140,115,80,0.07), transparent 65%)",
          }}
        />
        <div className="shell py-24 md:py-32">
          <SectionHeading index="01" eyebrow="The Firm" dark={false} />
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            {[
              "Juridico is a multifaceted law firm providing services in corporate, commercial and legal matters and is dedicated to provide the highest quality services to its clients. Juridico believes in closely understanding the problems of its clients and solving them with a unique combination of legal and practical skills of its teams. Our vision is to be a one-stop solution to every legal, corporate and management problem that its clients may encounter in achieving their business goals and objectives.",
              "Juridico understands the issues faced by corporate decision makers because many of our lawyers have held key in-house positions across various corporates and trans-national organisations. We understand how economic, social and political issues affect operations because our lawyers have navigated the complex business and regulatory environment themselves. Outstanding client service is a cornerstone of our practice — one that has withstood the test of geography, economy and time. We are proud of the recognition we have received from our clients for our commitment to service, and we value their satisfaction as the best measure of our success.",
              "Juridico has a dedicated team of professionals from various fields who have attained the highest quality of expertise in delivering the best solutions and hassle-free services to its clientele. We always try to use innovation-at-work approaches in our services to provide one-stop solutions to our clients.",
            ].map((para, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <p className="border-t border-line-dark pt-6 text-[14.5px] leading-relaxed text-ink/75 first:border-t-2 first:border-bronze first:pt-7 first:text-[16px] first:text-ink/90 lg:first:-mt-2">
                  {para}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 50% at 75% 30%, rgba(180,154,106,0.09), transparent 65%), radial-gradient(ellipse 45% 55% at 15% 70%, rgba(140,115,80,0.07), transparent 60%)",
          }}
        />
        <div className="shell py-24 md:py-32">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="label-sm flex items-center gap-3 text-gold">
              <Diamond /> Our Vision
            </p>
            <ScrollIllumination
              className="mt-10 font-display text-[clamp(1.6rem,3.6vw,2.9rem)] leading-snug"
              text="To be the one-stop solution to every legal, corporate and management problem our clients may encounter in achieving their business goals and objectives."
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ivory text-ink pb-12 md:pb-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 30% 40%, rgba(180,154,106,0.10), transparent 70%), radial-gradient(ellipse 50% 50% at 75% 65%, rgba(140,115,80,0.07), transparent 65%)",
          }}
        />
        <div className="shell pt-24 md:pt-32">
          <SectionHeading index="02" eyebrow="Presence" dark={false} />
          <h2 className="display mt-4 max-w-[20ch] text-balance text-[clamp(2rem,4vw,3.5rem)] text-ink">
            Serving eight major cities <span className="italic text-bronze">across India.</span>
          </h2>
        </div>

        <FadeIn className="marquee-hover mt-10 border-y border-line-dark">
          <div
            className="marquee-track flex w-max items-center animate-marquee py-6 md:py-8"
            aria-label="Cities where Juridico operates"
          >
            {row.map((c, i) => (
              <span key={i} aria-hidden={i >= cities.length} className="flex items-center">
                <span
                  className="display whitespace-nowrap px-6 text-[clamp(1.8rem,4vw,3.5rem)] uppercase tracking-[0.02em] text-ink/90 transition-colors duration-500 hover:text-bronze md:px-10"
                >
                  {c.name}
                </span>
                <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-bronze/70" />
              </span>
            ))}
          </div>
        </FadeIn>
      </section>
      <CtaBanner />
    </>
  );
}
