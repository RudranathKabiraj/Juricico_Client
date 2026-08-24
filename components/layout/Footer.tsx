import Link from "next/link";
import Image from "next/image";
import { navLinks, site } from "@/content/site";
import { practices } from "@/content/practices";
import { cities } from "@/content/offices";
import { ArrowUpRight, Diamond } from "@/components/system/icons";
import { FadeIn } from "@/components/system/Reveal";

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
        <div className="flex flex-col gap-10 border-b border-line py-20 md:flex-row md:items-end md:justify-between">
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
              Start a Conversation
              <ArrowUpRight className="h-4 w-4 btn-arrow" />
            </Link>
          </FadeIn>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="inline-block" aria-label="Juridico — home">
              <Image
                src="/logo-white.png"
                alt="Juridico Consultancy & Partners"
                width={168}
                height={61}
                className="h-auto w-[168px]"
              />
            </Link>
            <p className="mt-6 max-w-xs text-[13.5px] leading-relaxed text-fog">
              A multifaceted law firm providing services in corporate, commercial and legal matters — a one-stop
              solution for every legal, corporate and management problem.
            </p>
            <div className="mt-7 flex gap-5">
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
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="label-sm link-line text-fog hover:text-gold transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="label-sm mb-6 text-gold">Explore</p>
            <ul className="space-y-3.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[13.5px] text-bone/85 link-line hover:text-ivory transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/appointment" className="text-[13.5px] text-bone/85 link-line hover:text-ivory transition-colors">
                  Request Appointment
                </Link>
              </li>
            </ul>
          </nav>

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
              RZF1/337, Upper Ground Floor, Rudra Apartment,
              Street No. 3, Mahavir Enclave, New Delhi – 110045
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

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line py-7 sm:flex-row sm:items-center">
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
