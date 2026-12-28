"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
const SLIDE_INTERVAL_MS = 3000;

const HEADLINE_LINES = [
  "Your Dream Celebration,",
  "Our Royal Responsibility",
];

const HERO_SLIDES = [
  {
    num: "01",
    label: "Entrance Corridor",
    src: "/images/hero/entrance-corridor-01.webp",
    alt: "Draped peach silk wedding entrance walkway illuminated with fairy lights, brass chandeliers, ornate urns, and red carpet",
  },
  {
    num: "02",
    label: "Temple Mandap",
    src: "/images/hero/temple-mandap-02.webp",
    alt: "Golden-pillared Tamil Muhurtham temple mandapam adorned with marigold garlands, jasmine strands, and crimson florals",
  },
  {
    num: "03",
    label: "Monogram Reception",
    src: "/images/hero/sj-reception-stage-03.webp",
    alt: "Grand plum and ivory monogrammed reception stage with hanging jasmine canopies and twin crystal chandeliers",
  },
  {
    num: "04",
    label: "Violet Wings Stage",
    src: "/images/hero/violet-wings-stage-04.webp",
    alt: "Royal violet draped reception stage with illuminated architectural wings and fresh rose-border floristry",
  },
  {
    num: "05",
    label: "Milestone Celebrations",
    src: "/images/hero/butterfly-birthday-05.webp",
    alt: "Bespoke pastel butterfly first-birthday stage with glowing marquee letters and organic balloon garlands",
  },
] as const;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#1A120B] pt-[74px]"
    >
      {/* Right-Framed 5-Image Background Slideshow */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full overflow-hidden lg:left-[34%] lg:w-[66%]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isEntrance = idx === 0;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                isActive ? "z-[1] scale-100 opacity-100" : "z-0 scale-105 opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className={`h-full w-full object-cover object-center opacity-100 ${
                  isEntrance ? "-rotate-[1.2deg] scale-[1.06]" : ""
                }`}
              />
            </div>
          );
        })}

        {/* Desktop Left-Edge Horizontal Blend into #1A120B */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] hidden bg-gradient-to-r from-[#1A120B] from-5% via-[#1A120B]/75 via-25% to-transparent to-55% lg:block"
        />

        {/* Mobile Vertical Gradient for Crisp Text Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#1A120B] via-[#1A120B]/85 to-[#1A120B]/35 lg:hidden"
        />
      </div>

      {/* Subtle Top & Bottom Editorial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#1A120B]/50 via-transparent to-[#1A120B]/65"
      />

      {/* Stationary Left-Aligned Editorial Copy Block */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-74px)] w-full max-w-[1260px] flex-1 items-center px-5 pt-8 pb-20 sm:px-8 md:py-12 md:pb-16 lg:px-10">
        <div className="max-w-3xl lg:max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#CFA65B] sm:text-xs"
          >
            &mdash; ROYAL EVENT ORGANIZER &middot; VELLORE, TAMIL NADU
          </motion.div>

          {/* Curtain-Mask Display Headline (Bodoni Moda Fluid Scale) */}
          <h1 className="mt-2.5 font-serif text-[clamp(2.1rem,4.5vw,4.5rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:mt-3">
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.1 + i * 0.12,
                    ease: EASE,
                  }}
                >
                  {i === 1 ? (
                    <>
                      Our <em className="italic text-[#CFA65B]">Royal</em>{" "}
                      Responsibility
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Sub-Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="mt-3.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#CFA65B] sm:text-xs"
          >
            ONE TEAM &middot; ONE BUDGET &middot; NO STRESS
          </motion.p>

          {/* Body Copy (Jost Light 300) */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: EASE }}
            className="mt-3 max-w-lg text-sm leading-relaxed font-light text-[#EDE3D2]/90 sm:text-base"
          >
            Across Vellore and Tamil Nadu, we unite architectural Muhurtham
            mandaps, feast hospitality, corporate events, Mangala Vathiyam, and
            milestone birthday craft under a single accountable
            team&mdash;all-inclusive from ₹2.99L.
          </motion.p>

          {/* Side-by-Side CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: EASE }}
            className="mt-5 flex flex-wrap items-center gap-3.5 sm:mt-6"
          >
            <a
              href="#package"
              className="group inline-flex items-center gap-2 rounded-[4px] bg-[#8F2D1E] px-5 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#762417] sm:text-xs"
            >
              <span>EXPLORE PACKAGE &middot; ₹2.99L</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#lookbook"
              className="group inline-flex items-center gap-2 rounded-[4px] border border-[#CFA65B]/60 px-5 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[#F7F1E5] transition-colors hover:border-[#CFA65B] hover:bg-[#CFA65B]/10 sm:text-xs"
            >
              <span>BROWSE LOOKBOOK</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#CFA65B] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Right Interactive Slideshow Indicators (01-05 + Thin Gold Progress Bars, Clear of WhatsApp Button) */}
      <div
        role="tablist"
        aria-label="Hero celebration highlights"
        className="absolute right-22 bottom-6 z-20 flex items-center gap-2.5 sm:right-24 sm:bottom-8 sm:gap-3"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.num}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View slide ${slide.num}: ${slide.label}`}
              onClick={() => setActiveIndex(idx)}
              className="group flex cursor-pointer flex-col items-start gap-1.5 rounded-[3px] py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA65B]/80"
            >
              <span
                className={`font-sans text-[10px] tracking-[0.18em] tabular-nums transition-colors duration-300 ${
                  isActive
                    ? "font-medium text-[#CFA65B]"
                    : "text-[#EDE3D2]/55 group-hover:text-[#F7F1E5]"
                }`}
              >
                {slide.num}
              </span>
              <span className="block h-[2px] w-7 overflow-hidden rounded-[2px] bg-[#F7F1E5]/20 sm:w-9">
                <span
                  className={`block h-full bg-[#CFA65B] transition-all duration-500 ease-out ${
                    isActive
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-1/2 group-hover:opacity-60"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
