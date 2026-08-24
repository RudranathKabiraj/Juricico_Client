export type ServiceGroup = {
  title: string;
  items: string[];
};

export type Practice = {
  slug: string;
  index: string;
  title: string;
  short: string;
  menuDescription: string;
  intro: string[];
  groups: ServiceGroup[];
  motif: "lines" | "paths" | "network" | "grid";
};

export const practices: Practice[] = [
  {
    slug: "/litigation",
    index: "01",
    title: "Litigation",
    short: "Original and appellate side representation before judicial and quasi-judicial authorities.",
    menuDescription: "Commercial, civil, criminal and constitutional matters — ADR, arbitration and conciliation.",
    motif: "lines",
    intro: [
      "Juridico Consultancy & Partners has a dedicated team of litigation attorneys specializing in both original as well as appellate side for its valuable clients before judicial and quasi-judicial authorities, handling the following natures of cases:",
    ],
    groups: [
      {
        title: "Representation",
        items: [
          "Commercial Litigation",
          "Criminal Litigation",
          "Alternate Dispute Resolution",
          "Arbitration & Conciliation",
          "Consumer Litigation",
          "Property Litigation",
          "Family Litigation",
          "Labour & Employment Litigation",
          "Writ Petitions & Public Interest Litigation",
          "Banking",
          "Insolvency Suit",
          "Corporate Litigation",
          "Competition Litigation",
          "Complaint for Dishonour of Cheques.",
          "Civil Suits",
          "Eviction suits.",
          "Intellectual property litigation",
        ],
      },
      {
        title: "Litigation Drafting",
        items: [
          "Foreign Collaboration Agreement,",
          "Memorandum of Understanding,",
          "Agreement to sale & Purchase,",
          "Agreement with dealers Corporate Guarantee,",
          "Personal Guarantee Indemnity Bond,",
          "Surety Bond,",
          "lease deed,",
          "License Deed,",
          "Sale Deed,",
          "Will Deed,",
          "Partition Deed,",
          "Memorandum of family settlement,",
          "Settlement Deed,",
          "And all types of Agreement.",
        ],
      },
    ],
  },
  {
    slug: "/debt-recovery",
    index: "02",
    title: "Debt Recovery",
    short: "Recovery proceedings for banks, financial institutions and corporates — DRT, SARFAESI and OTS advisory.",
    menuDescription: "DRT proceedings, banking laws, SARFAESI 2002 enforcement and one-time-settlement advisory.",
    motif: "paths",
    intro: [
      "Juridico has, over a period of time, developed considerable expertise in the law relating to debt recovery by Banks,  Financials Institutions and Corporate as laid down in the Civil Procedure Code, Negotiable Instruments Act,  Banking Laws, Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act -2002 (SRFAESIA). Juridico has been handling recovery before the DRTs in Delhi NCR as well as appeal before the Debt Recovery Tribunal. Juridico is also advising clients (negating on their behalf) regarding one time settlement (OTS) with Banks and Financials Institutions.",
    ],
    groups: [
      {
        title: "Areas of Practice",
        items: [
          "Banks,",
          "Financials Institutions",
          "Corporate by Civil Procedure Code and Negotiable Instruments Act,",
          "Banking Laws,",
          "Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act -2002 (SRFAESIA)",
        ],
      },
    ],
  },
  {
    slug: "/intellectual-property",
    index: "03",
    title: "Intellectual Property",
    short: "Generation, planning, protection, commercialization and management of intellectual property.",
    menuDescription: "Trademarks, copyright, designs, licensing, software protection and IP due diligence.",
    motif: "network",
    intro: [
      "We offer Intellectual property management services covering Intellectual property Generation, Planning, Protection, commercialization and management. Our services are provided by a team of experts having business, legal & technological expertise. We blend knowledge, management and law for clients in managing their Intellectual property. We work closely with clients at various levels to understand their business processes.",
      "Start from Prior Art Search; Drafting, Precutting, Maintaining and Managing Copy Right, Trade Marks and other Intellectual property applications; Protecting all types of Intellectual property Rights including Trade Names, Trade Dress and trade secret etc., licensing and other agreements; represent clients in enforcement and infringement proceedings all over the Country as well as help clients in enforcing court orders in different parts of the Country.",
    ],
    groups: [
      {
        title: "IP Management Services",
        items: [
          "Trademark",
          "Copyright",
          "Designs",
          "Geographical Indications",
          "Commercial & Contractual Intellectual property",
          "Intellectual property Agreements & Licensing",
          "Software protection",
          "Protection of trade secrets",
          "Intellectual property analysis and due diligence",
          "Intellectual property Audit",
        ],
      },
    ],
  },
  {
    slug: "/compliance-management",
    index: "04",
    title: "Compliance Management",
    short: "Effective compliance management systems, approvals, permits, licenses and day-to-day compliances.",
    menuDescription: "Incorporation, licensing, GST registration and regulatory approvals across industries.",
    motif: "grid",
    intro: [
      "We assist our clients in attaining highest level of compliance through establishing effective compliance management system and provide solutions to their complex legal problems. We assist clients in obtaining various approvals, permits and licenses and day to day compliances.",
    ],
    groups: [
      {
        title: "Compliance Services",
        items: [
          "Registration of Company, LLP, Partnership Firm, Proprietorships Firm,",
          "Licensing & Approvals",
          "Shops and Establishment Act registration",
          "365 days opening permission-labour department",
          "ESIC Code",
          "Good and Service Tax (GST) Registration",
          "Trade license / non eatable license",
          "Health trade license",
          "Storage of inflammable items license",
          "FSSAI License",
          "Weights and measurement",
          "Permission / license for hoarding and display window or sky signs",
          "All Licenses for Hotels & Restaurants",
        ],
      },
    ],
  },
];

export const getPractice = (slug: string) => practices.find((p) => p.slug === slug)!;

export const practiceOptions = practices.map((p) => ({ value: p.title, label: p.title }));
