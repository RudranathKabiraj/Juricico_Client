"use client";

import type { ServiceGroup } from "@/content/practices";
import { Reveal, RevealItem } from "@/components/system/Reveal";

function ServiceGroupBlock({ group, startIndex }: { group: ServiceGroup; startIndex: number }) {
  return (
    <div>
      <div className="flex items-baseline gap-4">
        <span className="label-sm text-gold">{group.title}</span>
        <span className="h-px flex-1 bg-line" aria-hidden />
        <span className="label-sm text-fog tabular-nums">{group.items.length} entries</span>
      </div>

      <Reveal>
        <ol className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {group.items.map((item, i) => (
            <RevealItem
              key={item}
              as="li"
              className="group border-b border-line py-4 transition-colors duration-300 hover:border-gold/50"
            >
              <span className="flex items-baseline gap-4">
                <span className="label-sm shrink-0 tabular-nums text-smoke transition-colors duration-300 group-hover:text-gold">
                  {String(startIndex + i).padStart(2, "0")}
                </span>
                <span className="text-[14.5px] leading-snug text-bone/85 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ivory">
                  {item}
                </span>
              </span>
            </RevealItem>
          ))}
        </ol>
      </Reveal>
    </div>
  );
}

export function ServiceIndex({
  groups,
  columnsNote,
}: {
  groups: ServiceGroup[];
  columnsNote?: string;
}) {
  const offsets = groups.map((_, i) =>
    groups.slice(0, i).reduce((acc, g) => acc + g.items.length, 0)
  );

  return (
    <section className="bg-coal">
      <div className="shell space-y-20 py-24 md:py-32">
        {columnsNote ? (
          <p className="max-w-xl border-l border-gold/60 pl-6 text-[13px] italic leading-relaxed text-fog">
            {columnsNote}
          </p>
        ) : null}
        {groups.map((group, i) => (
          <ServiceGroupBlock key={group.title} group={group} startIndex={offsets[i] + 1} />
        ))}
      </div>
    </section>
  );
}
