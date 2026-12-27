export type ArchiveCategory =
  | "all"
  | "muhurtham"
  | "reception"
  | "haldi"
  | "birthday"
  | "corporate";

export interface LookbookEntry {
  id: string;
  src?: string;
  width?: number;
  height?: number;
  category: Exclude<ArchiveCategory, "all">;
  categoryLabel: string;
  tag: string;
  title: string;
  note: string;
  highlight?: boolean;
  trimLetterbox?: boolean;
  focalClass?: string;
  isPlaceholder?: boolean;
}

export const ARCHIVE_TABS: { label: string; value: ArchiveCategory }[] = [
  { label: "ALL", value: "all" },
  { label: "MUHURTHAM & MANDAPS", value: "muhurtham" },
  { label: "RECEPTIONS & STAGES", value: "reception" },
  { label: "HALDI & TRADITIONAL", value: "haldi" },
  { label: "BIRTHDAYS & MILESTONES", value: "birthday" },
  { label: "CORPORATE EVENTS", value: "corporate" },
];

export const LOOKBOOK_ARCHIVE: LookbookEntry[] = [
  // 6 Essential Highlights (2 Muhurtham & Mandaps, 2 Receptions & Stages, 2 Birthdays & Haldi)
  {
    id: "hl-muhurtham-1",
    src: "/images/muhurtham.jpg",
    width: 1080,
    height: 810,
    category: "muhurtham",
    categoryLabel: "Muhurtham & Mandaps",
    tag: "Traditional Muhurtham",
    title: "Temple-Arch Garland Mandapam",
    note: "Fresh marigold, jasmine, and crimson temple floral arches beneath a hanging blossom canopy.",
    highlight: true,
  },
  {
    id: "hl-muhurtham-2",
    src: "/images/royal/wed/625572065_17875339446498426_6905909445561280079_n.webp",
    width: 1080,
    height: 688,
    category: "muhurtham",
    categoryLabel: "Muhurtham & Mandaps",
    tag: "Classic Muhurtham",
    title: "Ivory & Gold Monogram Frame",
    note: "Boxed white chrysanthemum floral border with carved gold royal settee and brass candle pillars.",
    highlight: true,
  },
  {
    id: "hl-reception-1",
    src: "/images/wed/wed1.webp",
    width: 1080,
    height: 788,
    category: "reception",
    categoryLabel: "Receptions & Stages",
    tag: "Twilight Reception",
    title: "Royal Violet & LED Lotus Wings",
    note: "Rich aubergine drapes contrasted with warm LED-rimmed wing panels and rose-pink floral clusters.",
    highlight: true,
    trimLetterbox: true,
  },
  {
    id: "hl-reception-2",
    src: "/images/royal/wed/wed6.jpg",
    width: 1280,
    height: 573,
    category: "reception",
    categoryLabel: "Receptions & Stages",
    tag: "Signature Reception",
    title: "Lotus Crystal Canopy Stage",
    note: "Sculptural ivory lotus relief framed by blush marble panels, crystal floral garlands, and chandeliers.",
    highlight: true,
  },
  {
    id: "hl-haldi-1",
    src: "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    width: 1080,
    height: 1080,
    category: "haldi",
    categoryLabel: "Haldi & Traditional",
    tag: "Traditional Welcome",
    title: "Chenda Melam Couple Procession",
    note: "Live traditional percussion ensemble welcoming the newlyweds onto a floral celebration stage.",
    highlight: true,
    focalClass: "object-[50%_28%]",
  },
  {
    id: "hl-birthday-1",
    src: "/images/bd/bd3.jpg",
    width: 1360,
    height: 621,
    category: "birthday",
    categoryLabel: "Birthdays & Milestones",
    tag: "First Birthday",
    title: "Krithvika Butterfly Garden",
    note: "Custom arched backdrop with lilac-blush organic balloons, marquee name letters, and portrait easel.",
    highlight: true,
  },

  // Additional Curated Archive Installations
  {
    id: "ar-muhurtham-entrance",
    src: "/images/royal/wed/Entrance.webp",
    width: 1079,
    height: 1080,
    category: "muhurtham",
    categoryLabel: "Muhurtham & Mandaps",
    tag: "Grand Entrance",
    title: "Peach & Amber Fairy-Light Walk",
    note: "Pleated peach-chiffon ceiling corridor studded with fairy lights, brass chandeliers, and ornate urns.",
  },
  {
    id: "ar-muhurtham-ring",
    src: "/images/royal/wed/767560413_17903274492498426_2586168786115629126_n.webp",
    width: 1080,
    height: 724,
    category: "muhurtham",
    categoryLabel: "Muhurtham & Mandaps",
    tag: "Floral Mandap",
    title: "Crimson & Marigold Ring Arch",
    note: "Pleated ivory drape stage anchored by a circular fresh-floral ring and glowing butterfly lamps.",
  },
  {
    id: "ar-reception-teal",
    src: "/images/royal/wed/769294764_17903272713498426_3462190160121176296_n.webp",
    width: 1080,
    height: 566,
    category: "reception",
    categoryLabel: "Receptions & Stages",
    tag: "Grand Hall",
    title: "Teal Peacock-Petal Backdrop",
    note: "Deep teal pleated drapery illuminated by scalloped wing panels, twin floral side arches, and jasmine.",
  },
  {
    id: "ar-reception-champagne",
    src: "/images/royal/wed/768567725_17903273310498426_6689961633286674887_n.webp",
    width: 1080,
    height: 600,
    category: "reception",
    categoryLabel: "Receptions & Stages",
    tag: "Fairy-Light Stage",
    title: "Champagne Drapes & Crimson Orbs",
    note: "Warm champagne curtain waterfall backlit by fairy lights, floral valance, and carved antique seating.",
  },
  {
    id: "ar-reception-lilac",
    src: "/images/wed/wed5.jpg",
    width: 1020,
    height: 566,
    category: "reception",
    categoryLabel: "Receptions & Stages",
    tag: "Engagement & Reception",
    title: "Pastel Lilac Architectural Waves",
    note: "Soft lavender drapery layered with sculptural white wire-mesh wave screens and floral pedestals.",
  },
  {
    id: "ar-haldi-botanical",
    src: "/images/royal/wed/768247420_17903272323498426_9111678285524270600_n.webp",
    width: 1080,
    height: 629,
    category: "haldi",
    categoryLabel: "Haldi & Traditional",
    tag: "Botanical Stage",
    title: "Emerald Hedge & Blossom Arch",
    note: "Lush green botanical hedge topped with mixed roses, globe lamps, and ivory gold-trim seating.",
  },
  {
    id: "ar-birthday-sky",
    src: "/images/royal/bd/bd1.webp",
    width: 838,
    height: 1080,
    category: "birthday",
    categoryLabel: "Birthdays & Milestones",
    tag: "Garden Soirée",
    title: "Sky-Blue & Gold Confetti Ring",
    note: "Outdoor lawn installation with powder-blue, white, and gold balloons framing a neon birthday sign.",
  },
  {
    id: "ar-birthday-safari",
    src: "/images/royal/bd/509278127_17848074327498426_7122904083605352180_n.webp",
    width: 1080,
    height: 907,
    category: "birthday",
    categoryLabel: "Birthdays & Milestones",
    tag: "Kids Theme Party",
    title: "Crimson Rose Wall & Safari Fun",
    note: "Vibrant red floral backdrop with metallic lilac-and-gold balloon arch and themed cake pedestals.",
  },
  {
    id: "ar-birthday-neon",
    src: "/images/royal/bd/bd2.webp",
    width: 1080,
    height: 1080,
    category: "birthday",
    categoryLabel: "Birthdays & Milestones",
    tag: "Evening Celebration",
    title: "Neon Spectrum Balloon Arch",
    note: "Golden-draped backdrop illuminated with crimson and cobalt uplighting around a butterfly balloon ring.",
  },
  {
    id: "ar-birthday-azure",
    src: "/images/royal/bd/509642858_17848074273498426_5605753903983820926_n.webp",
    width: 1080,
    height: 994,
    category: "birthday",
    categoryLabel: "Birthdays & Milestones",
    tag: "Botanical Birthday",
    title: "Garden Wall & Azure Balloon Ring",
    note: "Crisp green hedge backdrop accented with sky-blue and metallic-gold balloons and neon signage.",
  },

  {
    id: "ar-corporate-gala",
    src: "/images/corporate/corporate-1.webp",
    width: 1000,
    height: 666,
    category: "corporate",
    categoryLabel: "Corporate Events",
    tag: "Corporate Gala",
    title: "Executive Conference & LED Stage Hall",
    note: "Structured round-table banquet seating facing a crisp geometric LED stage backdrop and pro acoustics.",
  },
  {
    id: "ar-corporate-summit",
    src: "/images/corporate/corporate-2.webp",
    width: 1000,
    height: 669,
    category: "corporate",
    categoryLabel: "Corporate Events",
    tag: "Chandelier Convention",
    title: "VIP Keynote & Chandelier Ballroom",
    note: "Formal corporate convention seating with head dais, AV projection screens, and uniformed banquet service.",
  },

  // Architectural Placeholder Slots for Upcoming Vellore Installations (append real photos here)
  {
    id: "slot-muhurtham-upcoming",
    category: "muhurtham",
    categoryLabel: "Muhurtham & Mandaps",
    tag: "Photo Slot · 17",
    title: "Kanchipuram Pillar Mandap",
    note: "UPCOMING VELLORE INSTALLATION · PHOTO SLOT",
    isPlaceholder: true,
  },
  {
    id: "slot-reception-upcoming",
    category: "reception",
    categoryLabel: "Receptions & Stages",
    tag: "Photo Slot · 18",
    title: "Sangeet & Crystal Chandelier Hall",
    note: "UPCOMING VELLORE INSTALLATION · PHOTO SLOT",
    isPlaceholder: true,
  },
  {
    id: "slot-haldi-upcoming",
    category: "haldi",
    categoryLabel: "Haldi & Traditional",
    tag: "Photo Slot · 19",
    title: "Marigold Brass Urli Haldi Courtyard",
    note: "UPCOMING VELLORE INSTALLATION · PHOTO SLOT",
    isPlaceholder: true,
  },
  {
    id: "slot-birthday-upcoming",
    category: "birthday",
    categoryLabel: "Birthdays & Milestones",
    tag: "Photo Slot · 20",
    title: "60th Shashtiabdapoorthi Celebration",
    note: "UPCOMING VELLORE INSTALLATION · PHOTO SLOT",
    isPlaceholder: true,
  },
];
