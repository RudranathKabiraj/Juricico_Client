import type { Metadata } from "next";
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
  // Preload the first team member portrait for LCP
  const firstPhoto = team.find((m) => m.photo)?.photo;

  return (
    <>
      {/* Preload LCP candidate: first visible team portrait */}
      {firstPhoto && (
        <link
          rel="preload"
          as="image"
          href={`/_next/image?url=${encodeURIComponent(firstPhoto)}&w=828&q=85`}
          imageSrcSet={`/_next/image?url=${encodeURIComponent(firstPhoto)}&w=640&q=85 640w, /_next/image?url=${encodeURIComponent(firstPhoto)}&w=828&q=85 828w, /_next/image?url=${encodeURIComponent(firstPhoto)}&w=1080&q=85 1080w`}
          imageSizes="(max-width: 640px) 90vw, (max-width: 1024px) 85vw, 420px"
          fetchPriority="high"
        />
      )}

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
                worksFor: {
                  "@type": "LegalService",
                  name: "Juridico Consultancy & Partners",
                },
              },
            })),
          }),
        }}
      />

      <CtaBanner />
    </>
  );
}
