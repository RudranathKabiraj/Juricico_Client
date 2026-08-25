"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { ArrowUpRight, Diamond } from "@/components/system/icons";
import { site } from "@/content/site";
import { cities } from "@/content/offices";

const otherCities = cities.filter((c) => c.name !== "Delhi").map((c) => c.name);

export function CtaBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const reduce = useReducedMotion();
  const scaleGlow1 = useTransform(scrollYProgress, [0, 1], [0.9, 1.25]);
  const xGlow1 = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const scaleGlow2 = useTransform(scrollYProgress, [0, 1], [0.8, 1.15]);
  const yGlow2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="relative overflow-hidden border-y border-line bg-ink">
      {/* Dynamic Ambient Gold Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft Bronze/Gold Flare 1 (Bottom-Left) */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: "650px",
            height: "650px",
            background: "radial-gradient(circle, rgba(140, 115, 80, 0.18) 0%, rgba(140, 115, 80, 0) 70%)",
            bottom: "-25%",
            left: "-10%",
            scale: reduce ? 1 : scaleGlow1,
            x: reduce ? 0 : xGlow1,
            filter: "blur(60px)",
          }}
        />
        {/* Soft Gold Flare 2 (Top-Right) */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: "450px",
            height: "450px",
            background: "radial-gradient(circle, rgba(180, 154, 106, 0.12) 0%, rgba(180, 154, 106, 0) 70%)",
            top: "-15%",
            right: "5%",
            scale: reduce ? 1 : scaleGlow2,
            y: reduce ? 0 : yGlow2,
            filter: "blur(50px)",
          }}
        />
      </div>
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
            priority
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
              Request Appointment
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
