export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo?: string;
  bio: string[];
  expertise?: string[];
};

export const team: TeamMember[] = [
  {
    slug: "prafulla-rocky",
    name: "Prafulla Rocky",
    role: "Managing Partner",
    photo: "/team/prafulla-rocky-hd.jpg",
    bio: [
      "Mr. Prafulla Rocky is a practising lawyer and Managing Partner at Juridico Consultancy & Partners, with over 12 years of professional experience across Intellectual Property, Contract Management, Corporate & Commercial Advisory, Compliance, Dispute Resolution and Litigation. His practice combines legal expertise with a strong understanding of business and commercial requirements, enabling him to provide practical, strategic and result-oriented legal solutions.",
      "He is a qualified Law Graduate, enrolled with the Bar Council of Delhi, and associated with the Delhi High Court Bar Association. Over the course of his professional journey, Mr. Rocky has advised and represented individuals, entrepreneurs, startups, businesses and corporate organisations on a broad spectrum of legal and commercial matters.",
      "His areas of practice include Corporate & Commercial Law, Intellectual Property, Contract Management, Civil & Commercial Litigation, Debt Recovery, Consumer Disputes, Labour & Employment, Property Disputes, Family Litigation and Corporate Disputes. He has particular experience in IP portfolio management, trademark and copyright matters, commercial contracts, legal documentation, regulatory compliance, risk management and enforcement of contractual and intellectual-property rights.",
      "Mr. Rocky also has substantial experience in recovery proceedings and commercial disputes, assisting clients throughout the dispute lifecycle—from legal assessment, strategy and drafting to negotiations, mediation, arbitration and court proceedings. His approach focuses on understanding both the legal and commercial dimensions of a matter before determining the most effective course of action.",
      "As Managing Partner, Mr. Rocky plays an integral role in shaping the professional standards, legal strategy and client-service philosophy of Juridico Consultancy & Partners. He believes that effective legal practice requires more than an understanding of the law; it requires thorough preparation, commercial awareness, strategic thinking, attention to detail and timely execution.",
      "He places particular emphasis on proactive legal risk management, ensuring that potential issues are identified at an early stage and that appropriate legal and commercial safeguards are incorporated wherever possible. His meticulous approach to documentation, evidence and legal strategy enables clients to approach complex matters with greater clarity and confidence.",
      "Mr. Rocky is committed to continuous professional development, legal research and keeping abreast of evolving legal and regulatory developments. His professional philosophy is founded on delivering clear, commercially relevant and timely legal advice, while maintaining the highest standards of professional integrity and client service."
    ],
    expertise: [
      "Corporate & Commercial Law",
      "Intellectual Property",
      "Contract Management",
      "Civil & Commercial Litigation",
      "Debt Recovery",
      "Consumer Disputes",
      "Labour & Employment",
      "Property Disputes",
      "Family Litigation",
      "Corporate Disputes"
    ]
  },
  {
    slug: "prashum-lucky",
    name: "Prashum Lucky",
    role: "Partner",
    bio: []
  },
  {
    slug: "ravi-shankar-kumar",
    name: "Ravi Shankar Kumar",
    role: "Associate Partner",
    photo: "/team/ravi-shankar-hd.jpg",
    bio: [
      "Mr. Ravi is a fellow member of the Institute of Company Secretary of India (ICSI). Mr. Ravi has completed his MBA in Finance from Amity University and also completed his B.Com with accounts (Honors) from Patna University.",
      "He has more than 7 year of experience in the NBFC sector in the field of Secretarial, legal, Finance, Fund Raising, NBFC registration & its related matters, RBI Compliances, Business Development, ESOP, Capital Structuring, Society/Trust Registration, Developing Business Plan, Budgeting, Setting up business model for on-lending, Hand holding & capacity building.",
      "Mr. Ravi has worked with Satin Creditcare Network Limited, Shikhar Microfinance Private Limited and NHPC Limited."
    ],
    expertise: [
      "Company Secretarial",
      "NBFC Registration & RBI Compliances",
      "Fund Raising",
      "Capital Structuring",
      "ESOP",
      "Business Planning"
    ]
  },
  {
    slug: "ambesh-tiwari",
    name: "Ambesh Tiwari",
    role: "Technology Partner",
    photo: "/team/ambesh-tiwari-hd.jpg",
    bio: [
      "Ambesh Tiwari is an entrepreneurial marketer and a perfect mix of technology and management. He is currently running his own digital marketing agency.",
      "Mr. Ambesh holds a PGDBA in Marketing from Symbiosis University, Pune, and completed his B.Tech in Electronics and Telecommunication. He is an entrepreneurial marketer with a proven track record of running successful marketing campaigns and increasing market share for leading companies.",
      "With over 6+ years of experience devising and delivering complex marketing strategies for large brands as well as his own privately owned business venture, his expertise spans all channels of marketing including online, print, social media and more, which gives him a holistic approach and ensures he explores all avenues in the pursuit of attracting the target market for any organization."
    ],
    expertise: [
      "Digital Marketing",
      "Marketing Strategy",
      "Campaign Management",
      "Technology & Systems"
    ]
  }
];


