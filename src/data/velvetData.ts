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
  tag: string;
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
  ctaHref: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    num: "01",
    title: "Muhurtham & Entrances",
    description:
      "Illuminated peach-drapery corridors, twin Vaazhai Maram entrance arches, and dawn-lit red carpet welcomes coordinated before 4:30 AM.",
    src: "/images/Entrance.webp",
    alt: "Warm peach-draped wedding entrance corridor with fairy lights, brass chandeliers, ornate urns, and red carpet",
    imageClass: "-rotate-[1.2deg] scale-[1.06] object-cover object-center",
  },
  {
    num: "02",
    title: "Mandap & Stage Craft",
    description:
      "Sacred temple-arch marigold Manavarai, fresh jasmine canopies, brass kuthuvilakku lamps, and unobstructed homam sightlines.",
    src: "/images/muhurtham.jpg",
    alt: "Traditional temple-arch floral Muhurtham mandapam with fresh marigold and jasmine canopy",
    imageClass: "object-cover object-center",
  },
  {
    num: "03",
    title: "Grand Receptions & Feasts",
    description:
      "Sculptural violet LED lotus wing stages paired with 400-guest grand dinners, five live stalls, and disciplined dining hall hospitality.",
    src: "/images/wed/wed1.webp",
    alt: "Royal violet draped reception stage with illuminated LED lotus wings and pink florals",
    imageClass: "scale-[1.06] object-cover object-center",
  },
  {
    num: "04",
    title: "Milestones & Family Joy",
    description:
      "Bespoke first-birthday butterfly gardens, marquee name lettering, Chenda Melam entrances, and effortless family hosting.",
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
    src: "/images/muhurtham.jpg",
    alt: "Marigold and jasmine Muhurtham mandap",
  },
  {
    src: "/images/bd/bd3.jpg",
    alt: "Butterfly garden first birthday stage",
  },
  {
    src: "/images/wed/wed1.webp",
    alt: "Royal violet grand reception stage",
  },
];

export const MARQUEE_SERVICES = [
  { time: "05:30", label: "Mandap Architecture" },
  { time: "07:00", label: "Traditional Banana-Leaf Feast" },
  { time: "10:30", label: "4K Candid & Video" },
  { time: "18:00", label: "Mangala Vathiyam" },
  { time: "21:30", label: "Return Thamboolam" },
];

export const ACCORDION_PILLARS: AccordionPillar[] = [
  {
    num: "01",
    guideNum: "01",
    title: "Muhurtham & Wedding",
    summary:
      "Dawn Manavarai architecture, fresh malligai garlands, live Nadaswaram & Thavil, and 200-guest banana-leaf morning tiffin.",
    image: "/images/muhurtham.jpg",
    alt: "Temple-arch floral Muhurtham mandapam with fresh marigold and jasmine",
    imageClass: "object-cover object-center",
    swatchClass: "bg-[#E6DCCB]",
    accentTextClass: "text-[#211B18]",
  },
  {
    num: "02",
    guideNum: "02",
    title: "Grand Reception",
    summary:
      "Sculptural LED & lotus wing stages, peach fairy-light entrance corridors, DJ soundscapes, and 400-guest evening virundhu.",
    image: "/images/wed/wed1.webp",
    alt: "Royal violet draped reception stage with LED lotus wings",
    imageClass: "scale-[1.06] object-cover object-center",
    swatchClass: "bg-[#2C2420]",
    accentTextClass: "text-[#F7F1E5]",
  },
  {
    num: "03",
    guideNum: "03",
    title: "Feast & Haldi Hospitality",
    summary:
      "Chenda Melam processions, emerald botanical Haldi stages, 5 live chaat & coffee stalls, and disciplined 400-guest service crews.",
    image:
      "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    alt: "Live Chenda Melam percussion procession welcoming the couple",
    imageClass: "object-cover object-[50%_28%]",
    swatchClass: "bg-[#6C4F44]",
    accentTextClass: "text-[#F7F1E5]",
  },
  {
    num: "04",
    guideNum: "04",
    title: "Birthdays & Family Milestones",
    summary:
      "Bespoke 1st-year butterfly gardens, marquee letters, double-stuffed organic balloon rings, snack bars, and stage pack-up.",
    image: "/images/bd/bd3.jpg",
    alt: "Krithvika Butterfly Garden first birthday stage with marquee letters",
    imageClass: "object-cover object-center",
    swatchClass: "bg-[#1D1714]",
    accentTextClass: "text-[#F7F1E5]",
  },
];

