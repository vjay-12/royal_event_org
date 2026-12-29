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
  photos: [PillarPhoto, PillarPhoto, PillarPhoto];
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
        src: "/images/package/traditions-aarti-return-gifts.webp",
        alt: "Curated Seer Varisai aarti platters and traditional return gift presentation",
        objectPosition: "object-[50%_62%]",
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
    ],
  },
];

export default function WeddingPackage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const selectPillar = useCallback((idx: number) => {
    setActiveIndex(idx);
    setPhotoIndex(0);
  }, []);

  // 3-second automatic pillar cycling (pauses on hover/focus/click)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PACKAGE_PILLARS.length);
      setPhotoIndex(0);
    }, PILLAR_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // 2-second automatic photo carousel advance inside active pillar
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % 3);
    }, PHOTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const activePillar = PACKAGE_PILLARS[activeIndex];
  const orderedPhotos = [0, 1, 2].map(
    (offset) => activePillar.photos[(photoIndex + offset) % 3]
  );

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
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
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

                {/* Right Column: 3-Photo Strip with 2s Auto-Scroll */}
                <div className="lg:col-span-7">
                  {/* Mobile Single-Card Slide View (< sm) */}
                  <div className="overflow-hidden rounded-[6px] sm:hidden">
                    <motion.div
                      animate={{ x: `-${photoIndex * 100}%` }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="flex"
                    >
                      {activePillar.photos.map((photo) => (
                        <div
                          key={photo.src}
                          className="w-full shrink-0 overflow-hidden rounded-[6px] border border-[#C5A059]/30 bg-[#1A120B]"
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

                  {/* Tablet & Desktop 3-Photo Portrait Strip (>= sm) */}
                  <div className="hidden grid-cols-3 gap-3 sm:grid">
                    {orderedPhotos.map((photo, slotIdx) => {
                      const actualIdx = (photoIndex + slotIdx) % 3;
                      const isFeaturedSlot = slotIdx === 0;
                      return (
                        <motion.button
                          key={`${activePillar.num}-${photo.src}`}
                          layout
                          type="button"
                          onClick={() => setPhotoIndex(actualIdx)}
                          aria-label={`View photo ${actualIdx + 1}: ${photo.alt}`}
                          transition={{ duration: 0.4, ease: EASE }}
                          className={`group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-[6px] border bg-[#1A120B] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                            isFeaturedSlot
                              ? "border-[#C5A059]/75 shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                              : "border-[#C5A059]/25 opacity-85 hover:opacity-100"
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
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Dot Indicators + GALLERY · AUTO-SCROLLING Caption */}
                  <div className="mt-3.5 flex flex-col items-center gap-1.5">
                    <div
                      role="tablist"
                      aria-label={`${activePillar.title} photos`}
                      className="flex items-center gap-2"
                    >
                      {[0, 1, 2].map((dotIdx) => {
                        const isCurrent = photoIndex === dotIdx;
                        return (
                          <button
                            key={dotIdx}
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`Show photo ${dotIdx + 1} of 3`}
                            onClick={() => setPhotoIndex(dotIdx)}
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
                      GALLERY &middot; AUTO-SCROLLING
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
