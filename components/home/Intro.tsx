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
              Your <span className="italic text-bronze">Legal</span> Partner.
            </h2>
            <div className="mt-10 flex items-center gap-3">
              <Diamond />
              <p className="label-sm text-smoke">New Delhi · Est. Delhi NCR</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="flex flex-col justify-between gap-10">
            <div className="space-y-6 text-[15.5px] leading-relaxed text-ink/75">
              <p className="border-l-2 border-gold pl-6 text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-bronze">
                Juridico Consultancy & Partners is a multifaceted law firm incorporated in 2020 providing comprehensive legal, corporate, commercial and management advisory services to individuals, entrepreneurs, startups, businesses and corporate organisations. We are committed to delivering high-quality, practical and result-oriented legal solutions tailored to the diverse and evolving needs of our clients.
              </p>
              <p>
                At Juridico, we believe that effective legal advice begins with a thorough understanding of our client&apos;s business, objectives, challenges and the practical circumstances surrounding each matter. We work closely with our clients to understand their requirements, identify potential legal and commercial risks, and develop solutions that are legally sound, commercially viable and aligned with their business objectives.
              </p>
              <p>
                Our vision is to be a &ldquo;one-stop solution to every legal, corporate and management problem&rdquo; that our clients may encounter in establishing, operating, protecting and growing their businesses. We aim to build long-term professional relationships with our clients by becoming a trusted legal and strategic partner, providing timely, practical and commercially focused advice rather than merely acting as a conventional legal service provider.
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
