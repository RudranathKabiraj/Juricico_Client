import type { Metadata } from "next";
import { Fragment } from "react";
import { team } from "@/content/team";
import { TeamListInteractive } from "@/components/team/TeamListInteractive";
import { TeamHero } from "@/components/team/TeamHero";
import { CtaBanner } from "@/components/home/CtaBanner";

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

      <TeamListInteractive teamMembers={team} />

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
