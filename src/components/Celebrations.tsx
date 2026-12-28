"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CELEBRATION_CHAPTERS } from "@/data/portfolio";
import { CELEBRATION_GUIDES, CelebrationGuide } from "@/data/services";
import CelebrationDetailDrawer from "@/components/CelebrationDetailDrawer";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Celebrations() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedGuide, setSelectedGuide] = useState<CelebrationGuide | null>(
    null
  );

  const activeChapter = CELEBRATION_CHAPTERS[activeIndex];

  const openGuideByNum = (num: string) => {
    const match = CELEBRATION_GUIDES.find((g) => g.num === num) ?? null;
    setSelectedGuide(match);
  };

  const closeGuide = useCallback(() => setSelectedGuide(null), []);

  return (
    <section
      id="celebrations"
      className="scroll-mt-20 border-b border-brass-light/30 bg-sand py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-brass-light/35 pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-kumkum">
              04 · Celebration Chapters
            </span>
            <div className="mt-2 overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: EASE }}
                className="font-serif text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-ink-primary sm:text-4xl lg:text-[2.85rem]"
              >
                Five Pillars of{" "}
                <em className="italic text-kumkum">Occasion Craft</em>
              </motion.h2>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed font-light text-ink-muted">
            Hover any chapter to preview its stagecraft, or click to explore
            real venue photos, full deliverables, and guest scale options.
          </p>
        </div>

        {/* Unboxed Interactive Hairline Rows + Live Preview Column */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="divide-y divide-brass-light/30 border-b border-brass-light/30 lg:col-span-7">
            {CELEBRATION_CHAPTERS.map((chapter, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={chapter.num}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    setActiveIndex(idx);
                    openGuideByNum(chapter.num);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                      openGuideByNum(chapter.num);
                    }
                  }}
                  aria-label={`Explore full details for ${chapter.title}`}
                  className="group cursor-pointer py-6 transition-colors focus:outline-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`font-serif text-2xl italic transition-colors sm:text-3xl ${
                          isActive ? "text-kumkum" : "text-brass-light"
                        }`}
                      >
                        {chapter.num}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-2xl font-normal tracking-[-0.015em] transition-colors sm:text-[1.85rem] ${
                            isActive
                              ? "text-kumkum"
                              : "text-ink-primary group-hover:text-kumkum"
                          }`}
                        >
                          {chapter.title}
                        </h3>
                        <p className="mt-1 text-[11px] font-medium tracking-[0.18em] uppercase text-brass-light">
                          {chapter.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`mt-1.5 h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-kumkum"
                          : "text-ink-muted/50 group-hover:text-kumkum"
                      }`}
                    />
                  </div>

                  {/* Expandable Description & Inline Mobile Photo */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pl-10 sm:pl-14">
                          <p className="text-sm leading-[1.75] font-light text-ink-muted">
                            {chapter.description}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-vaazhai">
                            {chapter.highlights.map((item) => (
                              <span key={item}>&mdash; {item}</span>
                            ))}
                          </div>

                          {/* Mobile/Tablet Inline Photo Preview with Silk Mat */}
                          <div className="mt-4 overflow-hidden rounded-[6px] border border-brass-light/45 bg-silk p-1.5 lg:hidden">
                            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-brass-light/30 bg-silk">
                              <Image
                                src={chapter.image}
                                alt={chapter.imageAlt}
                                width={chapter.imageWidth}
                                height={chapter.imageHeight}
                                loading="lazy"
                                className={chapter.imageClass}
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Subtle Micro-Prompt on Every Card */}
                  <div className="mt-3 flex items-center gap-2 pl-10 text-[10px] font-medium tracking-[0.18em] uppercase text-kumkum/80 transition-colors group-hover:text-kumkum sm:pl-14">
                    <span>EXPLORE FULL DETAILS</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Editorial Photo Preview Frame with Silk Mat */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24">
              <div className="overflow-hidden rounded-[6px] border border-brass-light/50 bg-silk p-3">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-brass-light/40 bg-silk">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeChapter.num}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="h-full w-full overflow-hidden"
                    >
                      <Image
                        src={activeChapter.image}
                        alt={activeChapter.imageAlt}
                        width={activeChapter.imageWidth}
                        height={activeChapter.imageHeight}
                        loading="lazy"
                        className={activeChapter.imageClass}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-brass-light/25 pt-3">
                  <div>
                    <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-kumkum">
                      Chapter {activeChapter.num} Preview
                    </div>
                    <div className="font-serif text-lg font-medium text-ink-primary">
                      {activeChapter.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openGuideByNum(activeChapter.num)}
                    className="text-[11px] font-medium tracking-[0.18em] uppercase text-brass-light transition-colors hover:text-kumkum"
                  >
                    Explore Details &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Viewport Complete Celebration Detail View */}
      <CelebrationDetailDrawer guide={selectedGuide} onClose={closeGuide} />
    </section>
  );
}
