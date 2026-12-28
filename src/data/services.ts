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
  galleryPhotos: ChapterGalleryPhoto[];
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
    slug: "muhurtham-temple-mandaps",
    title: "Muhurtham & Temple Mandaps",
    subtitle: "Dawn Rituals • Vaazhai Maram • Sacred Floristry",
    guestSummary: "150–700 Guests · Intimate to Grand Kalyana Mandapams",
    overview:
      "Traditional Tamil Muhurtham setups framed by twin auspicious banana trees, fresh jasmine and marigold garlands, brass kuthuvilakku lamps, live Mangala Vathiyam, and 200-guest dawn tiffin hospitality.",
    culturalNote:
      "Every Muhurtham mandapam is proportioned to the priest's homam sightlines, the couple's seating elevation, and traditional Vaazhai Maram entrance auspiciousness—never blocking elders' blessings or sacred Mangalya Dharanam moments.",
    previewImage: "/images/muhurtham/muhurtham-manavarai-02.webp",
    previewAlt:
      "Tamil Muhurtham Manavarai mandap framed by twin banana trees, brass kuthuvilakku lamps, and fresh jasmine garlands",
    imageClass: "h-full w-full object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/muhurtham/temple-bg-01.webp",
        alt: "Golden-pillared temple Muhurtham mandapam adorned with vibrant floral arches",
        caption: "Temple Pillar Mandapam",
        width: 1600,
        height: 720,
      },
      {
        src: "/images/muhurtham/muhurtham-manavarai-02.webp",
        alt: "Tamil Muhurtham Manavarai four-pillar mandap with twin banana trees, jasmine, and pooja trays",
        caption: "Vaazhai Maram Manavarai",
        width: 1440,
        height: 1080,
      },
      {
        src: "/images/muhurtham/muhurtham-garland-03.webp",
        alt: "Temple-arch floral Muhurtham mandapam crafted with fresh marigold and jasmine canopy",
        caption: "Garland Arch Stage",
        width: 1080,
        height: 810,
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
      "Hi REO, we're planning a Muhurtham & Temple Mandap celebration and would like details on Mandap & Feast execution.",
  },
  {
    num: "02",
    slug: "grand-receptions-stage-craft",
    title: "Grand Receptions & Stage Craft",
    subtitle: "Sculptural Backdrops • Crystal Canopies • Lighting",
    guestSummary: "150–700 Guests · Sculptural Stages & Grand Virundhu",
    overview:
      "Architectural lotus reliefs, pleated velvet and silk drapery, glowing entrance corridors, DJ & hall lighting, five live refreshment stalls, and up to 700-guest grand reception dinner execution.",
    culturalNote:
      "A reception stage is where every family portrait lives for generations. We tune stage width, velvet sofa elevation, chandelier glow, and dining hall flow so both the welcome walk and the 700-guest feast feel effortless.",
    previewImage: "/images/receptions/reception-violet-wings-01.webp",
    previewAlt:
      "Royal violet draped reception stage with illuminated LED lotus wings and crimson-pink florals",
    imageClass: "h-full w-full scale-[1.06] object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/receptions/reception-violet-wings-01.webp",
        alt: "Royal violet draped reception stage with LED lotus wings and floral borders",
        caption: "Royal Violet Wings Stage",
        width: 1080,
        height: 788,
        imageClass: "h-full w-full scale-[1.06] object-cover object-center",
      },
      {
        src: "/images/receptions/reception-lotus-canopy-02.webp",
        alt: "Sculptural ivory lotus relief reception backdrop with crystal garlands",
        caption: "Lotus Canopy Craft",
        width: 1280,
        height: 573,
      },
      {
        src: "/images/receptions/reception-champagne-drapes-03.webp",
        alt: "Warm champagne fairy-light curtain stage with carved antique seating",
        caption: "Champagne Lighting",
        width: 1080,
        height: 600,
      },
      {
        src: "/images/receptions/reception-lilac-waves-04.webp",
        alt: "Pastel lilac pleated drapery with sculptural floral wave frames",
        caption: "Pastel Lilac Stage",
        width: 1020,
        height: 566,
      },
      {
        src: "/images/receptions/reception-grand-wed-05.webp",
        alt: "Peacock-teal velvet reception stage with illuminated lotus wings and crystal chandeliers",
        caption: "Grand Teal Lotus Stage",
        width: 1920,
        height: 1080,
      },
      {
        src: "/images/receptions/reception-stage-hp-06.jpeg",
        alt: "Crimson and metallic gold pleated reception stage with HP monogram crest",
        caption: "Gold HP Monogram Stage",
        width: 4096,
        height: 1872,
      },
      {
        src: "/images/receptions/reception-stage-sj-07.jpeg",
        alt: "Plum velvet reception stage with hanging jasmine canopies and twin chandeliers",
        caption: "Jasmine Canopy SJ Stage",
        width: 4096,
        height: 1872,
      },
      {
        src: "/images/receptions/reception-stage-wed-08.webp",
        alt: "Ivory chrysanthemum floral arch stage with antique carved settee",
        caption: "Classic PK Floral Stage",
        width: 1080,
        height: 688,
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
          "Up to 700-guest grand reception dinner spread (20+ curated items)",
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
          "Organized up to 700-guest return gift & thamboolam handover desk",
          "Complete overnight stage dismantling & spotless mandapam sign-off",
        ],
      },
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Grand Reception and would like details on Stage Craft & Dining execution.",
  },
  {
    num: "03",
    slug: "haldi-mehendi-sangeet",
    title: "Haldi, Mehendi & Sangeet",
    subtitle: "Percussion Welcomes • Live Stalls • Folk Energy",
    guestSummary: "150–700 Guests · Courtyards, Lawns & Pre-Wedding Evenings",
    overview:
      "High-spirited pre-wedding gatherings animated by Chenda Melam processions, bright floral ring arches, botanical green walls, interactive beverage & chaat stalls, and rhythmic sound setups.",
    culturalNote:
      "Haldi, Nalangu, and Sangeet evenings set the emotional warmth for both families meeting for the first time. We pair vibrant South Indian folk energy with stain-conscious surface prep and effortless snack hospitality.",
    previewImage: "/images/haldi-mehendi-sangeet/mehendi-bridal-closeup-01.jpg",
    previewAlt:
      "Close-up of traditional bridal mehendi cone application on hands resting over velvet cushion under warm lights",
    imageClass: "h-full w-full object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/haldi-mehendi-sangeet/mehendi-bridal-closeup-01.jpg",
        alt: "Close-up of traditional bridal mehendi application over velvet bolster",
        caption: "Bridal Mehendi Artistry",
        width: 545,
        height: 407,
      },
      {
        src: "/images/milestones/milestone-chenda-melam-01.webp",
        alt: "Live Chenda Melam drummers welcoming couple onto floral celebration stage",
        caption: "Chenda Melam Entry",
        width: 1080,
        height: 1080,
        imageClass: "h-full w-full object-cover object-[50%_28%]",
      },
      {
        src: "/images/lookbook/lookbook-emerald-botanical-03.webp",
        alt: "Emerald botanical hedge wall topped with fresh roses and globe lamps",
        caption: "Botanical Stage",
        width: 1080,
        height: 629,
      },
      {
        src: "/images/receptions/reception-lilac-waves-04.webp",
        alt: "Pastel lilac draped stage with architectural floral screens",
        caption: "Pastel Sangeet Framing",
        width: 1020,
        height: 566,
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
          "Live pani puri, chaat & South Indian evening tiffin refreshment stalls",
          "Chilled rose milk, badam milk & fresh mint mojito welcome bar",
          "Quick towel, handwash & chilled drink service beside Haldi zones",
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
      "Hi REO, we're planning a Haldi, Mehendi & Sangeet celebration and would like details on Decor, Percussion & Hospitality.",
  },
  {
    num: "04",
    slug: "milestone-birthdays-1st-year",
    title: "Milestone Birthdays & 1st Year Parties",
    subtitle: "Organic Balloon Rings • Neon Signage • Custom Cutouts",
    guestSummary: "150–700 Guests · Home Lawns to Banquet Halls",
    overview:
      "Tailored first-birthday butterfly gardens, marquee letter installations, milestone portrait easels, organic double-stuffed balloon rings, dessert pedestals, and joyful family hospitality.",
    culturalNote:
      "Whether celebrating a baby's first birthday in Vellore or an elder's 60th Shashtiabdapoorthi milestone, we build bespoke photo-ready stages hours ahead of arrival so parents enjoy every moment with their child.",
    previewImage: "/images/milestones/milestone-rose-safari-birthday-04.webp",
    previewAlt:
      "Crimson rose milestone celebration arch paired with metallic balloons and dessert plinths",
    imageClass: "h-full w-full object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/milestones/milestone-butterfly-birthday-02.webp",
        alt: "Krithvika butterfly garden first birthday backdrop with marquee name letters",
        caption: "Custom Theme Stage",
        width: 1360,
        height: 621,
      },
      {
        src: "/images/milestones/milestone-sky-balloon-ring-03.webp",
        alt: "Outdoor lawn installation with powder-blue, white, and gold balloon ring",
        caption: "Lawn Balloon Ring",
        width: 838,
        height: 1080,
        imageClass: "h-full w-full object-cover object-[50%_30%]",
      },
      {
        src: "/images/milestones/milestone-rose-safari-birthday-04.webp",
        alt: "Crimson rose backdrop paired with metallic balloon arch and cake pedestals",
        caption: "Cake & Plinth Styling",
        width: 1080,
        height: 907,
      },
      {
        src: "/images/milestones/milestone-botanical-neon-05.webp",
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
      "Hi REO, we're planning a Milestone Birthday / 1st Year Party and would like details on Stage Styling & Hospitality.",
  },
  {
    num: "05",
    slug: "corporate-events-gala-nights",
    title: "Corporate Events & Gala Nights",
    subtitle: "LED Stages • Conferences • Executive Hospitality",
    guestSummary: "100–700 Guests · Conventions, Summits & Annual Galas",
    overview:
      "Turnkey production for corporate conferences, medical & institutional summits, product launches, dealer meets, and annual gala dinners across Vellore and Tamil Nadu.",
    culturalNote:
      "Corporate and institutional events run on exact audio clarity, brand-accurate backdrop printing, and swift executive banquet pacing—managed by one accountable production lead from rig-in to teardown.",
    previewImage: "/images/corporate/corporate-gala-stage-01.webp",
    previewAlt:
      "Corporate conference and gala banquet hall with LED stage screen and structured round-table seating",
    imageClass: "h-full w-full object-cover object-center",
    galleryPhotos: [
      {
        src: "/images/corporate/corporate-gala-stage-01.webp",
        alt: "Corporate conference hall with geometric LED stage and banquet tables",
        caption: "LED Stage & Hall",
        width: 1000,
        height: 666,
      },
      {
        src: "/images/corporate/corporate-banquet-hall-02.webp",
        alt: "Chandelier convention hall arranged for executive keynote and dining",
        caption: "Executive Banquet",
        width: 1000,
        height: 669,
      },
      {
        src: "/images/hero/entrance-corridor-01.webp",
        alt: "Illuminated arrival walkway welcoming corporate guests and delegates",
        caption: "VIP Arrival Corridor",
        width: 1079,
        height: 1080,
      },
      {
        src: "/images/receptions/reception-violet-wings-01.webp",
        alt: "Grand evening stage lighting and audio setup for gala awards",
        caption: "Awards Night Lighting",
        width: 1080,
        height: 788,
        imageClass: "h-full w-full scale-[1.06] object-cover object-center",
      },
    ],
    deliverablePillars: [
      {
        title: "Stage, Mandap & Entrance Architecture",
        items: [
          "High-contrast LED wall, custom flex branding & acrylic podium builds",
          "Structured round-table linen drapers, chair bows & VIP dais riser",
          "Registration foyer desks, standee totems & red carpet arrival lane",
        ],
      },
      {
        title: "Feast, Dining & Guest Hospitality",
        items: [
          "Welcome tea/coffee counters, executive snacks & plated or buffet lunch",
          "High-volume dinner hospitality scaling smoothly up to 700 delegates",
          "Uniformed banquet stewards keeping session breaks punctual",
        ],
      },
      {
        title: "Photography, Videography & Live Music",
        items: [
          "Line-array hall acoustics, wireless lapel/podium mics & AV switcher",
          "Balanced camera key lighting for keynote speeches & award handoffs",
          "Event photography, corporate highlight reel & acoustic ambient music",
        ],
      },
      {
        title: "Floor Management & Ritual Coordination",
        items: [
          "Cue-sheet stage caller managing speaker entries, lamps & trophies",
          "Dedicated delegate hospitality runner & power backup coordination",
          "Prompt overnight breakdown & zero-clutter venue handover",
        ],
      },
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Corporate Event / Gala and would like details on Production & Banquet execution.",
  },
];
