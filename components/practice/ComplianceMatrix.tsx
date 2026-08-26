"use client";

import { EyebrowRow } from "@/components/system/SectionHeading";
import { Reveal } from "@/components/system/Reveal";

const MATRIX: { stage: string; items: string[] }[] = [
  {
    stage: "Register",
    items: [
      "Registration of Company, LLP, Partnership Firm, Proprietorships Firm,",
    ],
  },
  {
    stage: "License",
    items: [
      "Shops and Establishment Act registration",
      "365 days opening permission-labour department",
      "Trade license / non eatable license",
      "Health trade license",
      "Storage of inflammable items license",
      "FSSAI License",
      "Weights and measurement",
      "Permission / license for hoarding and display window or sky signs",
      "All Licenses for Hotels & Restaurants",
    ],
  },
  {
    stage: "Approve",
    items: ["Licensing & Approvals", "ESIC Code"],
  },
  {
    stage: "Maintain",
    items: ["Good and Service Tax (GST) Registration", "Day-to-day statutory compliances"],
  },
];

export function ComplianceMatrix() {
  return (
    <div className="bg-transparent">
      <div className="shell pb-24 md:pb-32 pt-4 md:pt-8">
        <EyebrowRow left="The Compliance Matrix" right="Register · License · Approve · Maintain" />

        <Reveal className="mt-16 border-t border-line">
          {MATRIX.map((row, ri) => (
            <div
              key={row.stage}
              className="grid border-b border-line md:grid-cols-[220px_1fr]"
            >
              <div className="flex items-center gap-4 py-6 md:border-r md:border-line md:py-10 md:pr-8">
                <span className="label-sm tabular-nums text-gold">0{ri + 1}</span>
                <h3 className="display text-[clamp(1.5rem,2.6vw,2.1rem)] text-gold">{row.stage}</h3>
              </div>
              <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {row.items.map((item) => (
                  <li
                    key={item}
                    className="group flex items-baseline gap-3 border-t border-line/60 py-4 first:border-t-0 md:[&:not(:first-child)]:border-t md:first:border-t-0"
                  >
                    <span
                      aria-hidden
                      className="mt-[7px] h-[5px] w-[5px] shrink-0 rotate-45 bg-bronze transition-colors duration-300 group-hover:bg-gold"
                    />
                    <span className="text-[13.5px] leading-snug text-bone/80 transition-colors duration-300 group-hover:text-ivory">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <p className="mt-10 text-[12px] leading-relaxed text-smoke">
          Compliance requirements vary by industry, state and business activity. The matrix groups our services by the
          stage at which they are typically required.
        </p>
      </div>
    </div>
  );
}
