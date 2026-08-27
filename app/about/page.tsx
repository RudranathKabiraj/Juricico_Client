import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { VisionSection } from "@/components/about/VisionSection";
import { TheFirmInteractive } from "@/components/about/TheFirmInteractive";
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

  const clients = [
    { name: "Perfect Infinet Private Limited", sector: "Technology & Networks" },
    { name: "Perfect Internet Pricate Limited", sector: "Digital Infrastructure" },
    { name: "Apace Internet Private Limited", sector: "Telecommunications" },
    { name: "Apex-Tech Placement Consultants Private Limited", sector: "Enterprise Staffing" },
    { name: "Vasudhaiva Kutumbakam Software Solutions Private Limited", sector: "Software Systems" },
  ];

  return (
    <>
      {/* Preload above-fold hero image: must match Next.js Image optimized URL */}
      <link
        rel="preload"
        as="image"
        href="/_next/image?url=%2Fabout-boardroom-new.jpg&w=1536&q=85"
        imageSrcSet="/_next/image?url=%2Fabout-boardroom-new.jpg&w=640&q=85 640w, /_next/image?url=%2Fabout-boardroom-new.jpg&w=1080&q=85 1080w, /_next/image?url=%2Fabout-boardroom-new.jpg&w=1536&q=85 1536w"
        imageSizes="100vw"
        fetchPriority="high"
      />

      <AboutHero />

      <TheFirmInteractive />

      <VisionSection />

      {/* Clientele Section */}
      <section className="relative overflow-hidden bg-ivory text-ink border-y border-line-dark/10 py-24 md:py-36">
        {/* Gradient blob backgrounds — keyframes in globals.css */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-[15%] -right-[5%] w-[550px] h-[550px] rounded-full bg-[rgba(196,168,131,0.48)] blur-[120px] animate-glow-client-1 pointer-events-none will-change-transform" />
          <div className="absolute -bottom-[15%] -left-[5%] w-[650px] h-[650px] rounded-full bg-[rgba(173,148,114,0.36)] blur-[130px] animate-glow-client-2 pointer-events-none will-change-transform" />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 60%, rgba(140,115,80,0.06), transparent 75%)",
            }}
          />
        </div>
        <div className="shell relative z-10">
          <SectionHeading index="02" eyebrow="Clientele" dark={false} />

          <div className="mt-16 grid gap-16 lg:grid-cols-[380px_1fr] lg:gap-24">
            <div>
              <h2 className="display text-balance text-[clamp(2.4rem,4.5vw,3.8rem)] text-ink leading-[1.1]">
                Trusted by <br className="hidden lg:block" />
                reputable <span className="italic text-bronze">firms.</span>
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-smoke max-w-md">
                We represent a diverse group of startups, corporations, and technology providers, ensuring precise execution and strategic guidance.
              </p>
            </div>

            <div className="divide-y divide-line-dark/10 border-y border-line-dark/10">
              {clients.map((client, idx) => (
                <FadeIn key={client.name} delay={idx * 0.05}>
                  <div className="group flex items-center justify-between py-6 transition-all duration-500 hover:pl-2">
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-[11px] text-bronze/60">0{idx + 1}</span>
                      <h3 className="font-display text-[18px] md:text-[20px] font-medium leading-tight text-ink group-hover:text-bronze transition-colors duration-300">
                        {client.name}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-smoke/60 group-hover:text-bronze transition-colors duration-300 hidden md:inline-block">
                      {client.sector}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Presence Section */}
      <section className="relative overflow-hidden bg-[#0c0c0b] text-ivory pb-12 md:pb-16 border-t border-line/10">
        {/* Gradient blob backgrounds — keyframes in globals.css */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-[rgba(180,154,106,0.07)] blur-[130px] animate-glow-presence-1 pointer-events-none will-change-transform" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-[rgba(140,115,80,0.05)] blur-[140px] animate-glow-presence-2 pointer-events-none will-change-transform" />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 30% 40%, rgba(180,154,106,0.08), transparent 70%)",
            }}
          />
        </div>

        <div className="shell pt-24 md:pt-32 relative z-10">
          <SectionHeading index="03" eyebrow="Presence" dark={true} />
          <h2 className="display mt-4 max-w-[20ch] text-balance text-[clamp(2rem,4vw,3.5rem)] text-ivory">
            Serving eight major cities <span className="italic text-gold">across India.</span>
          </h2>
        </div>

        <FadeIn className="marquee-hover mt-10 border-y border-line/10 relative z-10">
          <div
            className="marquee-track flex w-max items-center animate-marquee py-6 md:py-8 will-change-transform"
            aria-label="Cities where Juridico operates"
          >
            {row.map((c, i) => (
              <span key={i} aria-hidden={i >= cities.length} className="flex items-center">
                <span className="display whitespace-nowrap px-6 text-[clamp(1.8rem,4vw,3.5rem)] uppercase tracking-[0.02em] text-ivory/90 transition-colors duration-500 hover:text-gold md:px-10">
                  {c.name}
                </span>
                <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold/70" />
              </span>
            ))}
          </div>
        </FadeIn>
      </section>

      <CtaBanner />
    </>
  );
}
