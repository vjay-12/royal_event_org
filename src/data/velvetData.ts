export interface HeroSlide {
  num: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  imageClass?: string;
}

export interface AccordionPillar {
  num: string;
  guideNum: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  imageClass?: string;
  swatchClass: string;
  accentTextClass: string;
}

export interface FeaturedCelebration {
  id: string;
  badge: string;
  title: string;
  location: string;
  guests: string;
  year: string;
  description: string;
  src: string;
  alt: string;
  imageClass?: string;
}

export interface ProcessStage {
  step: string;
  timing: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageClass?: string;
}

export interface TestimonialWithPortrait {
  quote: string;
  family: string;
  occasion: string;
  location: string;
  portraitSrc: string;
  portraitAlt: string;
  portraitClass?: string;
  avatarSrc: string;
}

export interface PricingTier {
  name: string;
  priceLabel: string;
  subtitle: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    num: "01",
    title: "Muhurthams & Weddings",
    description:
      "Dawn Manavarai architecture, peach-chiffon fairy light corridors, and calm ritual flow handled as one.",
    src: "/images/Entrance.webp",
    alt: "Warm peach-draped wedding entrance corridor with fairy lights, brass chandeliers, ornate urns, and red carpet",
    imageClass: "-rotate-[1.2deg] scale-[1.06] object-cover object-center",
  },
  {
    num: "02",
    title: "Grand Receptions",
    description:
      "Sculptural LED lotus stages, dramatic drapes, balanced acoustics, and stage portraits built to linger.",
    src: "/images/wed/wed1.webp",
    alt: "Royal violet draped reception stage with illuminated LED lotus wings and pink florals",
    imageClass: "scale-[1.06] object-cover object-center",
  },
  {
    num: "03",
    title: "400-Guest Virundhu",
    description:
      "Temple-arch floral mandaps paired with 200-guest morning tiffin and 400-guest grand evening dinners.",
    src: "/images/muhurtham.jpg",
    alt: "Traditional temple-arch floral Muhurtham mandapam with fresh marigold and jasmine canopy",
    imageClass: "object-cover object-center",
  },
  {
    num: "04",
    title: "Milestones & Birthdays",
    description:
      "Custom butterfly gardens, illuminated marquee lettering, organic balloon arches, and effortless hosting.",
    src: "/images/bd/bd3.jpg",
    alt: "Custom first birthday butterfly garden backdrop with marquee letters and milestone portrait easel",
    imageClass: "object-cover object-center",
  },
];

export const INLINE_STATEMENT_PHOTOS = [
  {
    src: "/images/Entrance.webp",
    alt: "Illuminated peach drapery entrance walkway",
  },
  {
    src: "/images/bd/bd3.jpg",
    alt: "Butterfly garden first birthday stage",
  },
  {
    src: "/images/muhurtham.jpg",
    alt: "Marigold and jasmine Muhurtham mandap",
  },
  {
    src: "/images/wed/wed1.webp",
    alt: "Royal violet grand reception stage",
  },
];

export const MARQUEE_SERVICES = [
  { time: "10 months out", label: "Venue scouting" },
  { time: "6 months out", label: "Vendor contracts" },
  { time: "3 months out", label: "Stage & Menu" },
  { time: "Wedding day", label: "Run of show" },
];

export const ACCORDION_PILLARS: AccordionPillar[] = [
  {
    num: "01",
    guideNum: "01",
    title: "Weddings & Muhurthams",
    summary:
      "Dawn temple-arch mandaps, twin Vaazhai Maram welcomes, Mangala Vathiyam, and effortless ritual timing.",
    image: "/images/muhurtham.jpg",
    alt: "Temple-arch floral Muhurtham mandapam with fresh marigold and jasmine",
    imageClass: "object-cover object-center",
    swatchClass: "bg-[#ECE4DA]",
    accentTextClass: "text-[#14100E]",
  },
  {
    num: "02",
    guideNum: "02",
    title: "Private celebrations",
    summary:
      "Birthdays, first-year milestones, and family gatherings with marquee lettering, organic balloons, and full hospitality.",
    image: "/images/bd/bd3.jpg",
    alt: "Krithvika Butterfly Garden first birthday stage with marquee letters",
    imageClass: "object-cover object-center",
    swatchClass: "bg-[#DFD6CB]",
    accentTextClass: "text-[#14100E]",
  },
  {
    num: "03",
    guideNum: "03",
    title: "Grand receptions & galas",
    summary:
      "Sculptural lotus wings, chandelier walkways, velvet seating, DJ lighting, and evening dinner service for 400+ guests.",
    image: "/images/wed/wed1.webp",
    alt: "Royal violet draped reception stage with LED lotus wings",
    imageClass: "scale-[1.06] object-cover object-center",
    swatchClass: "bg-[#221D1A]",
    accentTextClass: "text-[#F5EFE8]",
  },
  {
    num: "04",
    guideNum: "04",
    title: "Feast & hospitality",
    summary:
      "200-guest morning Muhurtham tiffin, 20+ item grand reception spreads, 5 live stalls, and uniformed pandhi ushers.",
    image:
      "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    alt: "Chenda Melam traditional welcome and celebratory gathering",
    imageClass: "object-cover object-[50%_28%]",
    swatchClass: "bg-[#5D5258]",
    accentTextClass: "text-[#F5EFE8]",
  },
  {
    num: "05",
    guideNum: "05",
    title: "Destination weddings",
    summary:
      "Self-contained stage, floral, and logistics crews serving Katpadi, Ranipet, Kanchipuram, Yelagiri, and across Tamil Nadu.",
    image: "/images/royal/wed/wed6.jpg",
    alt: "Sculptural ivory lotus canopy reception stage",
    imageClass: "object-cover object-center",
    swatchClass: "bg-[#181412]",
    accentTextClass: "text-[#F5EFE8]",
  },
];

