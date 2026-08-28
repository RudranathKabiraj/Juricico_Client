import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/system/Reveal";
import { CharacterReveal } from "@/components/system/AnimatedText";
import { offices } from "@/content/offices";
import { site } from "@/content/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { ArrowUpRight, Diamond } from "@/components/system/icons";

import { ContactCityBg } from "@/components/contact/ContactCityBg";
import { GlowCard } from "@/components/system/GlowCard";
import { LightRays } from "@/components/system/LightRays";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Juridico Consultancy & Partners — registered office in Mahavir Enclave, New Delhi and chambers at Dwarka Court and Saket Court. Call +91 99582 59116.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <ContactCityBg />
        <LightRays
          raysOrigin="top-center"
          raysColor="#b49a6a"
          raysSpeed={0.6}
          lightSpread={1.2}
          rayLength={1.6}
          followMouse={true}
          mouseInfluence={0.05}
          noiseAmount={0.02}
          distortion={0.03}
        />
        <div className="shell relative z-10 py-24 md:py-32">

          {/* Large display heading matching home page "Law, built" size */}
            <h1 className="display mb-16 text-center text-[clamp(2.5rem,6.5vw,5.5rem)] text-ivory">
              <CharacterReveal text="Contact Us" />
            </h1>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {offices.map((office, i) => (
              <FadeIn key={office.name} delay={i * 0.07}>
                <GlowCard as="address" className="group flex h-full flex-col not-italic hover:border-gold/50">
                  {/* Map thumbnail — click opens Google Maps */}
                  <a
                    href={office.gmapsSearch}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block h-40 overflow-hidden"
                    aria-label={`Open ${office.name} in Google Maps`}
                  >
                    {/* Local map image — loads instantly from /public */}
                    <Image
                      src={office.staticMapUrl}
                      alt={`Map showing ${office.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                      style={{
                        filter: "brightness(0.85) contrast(1.1) saturate(0.8)",
                      }}
                      priority={true}
                    />
                    <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-ink/80 px-2 py-1 text-[10px] font-medium tracking-wide text-gold backdrop-blur-sm border border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Open in Maps <ArrowUpRight className="h-2.5 w-2.5" />
                    </span>
                  </a>
                  {/* Existing card content */}
                  <div className="flex flex-col flex-1 p-7">
                    <p className="label-sm flex items-center gap-3 text-gold">
                      <Diamond /> {office.tag}
                    </p>
                    <h2 className="display mt-4 text-[clamp(1.5rem,2.4vw,1.9rem)] text-ivory">{office.name}</h2>
                    <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-fog">
                      {office.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                    <a
                      href={`tel:${office.tel}`}
                      className="group/link mt-6 inline-flex w-fit items-center gap-2 label-sm link-line text-bone/80 hover:text-gold transition-colors"
                    >
                      Call Us
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                    </a>
                  </div>
                </GlowCard>
              </FadeIn>
            ))}
          </div>

          <div className="mt-20 grid gap-16 lg:grid-cols-2 lg:gap-24 items-start">
            <FadeIn>
              <h2 className="display max-w-[12ch] text-balance text-[clamp(2rem,4vw,3.25rem)] text-ivory">
                Get in touch with us.
              </h2>
              <dl className="mt-12 space-y-0 border-t border-line">
                {([
                  { label: "Call us", value: site.phoneDisplay, href: `tel:${site.phoneHref}` },
                  { label: "Email", value: site.email, href: `mailto:${site.email}` },
                  { label: "WhatsApp", value: site.phoneDisplay, href: site.whatsapp },
                  ...site.hours.map((h) => ({ label: h.days, value: h.time })),
                ] as { label: string; value: string; href?: string }[]).map((row) => (
                  <div key={row.label + row.value} className="flex items-baseline justify-between gap-6 border-b border-line py-5">
                    <dt className="label-sm shrink-0 text-fog">{row.label}</dt>
                    <dd className="text-right text-[14.5px] text-bone">
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith("http") ? "_blank" : undefined}
                          rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="link-line hover:text-gold transition-colors"
                        >
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex gap-6">
                {site.socials.map((s) => {
                  const labelLower = s.label.toLowerCase();
                  let icon: React.ReactNode = null;
                  if (labelLower === "facebook") {
                    icon = (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" strokeLinejoin="round" />
                      </svg>
                    );
                  } else if (labelLower === "twitter") {
                    icon = (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    );
                  } else if (labelLower === "linkedin") {
                    icon = (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" strokeLinejoin="round" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" fill="currentColor" stroke="none" />
                      </svg>
                    );
                  }

                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fog transition-colors duration-300 hover:border-gold hover:text-gold"
                    >
                      {icon}
                    </a>
                  );
                })}
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <h2 className="display max-w-[12ch] text-balance whitespace-nowrap text-[clamp(2rem,4vw,3.25rem)] text-ivory mb-8">
                Send a message
              </h2>
              <ContactForm />
            </FadeIn>
          </div>

        </div>
      </section>


    </>
  );
}
