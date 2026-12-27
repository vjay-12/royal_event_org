export type PortfolioCategory = "wedding" | "birthday";

export interface PortfolioItem {
  id: string;
  src: string;
  width: number;
  height: number;
  category: PortfolioCategory;
  tag: string;
  title: string;
  note: string;
}

export interface CelebrationChapter {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imageClass: string;
  highlights: string[];
}

export interface PackageLineItem {
  index: string;
  title: string;
  detail: string;
}

export interface FamilyStory {
  quote: string;
  highlightNote?: string;
  family: string;
  occasion: string;
  location: string;
  rating: number;
  reviewUrl: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "wed-muhurtham",
    src: "/images/muhurtham/temple-bg-01.webp",
    width: 1600,
    height: 720,
    category: "wedding",
    tag: "Temple Muhurtham",
    title: "Golden Pillar & Marigold Temple Mandapam",
    note: "Sculpted gold temple pillars framed by marigold, jasmine, and crimson floral arches for sacred Muhurtham rituals.",
  },
  {
    id: "wed-entrance",
    src: "/images/hero/entrance-corridor-01.webp",
    width: 1079,
    height: 1080,
    category: "wedding",
    tag: "Grand Entrance",
    title: "Peach & Amber Fairy-Light Walk",
    note: "Pleated peach-chiffon ceiling corridor studded with warm fairy lights, brass chandeliers, ornate urns, and patterned red carpet.",
  },
  {
    id: "wed-6",
    src: "/images/receptions/reception-lotus-canopy-02.webp",
    width: 1280,
    height: 573,
    category: "wedding",
    tag: "Signature Reception",
    title: "Lotus Crystal Canopy Stage",
    note: "Sculptural ivory lotus relief framed by blush marble panels, cascading crystal floral garlands, and chandeliers.",
  },
  {
    id: "bd-3",
    src: "/images/milestones/milestone-butterfly-birthday-02.webp",
    width: 1360,
    height: 621,
    category: "birthday",
    tag: "First Birthday",
    title: "Krithvika Butterfly Garden",
    note: "Custom arched backdrop with lilac-blush organic balloons, illuminated marquee name letters, milestone easel, and dessert pedestals.",
  },
  {
    id: "wed-767560413",
    src: "/images/lookbook/lookbook-floral-ring-arch-02.webp",
    width: 1080,
    height: 724,
    category: "wedding",
    tag: "Floral Mandap",
    title: "Crimson & Marigold Ring Arch",
    note: "Pleated ivory drape stage anchored by a circular fresh-floral ring, glowing butterfly floor lamps, and velvet loveseat.",
  },
  {
    id: "wed-625572065",
    src: "/images/lookbook/lookbook-ivory-monogram-01.webp",
    width: 1080,
    height: 688,
    category: "wedding",
    tag: "Classic Muhurtham",
    title: "Ivory & Gold Monogram Frame",
    note: "Boxed white chrysanthemum floral border with carved gold royal settee, brass candle columns, and custom monogram crest.",
  },
  {
    id: "bd-1",
    src: "/images/milestones/milestone-sky-balloon-ring-03.webp",
    width: 838,
    height: 1080,
    category: "birthday",
    tag: "Garden Soirée",
    title: "Sky-Blue & Gold Confetti Ring",
    note: "Outdoor lawn installation featuring powder-blue, white, and chrome-gold balloons framing a warm script neon birthday sign.",
  },
  {
    id: "wed-1",
    src: "/images/receptions/reception-grand-wed-05.webp",
    width: 1920,
    height: 1080,
    category: "wedding",
    tag: "Grand Reception",
    title: "Peacock-Teal & Crystal Dove Stage",
    note: "Lush teal velvet pleats paired with backlit ivory lotus wings, cascading crystal chandeliers, and fresh white-floral stage borders.",
  },
  {
    id: "wed-625509619",
    src: "/images/milestones/milestone-chenda-melam-01.webp",
    width: 1080,
    height: 1080,
    category: "wedding",
    tag: "Traditional Welcome",
    title: "Chenda Melam Couple Procession",
    note: "Energetic traditional percussion ensemble heralding the newlyweds onto an ivory-and-floral celebration stage.",
  },
  {
    id: "bd-509278127",
    src: "/images/milestones/milestone-rose-safari-birthday-04.webp",
    width: 1080,
    height: 907,
    category: "birthday",
    tag: "Kids Theme Party",
    title: "Crimson Rose Wall & Safari Fun",
    note: "Vibrant red floral backdrop with metallic lilac-and-gold balloon arch, themed cake pedestals, and playful character cutouts.",
  },
  {
    id: "wed-769294764",
    src: "/images/lookbook/lookbook-teal-peacock-04.webp",
    width: 1080,
    height: 566,
    category: "wedding",
    tag: "Grand Hall",
    title: "Teal Peacock-Petal Backdrop",
    note: "Deep teal pleated drapery illuminated by glowing scalloped wing panels, twin floral side arches, and hanging jasmine strings.",
  },
  {
    id: "wed-768247420",
    src: "/images/lookbook/lookbook-emerald-botanical-03.webp",
    width: 1080,
    height: 629,
    category: "wedding",
    tag: "Botanical Stage",
    title: "Emerald Hedge & Blossom Arch",
    note: "Lush green botanical wall topped with vibrant mixed roses, globe floor lamps, and an ivory tufted gold-trim sofa.",
  },
  {
    id: "bd-2",
    src: "/images/lookbook/lookbook-neon-balloon-05.webp",
    width: 1080,
    height: 1080,
    category: "birthday",
    tag: "Evening Celebration",
    title: "Neon Spectrum Balloon Arch",
    note: "Dramatic golden-draped backdrop illuminated with crimson and cobalt uplighting around a butterfly-accented balloon ring.",
  },
  {
    id: "wed-768567725",
    src: "/images/receptions/reception-champagne-drapes-03.webp",
    width: 1080,
    height: 600,
    category: "wedding",
    tag: "Fairy-Light Stage",
    title: "Champagne Drapes & Crimson Orbs",
    note: "Warm champagne curtain waterfall backlit by fairy-light strands, vibrant floral valance, and carved antique gold seating.",
  },
  {
    id: "wed-5",
    src: "/images/receptions/reception-lilac-waves-04.webp",
    width: 1020,
    height: 566,
    category: "wedding",
    tag: "Engagement & Reception",
    title: "Pastel Lilac Architectural Waves",
    note: "Soft lavender drapery layered with sculptural white wire-mesh wave screens and minimalist floral pedestal columns.",
  },
  {
    id: "bd-509642858",
    src: "/images/milestones/milestone-botanical-neon-05.webp",
    width: 1080,
    height: 994,
    category: "birthday",
    tag: "Botanical Birthday",
    title: "Garden Wall & Azure Balloon Ring",
    note: "Crisp green hedge backdrop accented with sky-blue and metallic-gold balloons and a glowing Happy Birthday neon centerpiece.",
  },
];

