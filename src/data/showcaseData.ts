export interface ContactDetails {
  address: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappNumber: string;
  whatsappHref: string;
  email: string;
  instagramUrl: string;
  googleBusinessUrl: string;
}

export interface ProofStat {
  value: number;
  suffix: string;
  label: string;
}

export const CONTACT_DETAILS: ContactDetails = {
  address: "Vellore, Tamil Nadu, India",
  phone: "+91 93617 24521",
  phoneHref: "tel:+919361724521",
  whatsapp: "+91 93617 24521",
  whatsappNumber: "919361724521",
  whatsappHref: "https://wa.me/919361724521",
  email: "royaleventorganizer@gmail.com",
  instagramUrl: "https://www.instagram.com/reo20_1/",
  googleBusinessUrl: "https://share.google/ZOTP1a3adtCnBD96M",
};

export const PROOF_STATS: ProofStat[] = [
  {
    value: 10,
    suffix: "+",
    label: "YEARS CRAFTING CELEBRATIONS IN VELLORE",
  },
  {
    value: 250,
    suffix: "+",
    label: "WEDDINGS & FAMILY MILESTONES DELIVERED",
  },
  {
    value: 400,
    suffix: "+",
    label: "GUEST MUHURTHAM FEASTS MANAGED",
  },
];
