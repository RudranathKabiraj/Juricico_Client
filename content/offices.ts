export const offices = [
  {
    name: "Registered Office",
    lines: [
      "RZF1/337, Upper Ground Floor,",
      "Rudra Apartment, Street No. 3,",
      "Mahavir Enclave,",
      "New Delhi – 110045",
    ],
    tel: "+919958259116",
    tag: "NEW DELHI",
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