export const CELEBRATION_CHAPTERS: CelebrationChapter[] = [
  {
    num: "01",
    title: "Muhurtham & Temple Mandaps",
    subtitle: "Dawn Rituals • Vaazhai Maram • Sacred Floristry",
    description:
      "Traditional Tamil Muhurtham setups framed by twin auspicious banana trees, fresh jasmine and marigold garlands, brass kuthuvilakku lamps, and live Mangala Vathiyam.",
    image: "/images/muhurtham/muhurtham-manavarai-02.webp",
    imageWidth: 1440,
    imageHeight: 1080,
    imageAlt: "Tamil Muhurtham Manavarai mandap framed by twin banana trees, brass kuthuvilakku lamps, and fresh jasmine garlands",
    imageClass: "h-full w-full object-cover object-center",
    highlights: ["Twin Banana Tree Entrance", "Nadaswaram & Thavil", "200-Guest Morning Tiffin"],
  },
  {
    num: "02",
    title: "Grand Receptions & Stage Craft",
    subtitle: "Sculptural Backdrops • Crystal Canopies • Lighting",
    description:
      "Architectural lotus reliefs, pleated velvet and silk drapery, monogrammed crests, and fairy-lit entrance corridors designed to photograph effortlessly from every angle.",
    image: "/images/receptions/reception-violet-wings-01.webp",
    imageWidth: 1080,
    imageHeight: 788,
    imageAlt: "Royal violet draped reception stage with illuminated LED lotus wings and crimson-pink florals",
    imageClass: "h-full w-full scale-[1.06] object-cover object-center",
    highlights: ["Custom Stage Architecture", "700-Guest Grand Dinner", "DJ & Concert Soundscape"],
  },
  {
    num: "03",
    title: "Haldi, Mehendi & Sangeet",
    subtitle: "Percussion Welcomes • Live Stalls • Folk Energy",
    description:
      "High-spirited pre-wedding gatherings animated by Chenda Melam processions, bright floral rings, interactive beverage and chaat stalls, and seamless stage transitions.",
    image: "/images/haldi-mehendi-sangeet/mehendi-bridal-closeup-01.jpg",
    imageWidth: 545,
    imageHeight: 407,
    imageAlt: "Close-up of traditional bridal mehendi cone application on hands resting over velvet cushion under warm lights",
    imageClass: "h-full w-full object-cover object-center",
    highlights: ["Chenda Melam Processions", "5 Live Refreshment Stalls", "Botanical & Ring Backdrops"],
  },
  {
    num: "04",
    title: "Milestone Birthdays & 1st Year Parties",
    subtitle: "Organic Balloon Rings • Neon Signage • Custom Cutouts",
    description:
      "Tailored first-birthday butterfly gardens, marquee letter installations, milestone portrait easels, and outdoor lawn balloon rings crafted with the same design discipline.",
    image: "/images/milestones/milestone-rose-safari-birthday-04.webp",
    imageWidth: 1080,
    imageHeight: 907,
    imageAlt: "Crimson rose milestone celebration arch paired with metallic balloons and dessert plinths",
    imageClass: "h-full w-full object-cover object-center",
    highlights: ["Marquee Letters & Easels", "Theme Cutouts & Pedestals", "Indoor & Lawn Installations"],
  },
  {
    num: "05",
    title: "Corporate Events & Gala Nights",
    subtitle: "LED Stages • Conferences • Executive Hospitality",
    description:
      "Polished corporate summits, annual awards nights, dealer meets, and institution conventions featuring geometric LED stages, pro acoustics, and structured round-table dining.",
    image: "/images/corporate/corporate-gala-stage-01.webp",
    imageWidth: 1000,
    imageHeight: 666,
    imageAlt: "Corporate conference and gala hall with geometric LED stage screen and round-table banquet seating",
    imageClass: "h-full w-full object-cover object-center",
    highlights: ["LED Stage & Podium", "Up to 700-Delegate Dining", "Pro AV & Lighting"],
  },
];

