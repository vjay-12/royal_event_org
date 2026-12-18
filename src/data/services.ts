export interface ChapterGalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  imageClass?: string;
}

export interface DeliverablePillar {
  title: string;
  items: [string, string, string];
}

export interface CelebrationGuide {
  num: string;
  slug: string;
  title: string;
  subtitle: string;
  guestSummary: string;
  overview: string;
  culturalNote: string;
  previewImage: string;
  previewAlt: string;
  imageClass: string;
  galleryPhotos: [
    ChapterGalleryPhoto,
    ChapterGalleryPhoto,
    ChapterGalleryPhoto,
    ChapterGalleryPhoto,
  ];
  deliverablePillars: [
    DeliverablePillar,
    DeliverablePillar,
    DeliverablePillar,
    DeliverablePillar,
  ];
  whatsappPrefill: string;
}

export const CELEBRATION_GUIDES: CelebrationGuide[] = [
  {
    num: "01",
    slug: "weddings-muhurthams",
    title: "Weddings & Muhurthams",
    subtitle: "Dawn Rituals • Vaazhai Maram • Sacred Floristry",
    guestSummary: "150–400+ Guests · Intimate to Grand Kalyana Mandapams",
    overview:
      "Traditional Tamil Muhurtham setups framed by twin auspicious banana trees, fresh jasmine and marigold garlands, brass kuthuvilakku lamps, live Mangala Vathiyam, and 200-guest dawn tiffin hospitality.",
    culturalNote:
      "Every Muhurtham mandapam is proportioned to the priest's homam sightlines, the couple's seating elevation, and traditional Vaazhai Maram entrance auspiciousness—never blocking elders' blessings or sacred Mangalya Dharanam moments.",
    previewImage: "/images/muhurtham.jpg",
    previewAlt:
      "Traditional temple-arch floral Muhurtham mandapam with fresh marigold, jasmine canopy, and golden backdrop",
    imageClass: "h-full w-full object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/Entrance.webp",
        alt: "Peach-chiffon wedding entrance corridor with warm fairy lights, brass chandeliers, and ornate floral urns",
        caption: "Entrance & Walkway",
        width: 1079,
        height: 1080,
      },
      {
        src: "/images/muhurtham.jpg",
        alt: "Temple-arch floral Muhurtham mandapam crafted with fresh marigold and jasmine",
        caption: "Mandap Stage",
        width: 1080,
        height: 810,
      },
      {
        src: "/images/royal/wed/625572065_17875339446498426_6905909445561280079_n.webp",
        alt: "Ivory chrysanthemum and carved gold royal Muhurtham seating frame",
        caption: "Floral Mandap Framing",
        width: 1080,
        height: 688,
      },
      {
        src: "/images/royal/wed/767560413_17903274492498426_2586168786115629126_n.webp",
        alt: "Circular fresh-floral ring mandap with warm butterfly accent lights",
        caption: "Sacred Blessing Stage",
        width: 1080,
        height: 724,
      },
    ],
    deliverablePillars: [
      {
        title: "Stage, Mandap & Entrance Architecture",
        items: [
          "Temple-arch floral Manavarai crafted fresh overnight before 4:30 AM",
          "Twin Vaazhai Maram banana trees, mango-leaf toranam & red carpet entry",
          "Oonjal swing floral framing, brass kuthuvilakku lamps & panner welcome",
        ],
      },
      {
        title: "Feast, Dining & Guest Hospitality",
        items: [
          "200-guest banana-leaf morning tiffin (15+ classic South Indian items)",
          "Steaming brass-davara degree filter coffee served from dawn arrival",
          "Disciplined pandhi ushers & elders-first priority dining coordination",
        ],
      },
      {
        title: "Photography, Videography & Live Music",
        items: [
          "Live Mangala Vathiyam (Nadaswaram & Thavil) for Kashi Yatra & tying",
          "Clear lapel & podium acoustics carrying Vedic chants without feedback",
          "Warm true-tone stage lighting preserving Kanchipuram silk & zari hues",
        ],
      },
      {
        title: "Floor Management & Ritual Coordination",
        items: [
          "Fire-safe brick & brass homam enclosure with clear priest sightlines",
          "Garland, akshata basket & pooja tray timing cued cleanly to priests",
          "Dedicated thamboolam return-bag desk & zero-clutter hall wrap",
        ],
      },
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Muhurtham & Wedding celebration in Vellore and would like full details & availability.",
  },
  {
    num: "02",
    slug: "private-celebrations",
    title: "Private Celebrations & Milestones",
    subtitle: "Organic Balloon Rings • Neon Signage • Custom Cutouts",
    guestSummary: "100–400+ Guests · Home Lawns to Banquet Halls",
    overview:
      "Tailored first-birthday butterfly gardens, marquee letter installations, milestone portrait easels, organic double-stuffed balloon rings, dessert pedestals, and joyful family hospitality.",
    culturalNote:
      "Whether celebrating a baby's first birthday in Vellore or an elder's 60th Shashtiabdapoorthi milestone, we build bespoke photo-ready stages hours ahead of arrival so parents enjoy every moment with their child.",
    previewImage: "/images/bd/bd3.jpg",
    previewAlt:
      "Custom first birthday butterfly garden backdrop with marquee name letters and milestone portrait easel",
    imageClass: "h-full w-full object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/bd/bd3.jpg",
        alt: "Krithvika butterfly garden first birthday backdrop with marquee name letters",
        caption: "Custom Theme Stage",
        width: 1360,
        height: 621,
      },
      {
        src: "/images/royal/bd/bd1.webp",
        alt: "Outdoor lawn installation with powder-blue, white, and gold balloon ring",
        caption: "Lawn Balloon Ring",
        width: 838,
        height: 1080,
        imageClass: "h-full w-full object-cover object-[50%_30%]",
      },
      {
        src: "/images/royal/bd/509278127_17848074327498426_7122904083605352180_n.webp",
        alt: "Crimson rose backdrop paired with metallic balloon arch and cake pedestals",
        caption: "Cake & Plinth Styling",
        width: 1080,
        height: 907,
      },
      {
        src: "/images/royal/bd/509642858_17848074273498426_5605753903983820926_n.webp",
        alt: "Botanical green wall stage framed with sky-blue and gold balloons and neon script",
        caption: "Neon & Botanical Wall",
        width: 1080,
        height: 994,
      },
    ],
    deliverablePillars: [
      {
        title: "Stage, Mandap & Entrance Architecture",
        items: [
          "Custom matte-finish backdrop or double-stuffed organic balloon ring",
          "Illuminated marquee name letters, script neon & milestone photo easel",
          "Tiered dessert plinths, butterfly wing lamps & welcome balloon columns",
        ],
      },
      {
        title: "Feast, Dining & Guest Hospitality",
        items: [
          "Live cotton candy, popcorn & chilled ice cream counters for children",
          "Kid-friendly mini snacks paired with classic adult banquet spreads",
          "Curated return-gift & keepsake distribution desk for families",
        ],
      },
      {
        title: "Photography, Videography & Live Music",
        items: [
          "Warm amber or pastel wash lighting calibrated for glare-free portraits",
          "Clear celebration sound system for cake countdowns & kids games",
          "Highlight portrait & vertical birthday reel coverage options",
        ],
      },
      {
        title: "Floor Management & Ritual Coordination",
        items: [
          "Child-safe weighted backdrop frames & cleanly taped floor cabling",
          "Full stage completed 2 hours early for stress-free family pre-shoots",
          "Front-row grandparent seating & swift post-party pack-up",
        ],
      },
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Milestone Birthday / Private Celebration in Vellore and would like full details.",
  },
  {
    num: "03",
    slug: "grand-receptions-galas",
    title: "Grand Receptions & Galas",
    subtitle: "Sculptural Backdrops • Crystal Canopies • Lighting",
    guestSummary: "150–400+ Guests · Sculptural Stages & Grand Virundhu",
    overview:
      "Architectural lotus reliefs, pleated velvet and silk drapery, glowing entrance corridors, DJ & hall lighting, five live refreshment stalls, and 400-guest grand reception dinner execution.",
    culturalNote:
      "A reception stage is where every family portrait lives for generations. We tune stage width, velvet sofa elevation, chandelier glow, and dining hall flow so both the welcome walk and the 400-guest feast feel effortless.",
    previewImage: "/images/wed/wed1.webp",
    previewAlt:
      "Royal violet draped reception stage with illuminated LED lotus wings and crimson-pink florals",
    imageClass: "h-full w-full scale-[1.06] object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/Entrance.webp",
        alt: "Fairy-lit peach silk reception corridor with brass chandeliers and classical floral urns",
        caption: "Entrance & Walkway",
        width: 1079,
        height: 1080,
      },
      {
        src: "/images/wed/wed1.webp",
        alt: "Royal violet draped reception stage with LED lotus wings and floral borders",
        caption: "Reception Stage",
        width: 1080,
        height: 788,
        imageClass: "h-full w-full scale-[1.06] object-cover object-center",
      },
      {
        src: "/images/royal/wed/wed6.jpg",
        alt: "Sculptural ivory lotus relief reception backdrop with crystal garlands",
        caption: "Lotus Canopy Craft",
        width: 1280,
        height: 573,
      },
      {
        src: "/images/royal/wed/768567725_17903273310498426_6689961633286674887_n.webp",
        alt: "Warm champagne fairy-light curtain stage with carved antique seating",
        caption: "Champagne Lighting",
        width: 1080,
        height: 600,
      },
    ],
    deliverablePillars: [
      {
        title: "Stage, Mandap & Entrance Architecture",
        items: [
          "Wide-span sculptural lotus wings, velvet pleats & plush couple settee",
          "Chandelier & fairy-light entrance corridor with urns & red carpet",
          "Reinforced group-photo stage apron with no-glare portrait lighting",
        ],
      },
      {
        title: "Feast, Dining & Guest Hospitality",
        items: [
          "400-guest grand reception dinner spread (20+ curated evening items)",
          "5 live foyer stalls (welcome drinks, chaat, ice cream & sweet beeda)",
          "Uniformed floor service crew, buffer plates & 10 km mini-bus shuttle",
        ],
      },
      {
        title: "Photography, Videography & Live Music",
        items: [
          "Professional DJ soundscape, balanced hall acoustics & couple entry cues",
          "Architectural ambient uplighting tuned to your saree & stage palette",
          "Pre-lit photo zones ensuring effortless 4K candid & stage portraits",
        ],
      },
      {
        title: "Floor Management & Ritual Coordination",
        items: [
          "Dedicated floor captain directing VIP elders & queue flow smoothly",
          "Organized 400-guest return gift & thamboolam handover counter",
          "Complete overnight stage dismantling & spotless mandapam sign-off",
        ],
      },
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Grand Reception in Vellore and would like details on Stage Craft & Dining execution.",
  },
  {
    num: "04",
    slug: "feast-hospitality",
    title: "Feast, Haldi & Hospitality",
    subtitle: "Percussion Welcomes • Live Stalls • 400-Guest Dining",
    guestSummary: "150–400+ Guests · Courtyards, Dining Halls & Pre-Wedding",
    overview:
      "High-spirited Haldi & Sangeet evenings plus disciplined banana-leaf and buffet dining for 400+ guests—animated by Chenda Melam processions, 5 live refreshment counters, and warm family hosting.",
    culturalNote:
      "Food and music define how elders remember an event. We run dedicated pandhi ushers, spotless table turnover, steaming filter coffee, and interactive chaat counters under one supervisor.",
    previewImage:
      "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    previewAlt: "Traditional percussion Chenda Melam welcome on wedding stage",
    imageClass: "h-full w-full object-cover object-[50%_28%]",
    galleryPhotos: [
      {
        src: "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
        alt: "Live Chenda Melam drummers welcoming couple onto floral celebration stage",
        caption: "Chenda Melam Entry",
        width: 1080,
        height: 1080,
        imageClass: "h-full w-full object-cover object-[50%_28%]",
      },
      {
        src: "/images/royal/wed/768247420_17903272323498426_9111678285524270600_n.webp",
        alt: "Emerald botanical hedge wall topped with fresh roses and globe lamps",
        caption: "Botanical Stage",
        width: 1080,
        height: 629,
      },
      {
        src: "/images/wed/wed5.jpg",
        alt: "Pastel lilac draped stage with architectural floral screens",
        caption: "Pastel Sangeet Framing",
        width: 1020,
        height: 566,
      },
      {
        src: "/images/Entrance.webp",
        alt: "Warm illuminated drapery walkway welcoming families into evening festivities",
        caption: "Evening Walkway",
        width: 1079,
        height: 1080,
      },
    ],
    deliverablePillars: [
      {
        title: "Stage, Mandap & Entrance Architecture",
        items: [
          "Circular marigold ring or emerald botanical green-wall focal stage",
          "Haldi brass urlis, bolster divans & washable protective turf runners",
          "Bright Mehendi seating canopy & outdoor courtyard serial lighting",
        ],
      },
      {
        title: "Feast, Dining & Guest Hospitality",
        items: [
          "20+ item grand reception dinner + 15+ item dawn Muhurtham tiffin",
          "Live pani puri, chaat, ice cream, rose milk & filter coffee bars",
          "Uniformed dining captains, extra buffer plates & elders table care",
        ],
      },
      {
        title: "Photography, Videography & Live Music",
        items: [
          "Live Chenda Melam folk percussion & rhythmic Sangeet DJ cues",
          "Dual cordless mics & crisp audio calibration for family dances",
          "High-shutter candid & vertical reel framing for turmeric splashes",
        ],
      },
      {
        title: "Floor Management & Ritual Coordination",
        items: [
          "Aarti & Nalangu brass platters prepped with turmeric & rose petals",
          "Reserved shaded seating rows ensuring senior elders relax comfortably",
          "Rapid post-Haldi surface clean-up & seamless evening reset",
        ],
      },
    ],
    whatsappPrefill:
      "Hi REO, we're planning our Feast, Haldi & Hospitality arrangements and would like details.",
  },
  {
    num: "05",
    slug: "destination-weddings",
    title: "Destination & Regional Weddings",
    subtitle: "Vellore • Katpadi • Yelagiri • Tamil Nadu",
    guestSummary: "200–400+ Guests · Full Two-Day Regional Production",
    overview:
      "Self-contained stage rigging, dawn floristry, culinary teams, and guest transit servicing Yelagiri hills, Kanchipuram temple towns, Ranipet, Ambur, Arcot, and resort venues across Tamil Nadu.",
    culturalNote:
      "Destination weddings require every nail, garland, generator backup, and mini-bus pickup timed cleanly away from city warehouses—our in-house crew travels self-sufficiently.",
    previewImage: "/images/royal/wed/wed6.jpg",
    previewAlt:
      "Sculptural ivory lotus canopy wedding stage with crystal floral garlands",
    imageClass: "h-full w-full object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/royal/wed/wed6.jpg",
        alt: "Sculptural ivory lotus canopy stage with chandeliers",
        caption: "Lotus Canopy Stage",
        width: 1280,
        height: 573,
      },
      {
        src: "/images/Entrance.webp",
        alt: "Fairy-lit peach silk corridor welcoming outstation guests",
        caption: "Outstation Welcome",
        width: 1079,
        height: 1080,
      },
      {
        src: "/images/royal/wed/769294764_17903272713498426_3462190160121176296_n.webp",
        alt: "Deep teal peacock-petal stage draped with jasmine garlands",
        caption: "Teal Peacock Stage",
        width: 1080,
        height: 566,
      },
      {
        src: "/images/muhurtham.jpg",
        alt: "Temple-arch marigold Muhurtham mandapam",
        caption: "Dawn Manavarai",
        width: 1080,
        height: 810,
      },
    ],
    deliverablePillars: [
      {
        title: "Stage, Mandap & Entrance Architecture",
        items: [
          "Pre-fabricated modular mandaps & lotus arches transported on schedule",
          "Resort lawn & hill-station wind-braced canopies and warm lighting",
          "Unified two-day aesthetic linking Haldi, Muhurtham & Reception",
        ],
      },
      {
        title: "Feast, Dining & Guest Hospitality",
        items: [
          "Dedicated mobile hospitality desk welcoming outstation families",
          "Mini-bus & shuttle loops connecting hotels, stations & venues",
          "All-meal planning from welcome high-tea to midnight send-off snacks",
        ],
      },
      {
        title: "Photography, Videography & Live Music",
        items: [
          "Dawn Nadaswaram, evening Chenda Melam & cocktail sound setup",
          "Full-weekend photo, 4K traditional & drone aerial coverage sync",
          "Scheduled golden-hour couple portrait timing beside stage work",
        ],
      },
      {
        title: "Floor Management & Ritual Coordination",
        items: [
          "Single-point regional producer handling hall/resort permissions",
          "Hotel room welcome hampers & return thamboolam inventory",
          "Complete load-out & venue inspection before checkout",
        ],
      },
    ],
    whatsappPrefill:
      "Hi REO, we're planning an outstation / destination wedding in Tamil Nadu and want full production details.",
  },
];
