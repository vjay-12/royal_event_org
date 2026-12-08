"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CELEBRATION_CHAPTERS } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Celebrations() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeChapter = CELEBRATION_CHAPTERS[activeIndex];

  return (
    <section
      id="celebrations"
      className="border-b border-[#9E7432]/30 bg-[#FAF6F0] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#9E7432]/35 pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8C312B]">
              04 · Celebration Chapters
            </span>
            <div className="mt-2 overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: EASE }}
                className="font-serif text-3xl leading-[1.1] font-medium text-[#191614] sm:text-4xl lg:text-5xl"
              >
                Four Pillars of{" "}
                <em className="italic text-[#8C312B]">Occasion Craft</em>
              </motion.h2>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#191614]/70">
            Hover or select any chapter below to inspect how our team frames
            sacred Muhurthams, crystal receptions, sangeet welcomes, and first
            birthdays.
          </p>
        </div>

        {/* Unboxed Interactive Hairline Rows + Live Preview Column */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="divide-y divide-[#9E7432]/30 border-b border-[#9E7432]/30 lg:col-span-7">
            {CELEBRATION_CHAPTERS.map((chapter, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={chapter.num}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  aria-expanded={isActive}
                  className="group cursor-pointer py-6 transition-colors focus:outline-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`font-serif text-2xl italic transition-colors sm:text-3xl ${
                          isActive ? "text-[#8C312B]" : "text-[#9E7432]"
                        }`}
                      >
                        {chapter.num}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-2xl font-medium transition-colors sm:text-[1.85rem] ${
                            isActive
                              ? "text-[#8C312B]"
                              : "text-[#191614] group-hover:text-[#8C312B]"
                          }`}
                        >
                          {chapter.title}
                        </h3>
                        <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E7432]">
                          {chapter.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`mt-1.5 h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-[#8C312B]"
                          : "text-[#191614]/35 group-hover:text-[#8C312B]"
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
                          <p className="text-sm leading-[1.75] text-[#191614]/80">
                            {chapter.description}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#191614]/65">
                            {chapter.highlights.map((item) => (
                              <span key={item}>&mdash; {item}</span>
                            ))}
                          </div>

                          {/* Mobile/Tablet Inline Photo Preview */}
                          <div className="mt-4 overflow-hidden border border-[#9E7432]/40 bg-[#F1EAE0] p-1.5 lg:hidden">
                            <div
                              className={`aspect-[4/3] w-full overflow-hidden border border-[#9E7432]/30 bg-[#F1EAE0] ${
                                chapter.trimLetterbox ? "" : "p-1.5"
                              }`}
                            >
                              <Image
                                src={chapter.image}
                                alt={chapter.imageAlt}
                                width={chapter.imageWidth}
                                height={chapter.imageHeight}
                                className={
                                  chapter.trimLetterbox
                                    ? "h-full w-full scale-[1.06] object-cover object-center"
                                    : "h-full w-full object-contain"
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Editorial Photo Preview Frame */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-24">
              <div className="border border-[#9E7432]/50 bg-[#F1EAE0] p-3">
                <div
                  className={`relative aspect-[4/3] overflow-hidden border border-[#9E7432]/40 bg-[#F1EAE0] ${
                    activeChapter.trimLetterbox ? "" : "p-2"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeChapter.num}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="flex h-full w-full items-center justify-center overflow-hidden"
                    >
                      <Image
                        src={activeChapter.image}
                        alt={activeChapter.imageAlt}
                        width={activeChapter.imageWidth}
                        height={activeChapter.imageHeight}
                        className={
                          activeChapter.trimLetterbox
                            ? "h-full w-full scale-[1.06] object-cover object-center"
                            : "h-full w-full object-contain"
                        }
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#9E7432]/25 pt-3">
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8C312B]">
                      Chapter {activeChapter.num} Preview
                    </div>
                    <div className="font-serif text-lg font-medium text-[#191614]">
                      {activeChapter.title}
                    </div>
                  </div>
                  <a
                    href="#lookbook"
                    className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E7432] hover:text-[#8C312B]"
                  >
                    See All &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
