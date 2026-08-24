export const site = {
  name: "Juridico Consultancy & Partners",
  shortName: "Juridico",
  tagline: "Your Legal Partner",
  description:
    "A multifaceted law firm providing services in corporate, commercial and legal matters, dedicated to the highest quality of service to its clients.",
  url: "https://juridico.co.in",
  phoneDisplay: "+91 99582 59116",
  phoneHref: "+919958259116",
  email: "info@juridico.co.in",
  whatsapp: "https://wa.me/919958259116",
  hours: [
    { days: "Monday — Saturday", time: "9:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/JuridicoIndia/" },
    { label: "Twitter", href: "https://www.twitter.com/JuridicoIndia/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/JuridicoIndia/" },
  ],
  credit: { label: "Developed & Managed by BDA Technologies", href: "https://www.bdatechnologies.com" },
} as const;

export type NavLink = { label: string; href: string; mega?: boolean };

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Practice Areas", href: "/practice", mega: true },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];
