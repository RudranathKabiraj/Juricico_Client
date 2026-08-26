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
    slug: "/corporate-commercial",
    index: "01",
    title: "Corporate & Commercial Law",
    short: "Advising businesses at every stage of their lifecycle, from incorporation to governance and exit.",
    menuDescription: "Incorporation, governance, mergers, restructuring, due diligence and compliance support.",
    motif: "lines",
    intro: [
      "We advise businesses at every stage of their lifecycle, from incorporation and business structuring to corporate governance, commercial transactions, restructuring and exit. We assist clients in identifying legal risks at the planning stage and developing appropriate legal and contractual structures to protect their business interests."
    ],
    groups: [
      {
        title: "Corporate Services",
        items: [
          "Incorporation and structuring of Companies, LLPs, Partnership Firms and Proprietorships",
          "Corporate restructuring and reorganisation",
          "Corporate governance and advisory",
          "Shareholders' and founders' arrangements",
          "Share subscription and share transfer documentation",
          "Joint ventures and strategic alliances",
          "Mergers, acquisitions and corporate restructuring",
          "Corporate due diligence",
          "Legal audits and risk assessment",
          "Board and shareholder matters",
          "Drafting and review of corporate resolutions",
          "Secretarial and statutory compliance support",
          "Related-party transaction advisory",
          "Corporate policies and governance frameworks",
          "Business transfer and succession planning",
          "Exit and closure advisory",
          "General corporate legal advisory"
        ]
      }
    ]
  },
  {
    slug: "/commercial-contracts",
    index: "02",
    title: "Commercial Contracts & Agreements",
    short: "Drafting, reviewing and negotiating agreements to minimise legal and commercial risk.",
    menuDescription: "Master service agreements, vendor contracts, NDA, licensing and joint ventures.",
    motif: "paths",
    intro: [
      "Contracts are at the heart of every commercial relationship. Juridico assists clients in drafting, reviewing, negotiating and managing agreements to minimise commercial and legal exposure. Our objective is not merely to draft contracts, but to ensure that contractual arrangements clearly define rights, obligations, liabilities, remedies, risk allocation and exit mechanisms."
    ],
    groups: [
      {
        title: "Contracting Services",
        items: [
          "Master Service Agreements",
          "Service Level Agreements",
          "Vendor and supplier agreements",
          "Customer agreements",
          "Distribution and dealership agreements",
          "Franchise agreements",
          "Agency agreements",
          "Consultancy agreements",
          "Employment and appointment agreements",
          "Non-Disclosure Agreements",
          "Non-Compete and confidentiality arrangements",
          "Technology and software agreements",
          "Licensing agreements",
          "Lease and leave & licence agreements",
          "Memoranda of Understanding",
          "Joint Venture Agreements",
          "Shareholders' Agreements",
          "Share Purchase Agreements",
          "Business Transfer Agreements",
          "Indemnity and guarantee documentation",
          "Terms & Conditions",
          "Website and platform agreements",
          "E-commerce agreements",
          "Commercial correspondence and legal documentation"
        ]
      }
    ]
  },
  {
    slug: "/litigation",
    index: "03",
    title: "Litigation & Dispute Resolution",
    short: "Representation before courts and tribunals in civil, commercial and criminal matters.",
    menuDescription: "Commercial litigation, property and contractual disputes, recovery and consumer matters.",
    motif: "network",
    intro: [
      "Juridico has a dedicated litigation practice providing representation and strategic legal support in civil, commercial and other contentious matters before courts, tribunals and quasi-judicial authorities. We focus on developing litigation strategies that are aligned with the client's commercial objectives, including assessment of the merits, risks, costs, timelines and possible settlement opportunities."
    ],
    groups: [
      {
        title: "Litigation Services",
        items: [
          "Commercial Litigation",
          "Civil Litigation",
          "Criminal Litigation",
          "Property Litigation",
          "Recovery Litigation",
          "Contractual disputes",
          "Corporate disputes",
          "Consumer disputes",
          "Family disputes",
          "Labour and employment disputes",
          "Banking and financial disputes",
          "Cheque dishonour matters",
          "Regulatory and statutory proceedings",
          "Injunction proceedings",
          "Appeals and revisions",
          "Writ proceedings",
          "Execution proceedings",
          "Interim applications",
          "Legal notices and responses",
          "Representation before judicial and quasi-judicial authorities"
        ]
      }
    ]
  },
  {
    slug: "/arbitration-mediation",
    index: "04",
    title: "Arbitration, Mediation & Alternative Dispute Resolution",
    short: "Resolving disputes through domestic and institutional arbitration, mediation and negotiation.",
    menuDescription: "Domestic and institutional arbitration, mediation, conciliation and pre-litigation settlement.",
    motif: "grid",
    intro: [
      "Juridico provides strategic assistance in resolving disputes through alternative dispute-resolution mechanisms, with an emphasis on efficient and commercially sensible outcomes. Where appropriate, we assist clients in evaluating whether litigation, arbitration, mediation or negotiated settlement is the most effective route for resolving a dispute."
    ],
    groups: [
      {
        title: "Alternative Dispute Resolution Services",
        items: [
          "Domestic Arbitration",
          "Institutional Arbitration",
          "International Arbitration support",
          "Arbitration notices",
          "Drafting of Statements of Claim and Defence",
          "Counterclaims",
          "Interim relief proceedings",
          "Applications under the Arbitration and Conciliation Act",
          "Appointment of arbitrators",
          "Arbitration strategy and representation",
          "Mediation",
          "Conciliation",
          "Negotiation and settlement",
          "Pre-litigation dispute resolution",
          "Enforcement of arbitral awards",
          "Challenges to arbitral awards",
          "Dispute-resolution clause drafting"
        ]
      }
    ]
  },
  {
    slug: "/debt-recovery",
    index: "05",
    title: "Debt Recovery & Financial Disputes",
    short: "Recovery of outstanding dues and enforcement of contractual and security rights.",
    menuDescription: "Commercial recovery, SARFAESI proceedings, DRT litigation and debt settlement.",
    motif: "lines",
    intro: [
      "Juridico has substantial experience in advising banks, financial institutions, NBFCs, corporates and businesses in relation to recovery of outstanding dues and enforcement of contractual and security rights. We adopt a structured recovery strategy combining legal notices, negotiations, mediation, arbitration, civil proceedings and appropriate statutory remedies, depending upon the facts and contractual framework."
    ],
    groups: [
      {
        title: "Recovery & Financial Services",
        items: [
          "Recovery of outstanding commercial dues",
          "Recovery of service charges",
          "Recovery of contractual payments",
          "Recovery of loans and financial facilities",
          "Cheque dishonour proceedings",
          "Proceedings under the Negotiable Instruments Act",
          "Debt Recovery Tribunal matters",
          "Appeals before appropriate tribunals",
          "Security enforcement advisory",
          "SARFAESI-related advisory and proceedings",
          "Recovery notices and demand notices",
          "Negotiation and settlement of outstanding dues",
          "Mediation and settlement proceedings",
          "Execution of decrees and orders",
          "Recovery of contractual damages",
          "Recovery of equipment and assets",
          "Enforcement of guarantees and indemnities",
          "Legal strategy for recovery portfolios",
          "Litigation management for institutional creditors"
        ]
      }
    ]
  },
  {
    slug: "/compliance-management",
    index: "06",
    title: "Compliance Management & Regulatory Advisory",
    short: "Establishing effective compliance systems and managing regulatory obligations.",
    menuDescription: "Statutory compliances, regulatory audits, licences, registrations and policies.",
    motif: "paths",
    intro: [
      "Businesses operate within a complex regulatory environment. Juridico assists clients in establishing effective compliance systems and managing their ongoing legal and regulatory obligations. We help clients move from a reactive approach to compliance towards a structured, preventive and risk-based compliance framework."
    ],
    groups: [
      {
        title: "Compliance & Regulatory Services",
        items: [
          "Corporate and statutory compliance",
          "Regulatory compliance audits",
          "Legal compliance reviews",
          "Compliance management systems",
          "Compliance calendars",
          "Regulatory filings and documentation",
          "Government approvals and permissions",
          "Licences and registrations",
          "Shops & Establishments registration",
          "Labour-related registrations and permissions",
          "365-day opening permissions",
          "Business and establishment registrations",
          "Regulatory liaison and representation",
          "Legal risk assessment",
          "Compliance gap analysis",
          "Policy development",
          "Internal compliance protocols",
          "Contractual compliance review",
          "Ongoing compliance advisory",
          "Regulatory notices and responses"
        ]
      }
    ]
  },
  {
    slug: "/intellectual-property",
    index: "07",
    title: "Intellectual Property Rights",
    short: "Protecting, managing, commercialising and enforcing intellectual property assets.",
    menuDescription: "Trademarks, copyright, designs, licensing, patents and online brand protection.",
    motif: "network",
    intro: [
      "Intellectual property is an important business asset. Juridico assists clients in protecting, managing, commercialising and enforcing their intellectual property rights. Our approach covers the entire IP lifecycle—from creation and identification to protection, commercialisation, enforcement and portfolio management."
    ],
    groups: [
      {
        title: "Intellectual Property Services",
        items: [
          "Trademark search and clearance",
          "Trademark applications and registration",
          "Trademark prosecution",
          "Trademark objections and oppositions",
          "Trademark renewals",
          "Trademark assignment and licensing",
          "Copyright registration",
          "Copyright advisory and protection",
          "Copyright licensing",
          "Design registration",
          "Patent-related advisory",
          "Prior-art searches",
          "IP due diligence",
          "IP portfolio management",
          "IP commercialisation",
          "IP licensing and assignment",
          "Intellectual Property Agreements",
          "Infringement analysis",
          "Cease-and-desist notices",
          "IP dispute resolution",
          "Online brand protection",
          "Domain-name disputes",
          "Brand and content protection"
        ]
      }
    ]
  },
  {
    slug: "/employment-labour",
    index: "08",
    title: "Employment & Labour Laws",
    short: "Advising on employment agreements, workplace policies and labour compliance.",
    menuDescription: "Employment contracts, HR policies, employee separation, labour disputes and POSH compliance.",
    motif: "grid",
    intro: [
      "Juridico advises employers on legal and regulatory issues arising from the employment relationship and assists organisations in developing legally compliant employment practices. We assist employers in balancing operational requirements with statutory obligations and sound employment practices."
    ],
    groups: [
      {
        title: "Employment & Labour Services",
        items: [
          "Employment agreements",
          "Appointment letters",
          "Consultancy and retainership agreements",
          "HR policies",
          "Employee handbooks",
          "Workplace policies",
          "Confidentiality and intellectual property clauses",
          "Disciplinary proceedings",
          "Domestic enquiries",
          "Employee termination advisory",
          "Resignation and separation matters",
          "Retrenchment and restructuring advisory",
          "Labour disputes",
          "Employee misconduct matters",
          "POSH-related advisory and compliance",
          "Labour law compliance",
          "Shops & Establishments compliance",
          "Statutory registrations",
          "Employment documentation",
          "HR legal audits",
          "Employee grievance mechanisms"
        ]
      }
    ]
  },
  {
    slug: "/real-estate-property",
    index: "09",
    title: "Real Estate & Property Laws",
    short: "Legal due diligence, title verification and documentation for property transactions.",
    menuDescription: "Property due diligence, sale deeds, lease agreements, construction contracts and litigation.",
    motif: "lines",
    intro: [
      "Real estate transactions involve substantial financial commitments and require careful legal due diligence and documentation. We help clients identify title, documentation, regulatory and transaction risks before entering into property transactions."
    ],
    groups: [
      {
        title: "Real Estate & Property Services",
        items: [
          "Property due diligence",
          "Title verification",
          "Title search and investigation",
          "Property documentation",
          "Sale and purchase transactions",
          "Sale deeds",
          "Lease deeds",
          "Leave and licence agreements",
          "Development agreements",
          "Joint development arrangements",
          "Collaboration agreements",
          "Construction agreements",
          "Property-related due diligence",
          "Land acquisition advisory",
          "Property disputes",
          "Landlord and tenant disputes",
          "Rent and lease disputes",
          "Property documentation review",
          "Registration and stamp-duty advisory",
          "Real estate litigation",
          "Property-related regulatory approvals"
        ]
      }
    ]
  },
  {
    slug: "/banking-finance",
    index: "10",
    title: "Banking & Financial Laws",
    short: "Assisting in financial transactions, loan documentation, lending and security.",
    menuDescription: "Loan and security documentation, debt restructuring, DRT, and banking disputes.",
    motif: "paths",
    intro: [
      "Juridico provides legal assistance to banks, NBFCs, financial institutions, businesses and borrowers in matters relating to financial transactions, lending, security and recovery."
    ],
    groups: [
      {
        title: "Banking & Financial Services",
        items: [
          "Loan documentation",
          "Financing arrangements",
          "Security documentation",
          "Mortgage documentation",
          "Hypothecation and pledge documentation",
          "Guarantees and indemnities",
          "Banking documentation",
          "Financial restructuring",
          "Debt restructuring",
          "Recovery proceedings",
          "SARFAESI-related matters",
          "DRT proceedings",
          "Negotiable Instruments Act matters",
          "Banking disputes",
          "Financial fraud-related legal advisory",
          "Regulatory compliance",
          "NBFC-related legal advisory",
          "Documentation and due diligence",
          "Enforcement of security interests"
        ]
      }
    ]
  },
  {
    slug: "/insolvency-bankruptcy",
    index: "11",
    title: "Insolvency & Bankruptcy",
    short: "Advising on corporate insolvency, claims and representation before NCLT.",
    menuDescription: "Insolvency advisory, NCLT representation, creditor claims and resolution plans.",
    motif: "network",
    intro: [
      "Juridico advises creditors, companies, financial institutions and stakeholders on matters arising under the insolvency and bankruptcy framework. We assist clients in evaluating insolvency proceedings as well as alternative recovery and restructuring strategies."
    ],
    groups: [
      {
        title: "Insolvency & Bankruptcy Services",
        items: [
          "Insolvency advisory",
          "Corporate insolvency matters",
          "Creditor representation",
          "Operational creditor claims",
          "Financial creditor claims",
          "Recovery strategy",
          "Insolvency proceedings",
          "Representation before NCLT",
          "Representation before NCLAT",
          "Resolution process advisory",
          "Claim filing and verification",
          "Resolution plan advisory",
          "Liquidation-related matters",
          "Avoidance transaction advisory",
          "Settlement and restructuring",
          "Insolvency-related litigation"
        ]
      }
    ]
  },
  {
    slug: "/technology-cyber-data-protection",
    index: "12",
    title: "Technology, Cyber & Data Protection Laws",
    short: "Addressing data protection, cybersecurity, SaaS and IT contracts.",
    menuDescription: "Technology contracts, privacy policies, data protection, SaaS and cyber incident advisory.",
    motif: "grid",
    intro: [
      "The increasing dependence on digital platforms and technology creates new legal and regulatory risks for businesses. We help technology-driven businesses build legal frameworks that address contractual, data, IP, cybersecurity and regulatory risks."
    ],
    groups: [
      {
        title: "Technology & Cyber Services",
        items: [
          "Technology contracts",
          "Software licensing agreements",
          "SaaS agreements",
          "IT service agreements",
          "Technology vendor agreements",
          "Website Terms & Conditions",
          "Privacy Policies",
          "Data protection documentation",
          "Data processing agreements",
          "Cyber incident advisory",
          "Cyber fraud-related legal assistance",
          "Digital evidence advisory",
          "Electronic transactions",
          "E-commerce legal advisory",
          "Technology-related disputes",
          "Intellectual Property protection for technology",
          "IT and digital compliance"
        ]
      }
    ]
  },
  {
    slug: "/consumer-laws",
    index: "13",
    title: "Consumer Laws & Product Liability",
    short: "Representing clients in consumer complaints, liability and deficiency claims.",
    menuDescription: "Consumer complaints, product liability, e-commerce compliance and consumer litigation.",
    motif: "lines",
    intro: [
      "Juridico represents businesses and individuals in consumer-related disputes and advises businesses on consumer protection requirements."
    ],
    groups: [
      {
        title: "Consumer Law Services",
        items: [
          "Consumer complaints",
          "Defence of consumer proceedings",
          "Product liability matters",
          "Service deficiency claims",
          "Unfair trade practice matters",
          "Consumer contracts",
          "Terms & Conditions",
          "E-commerce compliance",
          "Product documentation",
          "Customer dispute management",
          "Consumer notices and replies",
          "Settlement and mediation",
          "Consumer litigation"
        ]
      }
    ]
  },
  {
    slug: "/regulatory-licensing",
    index: "14",
    title: "Regulatory & Licensing",
    short: "Obtaining business registrations, licences and regulatory approvals.",
    menuDescription: "Business licences, permits, government approvals and regulatory representations.",
    motif: "paths",
    intro: [
      "Businesses often require multiple registrations, licences, permissions and regulatory approvals. Juridico provides end-to-end assistance in identifying and obtaining applicable approvals."
    ],
    groups: [
      {
        title: "Regulatory & Licensing Services",
        items: [
          "Business registrations",
          "Regulatory registrations",
          "Licences and permits",
          "Government approvals",
          "Departmental representations",
          "Regulatory correspondence",
          "Renewal of licences",
          "Compliance documentation",
          "Regulatory audits",
          "Regulatory notices",
          "Responses to governmental authorities",
          "Liaison and coordination",
          "Industry-specific regulatory advisory"
        ]
      }
    ]
  },
  {
    slug: "/corporate-due-diligence",
    index: "15",
    title: "Corporate Due Diligence & Legal Audits",
    short: "Identifying liabilities and compliance gaps before commercial decisions.",
    menuDescription: "Due diligence for contracts, litigation, property, IP, and legal audit reports.",
    motif: "network",
    intro: [
      "Legal due diligence helps businesses understand their legal position and identify potential liabilities before making important commercial decisions. Our due diligence process is designed to provide management with a clear understanding of existing liabilities, potential risks and corrective measures."
    ],
    groups: [
      {
        title: "Due Diligence & Audit Services",
        items: [
          "Corporate due diligence",
          "Contract due diligence",
          "Litigation due diligence",
          "Property due diligence",
          "IP due diligence",
          "Regulatory due diligence",
          "Employment due diligence",
          "Compliance audits",
          "Vendor due diligence",
          "Transaction due diligence",
          "Legal risk identification",
          "Compliance gap analysis",
          "Legal audit reports"
        ]
      }
    ]
  },
  {
    slug: "/legal-notices-pre-litigation",
    index: "16",
    title: "Legal Notices & Pre-Litigation Advisory",
    short: "Evaluating disputes and issuing demand, recovery or cease-and-desist notices.",
    menuDescription: "Legal notices, demand letters, cease-and-desist, and pre-litigation negotiations.",
    motif: "grid",
    intro: [
      "Effective legal action often begins before proceedings are initiated. Juridico assists clients in evaluating disputes and taking appropriate pre-litigation measures. Our objective is to resolve disputes efficiently wherever possible while preserving the client's right to pursue appropriate legal remedies."
    ],
    groups: [
      {
        title: "Notices & Pre-Litigation Services",
        items: [
          "Legal notices",
          "Demand notices",
          "Recovery notices",
          "Contractual breach notices",
          "Termination notices",
          "Cease-and-desist notices",
          "Notices relating to intellectual property infringement",
          "Reply to legal notices",
          "Pre-litigation negotiations",
          "Settlement proposals",
          "Mediation",
          "Dispute assessment",
          "Litigation strategy"
        ]
      }
    ]
  },
  {
    slug: "/government-regulatory-representation",
    index: "17",
    title: "Government & Regulatory Representation",
    short: "Liaison and representations before government departments and authorities.",
    menuDescription: "Departmental representations, submissions, inspections, and regulatory licensing.",
    motif: "lines",
    intro: [
      "Juridico assists clients in dealing with governmental departments, statutory authorities and regulatory bodies."
    ],
    groups: [
      {
        title: "Representation Services",
        items: [
          "Representations before government authorities",
          "Regulatory correspondence",
          "Applications and submissions",
          "Replies to notices",
          "Licensing and approval matters",
          "Departmental proceedings",
          "Regulatory inspections",
          "Compliance-related representations",
          "Liaison support",
          "Government authority negotiations",
          "Appeals and statutory remedies"
        ]
      }
    ]
  },
  {
    slug: "/family-personal-laws",
    index: "18",
    title: "Family & Personal Laws",
    short: "Matrimonial disputes, wills, probate, inheritance and family settlements.",
    menuDescription: "Matrimonial and family disputes, wills, probate and matrimonial agreements.",
    motif: "paths",
    intro: [
      "Juridico also provides legal assistance in personal and family-related matters with sensitivity, confidentiality and a solution-oriented approach."
    ],
    groups: [
      {
        title: "Family & Personal Law Services",
        items: [
          "Matrimonial disputes",
          "Divorce proceedings",
          "Maintenance matters",
          "Child custody and guardianship",
          "Domestic disputes",
          "Property disputes among family members",
          "Succession and inheritance matters",
          "Wills and testamentary documentation",
          "Probate and related proceedings",
          "Family settlements",
          "Matrimonial agreements",
          "Mediation and negotiated settlements"
        ]
      }
    ]
  },
  {
    slug: "/criminal-law",
    index: "19",
    title: "Criminal Law",
    short: "Defense, bail, appeals and representation in white-collar and general crime.",
    menuDescription: "Criminal defense, bail, white-collar crime and corporate criminal liability.",
    motif: "network",
    intro: [
      "Juridico provides legal assistance in criminal matters, including representation, advisory and defence at appropriate stages of proceedings."
    ],
    groups: [
      {
        title: "Criminal Law Services",
        items: [
          "Criminal complaints",
          "Criminal defence",
          "Bail matters",
          "Anticipatory bail",
          "Regular bail",
          "Criminal appeals",
          "Quashing proceedings",
          "White-collar crime advisory",
          "Fraud-related matters",
          "Cheque dishonour matters",
          "Corporate criminal liability",
          "Police complaints and representations",
          "Criminal litigation"
        ]
      }
    ]
  },
  {
    slug: "/advisory-general-legal",
    index: "20",
    title: "Advisory & General Legal Services",
    short: "Continuous legal support, risk assessment and retainer-based advisory.",
    menuDescription: "Legal opinions, retainer services, contract review and risk assessment.",
    motif: "grid",
    intro: [
      "Juridico acts as an extended legal resource for businesses and individuals requiring continuous legal assistance."
    ],
    groups: [
      {
        title: "General Advisory Services",
        items: [
          "Legal opinions",
          "Contract review",
          "Legal risk assessment",
          "Regulatory interpretation",
          "Business structuring advice",
          "Transaction advisory",
          "Legal correspondence",
          "Documentation",
          "Compliance advisory",
          "Litigation strategy",
          "Management advisory",
          "Legal audits",
          "Retainer-based legal services",
          "Outsourced legal department support"
        ]
      }
    ]
  }
];

export const getPractice = (slug: string) => practices.find((p) => p.slug === slug || p.slug === `/${slug}`)!;

export const practiceOptions = practices.map((p) => ({ value: p.title, label: p.title }));
