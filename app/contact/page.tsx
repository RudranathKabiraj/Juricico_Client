import type { Metadata } from "next";
import { Fragment } from "react";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { offices } from "@/content/offices";
import { site } from "@/content/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { ArrowUpRight, Diamond } from "@/components/system/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Juridico Consultancy & Partners — registered office in Mahavir Enclave, New Delhi and chambers at Dwarka Court and Saket Court. Call +91 99582 59116.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-ink">
        <div
          aria-hidden
          className="grid-bg absolute inset-0 opacity-50"
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
        <div className="shell relative pb-20 pt-36 md:pb-28 md:pt-44">
          <EyebrowRow left="Contact" right="New Delhi · Delhi NCR" />
          <h1 className="display mt-12 max-w-[15ch] text-balance text-[clamp(2.8rem,7.5vw,6.5rem)] text-ivory">
            <AnimatedLines
              lines={[
                <Fragment key="line-1">Start a</Fragment>,
                <Fragment key="line-2">
                  <em className="italic text-gold">conversation.</em>
                </Fragment>,
              ]}
            />
          </h1>
        </div>
      </section>

      <section className="bg-coal">
        <div className="shell py-24 md:py-32">
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {offices.map((office, i) => (
              <FadeIn key={office.name} delay={i * 0.07}>
                <address className="group flex h-full flex-col border border-line p-7 transition-colors duration-500 hover:border-gold/50 not-italic">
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
                </address>
              </FadeIn>
            ))}
          </div>

          <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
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
                {site.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label-sm link-line text-fog hover:text-gold transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p className="label-sm mb-6 text-gold">Send a message</p>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
