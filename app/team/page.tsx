import type { Metadata } from "next";
import { Fragment } from "react";
import { team } from "@/content/team";
import { FadeIn } from "@/components/system/Reveal";
import { Portrait } from "@/components/home/TeamStrip";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ArrowUpRight, Diamond } from "@/components/system/icons";
import { TeamHero } from "@/components/team/TeamHero";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The firm is managed by highly qualified, skilled and trained legal professionals — partners with experience across Indian and international environments.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <TeamHero teamMembers={team} />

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
