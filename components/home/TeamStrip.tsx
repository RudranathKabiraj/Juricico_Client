"use client";

import Image from "next/image";
import Link from "next/link";
import { team } from "@/content/team";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/system/icons";
import { Reveal, RevealItem } from "@/components/system/Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export function Portrait({
  photo,
  name,
  className,
  sizes = "(max-width: 768px) 70vw, 320px",
}: {
  photo?: string;
  name: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-line bg-bone",
        className
      )}
    >
      {photo ? (
        <Image
          src={photo}
          alt={`Portrait of ${name}`}
          fill
          sizes={sizes}
          className="object-cover object-top grayscale-[0.35] sepia-[0.18] transition-all duration-700 ease-[var(--ease-precise)] group-hover:grayscale-0 group-hover:sepia-0 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="absolute inset-0 grid-bg flex items-center justify-center bg-sand">
          <span aria-hidden className="font-display text-[clamp(4rem,10vw,8rem)] italic text-bronze/60">
            {initials(name)}
          </span>
        </div>
      )}
    </div>
  );
}

export function TeamStrip() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 55%, rgba(180,154,106,0.08), transparent 70%), radial-gradient(ellipse 50% 45% at 80% 35%, rgba(140,115,80,0.06), transparent 65%)",
        }}
      />
      <div className="shell py-8 md:py-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-4 text-fog">
              <span className="label-sm tabular-nums">06</span>
              <span className="h-px w-10 bg-line" aria-hidden />
              <span className="label-sm">The Partners</span>
            </div>
            <h2 className="display mt-2 max-w-[14ch] text-balance text-[clamp(1.8rem,3.2vw,2.6rem)] text-ivory">
              People behind the counsel.
            </h2>
          </div>
          <Link href="/team" className="group inline-flex w-fit items-center gap-2 label-sm text-bone/70 link-line">
            Meet the full team
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        <Reveal>
          <ul className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <RevealItem key={member.slug} as="li">
                <Link href={`/team#${member.slug}`} className="group block">
                  <Portrait photo={member.photo} name={member.name} className="aspect-[3/4]" />
                  <div className="mt-3.5 flex items-start justify-between gap-3 border-t border-line pt-2.5">
                    <div>
                      <h3 className="font-display text-[17px] font-medium leading-tight text-ivory">{member.name}</h3>
                      <p className="label-sm mt-1 text-gold">{member.role}</p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-fog transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold" />
                  </div>
                </Link>
              </RevealItem>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