export const FEATURED_CELEBRATIONS: FeaturedCelebration[] = [
  {
    id: "ar-muhurtham-entrance",
    badge: "Entrance & Walkway",
    title: "Peach Fairy-Light Corridor & Brass Chandeliers",
    location: "Vellore",
    guests: "400 Guests",
    tag: "Dawn Arrival",
    description:
      "A pleated peach-chiffon ceiling walkway illuminated with cascading chandeliers, twin floral urns, and patterned red carpet from gate to mandapam.",
    src: "/images/Entrance.webp",
    alt: "Grand draped peach wedding corridor with fairy lights and chandeliers",
    imageClass: "-rotate-[1.2deg] scale-[1.06] object-cover object-center",
  },
  {
    id: "hl-muhurtham-1",
    badge: "Temple Mandapam",
    title: "Traditional Jasmine & Marigold Manavarai",
    location: "Katpadi, Vellore",
    guests: "200-Guest Tiffin",
    tag: "Nadaswaram",
    description:
      "Sacred carved arch framing crafted overnight with fresh Madurai jasmine strings, deep marigold clusters, and twin Vaazhai Maram pillars.",
    src: "/images/muhurtham.jpg",
    alt: "Temple-arch floral Muhurtham mandapam with fresh garlands and golden glow",
    imageClass: "object-cover object-center",
  },
  {
    id: "hl-reception-1",
    badge: "Grand Reception",
    title: "Royal Violet & LED Lotus Wing Stage",
    location: "Vellore",
    guests: "400+ Guests",
    tag: "5 Live Stalls",
    description:
      "Rich aubergine drapery paired with sculptural illuminated lotus wings, velvet seating, and full evening buffet hospitality.",
    src: "/images/wed/wed1.webp",
    alt: "Royal violet reception stage with LED lotus wings and pink florals",
    imageClass: "scale-[1.06] object-cover object-center",
  },
  {
    id: "hl-birthday-1",
    badge: "First Birthday",
    title: "Krithvika Butterfly Garden Celebration",
    location: "Vellore",
    guests: "Custom Marquee",
    tag: "Family Banquet",
    description:
      "Custom arched butterfly backdrop, marquee name lettering, milestone growth easel, organic balloon columns, and children's treat stations.",
    src: "/images/bd/bd3.jpg",
    alt: "Butterfly garden first birthday stage with marquee name letters",
    imageClass: "object-cover object-center",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    timing: "Week 1",
    title: "Date & Mandapam Check",
    description:
      "Instant venue and Muhurtham date availability check across Vellore, Katpadi, Arcot, Ambur, and Tirupattur—paired with a transparent scope walkthrough.",
    image: "/images/Entrance.webp",
    alt: "Illuminated Kalyana Mandapam entrance hallway",
    imageClass: "-rotate-[1.2deg] scale-[1.08] object-cover object-center",
  },
  {
    step: "02",
    timing: "Week 2–4",
    title: "Stage & Menu Blueprint",
    description:
      "Custom mandap and reception sketches, floral palette selection, and tasting sign-off for your 15+ morning tiffin and 20+ evening dinner menu.",
    image:
      "/images/royal/wed/625572065_17875339446498426_6905909445561280079_n.webp",
    alt: "Ivory chrysanthemum and gold Muhurtham stage setup",
    imageClass: "object-cover object-center",
  },
  {
    step: "03",
    timing: "Final Week",
    title: "Rehearsal & Vendor Cueing",
    description:
      "Our single dedicated floor manager aligns florists, lighting riggers, 4K camera teams, Nadaswaram artists, and catering captains onto one minute-by-minute run sheet.",
    image:
      "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    alt: "Live Chenda Melam procession and stage coordination",
    imageClass: "object-cover object-[50%_28%]",
  },
  {
    step: "04",
    timing: "Muhurtham Day",
    title: "Single-Team Execution",
    description:
      "From the 4:30 AM welcome garland and brass kuthuvilakku lighting to 400-guest dining service and packed return thamboolam bags, parents celebrate stress-free.",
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
    occasion: "Muhurtham & Temple Mandapam",
    location: "Vellore",
    portraitSrc: "/images/muhurtham.jpg",
    portraitAlt: "Fresh marigold and jasmine Muhurtham mandap crafted in Vellore",
    avatarSrc: "/images/Entrance.webp",
  },
  {
    quote:
      "Guests walked through the peach fairy-light corridor into the LED lotus wing reception stage and immediately asked who designed the hall.",
    family: "Praveen & Kavya",
    occasion: "Grand Reception & Stage Craft",
    location: "Tamil Nadu",
    portraitSrc: "/images/wed/wed1.webp",
    portraitAlt: "Royal violet LED lotus wing reception stage",
    portraitClass: "scale-[1.06] object-cover object-center",
    avatarSrc: "/images/royal/wed/wed6.jpg",
  },
  {
    quote:
      "Having one team handle the 400-guest dinner, five refreshment stalls, Mangala Vathiyam, mini-bus shuttle, and 400 return gifts kept our budget transparent and stress-free.",
    family: "Karthikeyan & Nithya Family",
    occasion: "Complete Wedding Package",
    location: "Kanchipuram",
    portraitSrc: "/images/royal/wed/wed6.jpg",
    portraitAlt: "Sculptural lotus crystal canopy wedding reception stage",
    avatarSrc:
      "/images/royal/wed/625572065_17875339446498426_6905909445561280079_n.webp",
  },
  {
    quote:
      "They transformed our daughter Krithvika’s first birthday into a butterfly storybook—custom cutouts, marquee letters, and dessert pedestals finished hours before guests arrived.",
    family: "Aravind & Sneha",
    occasion: "1st Year Birthday Celebration",
    location: "Vellore",
    portraitSrc: "/images/bd/bd3.jpg",
    portraitAlt: "Krithvika butterfly garden first birthday backdrop",
    avatarSrc: "/images/royal/bd/bd1.webp",
  },
  {
    quote:
      "The live Chenda Melam procession brought unforgettable energy to our sangeet and reception entrance, backed by courteous uniformed dining staff throughout the night.",
    family: "Vignesh & Deepika",
    occasion: "Sangeet & Family Hospitality",
    location: "Ranipet",
    portraitSrc:
      "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    portraitAlt: "Chenda Melam traditional procession welcoming newlyweds",
    portraitClass: "object-cover object-[50%_28%]",
    avatarSrc: "/images/wed/wed5.jpg",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Intimate Muhurtham",
    priceLabel: "150–200 Guests",
    subtitle:
      "Bespoke scale for morning temple-arch ceremonies, home gatherings, or boutique banquet halls.",
    features: [
      "Single-span floral Manavarai & twin Vaazhai Maram entry",
      "150–200 guest banana-leaf dawn tiffin (15+ items)",
      "Live Nadaswaram & Thavil Mangala Vathiyam duo",
      "Brass kuthuvilakku lighting & welcome garlands",
      "Post-ceremony clearing & hall wrap",
    ],
    ctaLabel: "Enquire intimate scale",
    ctaHref: "#contact",
  },
  {
    name: "Signature Turnkey Suite",
    priceLabel: "Starts From ₹3L",
    subtitle:
      "For families who want one accountable Vellore team carrying the entire Muhurtham & evening reception.",
    featured: true,
    badge: "Most chosen",
    features: [
      "Muhurtham mandapam + sculptural reception stage",
      "400-guest grand dinner (20+ items) & 200 dawn tiffin",
      "4K photo/video readiness, DJ & live Nadaswaram",
      "5 live refreshment stalls & 10 km mini-bus shuttle",
      "Dedicated floor manager & 400 packed return gifts",
    ],
    ctaLabel: "Start planning",
    ctaHref: "#contact",
  },
  {
    name: "Grand Two-Day Celebration",
    priceLabel: "400+ Guests · Custom",
    subtitle:
      "Full multi-event production uniting Haldi, Chenda Melam Sangeet, Muhurtham, and Grand Reception.",
    features: [
      "Dedicated Haldi / Sangeet botanical or ring backdrop",
      "Chenda Melam troupe, folk dhol & dynamic truss lighting",
      "Custom 3D stage relief, monogram & fresh flower upgrades",
      "Extended outstation guest welcome & VIP hospitality",
      "Complete end-to-end single-point project direction",
    ],
    ctaLabel: "Plan full two-day",
    ctaHref: "#contact",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How far in advance should we book our Muhurtham date?",
    answer:
      "For auspicious Tamil Muhurtham weekends and large Kalyana Mandapams, three to six months ahead gives us first pick of florists, Mangala Vathiyam artists, and full dining teams. Smaller milestone birthdays and intimate ceremonies can often be composed within four to eight weeks.",
  },
  {
    question: "Do you handle both Muhurtham and evening Reception?",
    answer:
      "Yes. Our Signature Turnkey Suite (Starts From ₹3L) is built specifically around transitioning seamlessly from an auspicious dawn Muhurtham Manavarai to a sculpted evening reception stage without families juggling separate decorators or caterers.",
  },
  {
    question: "What is included in the Starts From ₹3L turnkey package?",
    answer:
      "It unites two architectural stage setups (Muhurtham + Reception), peach draped outdoor decor & twin Vaazhai Maram, 400-guest evening dinner (20+ items), 200-guest morning tiffin (15+ items), 5 live refreshment stalls, Mangala Vathiyam & evening DJ, uniformed service staff, ~10 km mini-bus guest shuttle, and 400 return thamboolam gifts.",
  },
  {
    question:
      "Do you travel across Vellore, Katpadi, Arcot, Ambur & Tirupattur?",
    answer:
      "Yes. We are rooted in Vellore and deploy our full rigging, floral, kitchen, and floor coordination crews across Katpadi, Ranipet, Arcot, Walajapet, Ambur, Tirupattur, Yelagiri, and neighbouring towns across Tamil Nadu.",
  },
  {
    question: "Can we customize the menu and stage design?",
    answer:
      "Completely. Before locking any blueprint, we sit with your family to tune floral palettes, lotus or temple backdrops, pure-veg banana-leaf virundhu dishes, sweet counters, and live stalls to match your traditions and taste.",
  },
  {
    question: "Who coordinates everything on the wedding day itself?",
    answer:
      "A single dedicated Royal Event Organizer floor manager oversees every timing cue—from overnight floral completion at 4:30 AM and priest ritual trays to pandhi dining flow and return gift handover—so parents remain free to greet relatives.",
  },
];