export const WEDDING_PACKAGE_ITEMS: PackageLineItem[] = [
  {
    index: "01",
    title: "Up to 700-Guest Grand Dinner (20+ Items)",
    detail: "Lavish evening reception spread with traditional sweets, specialty curries, live counters, and curated banana-leaf or buffet dining for up to 700 guests.",
  },
  {
    index: "02",
    title: "200-Guest Morning Tiffin (15+ Items)",
    detail: "Authentic dawn Muhurtham breakfast served warm—filter coffee, tiffin classics, pongal, vadai, and regional delicacies.",
  },
  {
    index: "03",
    title: "Muhurtham & Reception Stages",
    detail: "Two distinct architectural stage builds—traditional auspicious mandap framing by morning and bespoke sculptural reception backdrop by evening.",
  },
  {
    index: "04",
    title: "Outdoor Decor & Twin Banana Trees",
    detail: "Grand draped welcome corridor with fairy lighting, ornate floral urns, red carpet aisle, and auspicious Vaazhai Maram entrance framing.",
  },
  {
    index: "05",
    title: "Mangala Vathiyam Ensemble",
    detail: "Live classical Nadaswaram and Thavil musicians accompanying sacred Muhurtham timings and family welcomes.",
  },
  {
    index: "06",
    title: "DJ & Reception Soundscape",
    detail: "Professional evening DJ, crisp hall audio engineering, and warm ambient stage lighting.",
  },
  {
    index: "07",
    title: "5 Live Refreshment Stalls",
    detail: "Interactive guest stalls covering welcome beverages, chaat/snacks, fresh juices, desserts, and traditional paan or beeda.",
  },
  {
    index: "08",
    title: "Uniformed Service Staff",
    detail: "Dedicated hospitality crew managing dining hall turnover, VIP seating, and round-the-clock guest assistance.",
  },
  {
    index: "09",
    title: "Mini-Bus Guest Transport (~10 km)",
    detail: "Organized mini-bus shuttle coordination within an approximate 10 km radius for effortless family and guest transit.",
  },
  {
    index: "10",
    title: "Up to 700 Return Gifts (Thamboolam)",
    detail: "Thoughtfully packed auspicious return-gift bags ready for distribution to every departing guest.",
  },
];

