"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Diamond } from "@/components/system/icons";

type Member = {
  name: string;
  slug: string;
  role: string;
  photo?: string;
  bio: string[];
  expertise?: string[];
};

type TeamListInteractiveProps = {
  teamMembers: Member[];
};

export function TeamListInteractive({ teamMembers }: TeamListInteractiveProps) {
  const [activeCard, setActiveCard] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Background colors cycle matching the branding colors: ink, coal, soot
  const backgroundColors = [
    "#0b0b0a", // ink (Prafulla)
    "#131210", // coal (Prashum)
    "#1b1915", // soot (Ravi)
    "#0b0b0a", // ink (Ambesh)
  ];

  // Dynamic spotlights matching brand accents (Gold, Bronze, Fog, Sand)
  const spotlights = [
    { color: "rgba(180, 154, 106, 0.07)", pos: "circle at 80% 25%" }, // Gold (Prafulla)
    { color: "rgba(140, 115, 80, 0.07)", pos: "circle at 20% 75%" },  // Bronze (Prashum)
    { color: "rgba(151, 144, 127, 0.07)", pos: "circle at 50% 50%" }, // Fog (Ravi)
    { color: "rgba(216, 207, 189, 0.07)", pos: "circle at 15% 20%" }, // Sand-gold (Ambesh)
  ];

  const currentSpotlight = spotlights[activeCard % spotlights.length];

  // Use IntersectionObserver to accurately determine which profile is in focus
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const elements = document.querySelectorAll("[data-profile-index]");

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -25% 0px", // Trigger when the profile is centered in the viewport
      threshold: 0.2,
    };

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute("data-profile-index") || "0", 10);
          setActiveCard(index);
        }
      });
    };

    const observer = new IntersectionObserver(callback, observerOptions);
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [teamMembers]);

  return (
    <motion.section 
      ref={containerRef}
      animate={{
        backgroundColor: backgroundColors[activeCard % backgroundColors.length],
        "--spotlight-color": currentSpotlight.color,
      } as any}
      style={{
        "--spotlight-pos": currentSpotlight.pos,
      } as any}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="relative text-ivory border-t border-line/10 min-h-screen"
    >
      {/* Background spotlights transitioning position and color dynamically */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 transition-all duration-1000 ease-out pointer-events-none"
          style={{
            background: "radial-gradient(var(--spotlight-pos), var(--spotlight-color), transparent 65%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(180,154,106,0.03), transparent 75%)",
          }}
        />
      </div>

      <div className="shell relative z-10 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-24 items-start">
          
          {/* Left Column: Bio Content (Scrolls naturally) */}
          <div className="space-y-32 md:space-y-48">
            {teamMembers.map((member, i) => {
              const isActive = activeCard === i;
              return (
                <article
                  key={member.slug}
                  id={member.slug}
                  data-profile-index={i}
                  className="scroll-mt-32 border-b border-line/5 pb-16 md:pb-24 last:border-0"
                >
                  <motion.div
                    animate={{
                      opacity: isActive ? 1 : 0.25,
                      y: isActive ? 0 : 10,
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-gold/60 uppercase">
                      {member.role}
                    </span>

                    <h2 className="display mt-4 text-[clamp(2.2rem,4.6vw,3.9rem)] text-balance text-ivory leading-tight font-medium">
                      {member.name}
                    </h2>

                    {/* Mobile Only: Show portrait here instead of side-sticky */}
                    <div className="mt-8 block lg:hidden aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl border border-line/20 bg-soot/40 p-2 shadow-2xl">
                      <div className="relative h-full w-full overflow-hidden rounded-lg">
                        {member.photo ? (
                          <Image
                            src={member.photo}
                            alt={member.name}
                            fill
                            sizes="(max-width: 640px) 90vw, 420px"
                            className="object-cover brightness-[0.85] contrast-[1.02]"
                          />
                        ) : (
                          <div className="h-full w-full bg-gradient-to-b from-soot to-ink flex items-center justify-center">
                            <span className="font-display text-6xl text-gold/30">
                              {member.name.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 pt-5 lg:border-t lg:border-line/10">
                      <p className="label-sm flex items-center gap-3 text-gold">
                        <Diamond /> {String(i + 1).padStart(2, "0")} ·{" "}
                        <span className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
                          {member.role}
                        </span>
                      </p>
                    </div>

                    {member.expertise?.length ? (
                      <ul className="mt-7 flex flex-wrap gap-2.5">
                        {member.expertise.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-line/20 hover:border-gold/40 hover:text-gold px-4 py-2 label-sm text-bone/70 transition-all duration-300 cursor-default"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {member.bio.length > 0 ? (
                      <div className="mt-10 space-y-6 border-t border-line/10 pt-10">
                        {member.bio.map((para, pi) => (
                          <p
                            key={pi}
                            className={`max-w-3xl leading-relaxed transition-colors duration-300 ${
                              pi === 0
                                ? "text-[17px] text-bone"
                                : "text-[14.5px] text-fog"
                            }`}
                          >
                            {para}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-10 border-t border-line/10 pt-10">
                        <p className="text-[15px] text-fog italic max-w-3xl leading-relaxed">
                          Profile information and detailed advisory portfolio for {member.name} is currently being compiled.
                        </p>
                      </div>
                    )}

                    <a
                      href="/appointment"
                      className="group mt-8 inline-flex items-center gap-2.5 label-sm text-gold link-line w-fit cursor-pointer transition-colors hover:text-ivory py-3"
                    >
                      Consult with {member.name.split(" ")[0]}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
                    </a>
                  </motion.div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Portrait Box (Fades/reveals active photo) */}
          <div className="sticky top-28 hidden lg:block self-start z-20">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-line/20 bg-soot/40 p-2 shadow-2xl">
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCard}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute inset-0 h-full w-full"
                  >
                    {teamMembers[activeCard]?.photo ? (
                      <Image
                        src={teamMembers[activeCard].photo!}
                        alt={teamMembers[activeCard].name}
                        fill
                        priority
                        sizes="420px"
                        className="object-cover brightness-[0.85] contrast-[1.02]"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-b from-soot to-ink flex items-center justify-center">
                        <span className="font-display text-7xl text-gold/30">
                          {teamMembers[activeCard]?.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
            <div className="mt-6 border-t border-line/10 pt-5 text-right font-mono text-[11px] text-gold/60">
              Active Profile · {String(activeCard + 1).padStart(2, "0")} / {String(teamMembers.length).padStart(2, "0")}
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}
