import Link from "next/link";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { ArrowUpRight, Diamond } from "@/components/system/icons";

export function Intro() {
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
      <div className="shell py-16 md:py-24">
        <EyebrowRow dark={false} left="01 — The Firm" right="New Delhi · Est. Delhi NCR" />
        <div className="mt-14 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
          <FadeIn>
            <h2 className="display text-[clamp(2.6rem,5.6vw,5.2rem)] text-balance text-ink">
              Legal counsel for{" "}
              <span className="italic text-bronze">complex realities.</span>
            </h2>
            <div className="mt-10 flex items-center gap-3">
              <Diamond />
              <p className="label-sm text-smoke">One-stop solution — legal, corporate &amp; management</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="flex flex-col justify-between gap-10">
            <div className="space-y-6 text-[15.5px] leading-relaxed text-ink/75">
              <p className="border-l-2 border-gold pl-6 text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-bronze">
                Juridico is a multifaceted law firm providing services in corporate, commercial and legal matters,
                dedicated to providing the highest quality of service to its clients.
              </p>
              <p>
                We believe in closely understanding the problems of our clients and solving them with a unique
                combination of legal and practical skills — a vision to be the one-stop solution to every legal,
                corporate and management problem our clients may encounter in achieving their business goals.
              </p>
              <p>
                Our dedicated team of professionals from various fields delivers best-in-class, hassle-free services
                with an innovation-at-work approach.
              </p>
            </div>
            <Link
              href="/about"
              className="group inline-flex w-fit items-center gap-2 label-sm text-ink link-line"
            >
              More about the firm
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
