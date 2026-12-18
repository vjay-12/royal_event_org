"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, MessageCircle } from "lucide-react";
import InstagramGlyph from "@/components/InstagramGlyph";
import { HERO_SLIDES } from "@/data/velvetData";
import { CONTACT_DETAILS } from "@/data/showcaseData";

const EASE = [0.22, 1, 0.36, 1] as const;

// Orbital positions matching Velvet Hour right-side dial (top, left-upper, left-lower, bottom)
const ORBIT_NODES = [
  { top: "6%", left: "62%" },
  { top: "24%", left: "14%" },
  { top: "64%", left: "10%" },
  { top: "82%", left: "58%" },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[activeIndex];
  const dialAngle = activeIndex * 45;

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#14100E] pt-24 pb-8 text-[#F5EFE8] sm:pt-28 sm:pb-10"
    >
      {/* Full-Bleed Crossfading Backdrop Photo */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.num}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              priority
              sizes="100vw"
              className={`h-full w-full opacity-100 ${
                activeSlide.imageClass ?? "object-cover object-center"
              }`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Soft Espresso Black Contrast Vignettes */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#14100E]/75 via-[#14100E]/20 to-[#14100E]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#14100E]/70 via-transparent to-[#14100E]/55"
        />
      </div>

      {/* Top Monumental Display Title (Exact Velvet Hour Tight Geometric Sans) */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-4 sm:px-8 lg:px-12">
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="text-lg font-bold tracking-[-0.02em] uppercase text-[#F5EFE8] sm:text-2xl lg:text-[2rem]"
          >
            UNFORGETTABLE
          </motion.p>
        </div>

        <h1 className="overflow-hidden">
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="block font-sans text-[2.85rem] leading-[0.88] font-extrabold tracking-[-0.04em] uppercase text-[#F5EFE8] sm:text-[5.2rem] md:text-[6.8rem] lg:text-[8.6rem] xl:text-[9.8rem]"
          >
            CELEBRATIONS
          </motion.span>
        </h1>
      </div>

      {/* Bottom Row: Left Counter · Center Micro Social Icons · Right Copy + Orbiting Dial */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Bottom-Left Slide Counter (`01` over `04`) */}
          <div className="flex items-end justify-between lg:block lg:w-36">
            <div>
              <div className="text-4xl font-semibold tracking-[-0.03em] text-[#F5EFE8] tabular-nums sm:text-5xl">
                {activeSlide.num}
              </div>
              <div className="mt-0.5 text-xs font-medium tracking-[0.06em] text-[#B5ACA4] tabular-nums">
                0{HERO_SLIDES.length}
              </div>
            </div>

            {/* Mobile Horizontal Slide Switcher */}
            <div
              role="tablist"
              aria-label="Hero showcase thumbnails"
              className="flex items-center gap-2 lg:hidden"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.num}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={slide.title}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-11 w-11 cursor-pointer overflow-hidden rounded-full border-2 transition-all ${
                      selected
                        ? "scale-105 border-[#D94A1E]"
                        : "border-white/30 opacity-75"
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.title}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom-Center Micro Social Icons */}
          <div className="flex items-center gap-2.5 lg:pb-2">
            <a
              href={CONTACT_DETAILS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#14100E]/55 text-[#F5EFE8] transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
            >
              <InstagramGlyph className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_DETAILS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#14100E]/55 text-[#F5EFE8] transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_DETAILS.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Business Profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#14100E]/55 text-[#F5EFE8] transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
            >
              <MapPin className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Bottom-Right Category Copy Beside Radial Thumbnail Dial */}
          <div className="flex items-center justify-between gap-8 lg:justify-end">
            <div className="max-w-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.num}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#F5EFE8] sm:text-2xl">
                    {activeSlide.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#B5ACA4] sm:text-sm">
                    {activeSlide.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop Circular Radial Orbital Dial */}
            <div
              role="tablist"
              aria-label="Hero showcase radial dial"
              className="relative hidden h-[240px] w-[240px] shrink-0 lg:block"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-white/15"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: dialAngle }}
                transition={{ duration: 0.7, ease: EASE }}
                className="absolute inset-5 rounded-full border border-white/12"
              />
              <div
                aria-hidden="true"
                className="absolute inset-11 rounded-full border border-white/10"
              />

              {HERO_SLIDES.map((slide, idx) => {
                const coord = ORBIT_NODES[idx];
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.num}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`${slide.num} ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    style={{ top: coord.top, left: coord.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-full transition-all duration-300 focus:outline-none ${
                      selected
                        ? "z-20 h-16 w-16 scale-110 ring-2 ring-[#F5EFE8] ring-offset-2 ring-offset-[#14100E]"
                        : "z-10 h-11 w-11 opacity-75 ring-1 ring-white/30 hover:scale-105 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
