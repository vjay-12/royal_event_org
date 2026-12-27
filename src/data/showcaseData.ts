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
  phone: "+91 96777 78841",
  phoneHref: "tel:+919677778841",
  whatsapp: "+91 96777 78841",
  whatsappNumber: "919677778841",
  whatsappHref: "https://wa.me/919677778841",
  email: "royaleventorganizer@gmail.com",
  instagramUrl: "https://www.instagram.com/reo20_1/",
  googleBusinessUrl: "https://share.google/ZOTP1a3adtCnBD96M",
};

export const PROOF_STATS: ProofStat[] = [
  {
    value: 1000,
    suffix: "+",
    label: "Events",
  },
  {
    value: 500,
    suffix: "+",
    label: "Weddings and Muhurthams",
  },
  {
    value: 1,
    suffix: " Lakh+",
    label: "Happy Guests",
  },
];
