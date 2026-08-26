import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { VisionSection } from "@/components/about/VisionSection";
import { SectionHeading } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { CtaBanner } from "@/components/home/CtaBanner";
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
              "Juridico Consultancy & Partners is a multifaceted law firm incorporated in 2020 providing comprehensive legal, corporate, commercial and management advisory services to individuals, entrepreneurs, startups, businesses and corporate organisations. We are committed to delivering high-quality, practical and result-oriented legal solutions tailored to the diverse and evolving needs of our clients.",
              "At Juridico, we believe that effective legal advice begins with a thorough understanding of our client's business, objectives, challenges and the practical circumstances surrounding each matter. We work closely with our clients to understand their requirements, identify potential legal and commercial risks, and develop solutions that are legally sound, commercially viable and aligned with their business objectives.",
              "Juridico provides high-quality legal services across a broad spectrum of practice areas. Our core team of experienced and dedicated professionals is committed to delivering efficient, responsive and solution-oriented legal services. The firm has particular expertise in Corporate & Commercial Law, Indirect Taxation, Real Estate Due Diligence, Intellectual Property Law, Technology Law and General Litigation.",
              "Our approach combines legal knowledge, professional experience, business understanding and practical problem-solving skills. We strive not merely to advise our clients on what the law provides, but to help them understand how legal principles can be effectively applied to address challenges, manage risks and achieve their business goals and objectives.",
              "Our vision is to be a \"one-stop solution to every legal, corporate and management problem\" that our clients may encounter in establishing, operating, protecting and growing their businesses. We aim to build long-term professional relationships with our clients by becoming a trusted legal and strategic partner, providing timely, practical and commercially focused advice rather than merely acting as a conventional legal service provider."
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

      <VisionSection />

      <section className="relative overflow-hidden bg-bone text-ink">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 30% 40%, rgba(180,154,106,0.06), transparent 70%)",
          }}
        />
        <div className="shell py-24 md:py-32">
          <SectionHeading index="02" eyebrow="Clientele" dark={false} />
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
            <div>
              <h2 className="display text-balance text-[clamp(2.2rem,4.5vw,3.6rem)] text-ink">
                Trusted by <br className="hidden lg:block" />
                reputable <span className="italic text-bronze">firms.</span>
              </h2>
              <p className="mt-6 text-[14.5px] leading-relaxed text-ink/70">
                We represent a diverse group of startups, corporations, and technology providers, ensuring precise execution and strategic guidance.
              </p>
            </div>
            <div>
              <ul className="divide-y divide-line-dark border-y border-line-dark">
                {[
                  "Perfect Infinet Private Limited",
                  "Perfect Internet Pricate Limited",
                  "Apace Internet Private Limited",
                  "Apex-Tech Placement Consultants Private Limited",
                  "Vasudhaiva Kutumbakam Software Solutions Private Limited"
                ].map((client, idx) => (
                  <li key={client} className="py-4.5 flex items-baseline gap-5">
                    <span className="label-sm tabular-nums text-smoke">0{idx + 1}</span>
                    <span className="font-display text-lg font-medium text-ink/90">{client}</span>
                  </li>
                ))}
              </ul>
            </div>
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
          <SectionHeading index="03" eyebrow="Presence" dark={false} />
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
