"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment } from "react";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { ArrowUpRight, Diamond } from "@/components/system/icons";
import { site } from "@/content/site";
import { cities } from "@/content/offices";

const otherCities = cities.filter((c) => c.name !== "Delhi").map((c) => c.name);

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 20% 65%, rgba(140,115,80,0.10), transparent 65%), radial-gradient(ellipse 45% 45% at 80% 25%, rgba(180,154,106,0.08), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 top-1/2 hidden h-[34rem] w-[22rem] -translate-y-1/2 overflow-hidden select-none opacity-[0.03] xl:block"
      >
        <div className="relative h-full w-[110rem]">
          <Image
            src="/logo-white.png"
            alt="Juridico Logo"
            fill
            className="object-contain object-left"
            sizes="(min-width: 1280px) 352px, 100vw"
          />
        </div>
      </div>

      <div className="shell relative grid gap-14 py-14 md:py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-0">
        <div className="lg:pr-20">
          <p className="label-sm flex items-center gap-3 text-gold">
            <Diamond /> First consultation free
          </p>
          <h2 className="display mt-7 max-w-[16ch] text-balance text-[clamp(2.4rem,5.4vw,4.9rem)] text-ivory">
            <AnimatedLines
              lines={[
                <Fragment key="line-1">Your next decision deserves</Fragment>,
                <Fragment key="line-2">
                  the <em className="italic text-gold">right counsel.</em>
                </Fragment>,
              ]}
            />
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-bone/65">Try it for free. No obligation needed.</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/appointment" className="btn-gold">
              <span className="shiny-text">Request Appointment</span>
              <ArrowUpRight className="h-4 w-4 btn-arrow" />
            </Link>
            <a href={`tel:${site.phoneHref}`} className="btn-ghost">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>

        <aside className="flex flex-col justify-center gap-7 border-t border-line pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
          <div>
            <p className="label-sm text-gold">Registered Office</p>
            <p className="mt-2 text-sm leading-relaxed text-bone/70">
              RZF1/337, Rudra Apartment, Street No. 3,
              <br />
              Mahavir Enclave, New Delhi – 110045
            </p>
          </div>
          <div>
            <p className="label-sm text-gold">Write to Us</p>
            <a href={`mailto:${site.email}`} className="link-line mt-2 inline-block text-sm text-bone/70 hover:text-ivory">
              {site.email}
            </a>
          </div>
          <div>
            <p className="label-sm text-gold">Working Hours</p>
            <p className="mt-2 text-sm leading-relaxed text-bone/70">
              Monday — Saturday, 9:00 AM – 6:00 PM
              <br />
              Sunday closed
            </p>
          </div>
        </aside>
      </div>

      <div className="shell relative border-t border-line py-5">
        <p className="label-sm text-fog">
          <span className="text-gold">Also serving</span>
          <span className="mx-3 text-line" aria-hidden>
            |
          </span>
          {otherCities.join(" · ")}
        </p>
      </div>
    </section>
  );
}
