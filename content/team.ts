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
    photo: "/team/prafulla-rocky.jpg",
    bio: [
      "Mr. Prafulla is a lawyer by profession. He has extensive experience of 6 years in IP Management, Contract Management and Corporate Consultancy. He is also expert in legal matters related to civil suits, family litigation, labour laws, recovery suits, consumer complaint and corporate litigation.",
      "Mr. Prafulla is a qualified Law Graduate and is an active member of the Bar Council of Delhi and Delhi High Court Bar Association. An avid networker, he has excellent rapport with regulators. He leverages his superb organizational ability for all delivery mandates at Juridico Consultancy & Partners.",
      "Since the inception of Juridico Consultancy & Partners, Mr. Prafulla has been playing a crucial role in defining new standards of intellectual property and legal services in India. He firmly believes that education and qualitative research play a key role in providing high standard services. In furtherance of this belief, he continuously engages himself in various national and international training programs, seminars and professional courses.",
      "Prafulla believes in delivering quality work to clients and on time — being aware of the value of both the content and the essence of time in legal proceedings and filings. His eye for detail ensures that even the minute issues are looked into, and as and when required, material is ready beforehand so that there are no surprise elements.",
    ],
    expertise: [
      "IP Management",
      "Contract Management",
      "Corporate Consultancy",
      "Civil Suits",
      "Family Litigation",
      "Labour Laws",
      "Recovery Suits",
      "Consumer Complaints",
      "Corporate Litigation",
    ],
  },
  {
    slug: "prashum-lucky",
    name: "Prashum Lucky",
    role: "Partner",
    bio: ["Prashum Lucky is an engineer by profession."],
  },
  {
    slug: "ravi-shankar-kumar",
    name: "Ravi Shankar Kumar",
    role: "Associate Partner",
    photo: "/team/ravi-shankar.png",
    bio: [
      "Mr. Ravi is a fellow member of the Institute of Company Secretaries of India (ICSI). Mr. Ravi has completed his MBA in Finance from Amity University and also completed his B.Com with Accounts (Honors) from Patna University.",
      "He has more than 7 years of experience in the NBFC sector in the field of secretarial, legal, finance, fund raising, NBFC registration and its related matters, RBI compliances, business development, ESOP, capital structuring, society/trust registration, developing business plans, budgeting, setting up business models for on-lending, hand-holding and capacity building.",
      "Mr. Ravi has worked with Satin Creditcare Network Limited, Shikhar Microfinance Private Limited and NHPC Limited.",
    ],
    expertise: [
      "Company Secretarial",
      "NBFC Registration & RBI Compliances",
      "Fund Raising",
      "Capital Structuring",
      "ESOP",
      "Business Planning",
    ],
  },
  {
    slug: "ambesh-tiwari",
    name: "Ambesh Tiwari",
    role: "Technology Partner",
    photo: "/team/ambesh-tiwari.png",
    bio: [
      "Ambesh Tiwari is an entrepreneurial marketer — a perfect mix of technology and management. He runs his own digital marketing agency.",
      "Ambesh holds a PGDBA in Marketing from Symbiosis University, Pune. Earlier, he did B.Tech in Electronics and Telecommunication. An entrepreneurial marketer with a proven track record in running marketing campaigns and increasing market share for leading companies.",
      "With over 6+ years of experience devising and delivering complex marketing strategies for large brands as well as his own privately owned business venture, his expertise spans all channels of marketing including online, print and social media — giving him a holistic approach that explores every avenue in the pursuit of reaching the target market.",
    ],
    expertise: ["Digital Strategy", "Technology", "Brand Growth", "Marketing"],
  },
];
