export const offices = [
  {
    name: "Registered Office",
    lines: [
      "RZD-1A/5/25A, First Floor,",
      "Front Side, Street No 5,",
      "Mahavir Enclave,",
      "New Delhi – 110045",
    ],
    tel: "+919958259116",
    tag: "NEW DELHI",
    // Local image — loads instantly from Next.js public folder
    staticMapUrl: "/map-mahavir-enclave.webp",
    gmapsSearch: "https://www.google.com/maps/search/?api=1&query=RZD-1A%2F5%2F25A+Mahavir+Enclave+New+Delhi+110045",
  },
  {
    name: "Dwarka Court",
    lines: [
      "Chamber No. 645, Lawyers Block,",
      "District Court, Dwarka,",
      "New Delhi – 110077",
    ],
    tel: "+919958259116",
    tag: "DISTRICT COURT",
    // Local image — loads instantly from Next.js public folder
    staticMapUrl: "/map-dwarka-court.webp",
    gmapsSearch: "https://www.google.com/maps/search/?api=1&query=Dwarka+District+Court+Lawyers+Block+New+Delhi",
  },
  {
    name: "Saket Court",
    lines: [
      "Chamber No. 240, Lawyers Block,",
      "District Court, Saket,",
      "New Delhi – 110017",
    ],
    tel: "+919958259116",
    tag: "DISTRICT COURT",
    // Local image — loads instantly from Next.js public folder
    staticMapUrl: "/map-saket-court.webp",
    gmapsSearch: "https://www.google.com/maps/search/?api=1&query=Saket+District+Court+Lawyers+Block+New+Delhi",
  },
] as const;

export type City = { name: string; state: string; note?: string };

export const cities: City[] = [
  { name: "Delhi", state: "DL", note: "Registered Office · Dwarka Court · Saket Court" },
  { name: "Gurugram", state: "HR" },
  { name: "Noida", state: "UP" },
  { name: "Ghaziabad", state: "UP" },
  { name: "Mumbai", state: "MH" },
  { name: "Bangalore", state: "KA" },
  { name: "Pune", state: "MH" },
  { name: "Patna", state: "BR" },
];
