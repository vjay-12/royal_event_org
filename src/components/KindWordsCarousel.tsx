"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { KIND_WORDS_SLIDES } from "@/data/velvetData";
import { TimestampEyebrow } from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function KindWordsCarousel() {
  const [active, setActive] = useState(0);
  const current = KIND_WORDS_SLIDES[active];

  const handlePrev = () => {
    setActive(
      (prev) =>
        (prev - 1 + KIND_WORDS_SLIDES.length) % KIND_WORDS_SLIDES.length
    );
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % KIND_WORDS_SLIDES.length);
  };

  return (
    <section
      id="stories"
      className="scroll-mt-20 bg-[#14100E] py-20 text-[#F5EFE8] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <TimestampEyebrow time="22:00" label="Kind words" tone="dark" />

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Oversized Quote Mark + Testimonial + Author + Arrows */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Oversized Burnt Vermilion Quote Glyph */}
              <div
                aria-hidden="true"
                className="font-serif text-7xl leading-none font-normal text-[#D94A1E] select-none sm:text-8xl"
              >
                &ldquo;
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.family}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <blockquote className="mt-2 font-sans text-2xl leading-[1.2] font-medium tracking-[-0.025em] text-[#F5EFE8] sm:text-4xl lg:text-[2.5rem]">
                    {current.quote}
                  </blockquote>

                  {/* Client Identity */}
                  <div className="mt-8 flex items-center gap-3.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/20">
                      <Image
                        src={current.avatarSrc}
                        alt={current.family}
                        fill
                        sizes="48px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#F5EFE8]">
                        {current.family}
                      </div>
                      <div className="text-xs text-[#B5ACA4]">
                        {current.occasion}, {current.location}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrow Controls + Counter (01 / 03) */}
            <div className="mt-10 flex items-center gap-3 pt-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-transparent text-[#F5EFE8] transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-transparent text-[#F5EFE8] transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>

              <span className="ml-2 text-xs font-medium tracking-[0.12em] text-[#B5ACA4] tabular-nums">
                0{active + 1} / 0{KIND_WORDS_SLIDES.length}
              </span>
            </div>
          </div>

          {/* Right Column: Tall Rounded Real Celebration Portrait */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#1C1613] sm:aspect-[5/4]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.portraitSrc}
                  initial={{ opacity: 0, scale: 1.04 }}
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