export const FAMILY_STORIES: FamilyStory[] = [
  {
    family: "Rajalakashmi Yadav",
    location: "VELLORE",
    occasion: "GOOGLE REVIEW",
    quote: "Price is affordable. Good quality items. Customer service is good.",
    highlightNote: "Verified 5-star Google review — value, quality & service.",
    rating: 5,
    reviewUrl: "https://maps.app.goo.gl/iHRw1gYGsULhtwwa6",
  },
  {
    family: "Jana Priya",
    location: "VELLORE",
    occasion: "GOOGLE REVIEW",
    quote:
      "I haven't seen such a wonderful organising ever. This team had a nice cooperation among themselves and handled everything from welcoming to sending off guests in a nice manner. The price is also too low and food was awesome. They are customising as per our interest. Totally loved their organising. Thank you Royal Event Organizer for making our spl day even more spl.",
    rating: 5,
    reviewUrl: "https://maps.app.goo.gl/VUtayv9K8zGfnZTG7",
  },
  {
    family: "Parthi Deva",
    location: "RANIPET",
    occasion: "GOOGLE REVIEW",
    quote:
      "Had a wonderful experience with Royal Events Organizer! They handled everything seamlessly from decoration to catering and guest management. The team was very professional, responsive, and ensured we enjoyed our event stress-free. Highly recommended for any special occasion!",
    rating: 5,
    reviewUrl: "https://maps.app.goo.gl/Vsmti3wH1pTzrsy18",
  },
  {
    family: "Nandhakumar",
    location: "RANIPET",
    occasion: "GOOGLE REVIEW",
    quote:
      "ராயல் ஈவன்ட் ரியலி சூப்பராக செய்து கொடுத்தீங்க அண்ணா நன்றி அண்ணா — Royal event very very super",
    rating: 5,
    reviewUrl: "https://maps.app.goo.gl/nx9rRmMGa95uk9L26",
  },
  {
    family: "Sree",
    location: "VELLORE",
    occasion: "GOOGLE REVIEW",
    quote:
      "One of the best Events Organizer, everything is good and affordable price, very very decent person Mr P.Athithan",
    rating: 5,
    reviewUrl: "https://maps.app.goo.gl/6G3bEKhkL4jK2WXNA",
  },
  {
    family: "Ponmudi Vasanthi",
    location: "KANCHIPURAM",
    occasion: "GOOGLE REVIEW",
    quote: "Excellent event planner, good communication, affordable price",
    highlightNote: "Verified 5-star Google review — clear planning & pricing.",
    rating: 5,
    reviewUrl: "https://maps.app.goo.gl/1LhFtGz7Tuse6Wz68",
  },
];
