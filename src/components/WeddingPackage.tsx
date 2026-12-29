"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
const PILLAR_INTERVAL_MS = 3000;
const PHOTO_INTERVAL_MS = 2000;

interface PillarPhoto {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface PackagePillar {
  num: string;
  title: string;
  inclusions: string[];
  photos: PillarPhoto[];
}

const PACKAGE_PILLARS: PackagePillar[] = [
  {
    num: "01",
    title: "Mandap, Entry & Traditions",
    inclusions: [
      "Architectural temple pillars & Muhurtham mandapam",
      "Fresh floral stage backdrop & custom reception styling",
      "Grand entrance arch, Vaazhai Maram & welcome setup",
      "Brass lamps, Kuthuvilakku & sacred ritual table arrangement",
    ],
    photos: [
      {
        src: "/images/muhurtham/temple-bg-01.webp",
        alt: "Golden temple pillar Muhurtham mandapam with fresh marigold garlands",
      },
      {
        src: "/images/hero/entrance-corridor-01.webp",
        alt: "Grand draped peach silk entrance corridor illuminated with chandeliers",
      },
      {
        src: "/images/muhurtham/muhurtham-manavarai-02.webp",
        alt: "Traditional Vaazhai Maram four-pillar Manavarai with brass lamps",
      },
      {
        src: "/images/muhurtham/muhurtham-garland-03.webp",
        alt: "Layered jasmine and marigold garland temple mandap arch",
      },
      {
        src: "/images/package/traditions-aarti-return-gifts.webp",
        alt: "Curated Seer Varisai aarti platters and traditional return gift presentation",
        objectPosition: "object-[50%_62%]",
      },
      {
        src: "/images/hero/temple-mandap-02.webp",
        alt: "Sacred temple-pillar Muhurtham mandap setup with brass lamps and florals",
      },
    ],
  },
  {
    num: "02",
    title: "Dining & Feast Hospitality",
    inclusions: [
      "700-guest split: 500 Reception + 200 Muhurtham dining service",
      "Authentic Pure Veg & Non-Veg multi-cuisine menus",
      "South Indian traditional, North Indian & Chinese live options",
      "Interactive live buffet counters & evening snack stations",
      "Fresh welcome drinks, traditional dessert & beverage bar",
      "Uniformed banana-leaf service coordination & trained catering staff",
    ],
    photos: [
      {
        src: "/images/package/feast-veg-banana-leaf.webp",
        alt: "Authentic vegetarian banana-leaf wedding virundhu with paneer masala, biryani, parotta and sweets",
        objectPosition: "object-center",
      },
      {
        src: "/images/package/feast-nonveg-banana-leaf.webp",
        alt: "Grand non-vegetarian mutton biryani banana-leaf feast with chicken 65, fish fry and curry",
        objectPosition: "object-center",
      },
      {
        src: "/images/corporate/corporate-banquet-hall-02.webp",
        alt: "Formal grand ballroom banquet table setup with chandelier lighting",
        objectPosition: "object-center",
      },
      {
        src: "/images/corporate/corporate-gala-stage-01.webp",
        alt: "Structured round-table feast dining hall coordinated by hospitality crew",
        objectPosition: "object-center",
      },
      {
        src: "/images/receptions/reception-stage-sj-07.jpeg",
        alt: "Grand Kalyana Mandapam hall prepared for 700-guest dining & reception",
        objectPosition: "object-center",
      },
      {
        src: "/images/package/traditions-aarti-return-gifts.webp",
        alt: "Curated welcome platters, sweets and fruit trays at the hospitality desk",
        objectPosition: "object-[50%_62%]",
      },
    ],
  },
  {
    num: "03",
    title: "Photo, Video & Entertainment",
    inclusions: [
      "4K cinematic photography & videography coverage",
      "Traditional live Nadaswaram / Mangala Vathiyam ensemble",
      "Professional reception DJ, sound system & stage lighting",
      "Dedicated candid & family portrait coordination",
    ],
    photos: [
      {
        src: "/images/package/entertainment-dj-console.webp",
        alt: "Live DJ mixing console, dual-platter deck and illuminated reception sound setup",
        objectPosition: "object-[50%_78%]",
      },
      {
        src: "/images/milestones/milestone-chenda-melam-01.webp",
        alt: "Live traditional Mangala Vathiyam and Chenda Melam procession on stage",
        objectPosition: "object-[50%_25%]",
      },
      {
        src: "/images/receptions/reception-grand-wed-05.webp",
        alt: "Peacock-teal illuminated reception stage tuned for 4K portraits",
        objectPosition: "object-center",
      },
      {
        src: "/images/receptions/reception-champagne-drapes-03.webp",
        alt: "Warm champagne fairy-light reception stage lighting & antique seating",
        objectPosition: "object-center",
      },
      {
        src: "/images/hero/violet-wings-stage-04_edit.jpg",
        alt: "Architectural LED lotus wings reception stage illuminated for evening coverage",
        objectPosition: "object-center",
      },
      {
        src: "/images/lookbook/lookbook-floral-ring-arch-02.webp",
        alt: "Portrait floral ring archway and glowing stage lighting installation",
        objectPosition: "object-center",
      },
    ],
  },
  {
    num: "04",
    title: "Styling, Crew & Coordination",
    inclusions: [
      "Bridal makeup & styling coordination",
      "Trained bouncers & guest safety / crowd management",
      "End-to-end single-team on-site event coordination",
      "Curated return gifts arrangement & guest hospitality desk",
    ],
    photos: [
      {
        src: "/images/package/crew-bouncers-security.webp",
        alt: "Uniformed REO event security and bouncers crew stationed at reception entrance",
        objectPosition: "object-[50%_22%]",
      },
      {
        src: "/images/haldi-mehendi-sangeet/mehendi-bridal-closeup-01.jpg",
        alt: "Bridal styling and traditional henna craftsmanship",
        objectPosition: "object-center",
      },
      {
        src: "/images/package/traditions-aarti-return-gifts.webp",
        alt: "Curated Seer Varisai aarti plates and guest return gift coordination",
        objectPosition: "object-[50%_62%]",
      },
      {
        src: "/images/receptions/reception-lotus-canopy-02.webp",
        alt: "Sculptural ivory lotus stage coordinated end-to-end by single REO crew",
        objectPosition: "object-center",
      },
      {
        src: "/images/receptions/reception-stage-hp-06.jpeg",
        alt: "Crimson and metallic-gold monogram stage with full floor coordination",
        objectPosition: "object-center",
      },
      {
        src: "/images/receptions/reception-lilac-waves-04.webp",
        alt: "Pastel lilac draped reception set executed seamlessly on schedule",
        objectPosition: "object-center",
      },
    ],
  },
];

export default function WeddingPackage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isInstantReset, setIsInstantReset] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  const activePillar = PACKAGE_PILLARS[activeIndex];
  const totalPhotos = activePillar.photos.length;
  const activeDot = trackIndex % totalPhotos;
  const loopPhotos = [...activePillar.photos, ...activePillar.photos.slice(0, 3)];

  const selectPillar = useCallback((idx: number) => {
    setActiveIndex(idx);
    setIsInstantReset(true);
    setTrackIndex(0);
  }, []);

  const jumpToPhoto = useCallback((idx: number) => {
    setIsInstantReset(false);
    setTrackIndex(idx);
  }, []);

  // 3-second automatic pillar cycling (pauses on hover/focus/click)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PACKAGE_PILLARS.length);
      setIsInstantReset(true);
      setTrackIndex(0);
    }, PILLAR_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // 2-second automatic photo carousel advance inside active pillar (pauses on photo hover)
  useEffect(() => {
    if (isCarouselPaused) return;
    const timer = window.setInterval(() => {
      setIsInstantReset(false);
      setTrackIndex((prev) => (prev >= totalPhotos ? 1 : prev + 1));
    }, PHOTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, isCarouselPaused, totalPhotos]);

  // Seamlessly loop from trailing clone cards back to index 0
  useEffect(() => {
    if (trackIndex < totalPhotos) return;
    const resetTimer = window.setTimeout(() => {
      setIsInstantReset(true);
      setTrackIndex(0);
    }, 560);
    return () => window.clearTimeout(resetTimer);
  }, [trackIndex, totalPhotos]);

  return (
    <section
      id="package"
      className="scroll-mt-20 border-y border-[#C5A059]/20 bg-[#1A120B] py-12 text-[#F7F1E5] lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Row 1 — Compact Header Bar */}
        <div className="flex flex-col justify-between gap-5 pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C5A059]">
              TURNKEY WEDDING LEDGER
            </span>

            <h2 className="mt-2 font-serif text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:text-4xl lg:text-[2.85rem]">
              Starts From <em className="italic text-[#C5A059]">₹2.99L</em>
            </h2>

            <p className="mt-2 text-xs leading-relaxed font-light text-[#EDE3D2]/85 sm:text-sm">
              Up to 700 guests (500 Reception + 200 Muhurtham) &mdash; complete
              single-team execution.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-[4px] bg-[#8F2D1E] px-5 py-3 text-xs font-medium tracking-[0.15em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#762417]"
          >
            <span>BOOK DATE &amp; GET CUSTOM QUOTE</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Interactive Region (Row 2 Cards + Row 3 Detail Panel) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            setIsCarouselPaused(false);
          }}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
              setIsCarouselPaused(false);
            }
          }}
        >
          {/* Row 2 — 4 Horizontal Pillar Selector Cards */}
          <div
            role="tablist"
            aria-label="Turnkey wedding package pillars"
            className="grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {PACKAGE_PILLARS.map((pillar, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={pillar.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => selectPillar(idx)}
                  onClick={() => selectPillar(idx)}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-[6px] border p-4 text-left transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] sm:p-5 ${
                    isActive
                      ? "border-[#C5A059] bg-[#C5A059]/10 shadow-[0_0_24px_rgba(197,160,89,0.14)]"
                      : "border-[#C5A059]/20 bg-[#21170E]/60 hover:border-[#C5A059]/50"
                  }`}
                >
                  <span
                    className={`text-xs font-medium tracking-[0.12em] tabular-nums transition-colors duration-300 ${
                      isActive ? "text-[#C5A059]" : "text-[#C5A059]/65"
                    }`}
                  >
                    {pillar.num} &middot;
                  </span>
                  <h3
                    className={`mt-2 font-serif text-base leading-snug font-normal transition-colors duration-300 sm:text-lg ${
                      isActive ? "text-[#F7F1E5]" : "text-[#EDE3D2]/80"
                    }`}
                  >
                    {pillar.title}
                  </h3>

                  {/* Bottom-Center Gold Caret / Indicator Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-[1px] left-1/2 h-1.5 w-3 -translate-x-1/2 rounded-t-full bg-[#C5A059] transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Row 3 — Inline Detail Panel */}
          <div className="mt-4 rounded-lg border border-[#C5A059]/25 bg-[#21170E]/75 p-5 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.num}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                role="tabpanel"
                aria-label={`${activePillar.title} inclusions`}
                className="grid grid-cols-1 items-center gap-6 lg:min-h-[268px] lg:grid-cols-12 lg:gap-10"
              >
                {/* Left Column: Pillar Inclusions Bullets */}
                <div className="lg:col-span-5">
                  <h3 className="font-serif text-xl leading-snug font-normal text-[#F7F1E5] sm:text-2xl">
                    {activePillar.title} Inclusions
                  </h3>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#C5A059]">
                    INCLUDED IN ₹2.99L PACKAGE
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {activePillar.inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed font-light text-[#EDE3D2]/92 sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A059]"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: Sliding Horizontal Gallery Carousel with 2s Auto-Scroll */}
                <div
                  className="lg:col-span-7"
                  onMouseEnter={() => setIsCarouselPaused(true)}
                  onMouseLeave={() => setIsCarouselPaused(false)}
                >
                  {/* Mobile Single-Card Slide View (< sm) */}
                  <div className="overflow-hidden rounded-md sm:hidden">
                    <motion.div
                      animate={{ x: `-${trackIndex * 100}%` }}
                      transition={
                        isInstantReset
                          ? { duration: 0 }
                          : { duration: 0.52, ease: EASE }
                      }
                      className="flex"
                    >
                      {loopPhotos.map((photo, idx) => (
                        <div
                          key={`${activePillar.num}-mobile-${idx}`}
                          className="w-full shrink-0 overflow-hidden rounded-md border border-[#C5A059]/35 bg-[#1A120B]"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              loading="eager"
                              sizes="90vw"
                              className={`object-cover ${
                                photo.objectPosition ?? "object-center"
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </div>

                  {/* Tablet & Desktop 3-Visible Sliding Track (>= sm) */}
                  <div className="hidden overflow-hidden sm:block">
                    <div className="-mx-2">
                      <motion.div
                        animate={{ x: `-${(trackIndex * 100) / 3}%` }}
                        transition={
                          isInstantReset
                            ? { duration: 0 }
                            : { duration: 0.52, ease: EASE }
                        }
                        className="flex"
                      >
                        {loopPhotos.map((photo, idx) => {
                          const normalizedIdx = idx % totalPhotos;
                          const isLeadingCard = normalizedIdx === activeDot;
                          return (
                            <div
                              key={`${activePillar.num}-slide-${idx}`}
                              className="w-1/3 shrink-0 px-2"
                            >
                              <button
                                type="button"
                                onClick={() => jumpToPhoto(normalizedIdx)}
                                aria-label={`View photo ${normalizedIdx + 1}: ${photo.alt}`}
                                className={`group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-md border bg-[#1A120B] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                                  isLeadingCard
                                    ? "border-[#C5A059]/75 shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                                    : "border-[#C5A059]/30 opacity-90 hover:opacity-100"
                                }`}
                              >
                                <Image
                                  src={photo.src}
                                  alt={photo.alt}
                                  fill
                                  loading="eager"
                                  sizes="(max-width: 1024px) 28vw, 18vw"
                                  className={`object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                                    photo.objectPosition ?? "object-center"
                                  }`}
                                />
                              </button>
                            </div>
                          );
                        })}
                      </motion.div>
                    </div>
                  </div>

                  {/* Dot Indicators + GALLERY · AUTO-SCROLLING Caption */}
                  <div className="mt-3.5 flex flex-col items-center gap-1.5">
                    <div
                      role="tablist"
                      aria-label={`${activePillar.title} photos`}
                      className="flex items-center gap-2"
                    >
                      {activePillar.photos.map((_, dotIdx) => {
                        const isCurrent = activeDot === dotIdx;
                        return (
                          <button
                            key={dotIdx}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`Show photo ${dotIdx + 1} of ${totalPhotos}`}
                            onClick={() => jumpToPhoto(dotIdx)}
                            className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus:outline-none ${
                              isCurrent
                                ? "w-4 bg-[#C5A059]"
                                : "w-1.5 bg-[#C5A059]/35 hover:bg-[#C5A059]/70"
                            }`}
                          />
                        );
                      })}
                    </div>
                    <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#C5A059]/75">
                      GALLERY &middot; {isCarouselPaused ? "PAUSED" : "AUTO-SCROLLING"}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
