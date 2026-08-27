"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FadeIn } from "@/components/system/Reveal";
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
  return (
    <section className="relative overflow-hidden bg-[#0c0c0b] text-ivory border-t border-line/10">
      {/* Background spotlights — keyframes live in globals.css */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[15%] -right-[5%] w-[550px] h-[550px] rounded-full bg-[rgba(180,154,106,0.08)] blur-[120px] animate-team-glow-1 pointer-events-none" />
        <div className="absolute -bottom-[15%] -left-[5%] w-[650px] h-[650px] rounded-full bg-[rgba(140,115,80,0.05)] blur-[130px] animate-team-glow-2 pointer-events-none" />
        <div className="absolute top-[30%] -left-[10%] w-[500px] h-[500px] rounded-full bg-[rgba(202,175,142,0.06)] blur-[140px] animate-team-glow-3 pointer-events-none" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(180,154,106,0.04), transparent 75%)",
          }}
        />
      </div>

      <div className="shell relative z-10 py-24 md:py-36">
        <div className="space-y-28 md:space-y-40">
          {teamMembers.map((member, i) => (
            <article
              key={member.slug}
              id={member.slug}
              className="grid scroll-mt-32 gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20"
            >
              {/* Left Column: Portrait Card */}
              <motion.div
                className="group lg:sticky lg:top-32 lg:self-start"
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-line/20 bg-soot/40 p-2 shadow-2xl transition-all duration-500 group-hover:border-gold/45">
                  <div className="relative h-full w-full overflow-hidden rounded-lg">
                    <motion.div
                      className="absolute inset-0 h-full w-full"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                    >
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          priority={i === 0}
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 85vw, 420px"
                          className="object-cover brightness-[0.85] contrast-[1.02] transition-all duration-500 group-hover:brightness-[0.95]"
                        />
                      ) : (
                        <div className="h-full w-full bg-gradient-to-b from-soot to-ink flex items-center justify-center">
                          <span className="font-display text-6xl text-gold/30">
                            {member.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </motion.div>
                    {/* Subtle vignette gradient mask inside frame */}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                <div className="mt-6 border-t border-line/10 pt-5">
                  <p className="label-sm flex items-center gap-3 text-gold">
                    <Diamond /> {String(i + 1).padStart(2, "0")} ·{" "}
                    <span className="font-mono text-[11px] tracking-[0.2em] text-gold uppercase">
                      {member.role}
                    </span>
                  </p>
                </div>
              </motion.div>

              {/* Right Column: Bio Content */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <span className="font-mono text-[11px] tracking-[0.2em] text-gold/60 uppercase">
                  {member.role}
                </span>

                <h2 className="display mt-4 text-[clamp(2.2rem,4.6vw,3.9rem)] text-balance text-ivory leading-tight font-medium">
                  {member.name}
                </h2>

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

                {member.bio.length > 0 && (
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
                )}

                <a
                  href="/appointment"
                  className="group mt-6 inline-flex items-center gap-2.5 label-sm text-gold link-line w-fit cursor-pointer transition-colors hover:text-ivory py-3"
                >
                  Consult with {member.name.split(" ")[0]}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5" />
                </a>
              </motion.div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
