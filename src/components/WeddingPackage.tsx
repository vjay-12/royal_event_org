"use client";

import { ReactNode, useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, ChevronDown, X } from "lucide-react";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const EASE = [0.22, 1, 0.36, 1] as const;

interface PackagePillar {
  num: string;
  title: string;
  shortSummary: ReactNode;
  inclusions: ReactNode[];
}

const PACKAGE_PILLARS: PackagePillar[] = [
  {
    num: "01",
    title: "Mandap, Entry & Traditions",
    shortSummary: "Temple pillars, floral stage & traditional welcome setup.",
    inclusions: [
      "Architectural temple pillars & traditional Muhurtham mandapam",
      "Fresh floral stage backdrop & custom reception stage styling",
      "Grand entrance arch, Vaazhai Maram & traditional welcome setup",
      "Brass lamps, Kuthuvilakku & sacred ritual table arrangement",
    ],
  },
  {
    num: "02",
    title: "Dining & Feast Hospitality",
    shortSummary: (
      <>
        700-guest split (
        <strong className="font-medium text-[#CFA65B]">
          500 Reception + 200 Muhurtham
        </strong>
        ) dining &amp; live counters.
      </>
    ),
    inclusions: [
      <>
        <strong className="font-medium text-[#CFA65B]">
          700-guest split:
        </strong>{" "}
        500 Reception + 200 Muhurtham dining service
      </>,
      "Veg & Non-Veg menus (South Indian, North Indian & Chinese options)",
      "Live buffet counters & fresh evening snacks station",
      "Traditional banana-leaf service coordination & uniformed dining staff",
    ],
  },
  {
    num: "03",
    title: "Photo, Video & Entertainment",
    shortSummary: "4K coverage, live Nadaswaram & reception sound.",
    inclusions: [
      "4K cinematic photography & videography coverage",
      "Traditional live Nadaswaram / Mangala Vathiyam ensemble",
      "Professional reception DJ, sound system & stage lighting",
      "Dedicated candid & family portrait coordination",
    ],
  },
  {
    num: "04",
    title: "Styling, Crew & Coordination",
    shortSummary: "One accountable team handling everything on-site.",
    inclusions: [
      "Bridal makeup & styling coordination",
      "Trained bouncers & guest safety / crowd management",
      "End-to-end single-team on-site event coordination",
      "Curated return gifts arrangement & guest hospitality desk",
    ],
  },
];

