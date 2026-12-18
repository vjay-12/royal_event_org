"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, MessageCircle } from "lucide-react";
import InstagramGlyph from "@/components/InstagramGlyph";
import { HERO_SLIDES } from "@/data/velvetData";
import { CONTACT_DETAILS } from "@/data/showcaseData";

const EASE = [0.22, 1, 0.36, 1] as const;

function pad2(n: number) {
  return String(n + 1).padStart(2, "0");
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const activeSlide = HERO_SLIDES[activeIndex];
  const outerRingRotation = activeIndex * 45;

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#14100E] pt-24 pb-8 text-[#F5EFE8] sm:pt-28 sm:pb-12"
    >
      {/* Full-Bleed Stacked Background Photos (Continuous Smooth Crossfade) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.num}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? "z-[1] opacity-100 scale-100" : "z-0 opacity-0 scale-105"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`h-full w-full ${
                  slide.imageClass ?? "object-cover object-center"
                }`}
              />
            </div>
          );
        })}

        {/* Warm Dark Editorial Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-t from-[#14100E]/90 via-[#14100E]/35 to-[#14100E]/55"
        />
      </div>

      {/* Top Monumental Display Headline */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-2 sm:px-8 lg:px-14">
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="text-lg font-bold tracking-[-0.015em] uppercase text-white sm:text-2xl lg:text-[1.85rem]"
          >
            UNFORGETTABLE
          </motion.p>
        </div>

        <h1 className="overflow-hidden">
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="block bg-gradient-to-b from-white via-white/95 to-[#C7BFB5] bg-clip-text font-sans text-[3.1rem] leading-[0.86] font-extrabold tracking-[-0.04em] uppercase text-transparent sm:text-[5.5rem] md:text-[7rem] lg:text-[9rem] xl:text-[10.5rem]"
          >
            CELEBRATIONS
          </motion.span>
        </h1>
      </div>

      {/* Bottom Interactive Stage: Vertical Stacked Counter · Socials · Caption + Orbital Dial */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-14">
        {/* Desktop & Tablet Layout */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {/* Bottom-Left: Vertical Stacked Slide Counter (`prev` / `active` / `next`) */}
          <div className="flex items-end justify-between md:block md:w-28">
            <div className="flex flex-col items-start gap-1 tabular-nums">
              <span className="text-xs font-medium text-white/45 transition-opacity duration-300">
                {pad2(prevIndex)}
              </span>

              <div className="overflow-hidden">
                <motion.div
                  key={activeSlide.num}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="text-4xl font-light leading-none tracking-[-0.03em] text-white md:text-5xl"
                >
                  {activeSlide.num}
                </motion.div>
              </div>

              <span className="text-xs font-medium text-white/45 transition-opacity duration-300">
                {pad2(nextIndex)}
              </span>
            </div>

            {/* Mobile 3-Circle Vertical/Inline Strip Switcher */}
            <div
              role="tablist"
              aria-label="Hero showcase switcher"
              className="flex items-center gap-2.5 md:hidden"
            >
              {[prevIndex, activeIndex, nextIndex].map((idx) => {
                const slide = HERO_SLIDES[idx];
                const isCenter = idx === activeIndex;
                return (
                  <button
                    key={slide.num}
                    type="button"
                    role="tab"
                    aria-selected={isCenter}
                    aria-label={slide.title}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative cursor-pointer overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCenter
                        ? "h-14 w-14 border-[1.5px] border-white opacity-100 shadow-[0_0_20px_rgba(0,0,0,0.45)]"
                        : "h-10 w-10 border border-white/35 opacity-70"
                    }`}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.title}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Caption (stacked cleanly on mobile) */}
          <div className="md:hidden">
            <motion.div
              key={`mob-${activeSlide.num}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="border-l border-white/80 pl-4"
            >
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-white">
                {activeSlide.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F5EFE8]/80">
                {activeSlide.description}
              </p>
            </motion.div>
          </div>

          {/* Bottom-Center Micro Social Icons */}
          <div className="flex items-center gap-2.5 md:absolute md:bottom-0 md:left-[26%] md:-translate-x-1/2 lg:left-[40%] xl:left-1/2">
            <a
              href={CONTACT_DETAILS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#14100E]/50 text-white/90 transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
            >
              <InstagramGlyph className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_DETAILS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#14100E]/50 text-white/90 transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
            <a
              href={CONTACT_DETAILS.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Business"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#14100E]/50 text-white/90 transition-colors hover:border-[#D94A1E] hover:bg-[#D94A1E]"
            >
              <MapPin className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Desktop Spacing Reserve so flex justify-between aligns cleanly */}
          <div className="hidden md:block" />
        </div>
      </div>

      {/* Desktop Exact Right-Middle Orbital Dial + Caption with 1px Vertical Hairline & Pointer */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="pointer-events-auto right-8 bottom-10 z-20 hidden items-center md:absolute md:right-14 md:bottom-16 md:flex"
      >
        {/* Synchronized Category Caption with Vertical Left White Hairline */}
        <div className="mr-4 max-w-[270px]">
          <motion.div
            key={`desk-${activeSlide.num}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="border-l border-white/80 pl-5"
          >
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-white lg:text-2xl">
              {activeSlide.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#F5EFE8]/85 lg:text-[13px]">
              {activeSlide.description}
            </p>
          </motion.div>
        </div>

        {/* Concentric Orbital Dial (`170px` & `290px`) + Pointer Line + 3 Vertical Glide Thumbnails */}
        <div
          role="tablist"
          aria-label="Orbital stage showcase dial"
          className="relative flex h-[290px] w-[290px] shrink-0 items-center justify-center"
        >
          {/* Outer `290px` Concentric Ring */}
          <div
            aria-hidden="true"
            style={{ transform: `rotate(${outerRingRotation}deg)` }}
            className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-[#D94A1E]/22 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#D94A1E]/55" />
          </div>

          {/* Inner `170px` Concentric Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[170px] w-[170px] rounded-full border border-[#D94A1E]/45"
          />

          {/* Crisp Horizontal White Pointer Line Extending Straight Left From Center Active Circle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-[calc(50%+56px)] h-[1px] w-14 -translate-y-1/2 bg-white/85"
          />

          {/* Persistent Keyed Thumbnails Along Strict Vertical Center Axis for Smooth Orbital Glide */}
          {HERO_SLIDES.map((slide, idx) => {
            const rel = (idx - activeIndex + total) % total;

            let slotClass =
              "top-[-28px] h-10 w-10 border border-white/20 opacity-0 scale-75 pointer-events-none z-0";

            if (rel === 0) {
              // Active Center (`112px`)
              slotClass =
                "top-1/2 h-[112px] w-[112px] border-[1.5px] border-white shadow-[0_0_24px_rgba(0,0,0,0.45)] opacity-100 scale-100 z-20";
            } else if (rel === total - 1) {
              // Previous Top (`52px`)
              slotClass =
                "top-[28px] h-[52px] w-[52px] border border-white/30 opacity-65 hover:opacity-100 z-10";
            } else if (rel === 1) {
              // Next Bottom (`56px`)
              slotClass =
                "top-[262px] h-[56px] w-[56px] border border-white/40 opacity-80 hover:opacity-100 z-10";
            }

            return (
              <button
                key={slide.num}
                type="button"
                role="tab"
                aria-selected={rel === 0}
                aria-label={`${slide.num} ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none ${slotClass}`}
              >
                <Image
                  src={slide.src}
                  alt={slide.title}
                  fill
                  sizes="112px"
                  className={`object-cover transition-all duration-700 ${
                    rel === total - 1 ? "brightness-75" : "brightness-100"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
