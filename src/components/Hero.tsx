"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, MessageCircle } from "lucide-react";
import InstagramGlyph from "@/components/InstagramGlyph";
import { HERO_SLIDES } from "@/data/velvetData";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import { TimestampEyebrow } from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

// Desktop arc positions around a 280x280 orbital dial (left-hugging semi-arc so nodes stay visible)
const ORBIT_COORDS = [
  { top: "8%", left: "58%" },
  { top: "24%", left: "12%" },
  { top: "62%", left: "10%" },
  { top: "78%", left: "56%" },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[activeIndex];
  const dialRotation = activeIndex * 42;

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#1D1714] pt-24 pb-8 text-[#F7F1E5] sm:pt-28 sm:pb-10"
    >
      {/* Crossfading Full-Bleed Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.num}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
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

        {/* Directional Aged Teakwood Blend & Editorial Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1D1714]/92 via-[#1D1714]/55 to-[#1D1714]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1D1714]/75 via-transparent to-[#1D1714]"
        />
      </div>

      {/* Top Monumental Display Headline */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pt-4 sm:px-8 lg:px-10">
        <TimestampEyebrow
          time="06:00"
          label="ROYAL EVENT ORGANIZER · VELLORE, TAMIL NADU"
          tone="dark"
        />

        <div className="mt-4 overflow-hidden">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="font-sans text-lg font-medium tracking-[0.16em] uppercase text-[#CFA65B] sm:text-2xl lg:text-[1.75rem]"
          >
            UNFORGETTABLE
          </motion.p>
        </div>

        <h1 className="mt-1 overflow-hidden">
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
            className="block font-serif text-[2.85rem] leading-[0.94] font-normal tracking-[-0.025em] uppercase text-[#F7F1E5] sm:text-[4.6rem] md:text-[5.5rem] lg:text-[6.8rem] xl:text-[7.6rem]"
          >
            CELEBRATIONS
          </motion.span>
        </h1>
      </div>

      {/* Bottom Interactive Row: Counter · Active Category Copy & Social · Radial Dial */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-[1280px] px-5 sm:px-8 lg:mt-auto lg:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Bottom-Left Tabular Counter */}
          <div className="flex items-end justify-between lg:col-span-3 lg:block">
            <div>
              <div className="font-sans text-4xl font-light tracking-[-0.02em] text-[#F7F1E5] tabular-nums sm:text-5xl">
                {activeSlide.num}
              </div>
              <div className="mt-1 text-xs font-medium tracking-[0.2em] text-[#EDE3D2]/60 tabular-nums">
                / 0{HERO_SLIDES.length}
              </div>
            </div>

            {/* Mobile Horizontal Slide Switcher */}
            <div
              role="tablist"
              aria-label="Hero showcase switcher"
              className="flex items-center gap-2 lg:hidden"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.num}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-12 w-12 cursor-pointer overflow-hidden rounded-full border-2 transition-all ${
                      isSelected
                        ? "scale-105 border-[#CFA65B]"
                        : "border-[#F7F1E5]/30 opacity-70"
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.title}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom-Center Category Caption & Social Links */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <h2 className="font-serif text-2xl font-normal tracking-[-0.01em] text-[#F7F1E5] sm:text-3xl">
                  {activeSlide.title}
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed font-light text-[#EDE3D2]/85">
                  {activeSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Micro Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={CONTACT_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Royal Event Organizer on Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CFA65B]/35 bg-[#1D1714]/60 text-[#F7F1E5]/85 transition-colors hover:border-[#CFA65B] hover:text-[#CFA65B]"
              >
                <InstagramGlyph className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Royal Event Organizer on WhatsApp"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CFA65B]/35 bg-[#1D1714]/60 text-[#F7F1E5]/85 transition-colors hover:border-[#CFA65B] hover:text-[#CFA65B]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
              </a>
              <a
                href={CONTACT_DETAILS.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal Event Organizer Google Business Profile"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CFA65B]/35 bg-[#1D1714]/60 text-[#F7F1E5]/85 transition-colors hover:border-[#CFA65B] hover:text-[#CFA65B]"
              >
                <MapPin className="h-3.5 w-3.5" />
              </a>
              <span className="ml-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#CFA65B]/90">
                Vellore &middot; Starts From ₹3L
              </span>
            </div>
          </div>

          {/* Bottom-Right Desktop Radial Orbital Thumbnail Dial */}
          <div className="hidden justify-end lg:col-span-4 lg:flex">
            <div
              role="tablist"
              aria-label="Showcase orbital dial"
              className="relative h-[270px] w-[270px]"
            >
              {/* Concentric Hairline Rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#F7F1E5]/15"
              />
              <motion.div
                aria-hidden="true"
                animate={{ rotate: dialRotation }}
                transition={{ duration: 0.7, ease: EASE }}
                className="absolute inset-5 rounded-full border border-dashed border-[#CFA65B]/35"
              />
              <div
                aria-hidden="true"
                className="absolute inset-12 rounded-full border border-[#F7F1E5]/12"
              />

              {/* Active Center Preview Mini-Title */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#CFA65B] tabular-nums">
                  Slide {activeSlide.num}
                </span>
                <span className="mt-1 max-w-[110px] font-serif text-xs text-[#F7F1E5]/80">
                  Select to preview
                </span>
              </div>

              {/* 4 Orbiting Clickable Photo Nodes */}
              {HERO_SLIDES.map((slide, idx) => {
                const pos = ORBIT_COORDS[idx];
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.num}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${slide.num} ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    style={{ top: pos.top, left: pos.left }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-all duration-300 focus:outline-none ${
                      isSelected
                        ? "z-20 h-16 w-16 scale-110 ring-2 ring-[#CFA65B] ring-offset-2 ring-offset-[#1D1714]"
                        : "z-10 h-13 w-13 opacity-75 ring-1 ring-[#F7F1E5]/30 hover:scale-105 hover:opacity-100"
                    }`}
                  >
                    <span className="relative block h-full w-full overflow-hidden rounded-full">
                      <Image
                        src={slide.src}
                        alt={slide.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </span>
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
