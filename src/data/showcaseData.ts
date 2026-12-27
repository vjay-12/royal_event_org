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
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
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
  googleMapsUrl:
    "https://maps.google.com/?q=Royal+Events+organizer+(REO),+Vellore",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0485920858778!2d79.1403666!3d12.968742500000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bad47cf851662ad%3A0xcad99f0ec4448a93!2sRoyal%20Events%20organizer%20(REO)!5e0!3m2!1sen!2sin!4v1798369245794!5m2!1sen!2sin",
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