export default function WeddingPackage() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileIdx, setMobileIdx] = useState<number | null>(null);

  const closeMobileModal = useCallback(() => setMobileIdx(null), []);
  useModalBackClose(mobileIdx !== null, closeMobileModal);

  const handleCardClick = (idx: number) => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setHoveredIdx((prev) => (prev === idx ? null : idx));
    } else {
      setMobileIdx(idx);
    }
  };

  const activeDesktopCard = hoveredIdx !== null ? PACKAGE_PILLARS[hoveredIdx] : null;
  const activeMobileCard = mobileIdx !== null ? PACKAGE_PILLARS[mobileIdx] : null;

  return (
    <section
      id="package"
      className="scroll-mt-20 border-y border-[#CFA65B]/20 bg-[#1D1714] py-16 text-[#F7F1E5] lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Price Anchor & Action */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-medium tracking-[0.18em] uppercase text-[#CFA65B]">
              06 &middot; TURNKEY WEDDING LEDGER
            </span>

            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:text-5xl lg:text-6xl">
              Starts From <em className="italic text-[#CFA65B]">₹2.99L</em>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed font-light text-[#EDE3D2]/85 sm:text-base">
              For up to 700 guests (
              <strong className="font-medium text-[#CFA65B]">
                500 Reception + 200 Muhurtham
              </strong>
              )&mdash;complete single-team execution across Vellore, itemized and
              stress-free.
            </p>

            <div className="mt-7">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-[4px] bg-[#8F2D1E] px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#762417]"
              >
                <span>BOOK DATE &amp; GET CUSTOM QUOTE</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-3.5">
              <span className="inline-flex items-center gap-2 rounded-[4px] border border-[#CFA65B]/35 bg-[#CFA65B]/10 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#CFA65B]">
                <Check className="h-3.5 w-3.5 text-[#CFA65B]" />
                <span>ZERO HIDDEN VENDOR MARKUPS</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: Static 2x2 Inclusion Grid + 2x Floating Desktop Popover */}
          <div
            onMouseLeave={() => setHoveredIdx(null)}
            className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            {PACKAGE_PILLARS.map((card, idx) => {
              const isSelected = hoveredIdx === idx || mobileIdx === idx;
              return (
                <motion.article
                  key={card.num}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  onMouseEnter={() => {
                    if (
                      typeof window !== "undefined" &&
                      window.innerWidth >= 768
                    ) {
                      setHoveredIdx(idx);
                    }
                  }}
                  onClick={() => handleCardClick(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardClick(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isSelected}
                  className="group relative flex cursor-pointer flex-col justify-between rounded-[6px] border border-[#CFA65B]/25 bg-[#261E1A] p-5 transition-colors duration-200 hover:border-[#CFA65B]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA65B] sm:p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-lg leading-snug font-normal text-[#F7F1E5]">
                        <span className="text-[#CFA65B]">
                          {card.num} &middot;{" "}
                        </span>
                        {card.title}
                      </h3>
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA65B]"
                      />
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed font-light text-[#EDE3D2]/80 sm:text-sm">
                      {card.shortSummary}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#CFA65B]/80 transition-colors group-hover:text-[#CFA65B]">
                    <span>Hover or tap for inclusions</span>
                    <ChevronDown className="h-3 w-3" aria-hidden="true" />
                  </span>
                </motion.article>
              );
            })}

            {/* Desktop (~2x Width & Height) Floating Popover Spanning Grid Area */}
            <AnimatePresence>
              {activeDesktopCard && hoveredIdx !== null && (
                <motion.div
                  key={activeDesktopCard.num}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  role="region"
                  aria-label={`${activeDesktopCard.title} full inclusions`}
                  className="hidden md:flex md:flex-col md:justify-between md:absolute md:inset-0 md:z-30 rounded-[6px] border border-[#C5A059]/60 bg-[#1A120B] p-6 shadow-2xl"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#C5A059]/25 pb-3.5">
                      <div>
                        <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#CFA65B]">
                          Pillar {activeDesktopCard.num} &middot; Included in
                          ₹2.99L Package
                        </span>
                        <h3 className="mt-1 font-serif text-2xl font-normal text-[#F7F1E5]">
                          {activeDesktopCard.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {PACKAGE_PILLARS.map((pillar, pIdx) => (
                          <button
                            key={pillar.num}
                            type="button"
                            onMouseEnter={() => setHoveredIdx(pIdx)}
                            onClick={() => setHoveredIdx(pIdx)}
                            aria-label={`Inspect ${pillar.title}`}
                            className={`cursor-pointer rounded-[4px] border px-2 py-1 text-[10px] font-medium tracking-[0.14em] transition-colors ${
                              pIdx === hoveredIdx
                                ? "border-[#C5A059] bg-[#C5A059] text-[#1A120B]"
                                : "border-[#C5A059]/30 bg-[#261E1A] text-[#CFA65B] hover:border-[#C5A059]"
                            }`}
                          >
                            {pillar.num}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setHoveredIdx(null)}
                          aria-label="Close inclusions popover"
                          className="ml-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] border border-[#C5A059]/35 text-[#EDE3D2] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activeDesktopCard.inclusions.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed font-light text-[#EDE3D2]/92 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA65B]"
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#C5A059]/20 pt-3">
                    <span className="text-[11px] font-light text-[#EDE3D2]/75">
                      Zero hidden vendor markups &middot; Single accountable
                      crew
                    </span>
                    <a
                      href="#contact"
                      onClick={() => setHoveredIdx(null)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.15em] uppercase text-[#CFA65B] transition-colors hover:text-[#F7F1E5]"
                    >
                      <span>Check Date Availability</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile / Touch Detail Modal (< md) */}
      <AnimatePresence>
        {activeMobileCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMobileModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMobileCard.title} inclusions`}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#1A120B]/85 p-3 backdrop-blur-sm sm:items-center md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[6px] border border-[#C5A059]/60 bg-[#1A120B] p-5 text-[#F7F1E5] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#C5A059]/25 pb-3.5">
                <div>
                  <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#CFA65B]">
                    Pillar {activeMobileCard.num} &middot; ₹2.99L Package
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-normal text-[#F7F1E5]">
                    {activeMobileCard.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeMobileModal}
                  aria-label="Close inclusions modal"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#C5A059]/40 text-[#EDE3D2] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-4 space-y-3">
                {activeMobileCard.inclusions.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed font-light text-[#EDE3D2]/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA65B]"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-[#C5A059]/20 pt-4">
                <a
                  href="#contact"
                  onClick={closeMobileModal}
                  className="flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#8F2D1E] px-5 py-3 text-xs font-medium tracking-[0.15em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#762417]"
                >
                  <span>BOOK DATE &amp; GET CUSTOM QUOTE</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
