"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE_LINES = [
  "Your Dream Celebration,",
  "Our Royal Responsibility",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#1D1714] pt-28 pb-16 lg:min-h-screen"
    >
      {/* Leveled & Right-Framed Entrance.webp Backdrop */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full overflow-hidden lg:left-[34%] lg:w-[66%]">
        <Image
          src="/images/hero/entrance-corridor-01.webp"
          alt="Draped peach silk wedding entrance walkway illuminated with fairy lights, brass chandeliers, ornate urns, and red carpet"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="h-full w-full -rotate-[1.2deg] scale-[1.06] object-cover object-center opacity-100"
        />

        {/* Desktop Left-Edge Horizontal Blend into #1D1714 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1D1714] from-5% via-[#1D1714]/75 via-25% to-transparent to-55% lg:block"
        />

        {/* Mobile Vertical Gradient for Crisp Text Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1714] via-[#1D1714]/88 to-[#1D1714]/35 lg:hidden"
        />
      </div>

      {/* Subtle Top & Bottom Editorial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#1D1714]/50 via-transparent to-[#1D1714]/65"
      />

      {/* Left-Aligned Editorial Copy Block */}
      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-xl xl:max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="text-xs font-medium tracking-[0.18em] uppercase text-[#CFA65B]"
          >
            &mdash; ROYAL EVENT ORGANIZER &middot; VELLORE, TAMIL NADU
          </motion.div>

          {/* Curtain-Mask Display Headline (Bodoni Moda) */}
          <h1 className="mt-4 font-serif text-4xl leading-[1.04] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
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
            className="mt-5 text-xs font-medium tracking-[0.16em] uppercase text-[#CFA65B]"
          >
            ONE TEAM &middot; ONE BUDGET &middot; NO STRESS
          </motion.p>

          {/* Body Copy (Jost Light 300) */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: EASE }}
            className="mt-4 max-w-lg text-sm leading-relaxed font-light text-[#EDE3D2]/90 sm:text-base lg:text-[17px]"
          >
            Across Vellore and Tamil Nadu, we unite architectural Muhurtham
            mandaps, up to 700-guest feast hospitality, corporate events,
            Mangala Vathiyam, and milestone birthday craft under a single
            accountable team&mdash;all-inclusive from ₹2.99L.
          </motion.p>

          {/* Side-by-Side CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#package"
              className="group inline-flex items-center gap-2.5 rounded-[4px] bg-[#8F2D1E] px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#762417]"
            >
              <span>EXPLORE PACKAGE &middot; ₹2.99L (700 GUESTS)</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#lookbook"
              className="group inline-flex items-center gap-2.5 rounded-[4px] border border-[#CFA65B]/60 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-[#F7F1E5] transition-colors hover:border-[#CFA65B] hover:bg-[#CFA65B]/10"
            >
              <span>BROWSE LOOKBOOK</span>
              <ArrowRight className="h-4 w-4 text-[#CFA65B] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
