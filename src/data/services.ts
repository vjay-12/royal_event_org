export interface CelebrationAZItem {
  letter: string;
  title: string;
  detail: string;
}

export interface CelebrationGuide {
  num: string;
  slug: string;
  title: string;
  subtitle: string;
  overview: string;
  culturalNote: string;
  previewImage: string;
  previewAlt: string;
  imageClass: string;
  scaleSpecs: {
    intimate: {
      guests: string;
      scope: string;
    };
    grand: {
      guests: string;
      scope: string;
    };
  };
  includedInBase: string[];
  bespokeAddOns: string[];
  azChecklist: CelebrationAZItem[];
  whatsappPrefill: string;
}

export const CELEBRATION_GUIDES: CelebrationGuide[] = [
  {
    num: "01",
    slug: "muhurtham-temple-mandaps",
    title: "Muhurtham & Temple Mandaps",
    subtitle: "Dawn Rituals • Vaazhai Maram • Sacred Floristry",
    overview:
      "Traditional Tamil Muhurtham setups framed by twin auspicious banana trees, fresh jasmine and marigold garlands, brass kuthuvilakku lamps, live Mangala Vathiyam, and 200-guest dawn tiffin hospitality.",
    culturalNote:
      "Every Muhurtham mandapam is proportioned to the priest's homam sightlines, the couple's seating elevation, and traditional Vaazhai Maram entrance auspiciousness—never blocking elders' blessings or sacred Mangalya Dharanam moments.",
    previewImage: "/images/muhurtham.jpg",
    previewAlt:
      "Traditional temple-arch floral Muhurtham mandapam with fresh marigold, jasmine canopy, and golden backdrop",
    imageClass: "h-full w-full object-cover object-center",
    scaleSpecs: {
      intimate: {
        guests: "150 Guests · Intimate Family Ceremony",
        scope:
          "Single-span temple-arch floral mandapam, twin Vaazhai Maram entrance framing, brass kuthuvilakku pair, live Nadaswaram duo, and banana-leaf dawn tiffin.",
      },
      grand: {
        guests: "400+ Guests · Grand Kalyana Mandapam",
        scope:
          "Full-width carved mandapam backdrop, overhead jasmine blossom canopy, 200-guest morning tiffin (15+ items), Mangala Vathiyam ensemble, mini-bus guest shuttle, and 400 thamboolam bags.",
      },
    },
    includedInBase: [
      "Morning Muhurtham temple-arch floral mandapam",
      "Twin auspicious banana trees (Vaazhai Maram) at entrance",
      "Live Mangala Vathiyam (Nadaswaram & Thavil) ensemble",
      "200-guest morning Muhurtham tiffin (15+ traditional items)",
    ],
    bespokeAddOns: [
      "Oonjal swing floral pillars & Madurai malligai canopies",
      "Separate pure-ghee Satvik priest kitchen prasad counter",
      "Candid 4K Muhurtham cinema & drone temple reveal",
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Muhurtham & Temple Mandap celebration in Vellore and want the A-Z details.",
    azChecklist: [
      { letter: "A", title: "Agni Kundam & Homa Setup", detail: "Fire-safe brick & brass homam enclosure positioned cleanly for Vedic rituals." },
      { letter: "B", title: "Banana Tree Entrance (Vaazhai Maram)", detail: "Fresh twin green banana trees tied with mango leaves at the main mandapam gate." },
      { letter: "C", title: "Clean Priest & Ritual Sightlines", detail: "Low-profile seating and floral margins keeping sacred rites visible to elders." },
      { letter: "D", title: "Degree Filter Coffee Brass Davara", detail: "Aromatic frothy Tamil filter coffee served steaming from 5:30 AM onwards." },
      { letter: "E", title: "Elders Priority Seating & Escorts", detail: "Cushioned front-row chairs and calm assistance for senior family members." },
      { letter: "F", title: "Fresh Malligai & Marigold Garlands", detail: "Dawn-cut jasmine, rose, and marigold strings hung hours before Muhurtham." },
      { letter: "G", title: "Garland & Pooja Tray Coordination", detail: "Every wedding mala, coconut, and betel platter timed cleanly to priest cues." },
      { letter: "H", title: "Hall Dimension Mapping", detail: "Pre-event measurement at Vellore Kalyana Mandapams for pillar and ceiling clearance." },
      { letter: "I", title: "Idli, Ven Pongal & Vadai Breakfast", detail: "200-guest morning tiffin (15+ items) served hot across orderly banana-leaf pandhis." },
      { letter: "J", title: "Jasmine Canopy Overhead", detail: "Suspended floral strings framing the central Manavarai beneath soft warm lights." },
      { letter: "K", title: "Kuthuvilakku & Brass Standing Lamps", detail: "Polished five-wick brass lamps lit symmetrically beside the sacred fire." },
      { letter: "L", title: "Lobby Nameboard & Welcome Easel", detail: "Traditional couple welcome board styled with floral corners at the foyer." },
      { letter: "M", title: "Mangala Vathiyam Dawn Prelude", detail: "Live Nadaswaram and Thavil ensemble elevating Kashi Yatra and Mangalya Dharanam." },
      { letter: "N", title: "Night-to-Dawn Stage Turnover", detail: "Overnight setup team completing all mandap florals before 4:30 AM arrival." },
      { letter: "O", title: "Oonjal Swing Floral Framing", detail: "Decorated wooden swing draped in jasmine and marigold for blessing songs." },
      { letter: "P", title: "Panneer & Sandal Paste Welcome", detail: "Traditional rosewater sprinkler and chandanam platter at the hall threshold." },
      { letter: "Q", title: "Quiet Audio Calibration for Mantras", detail: "Feedback-free lapel and podium mics carrying priest chants clearly across the hall." },
      { letter: "R", title: "Return Thamboolam Bag Desk", detail: "Pre-packed auspicious coconut, turmeric, kumkum, and gift bags ready for distribution." },
      { letter: "S", title: "Seating & Pandhi Ushers", detail: "Uniformed staff guiding outstation relatives cleanly between mandap and dining hall." },
      { letter: "T", title: "Temple-Arch Floral Mouldings", detail: "Sculpted gopuram-inspired marigold and rose arches crafted by senior florists." },
      { letter: "U", title: "Unobstructed Camera & Video Zones", detail: "Marked perimeter angles so photographers capture vows without crowding elders." },
      { letter: "V", title: "Vedic Kalasam & Ritual Table", detail: "Neatly draped pooja tables positioned beside the homam space." },
      { letter: "W", title: "Warm True-Tone Stage Lighting", detail: "Balanced lighting tuned so Kanchipuram zari and silk sarees glow naturally." },
      { letter: "X", title: "eXtra Garland Misting & Petals", detail: "Fresh rose-petal akshata baskets and garland refreshers kept ready for blessings." },
      { letter: "Y", title: "Yelagiri & Regional Venue Travel", detail: "Self-contained mandap rigging teams servicing Vellore and neighbouring temple towns." },
      { letter: "Z", title: "Zero-Stress Hall Handover", detail: "Full dismantling, floral clearing, and venue-clean sign-off after send-off." },
    ],
  },
  {
    num: "02",
    slug: "grand-receptions-stage-craft",
    title: "Grand Receptions & Stage Craft",
    subtitle: "Sculptural Backdrops • Crystal Canopies • Lighting",
    overview:
      "Architectural lotus reliefs, pleated velvet and silk drapery, glowing entrance corridors, DJ & hall lighting, five live refreshment stalls, and 400-guest grand reception dinner execution.",
    culturalNote:
      "A reception stage is where every family portrait lives for generations. We tune stage width, velvet sofa elevation, chandelier glow, and dining hall flow so both the welcome walk and the 400-guest feast feel effortless.",
    previewImage: "/images/wed/wed1.webp",
    previewAlt:
      "Royal violet draped reception stage with illuminated LED lotus wings and crimson-pink florals",
    imageClass: "h-full w-full scale-[1.06] object-cover object-center",
    scaleSpecs: {
      intimate: {
        guests: "150 Guests · Intimate Family Ceremony",
        scope:
          "Pastel silk or botanical reception stage, velvet couple settee, warm fairy-light entrance arch, acoustic music system, and curated 150-guest reception dinner.",
      },
      grand: {
        guests: "400+ Guests · Grand Kalyana Mandapam",
        scope:
          "Full sculptural LED/lotus reception backdrop, draped chandelier corridor, 400-guest grand dinner (20+ items), 5 live refreshment stalls, DJ, shuttle transport, and 400 return gifts.",
      },
    },
    includedInBase: [
      "Custom Reception sculptural stage & velvet couple seating",
      "Draped welcome corridor, floral urns & outdoor lighting",
      "400-guest grand reception dinner (20+ curated items)",
      "DJ, 5 live stalls, uniformed staff, mini-bus shuttle & 400 gifts",
    ],
    bespokeAddOns: [
      "Cold-pyro, low-fog & sparkler grand couple entry",
      "4K same-day reception teaser edit screened on hall LED walls",
      "Arcot Makkan Peda & specialty live dessert counters",
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Grand Reception in Vellore and want details on your Stage Craft & Dinner suite.",
    azChecklist: [
      { letter: "A", title: "Architectural Stage Framing", detail: "Wide-span pleated silk, LED lotus wings, or custom monogrammed crests." },
      { letter: "B", title: "Buffet & Banana-Leaf Dining Flow", detail: "Dual-line reception dining layout preventing hall bottlenecks for 400+ guests." },
      { letter: "C", title: "Crystal Chandeliers & Canopy", detail: "Warm cascading chandeliers anchored safely over the entrance and central stage." },
      { letter: "D", title: "DJ & Reception Soundscape", detail: "Professional DJ console, balanced hall acoustics, and upbeat evening playlist." },
      { letter: "E", title: "Elevated Group Photo Apron", detail: "Reinforced, spacious stage floor accommodating large family portraits comfortably." },
      { letter: "F", title: "Fairy-Light Welcome Corridor", detail: "Peach and amber chiffon entrance walk lined with ornate floral urns." },
      { letter: "G", title: "Grand 20+ Item Dinner Spread", detail: "Curated evening feast with sweets, specialty curries, starters, and biriyani/rice." },
      { letter: "H", title: "Host & Couple VIP Lounge Care", detail: "Dedicated backstage runner keeping refreshments ready before stage entry." },
      { letter: "I", title: "Ice Cream & Live Dessert Counter", detail: "Chilled artisanal ice cream and warm gulab jamun bar included in dining." },
      { letter: "J", title: "Jaanvaasam & Couple Entry Cueing", detail: "Synchronized music, lighting, and floral shower for the evening arrival." },
      { letter: "K", title: "Kalyana Mandapam Facade Lighting", detail: "Warm exterior flood and serial lighting highlighting the venue entrance at dusk." },
      { letter: "L", title: "Live 5-Stall Refreshment Foyer", detail: "Welcome drinks, chaat, snacks, sweet paan/beeda, and specialty counters." },
      { letter: "M", title: "Mini-Bus Guest Transport (~10 km)", detail: "Coordinated shuttle loops connecting hotels, bus stand, and hall." },
      { letter: "N", title: "No-Glare Camera Spot Calibration", detail: "Warm stage washes balanced for crisp candid and portrait photography." },
      { letter: "O", title: "Ornate Floral Pedestals & Urns", detail: "Symmetrical brass and ivory pillar florals framing the couple sofa." },
      { letter: "P", title: "Plush Royal Velvet Settee", detail: "Curated contemporary or carved teakwood sofa tailored to stage palette." },
      { letter: "Q", title: "Quick Queue & VIP Table Ushers", detail: "Courteous uniformed staff directing elders straight to seated service." },
      { letter: "R", title: "Red Carpet Walkway Runner", detail: "Freshly laid, cleanly taped aisle carpet leading from gate to stage steps." },
      { letter: "S", title: "Service Staff & Floor Captain", detail: "Uniformed hospitality crew maintaining spotless tables and swift refills." },
      { letter: "T", title: "Thamboolam & Return Gift Counter", detail: "Organized exit desk distributing 400 packed return gifts cleanly." },
      { letter: "U", title: "Uplighting Color Harmony", detail: "Programmable ambient hall lighting matching royal violet, blush, or ivory drapes." },
      { letter: "V", title: "Valet & Arrival Drop-Off Zone", detail: "Marked arrival path keeping senior family members close to foyer steps." },
      { letter: "W", title: "Washroom & Handwash Attendants", detail: "Stocked handwash bays with clean towels, soap, and continuous upkeep." },
      { letter: "X", title: "eXtra Buffer Plates Guarantee", detail: "Built-in surplus dinner capacity so late-arriving guests dine warmly." },
      { letter: "Y", title: "Your Custom Monogram Crest", detail: "Couple initials centered cleanly in floral wreath or carved gold medallion." },
      { letter: "Z", title: "Zero-Clutter Farewell Wrap", detail: "Complete late-night stage teardown and hall handover after send-off." },
    ],
  },
  {
    num: "03",
    slug: "haldi-mehendi-sangeet",
    title: "Haldi, Mehendi & Sangeet",
    subtitle: "Percussion Welcomes • Live Stalls • Folk Energy",
    overview:
      "High-spirited pre-wedding gatherings animated by Chenda Melam processions, bright floral ring arches, botanical green walls, interactive beverage & chaat stalls, and rhythmic sound setups.",
    culturalNote:
      "Haldi, Nalangu, and Sangeet evenings set the emotional warmth for both families meeting for the first time. We pair vibrant South Indian folk energy with stain-conscious surface prep and effortless snack hospitality.",
    previewImage:
      "/images/royal/wed/625509619_17875339416498426_7536678926800242364_n.webp",
    previewAlt: "Traditional percussion Chenda Melam welcome on wedding stage",
    imageClass: "h-full w-full object-cover object-[50%_28%]",
    scaleSpecs: {
      intimate: {
        guests: "150 Guests · Intimate Family Ceremony",
        scope:
          "Circular marigold or botanical ring backdrop, Haldi brass urli & bolster seating, interactive chaat & fresh-juice stall, and acoustic/DJ music.",
      },
      grand: {
        guests: "400+ Guests · Grand Kalyana Mandapam",
        scope:
          "Full Chenda Melam percussion welcome, dual Haldi/Sangeet stage setup, 5 live refreshment counters, dance floor lighting, and coordinated evening dinner.",
      },
    },
    includedInBase: [
      "Circular floral ring or emerald botanical stage backdrop",
      "5 interactive refreshment, chaat & welcome drink stalls",
      "DJ, wireless mics & festive dance-floor sound reinforcement",
      "Uniformed hospitality crew for snacks & floor upkeep",
    ],
    bespokeAddOns: [
      "Live Chenda Melam & traditional folk percussion troupe",
      "Brass urlis with floating rose/marigold petals & Haldi platters",
      "Mehendi artist canopies, bangle bar & colorful cushion lounges",
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Haldi, Mehendi & Sangeet celebration and want the A-Z details.",
    azChecklist: [
      { letter: "A", title: "Aarti & Nalangu Platter Styling", detail: "Decorated brass trays with turmeric, kumkum, and sandal paste ready for rituals." },
      { letter: "B", title: "Botanical Green-Wall Backdrop", detail: "Lush emerald hedge stage framed with mixed roses and warm globe lamps." },
      { letter: "C", title: "Chenda Melam Percussion Entry", detail: "Live traditional drummers heralding the couple and families onto stage." },
      { letter: "D", title: "Dance-Floor Lighting & Truss", detail: "Warm party washes and dynamic lighting tailored for family Sangeet performances." },
      { letter: "E", title: "Easy-Clean Turfs & Runners", detail: "Protective synthetic grass and washable carpets under Haldi splash zones." },
      { letter: "F", title: "Fresh Marigold & Rose Petal Showers", detail: "Abundant petal baskets prepped for playful Haldi and blessing circles." },
      { letter: "G", title: "Guest Games & MC Mic Setup", detail: "Dual cordless mics ready for family tributes, Antakshari, and anchors." },
      { letter: "H", title: "Haldi Brass Urli & Bolsters", detail: "Low ethnic divans, marigold garlands, and traditional brass water vessels." },
      { letter: "I", title: "Interactive Chaat & Pani Puri Stall", detail: "Crisp live street-food counters keeping guests refreshed between dances." },
      { letter: "J", title: "Juice, Rose Milk & Mojito Bar", detail: "Chilled non-alcoholic welcome beverages garnished with mint and rose petals." },
      { letter: "K", title: "Kids & Youth Snack Corners", detail: "Popcorn, sweet corn, and mini-dessert bites loved by younger relatives." },
      { letter: "L", title: "Lounge Seating & Cushions", detail: "Colorful bolsters and relaxed cluster chairs arranged around the dance floor." },
      { letter: "M", title: "Mehendi Corner Canopy & Lights", detail: "Bright task lighting and comfortable chairs set aside for henna artists." },
      { letter: "N", title: "Non-Stop Playlist & Track Cueing", detail: "Pre-vetted family performance tracks cued smoothly with zero awkward pauses." },
      { letter: "O", title: "Outdoor Courtyard & Lawn Rigging", detail: "Festive serial bulb canopies strung cleanly across open terraces or lawns." },
      { letter: "P", title: "Photo-Ready Circular Floral Arch", detail: "Crimson, yellow, and blush floral ring framing candid family portraits." },
      { letter: "Q", title: "Quick Towel & Refreshment Service", detail: "Wet wipes, handwash stations, and chilled drinks beside the Haldi ring." },
      { letter: "R", title: "Rhythmic Dhol & Folk Interludes", detail: "High-energy live beats bridging traditional ceremonies and evening Sangeet." },
      { letter: "S", title: "Sound Limiter & Neighbour Care", detail: "Clean audio dispersion tuned to venue guidelines without distortion." },
      { letter: "T", title: "Tea, Filter Coffee & Evening Bajji", detail: "Hot South Indian evening tiffin snacks served crisp during Mehendi." },
      { letter: "U", title: "Umbrella & Shade Canopies", detail: "Festive colorful parasols shielding daytime outdoor Haldi guests from sun." },
      { letter: "V", title: "Vertical Reel & Candid Moments", detail: "High-shutter action framing capturing turmeric splashes and dance moves." },
      { letter: "W", title: "Welcome Bangle & Gajara Favours", detail: "Optional fresh jasmine gajara strings and glass bangles for guests." },
      { letter: "X", title: "eXtra Seating Buffers for Relatives", detail: "Reserved shaded seating rows ensuring elders enjoy Sangeet comfortably." },
      { letter: "Y", title: "Yellow & Ivory Floral Palettes", detail: "Harmonized marigold, chrysanthemum, and white jasmine decor combinations." },
      { letter: "Z", title: "Zero-Stain Surface & Floor Care", detail: "Swift post-Haldi floor wipe-down and seamless reset before the evening event." },
    ],
  },
  {
    num: "04",
    slug: "milestone-birthdays-1st-year",
    title: "Milestone Birthdays & 1st Year Parties",
    subtitle: "Organic Balloon Rings • Neon Signage • Custom Cutouts",
    overview:
      "Tailored first-birthday butterfly gardens, marquee letter installations, milestone portrait easels, organic double-stuffed balloon rings, dessert pedestals, and joyful family hospitality.",
    culturalNote:
      "Whether celebrating a baby's first birthday in Vellore or an elder's 60th Shashtiabdapoorthi milestone, we build bespoke photo-ready stages hours ahead of arrival so parents enjoy every moment with their child.",
    previewImage: "/images/bd/bd3.jpg",
    previewAlt:
      "Custom first birthday butterfly garden backdrop with marquee name letters and milestone portrait easel",
    imageClass: "h-full w-full object-cover object-center",
    scaleSpecs: {
      intimate: {
        guests: "150 Guests · Intimate Home, Lawn or Banquet",
        scope:
          "Custom theme backdrop or organic balloon ring with neon signage, illuminated marquee name letters, cake pedestal trio, milestone photo easel, and snack stalls.",
      },
      grand: {
        guests: "400+ Guests · Grand Banquet Hall",
        scope:
          "Full-stage custom cutout & butterfly theme world, 5 live kids & family food stalls, full birthday feast dinner, MC & games host, return-gift station, and photo/reel coverage.",
      },
    },
    includedInBase: [
      "Custom theme backdrop or organic double-stuffed balloon ring",
      "Illuminated marquee name letters & script neon signage",
      "Milestone 12-month portrait easel & tiered cake pedestals",
      "Uniformed setup, snack stalls & full post-party teardown",
    ],
    bespokeAddOns: [
      "Custom life-size child cutouts, 3D butterflies & wing lamps",
      "Kids snack counters (cotton candy, popcorn, chocolate fountain)",
      "Full birthday banquet dinner, DJ, magician/MC & curated return gifts",
    ],
    whatsappPrefill:
      "Hi REO, we're planning a Milestone Birthday / 1st Year Party and want the A-Z celebration details.",
    azChecklist: [
      { letter: "A", title: "Age Marquee & Name Lettering", detail: "Warm bulb-lit floor marquee letters spelling the birthday star's name." },
      { letter: "B", title: "Balloon Ring & Organic Garlands", detail: "Double-stuffed pastel, chrome-gold, or azure balloons sculpted smoothly." },
      { letter: "C", title: "Custom Theme Character Cutouts", detail: "Crisp matte foam-board standees matching butterfly, safari, or pastel themes." },
      { letter: "D", title: "Dessert & Cake Pedestal Trio", detail: "Wrapped cylindrical plinths staged cleanly for the birthday cake and cupcakes." },
      { letter: "E", title: "Entrance Balloon Pillars & Welcome", detail: "Twin welcome balloon columns framing an illustrated milestone board." },
      { letter: "F", title: "Fairy & Wing Accent Lamps", detail: "Glowing butterfly floor lamps adding soft enchantment to first birthdays." },
      { letter: "G", title: "Green Hedge & Floral Backdrops", detail: "Botanical lawn walls or crimson rose backdrops paired with neon script." },
      { letter: "H", title: "High-Safety Rigging & Anchors", detail: "Weighted backdrop frames and child-safe taped cables throughout play areas." },
      { letter: "I", title: "Illuminated Happy Birthday Neon", detail: "Warm-glow acrylic neon script centered cleanly inside balloon rings." },
      { letter: "J", title: "Joyful Kids Games & Emcee Host", detail: "Engaging family games, cake-cutting countdowns, and interactive fun." },
      { letter: "K", title: "Keepsake Return-Gift Desk", detail: "Curated children's stationery, hampers, or sweet boxes arranged for guests." },
      { letter: "L", title: "Live Popcorn & Cotton Candy Stalls", detail: "Freshly spun candy floss and warm popcorn counters loved by all ages." },
      { letter: "M", title: "Milestone 12-Month Portrait Easel", detail: "Framed monthly growth collage displayed beside the stage entrance." },
      { letter: "N", title: "No-Glare Backdrop Matte Finish", detail: "Fabric and matte-flex backdrops chosen so flash photography never glares." },
      { letter: "O", title: "Outdoor Lawn & Terrace Setups", detail: "Wind-braced outdoor balloon rings and warm uplighting for evening parties." },
      { letter: "P", title: "Pre-Event Early Completion", detail: "Stage and pedestals finished 2 hours before invite time for relaxed family photos." },
      { letter: "Q", title: "Quick-Serve Kids Dinner Buffets", detail: "Kid-friendly pasta, mini-idli, pav bhaji, and classic adult dinner spreads." },
      { letter: "R", title: "Red Carpet & Seating Layout", detail: "Clean stage carpet and family lounge clusters facing the cake table." },
      { letter: "S", title: "Sound & Upbeat Family Playlist", detail: "Clear music reinforcement for cake-cutting songs and dance games." },
      { letter: "T", title: "Tiered Cupcake & Candy Stands", detail: "Golden Ferris-wheel and brass multi-tier stands styling sweet treats." },
      { letter: "U", title: "Uplighting Color Wash", detail: "Warm amber, lavender, or cobalt par-lights bathing curtains and florals." },
      { letter: "V", title: "Vertical Birthday Highlight Reel", detail: "Short 9:16 celebratory video capturing cake cutting and family laughter." },
      { letter: "W", title: "Welcome Drinks & Ice Cream Bar", detail: "Chilled badam milk, rose milk, and double-scoop ice cream stalls." },
      { letter: "X", title: "eXtra Seating for Grandparents", detail: "Comfortable front-row chairs keeping elders close to the cake ceremony." },
      { letter: "Y", title: "Your Bespoke Theme Palette", detail: "Custom Pantone-matched lilac, powder blue, sage, or crimson styling." },
      { letter: "Z", title: "Zero-Hassle Post-Party Pack-Up", detail: "Complete balloon clearing, prop dismantling, and neat hall handover." },
    ],
  },
];
