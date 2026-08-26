"use client";

import Link from "next/link";
import Image from "next/image";
import { navLinks, site } from "@/content/site";
import { practices } from "@/content/practices";
import { cities } from "@/content/offices";
import { ArrowUpRight, Diamond } from "@/components/system/icons";
import { FadeIn } from "@/components/system/Reveal";

import { motion } from "motion/react";

const socialIcons: Record<string, React.ReactNode> = {
  facebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" strokeLinejoin="round" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" strokeLinejoin="round" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" fill="currentColor" stroke="none" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinejoin="round" />
    </svg>
  ),
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#080807]">
      <div
        aria-hidden
        className="grid-bg absolute inset-0 opacity-60"
        style={{
          maskImage: "radial-gradient(ellipse 90% 80% at 50% 0%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 0%, black 30%, transparent 75%)",
        }}
      />

      <div className="shell relative">
        <div className="flex flex-col gap-10 border-b border-line py-14 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <p className="label-sm mb-6 text-fog">Your Legal Partner</p>
            <h2 className="display text-[clamp(2.6rem,6vw,5.5rem)] text-ivory">
              Let&apos;s talk about
              <br />
              <span className="italic text-gold">what&apos;s next.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.15} className="shrink-0">
            <Link href="/contact" className="btn-solid">
              <span className="shiny-text">Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 btn-arrow" />
            </Link>
          </FadeIn>
        </div>

        <div className="grid gap-12 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1.1fr_1.2fr]">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Link href="/" className="inline-block" aria-label="Juridico — home">
              <Image
                src="/logo-white.png"
                alt="Juridico Consultancy & Partners"
                width={220}
                height={80}
                className="h-auto w-[196px] md:w-[220px]"
              />
            </Link>
            <p className="mt-6 max-w-xs text-[13.5px] leading-relaxed text-fog">
              A multifaceted law firm providing services in corporate, commercial and legal matters — a one-stop
              solution for every legal, corporate and management problem.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4 md:justify-start">
              {site.socials.map((s) => {
                const key = s.label.toLowerCase();
                const icon = socialIcons[key];
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fog transition-colors duration-300 hover:border-gold hover:text-gold"
                    whileHover={{
                      scale: 1.1,
                      y: -3,
                      boxShadow: "0 0 12px rgba(180, 154, 106, 0.25)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    {icon}
                  </motion.a>
                );
              })}
              <motion.a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fog transition-colors duration-300 hover:border-gold hover:text-gold"
                whileHover={{
                  scale: 1.1,
                  y: -3,
                  boxShadow: "0 0 12px rgba(180, 154, 106, 0.25)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {socialIcons.whatsapp}
              </motion.a>
            </div>
          </div>

          <nav aria-label="Practice areas">
            <p className="label-sm mb-6 text-gold">Practice</p>
            <ul className="space-y-3.5">
              {practices.map((p) => (
                <li key={p.slug}>
                  <Link href={p.slug} className="text-[13.5px] text-bone/85 link-line hover:text-ivory transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-sm mb-6 text-gold">Offices</p>
            <p className="max-w-xs text-[13.5px] leading-relaxed text-bone/85">
              RZD-1A/5/25A, First Floor, Front Side,
              Street No 5, Mahavir Enclave, New Delhi – 110045
            </p>
            <p className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-[12.5px] text-fog">
              {cities.map((c, i) => (
                <span key={c.name}>
                  {c.name}
                  {i < cities.length - 1 ? <span className="mx-1.5 text-line-strong">·</span> : null}
                </span>
              ))}
            </p>
            <div className="mt-6 space-y-1.5 text-[13.5px]">
              <a href={`tel:${site.phoneHref}`} className="block text-bone/85 link-line w-fit hover:text-gold transition-colors">
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="block text-bone/85 link-line w-fit hover:text-gold transition-colors">
                {site.email}
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line py-5 sm:flex-row sm:items-center">
          <p className="label-sm flex items-center gap-3 text-fog">
            <Diamond /> © {new Date().getFullYear()} Juridico Consultancy &amp; Partners
          </p>
          <a
            href={site.credit.href}
            target="_blank"
            rel="noopener noreferrer"
            className="label-sm text-smoke link-line hover:text-fog transition-colors"
          >
            {site.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
