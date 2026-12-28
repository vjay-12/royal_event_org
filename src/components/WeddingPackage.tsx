"use client";

import { ReactNode, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, ChevronDown } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface PackagePillar {
  num: string;
  title: string;
  shortSummary: ReactNode;
  expandedDetails: ReactNode;
}

const PACKAGE_PILLARS: PackagePillar[] = [
  {
    num: "01",
    title: "Mandap, Entry & Traditions",
    shortSummary: "Temple pillars, floral stage & traditional welcome setup.",
    expandedDetails: (
      <>
        <strong className="font-medium text-[#F7F1E5]">Varaverpu</strong>{" "}
        (couple entry), custom{" "}
        <strong className="font-medium text-[#F7F1E5]">aarti plates</strong>,
        fresh jasmine &amp; marigold garlands, reception floral stage, and
        return{" "}
        <strong className="font-medium text-[#F7F1E5]">
          thambulam / return gifts
        </strong>
        .
      </>
    ),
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
    expandedDetails: (
      <>
        <strong className="font-medium text-[#F7F1E5]">Veg &amp; Non-Veg</strong>{" "}
        &middot;{" "}
        <strong className="font-medium text-[#F7F1E5]">South Indian</strong>,{" "}
        <strong className="font-medium text-[#F7F1E5]">North Indian</strong>,{" "}
        <strong className="font-medium text-[#F7F1E5]">Chinese</strong>,{" "}
        <strong className="font-medium text-[#F7F1E5]">Live Buffet</strong> &amp;{" "}
        <strong className="font-medium text-[#F7F1E5]">Evening Snacks</strong>{" "}
        counters, plus traditional banana-leaf Muhurtham virundhu.
      </>
    ),
  },
  {
    num: "03",
    title: "Photo, Video & Entertainment",
    shortSummary: "4K coverage, live Nadaswaram & reception sound.",
    expandedDetails: (
      <>
        Candid &amp; traditional photo/video, live{" "}
        <strong className="font-medium text-[#F7F1E5]">Mangala Vathiyam</strong>{" "}
        (Nadaswaram &amp; Thavil),{" "}
        <strong className="font-medium text-[#F7F1E5]">DJ &amp; sound</strong>,
        and stage lighting cues.
      </>
    ),
  },
  {
    num: "04",
    title: "Styling, Crew & Coordination",
    shortSummary: "One accountable team handling everything on-site.",
    expandedDetails: (
      <>
        <strong className="font-medium text-[#F7F1E5]">Bridal makeup</strong>,{" "}
        <strong className="font-medium text-[#F7F1E5]">security bouncers</strong>
        , dedicated floor manager, guest hospitality, and{" "}
        <strong className="font-medium text-[#F7F1E5]">return gifts</strong>{" "}
        distribution.
      </>
    ),
  },
];

export default function WeddingPackage() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tappedIdx, setTappedIdx] = useState<number | null>(null);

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

          {/* Right Column: Stable 2x2 Inclusion Grid (Hover / Tap to Reveal) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PACKAGE_PILLARS.map((card, idx) => {
              const isExpanded = hoveredIdx === idx || tappedIdx === idx;
              return (
                <motion.article
                  key={card.num}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => {
                    setHoveredIdx((prev) => (prev === idx ? null : prev));
                    setTappedIdx((prev) => (prev === idx ? null : prev));
                  }}
                  onClick={() =>
                    setTappedIdx((prev) => (prev === idx ? null : idx))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setTappedIdx((prev) => (prev === idx ? null : idx));
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[6px] border p-5 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA65B] sm:p-5 ${
                    isExpanded
                      ? "border-[#CFA65B]/75 bg-[#2B221D]"
                      : "border-[#CFA65B]/25 bg-[#261E1A] hover:border-[#CFA65B]/55"
                  }`}
                >
                  {/* Fixed Top Row: Number, Title, Check Icon */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg leading-snug font-normal text-[#F7F1E5]">
                      <span className="text-[#CFA65B]">{card.num} &middot; </span>
                      {card.title}
                    </h3>
                    <CheckCircle2
                      aria-hidden="true"
                      className={`mt-0.5 h-4 w-4 shrink-0 transition-colors duration-300 ${
                        isExpanded ? "text-[#F7F1E5]" : "text-[#CFA65B]"
                      }`}
                    />
                  </div>

                  {/* Same-Track CSS Grid Overlay: Keeps Zero Grid Jump Between States */}
                  <div className="mt-2.5 grid">
                    {/* Rest Summary State */}
                    <div
                      aria-hidden={isExpanded}
                      className={`col-start-1 row-start-1 flex flex-col justify-between gap-3 transition-all duration-300 ease-out ${
                        isExpanded
                          ? "pointer-events-none -translate-y-1.5 opacity-0"
                          : "translate-y-0 opacity-100"
                      }`}
                    >
                      <p className="text-xs leading-relaxed font-light text-[#EDE3D2]/80 sm:text-sm">
                        {card.shortSummary}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#CFA65B]/80">
                        <span>Hover or tap for inclusions</span>
                        <ChevronDown className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Expanded Details State */}
                    <div
                      aria-hidden={!isExpanded}
                      className={`col-start-1 row-start-1 transition-all duration-300 ease-out ${
                        isExpanded
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-2 opacity-0"
                      }`}
                    >
                      <p className="text-xs leading-relaxed font-light text-[#EDE3D2]/90">
                        {card.expandedDetails}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
