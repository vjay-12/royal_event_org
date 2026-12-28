"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, ChevronDown, X } from "lucide-react";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const EASE = [0.22, 1, 0.36, 1] as const;
const POPOVER_EASE = [0.16, 1, 0.3, 1] as const;
const HOVER_CLOSE_DELAY_MS = 60;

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

function PopoverContent({
  pillar,
  onNavigate,
  onClose,
  showCloseButton = false,
}: {
  pillar: PackagePillar;
  onNavigate: () => void;
  onClose?: () => void;
  showCloseButton?: boolean;
}) {
  return (
    <>
      {/* 1px Antique Gold Top Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent"
      />

      <div className="flex items-start justify-between gap-3 border-b border-[#C5A059]/25 pb-3">
        <div>
          <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#CFA65B]">
            PILLAR {pillar.num} &middot; INCLUDED
          </span>
          <h3 className="mt-1 font-serif text-xl leading-snug font-normal text-[#F7F1E5]">
            {pillar.title}
          </h3>
        </div>

        {showCloseButton && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inclusions modal"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#C5A059]/40 text-[#EDE3D2] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <ul className="mt-3.5 space-y-2.5">
        {pillar.inclusions.map((bullet, bIdx) => (
          <li
            key={bIdx}
            className="flex items-start gap-2.5 text-xs leading-relaxed font-light text-[#EDE3D2]/92"
          >
            <Check
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#CFA65B]"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 border-t border-[#C5A059]/20 pt-3">
        <a
          href="#contact"
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#CFA65B] transition-colors hover:text-[#F7F1E5]"
        >
          <span>CHECK DATE AVAILABILITY</span>
          <ArrowRight className="h-3 w-3" />
        </a>
      </div>
    </>
  );
}

export default function WeddingPackage() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileIdx, setMobileIdx] = useState<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const scheduleHoverClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredIdx(null);
      closeTimerRef.current = null;
    }, HOVER_CLOSE_DELAY_MS);
  }, [clearCloseTimer]);

  const openDesktopHover = useCallback(
    (idx: number) => {
      if (typeof window !== "undefined" && window.innerWidth < 768) return;
      clearCloseTimer();
      setHoveredIdx(idx);
    },
    [clearCloseTimer]
  );

  const closeMobileModal = useCallback(() => setMobileIdx(null), []);
  useModalBackClose(mobileIdx !== null, closeMobileModal);

  const handleCardClick = (idx: number) => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      clearCloseTimer();
      setHoveredIdx((prev) => (prev === idx ? null : idx));
    } else {
      setMobileIdx(idx);
    }
  };

  const activeMobileCard =
    mobileIdx !== null ? PACKAGE_PILLARS[mobileIdx] : null;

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

          {/* Right Column: Static 2x2 Inclusion Grid with True Vertical Floating Popover */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PACKAGE_PILLARS.map((card, idx) => {
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
              const isLeftCol = idx % 2 === 0;
              const isBottomRow = idx >= 2;

              return (
                <div
                  key={card.num}
                  onMouseEnter={() => openDesktopHover(idx)}
                  onMouseLeave={scheduleHoverClose}
                  className={`relative transition-opacity duration-300 ${
                    isActive ? "z-30 opacity-100" : isDimmed ? "z-10 opacity-45" : "z-10 opacity-100"
                  }`}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                    onClick={() => handleCardClick(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleCardClick(idx);
                      } else if (e.key === "Escape") {
                        setHoveredIdx(null);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isActive || mobileIdx === idx}
                    className={`group flex h-full cursor-pointer flex-col justify-between rounded-[6px] border p-5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA65B] sm:p-5 ${
                      isActive
                        ? "border-[#C5A059]/80 bg-[#261E1A]"
                        : "border-[#CFA65B]/25 bg-[#261E1A] hover:border-[#C5A059]/80"
                    }`}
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

                  {/* Desktop Floating Vertical Popover (Anchored Beside Active Card) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        key={`popover-${card.num}`}
                        onMouseEnter={clearCloseTimer}
                        onMouseLeave={scheduleHoverClose}
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { duration: 0.25, ease: POPOVER_EASE },
                        }}
                        exit={{
                          opacity: 0,
                          y: 6,
                          scale: 0.98,
                          transition: { duration: 0.16, ease: "easeIn" },
                        }}
                        role="region"
                        aria-label={`${card.title} full inclusions`}
                        className={`hidden md:block md:absolute md:z-30 w-[320px] sm:w-[340px] rounded-md border border-[#C5A059]/45 bg-[#1A120B]/88 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md ${
                          isLeftCol
                            ? "md:left-[calc(100%+12px)]"
                            : "md:right-[calc(100%+12px)]"
                        } ${isBottomRow ? "md:bottom-0" : "md:top-0"}`}
                      >
                        {/* Small Pointer Caret Facing Trigger Card */}
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none absolute h-3 w-3 rotate-45 bg-[#1A120B] ${
                            isLeftCol
                              ? "-left-[7px] border-b border-l border-[#C5A059]/45"
                              : "-right-[7px] border-t border-r border-[#C5A059]/45"
                          } ${isBottomRow ? "bottom-7" : "top-7"}`}
                        />

                        <PopoverContent
                          pillar={card}
                          onNavigate={() => setHoveredIdx(null)}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile / Touch Vertical Floating Modal (< md) */}
      <AnimatePresence>
        {activeMobileCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeMobileModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMobileCard.title} inclusions`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.24, ease: POPOVER_EASE },
              }}
              exit={{
                opacity: 0,
                y: 8,
                scale: 0.98,
                transition: { duration: 0.16, ease: "easeIn" },
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-[320px] max-w-full rounded-md border border-[#C5A059]/45 bg-[#1A120B]/92 p-5 text-[#F7F1E5] shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md sm:w-[340px]"
            >
              <PopoverContent
                pillar={activeMobileCard}
                onNavigate={closeMobileModal}
                onClose={closeMobileModal}
                showCloseButton
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
