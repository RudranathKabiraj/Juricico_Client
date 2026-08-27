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
  return (
    <>
      {/*
       * Preload the hero background — this is the LCP image on both desktop and mobile.
       * We serve the optimised Next.js image URL directly so the browser's
       * preload scanner can start the fetch during HTML parsing, before JS hydrates.
       */}
      <link
        rel="preload"
        as="image"
        href="/_next/image?url=%2Fteam-hero-bg-new.jpg&w=1536&q=85"
        imageSrcSet="/_next/image?url=%2Fteam-hero-bg-new.jpg&w=640&q=85 640w, /_next/image?url=%2Fteam-hero-bg-new.jpg&w=1080&q=85 1080w, /_next/image?url=%2Fteam-hero-bg-new.jpg&w=1536&q=85 1536w"
        imageSizes="100vw"
        fetchPriority="high"
      />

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
