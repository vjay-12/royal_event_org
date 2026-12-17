"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { KIND_WORDS_SLIDES } from "@/data/velvetData";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import { TimestampEyebrow } from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function KindWordsCarousel() {
  const [active, setActive] = useState(0);
  const current = KIND_WORDS_SLIDES[active];

  const handlePrev = () => {
    setActive(
      (prev) => (prev - 1 + KIND_WORDS_SLIDES.length) % KIND_WORDS_SLIDES.length
    );
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % KIND_WORDS_SLIDES.length);
  };

  return (
    <section
      id="stories"
      className="scroll-mt-20 bg-[#1D1714] py-20 text-[#F7F1E5] lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <TimestampEyebrow time="19:30" label="Kind words" tone="dark" />

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Oversized Quote + Author + Controls */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Oversized Quotation Display */}
              <div
                aria-hidden="true"
                className="font-serif text-6xl leading-none font-normal text-[#8F2D1E] select-none sm:text-7xl"
              >
                &ldquo;
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.family}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.38, ease: EASE }}
                >
                  <blockquote className="mt-2 font-serif text-2xl leading-[1.3] font-normal tracking-[-0.01em] text-[#F7F1E5] sm:text-3xl lg:text-[2.25rem]">
                    {current.quote}
                  </blockquote>

                  {/* Author Identity */}
                  <div className="mt-8 flex items-center gap-3.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#CFA65B]/50">
                      <Image
                        src={current.avatarSrc}
                        alt={current.family}
                        fill
                        sizes="48px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#F7F1E5]">
                        {current.family}
                      </div>
                      <div className="text-xs font-light text-[#EDE3D2]/70">
                        {current.occasion} &middot; {current.location}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrow Controls + Tabular Counter + Google Reviews Link */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#CFA65B]/20 pt-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous family story"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#CFA65B]/35 bg-[#261E1A] text-[#F7F1E5] transition-colors hover:border-[#CFA65B] hover:bg-[#8F2D1E]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next family story"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#CFA65B]/35 bg-[#261E1A] text-[#F7F1E5] transition-colors hover:border-[#CFA65B] hover:bg-[#8F2D1E]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>

                <span className="ml-2 text-xs font-medium tracking-[0.18em] text-[#EDE3D2]/70 tabular-nums">
                  0{active + 1} / 0{KIND_WORDS_SLIDES.length}
                </span>
              </div>

              <a
                href={CONTACT_DETAILS.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#CFA65B] transition-colors hover:text-[#F7F1E5]"
              >
                <span>5.0 ★ Google Business Reviews</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Tall Rounded Celebration Portrait */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#CFA65B]/30 bg-[#261E1A] sm:aspect-[5/4]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.portraitSrc}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.portraitSrc}
                    alt={current.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`h-full w-full ${
                      current.portraitClass ?? "object-cover object-center"
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
