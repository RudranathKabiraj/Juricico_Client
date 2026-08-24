import type { Metadata } from "next";
import { Fragment } from "react";
import { team } from "@/content/team";
import { AnimatedLines } from "@/components/system/AnimatedText";
import { EyebrowRow } from "@/components/system/SectionHeading";
import { FadeIn } from "@/components/system/Reveal";
import { Portrait } from "@/components/home/TeamStrip";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ArrowUpRight, Diamond } from "@/components/system/icons";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The firm is managed by highly qualified, skilled and trained legal professionals — partners with experience across Indian and international environments.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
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
          <EyebrowRow left="Team" right="Counsel & Counselors" />
          <h1 className="display mt-12 max-w-[16ch] text-balance text-[clamp(2.8rem,7vw,6.25rem)] text-ivory">
            <AnimatedLines
              lines={[
                <Fragment key="line-1">People behind</Fragment>,
                <Fragment key="line-2">
                  the <em className="italic text-gold">counsel.</em>
                </Fragment>,
              ]}
            />
          </h1>
          <FadeIn delay={0.2}>
            <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-bone/75">
              This firm is managed by highly qualified, highly skilled and trained legal professionals who have
              acquired their legal degrees from eminent law schools in India, backed by exposures and experiences in
              both Indian and international environments. The partners are a group of young, committed and extremely
              dedicated attorneys reputed for excellent knowledge and experience in their fields of practice.
            </p>
          </FadeIn>

          <nav aria-label="Team members" className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {team.map((m) => (
              <a key={m.slug} href={`#${m.slug}`} className="label-sm link-line text-fog hover:text-gold transition-colors">
                {m.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-coal">
        <div className="shell py-24 md:py-32">
          <div className="space-y-28 md:space-y-40">
            {team.map((member, i) => (
              <FadeIn key={member.slug}>
                <article id={member.slug} className="grid scroll-mt-32 gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
                  <div className="group lg:sticky lg:top-32 lg:self-start">
                    <Portrait photo={member.photo} name={member.name} className="aspect-[3/4]" sizes="(max-width: 1024px) 90vw, 420px" />
                    <div className="mt-6 border-t border-line pt-5">
                      <p className="label-sm flex items-center gap-3 text-gold">
                        <Diamond /> {String(i + 1).padStart(2, "0")} · {member.role}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="label-sm tabular-nums text-fog">{member.role}</p>
                    <h2 className="display mt-4 text-[clamp(2.2rem,4.6vw,3.9rem)] text-balance text-ivory">
                      {member.name}
                    </h2>

                    {member.expertise?.length ? (
                      <ul className="mt-7 flex flex-wrap gap-2.5">
                        {member.expertise.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-line px-4 py-2 label-sm text-bone/80"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <div className="mt-10 space-y-6 border-t border-line pt-10">
                      {member.bio.map((para, pi) => (
                        <p key={pi} className={`max-w-3xl leading-relaxed ${pi === 0 ? "text-[17px] text-bone" : "text-[14.5px] text-fog"}`}>
                          {para}
                        </p>
                      ))}
                    </div>

                    <a
                      href="/appointment"
                      className="group mt-10 inline-flex items-center gap-2 label-sm text-gold link-line w-fit"
                    >
                      Consult with {member.name.split(" ")[0]}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: team.map((m, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Person",
                name: m.name,
                jobTitle: m.role,
                worksFor: { "@type": "LegalService", name: "Juridico Consultancy & Partners" },
              },
            })),
          }),
        }}
      />

      <CtaBanner />
    </>
  );
}