export const FEATURED_CELEBRATIONS: FeaturedCelebration[] = [
  {
    id: "ar-muhurtham-entrance",
    badge: "Wedding",
    title: "A lantern-warm entrance corridor in Vellore",
    location: "Vellore, Tamil Nadu",
    guests: "400 guests",
    year: "2025",
    description:
      "A pleated peach-chiffon welcome walk studded with warm fairy lights, tiered brass chandeliers, ornate urns, and patterned red carpet.",
    src: "/images/Entrance.webp",
    alt: "Grand draped peach wedding corridor with fairy lights and chandeliers",
    imageClass: "-rotate-[1.2deg] scale-[1.06] object-cover object-center",
  },
  {
    id: "hl-birthday-1",
    badge: "Private celebration",
    title: "Krithvika first birthday butterfly garden",
    location: "Vellore, Tamil Nadu",
    guests: "220 guests",
    year: "2025",
    description:
      "A twilight lawn and hall transformation with custom lilac-blush arches, marquee letters, milestone portrait easel, and dessert plinths.",
    src: "/images/bd/bd3.jpg",
    alt: "Butterfly garden first birthday stage with marquee name letters",
    imageClass: "object-cover object-center",
  },
  {
    id: "hl-muhurtham-1",
    badge: "Wedding",
    title: "Dawn jasmine & marigold temple mandapam",
    location: "Katpadi, Vellore",
    guests: "350 guests",
    year: "2024",
    description:
      "Overnight floral Manavarai finished before 4:30 AM, paired with twin Vaazhai Maram arches, Mangala Vathiyam, and dawn tiffin.",
    src: "/images/muhurtham.jpg",
    alt: "Temple-arch floral Muhurtham mandapam with fresh garlands and golden glow",
    imageClass: "object-cover object-center",
  },
  {
    id: "hl-reception-1",
    badge: "Reception",
    title: "Royal violet & LED lotus wing gala",
    location: "Vellore, Tamil Nadu",
    guests: "400 guests",
    year: "2025",
    description:
      "Rich aubergine drapery, luminous wing panels, plush couple sofa, five live foyer refreshment counters, and a 20+ item dinner.",
    src: "/images/wed/wed1.webp",
    alt: "Royal violet reception stage with LED lotus wings and pink florals",
    imageClass: "scale-[1.06] object-cover object-center",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    timing: "Week 1",
    title: "First conversation",
    description:
      "A relaxed hour about your Muhurtham date, guest count, preferred mandapam, and the feeling you want the celebration to hold.",
    image: "/images/Entrance.webp",
    alt: "Illuminated Kalyana Mandapam entrance hallway",
    imageClass: "-rotate-[1.2deg] scale-[1.08] object-cover object-center",
  },
  {
    step: "02",
    timing: "Week 2",
    title: "Concept and mood",
    description:
      "We return with a visual blueprint for the celebration: floral palettes, mandap sketches, music cues, and first venue lookbooks.",
    image:
      "/images/royal/wed/625572065_17875339446498426_6905909445561280079_n.webp",
    alt: "Ivory chrysanthemum and gold Muhurtham stage setup",
    imageClass: "object-cover object-center",
  },
  {
    step: "03",
    timing: "Months 1 to 6",
    title: "Planning and suppliers",
    description:
      "Contracts, 20+ item menu tastings, timelines, and guest transit logistics tracked by one planner who knows every detail.",
    image:
      "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    alt: "Live Chenda Melam procession and stage coordination",
    imageClass: "object-cover object-[50%_28%]",
  },
  {
    step: "04",
    timing: "Final week",
    title: "Rehearsal and run of show",
    description:
      "A minute-by-minute schedule, a full hall walk-through, and every florist, priest runner, and musician briefed on their cue.",
    image: "/images/wed/wed5.jpg",
    alt: "Pastel architectural draped stage rehearsal",
    imageClass: "object-cover object-center",
  },
  {
    step: "05",
    timing: "Day of",
    title: "The celebration itself",
    description:
      "We run the mandapam from 4:30 AM floral setup through the 400-guest dinner and thamboolam send-off, so parents celebrate calmly.",
    image: "/images/muhurtham.jpg",
    alt: "Completed dawn Muhurtham floral mandapam",
    imageClass: "object-cover object-center",
  },
];

