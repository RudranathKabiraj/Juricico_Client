"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "motion/react";
import { cities } from "@/content/offices";
import { SectionHeading } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";

// Exact coordinate percentages relative to the generated map image borders
const MAP_MARKERS = [
  {
    name: "Delhi",
    state: "DL",
    left: "43.0%",
    top: "31.0%",
    note: "Registered Office · Dwarka Court · Saket Court",
    labelAlign: "left", // alignment offset for label to prevent overlap
  },
  {
    name: "Gurugram",
    state: "HR",
    left: "41.0%",
    top: "32.0%",
    note: "Gurugram Branch Advisory Office",
    labelAlign: "bottom-left",
  },
  {
    name: "Noida",
    state: "UP",
    left: "44.5%",
    top: "32.0%",
    note: "Noida Legal Counsel Office",
    labelAlign: "bottom-right",
  },
  {
    name: "Ghaziabad",
    state: "UP",
    left: "45.5%",
    top: "31.0%",
    note: "Ghaziabad Secretariat Support",
    labelAlign: "top",
  },
  {
    name: "Mumbai",
    state: "MH",
    left: "32.0%",
    top: "60.0%",
    note: "Corporate Advisory & Recovery Counsel",
    labelAlign: "left",
  },
  {
    name: "Pune",
    state: "MH",
    left: "34.0%",
    top: "63.0%",
    note: "Commercial Transaction Services",
    labelAlign: "right",
  },
  {
    name: "Bangalore",
    state: "KA",
    left: "44.0%",
    top: "78.0%",
    note: "Technology Law & IP Management",
    labelAlign: "right",
  },
  {
    name: "Patna",
    state: "BR",
    left: "62.0%",
    top: "42.0%",
    note: "General Litigation & Arbitration Hub",
    labelAlign: "right",
  },
];

export function Locations() {
  const [hoveredCity, setHoveredCity] = useState<typeof MAP_MARKERS[number] | null>(null);
  const row = [...cities, ...cities];
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Scroll tracking to control zoom in/out dynamics
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Flat linear transformation mapping
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1.18, 0.98]);

  // Apply spring physics to raw scale to eliminate scroll jitters and enable buttery-smooth zoom transition
  const mapScale = useSpring(rawScale, {
    stiffness: 90,
    damping: 25,
    mass: 0.5,
  });

  return (
    <section 
      ref={sectionRef} 
      className="relative overflow-hidden bg-ink pb-12 md:pb-16 min-h-[380px] flex flex-col justify-between"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 55%, rgba(180,154,106,0.06), transparent 70%), radial-gradient(ellipse 50% 45% at 80% 35%, rgba(140,115,80,0.05), transparent 65%)",
        }}
      />

      {/* ── BACKGROUND LAYER — Smooth Scroll-Zooming Map spanning the entire section ── */}
      <div className="absolute inset-0 z-0 pointer-events-auto overflow-hidden">
        <motion.div 
          style={reduceMotion ? undefined : { scale: mapScale }}
          className="relative w-full h-full will-change-transform"
        >
          {/* Map background with optimized opacity and brightness filter */}
          <Image
            src="/india-map-realistic.webp"
            alt="India map background"
            fill
            className="opacity-[0.14] md:opacity-[0.18] brightness-[0.6] pointer-events-none select-none object-cover"
            style={{ objectFit: "cover" }}
            priority
          />

          {/* Overlaid Pins and Permanent Labels */}
          {MAP_MARKERS.map((city, idx) => {
            // Determine label classes based on manual alignment to prevent cluster overlaps
            let labelClass = "left-7 top-1/2 -translate-y-1/2";
            if (city.labelAlign === "right") {
              labelClass = "left-7 top-1/2 -translate-y-1/2";
            } else if (city.labelAlign === "left") {
              labelClass = "right-7 top-1/2 -translate-y-1/2 text-right";
            } else if (city.labelAlign === "top") {
              labelClass = "bottom-7 left-1/2 -translate-x-1/2 text-center";
            } else if (city.labelAlign === "bottom-left") {
              labelClass = "top-7 right-3 text-right";
            } else if (city.labelAlign === "bottom-right") {
              labelClass = "top-7 left-3 text-left";
            }

            return (
              <div
                key={idx}
                style={{ left: city.left, top: city.top }}
                className="absolute -translate-x-1/2 -translate-y-[85%] cursor-pointer z-10 group flex items-center justify-center"
                onMouseEnter={() => setHoveredCity(city)}
                onMouseLeave={() => setHoveredCity(null)}
              >
                {/* Classic Red Teardrop Location Pin SVG */}
                <svg
                  viewBox="0 0 24 24"
                  className="h-[22px] w-[22px] text-[#ef4444] filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>

                {/* Permanent City Name Label written on the map */}
                <span
                  className={`absolute whitespace-nowrap text-[9px] font-sans font-black text-ivory/80 uppercase tracking-widest bg-ink/35 px-1 py-0.5 pointer-events-none select-none transition-colors duration-300 group-hover:text-gold group-hover:bg-ink/80 ${labelClass}`}
                >
                  {city.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* ── FOREGROUND LAYER — Text details and marquee ────────── */}
      <div className="shell pt-12 md:pt-16 relative z-10 pointer-events-none">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          
          {/* Headline & Description Block */}
          <div className="flex-1 max-w-xl pointer-events-auto">
            <SectionHeading index="02" eyebrow="Presence" />
            <h2 className="display text-[clamp(2.1rem,4.2vw,3.5rem)] max-w-[20ch] text-balance mt-4 text-ivory leading-tight">
              Serving eight major cities <span className="italic text-gold">across India.</span>
            </h2>

            {/* Hover details container */}
            <div className="mt-4 min-h-[36px] transition-all duration-300">
              {hoveredCity ? (
                <div className="font-sans text-[13px] text-ivory leading-relaxed">
                  <span className="font-bold text-gold uppercase tracking-wider mr-2">{hoveredCity.name}:</span>
                  {hoveredCity.note}
                </div>
              ) : (
                <p className="font-sans text-[13px] text-fog/60 leading-relaxed">
                  Juridico Consultancy &amp; Partners operates across key commercial cities. Hover over the location pins on the map background to explore.
                </p>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Marquee strip bottom */}
      <FadeIn className="marquee-hover mt-8 border-y border-line relative z-10">
        <div
          className="marquee-track flex w-max items-center animate-marquee py-6 md:py-8"
          aria-label="Cities where Juridico operates"
        >
          {row.map((c, i) => (
            <span key={i} aria-hidden={i >= cities.length} className="flex items-center">
              <span
                className="display whitespace-nowrap px-6 text-[clamp(1.8rem,4vw,3.5rem)] uppercase tracking-[0.02em] text-ivory/90 transition-colors duration-500 hover:text-gold md:px-10"
              >
                {c.name}
              </span>
              <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold/70" />
            </span>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}