export const KIND_WORDS_SLIDES: TestimonialWithPortrait[] = [
  {
    quote:
      "From the 6 AM dawn Muhurtham floral mandapam to the banana-leaf breakfast for 200 relatives, our family stayed completely relaxed while every ritual ran on time.",
    family: "Sundaram & Meenakshi Family",
    occasion: "Muhurtham wedding",
    location: "Vellore",
    portraitSrc: "/images/muhurtham.jpg",
    portraitAlt: "Fresh marigold and jasmine Muhurtham mandap crafted in Vellore",
    avatarSrc: "/images/Entrance.webp",
  },
  {
    quote:
      "Guests walked through the peach fairy-light corridor into the LED lotus wing reception stage and immediately asked who designed the hall.",
    family: "Praveen & Kavya",
    occasion: "Grand reception",
    location: "Tamil Nadu",
    portraitSrc: "/images/wed/wed1.webp",
    portraitAlt: "Royal violet LED lotus wing reception stage",
    portraitClass: "scale-[1.06] object-cover object-center",
    avatarSrc: "/images/royal/wed/wed6.jpg",
  },
  {
    quote:
      "They transformed our daughter Krithvika’s first birthday into a butterfly storybook—custom cutouts, marquee letters, and dessert pedestals finished hours before guests arrived.",
    family: "Aravind & Sneha",
    occasion: "First birthday",
    location: "Vellore",
    portraitSrc: "/images/bd/bd3.jpg",
    portraitAlt: "Krithvika butterfly garden first birthday backdrop",
    avatarSrc: "/images/royal/bd/bd1.webp",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Day of coordination",
    priceLabel: "From ₹75,000",
    subtitle:
      "You booked the hall and core suppliers. We step in over the final month and run the day so you enjoy every ritual.",
    features: [
      "Final month vendor handover",
      "Mandatory mandapam walk-through",
      "Run of show and Muhurtham timeline",
      "Dedicated lead planner & assistant",
      "4:30 AM setup to final send-off",
    ],
    ctaLabel: "Book coordination",
  },
  {
    name: "Partial planning",
    priceLabel: "From ₹1.5L",
    subtitle:
      "You have the venue and vision. We shape the stage architecture, line up key artists, book the feast, and direct the event.",
    features: [
      "Mandap & reception stage styling",
      "Catering, music & 4K supplier booking",
      "Itemized transparent budget tracking",
      "Shuttle & outstation guest logistics",
      "Full day-of floor management",
    ],
    ctaLabel: "Plan with us",
  },
  {
    name: "Full planning and design",
    priceLabel: "From ₹3L",
    subtitle:
      "For couples and families who want one Vellore team carrying the whole Muhurtham & evening reception, start to finish.",
    featured: true,
    badge: "Most chosen",
    features: [
      "Muhurtham mandap + reception stage build",
      "400-guest dinner (20+ items) & 200 morning tiffin",
      "5 live stalls, Nadaswaram & evening DJ",
      "10 km mini-bus shuttle & uniformed staff",
      "Dedicated floor lead & 400 return gifts",
    ],
    ctaLabel: "Start planning",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How far in advance should we book our Muhurtham date?",
    answer:
      "For auspicious Tamil Muhurtham weekends and large Kalyana Mandapams, six to nine months is ideal. Intimate ceremonies and milestone birthdays can often come together cleanly in four to eight weeks.",
  },
  {
    question: "Do you handle both Muhurtham and evening reception?",
    answer:
      "Yes. Our Full Planning and Design suite (From ₹3L) unites both the dawn Muhurtham temple mandapam and the sculpted evening reception stage, plus full dining hospitality, under a single accountable team.",
  },
  {
    question: "How do your fees work?",
    answer:
      "We work on transparent, itemized proposals locked before vendor commitments begin—zero hidden markups or surprise last-week commissions. Every celebration starts with a clear venue check and written scope.",
  },
  {
    question: "Can we include our own family caterer or priests?",
    answer:
      "Of course. Under Day of Coordination or Partial Planning, we fold smoothly around your trusted family purohits, favourite sweet makers, or photographers while keeping everyone synced on one master schedule.",
  },
  {
    question: "Do you travel across Vellore, Katpadi, Arcot & Tamil Nadu?",
    answer:
      "Yes. Based in Vellore, our rigging, floral, kitchen, and floor crews travel regularly across Katpadi, Ranipet, Arcot, Ambur, Tirupattur, Yelagiri, Kanchipuram, and nearby destinations.",
  },
  {
    question: "What happens on the day itself?",
    answer:
      "Our setup crew completes florals overnight before 4:30 AM. A dedicated floor lead stays beside the priest, kitchen captain, musicians, and photographer from welcome garlands until the final thamboolam bag leaves.",
  },
];
