"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE_LINES = [
  "Your Dream Celebration,",
  "Our Royal Responsibility",
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Dual-layer counter-parallax between primary arch portal and secondary stage inset
  const archY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const insetY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative bg-[#FAF6F0] pt-6 pb-8 sm:pt-7 sm:pb-10 lg:pt-8 lg:pb-12"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-start gap-9 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 lg:pt-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8C312B]"
          >
            <span className="h-[1px] w-7 bg-[#9E7432]" />
            <span>Royal Event Organizer · Vellore, Tamil Nadu</span>
          </motion.div>

          {/* Curtain-Mask Serif Headline */}
          <h1 className="mt-3.5 mb-3.5 font-serif text-[2.55rem] leading-[1.02] font-medium tracking-[-0.02em] text-[#191614] sm:text-[3.35rem] lg:text-[3.95rem]">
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
                      Our <em className="italic text-[#8C312B]">Royal</em>{" "}
                      Responsibility
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="mb-3 text-xs font-semibold tracking-[0.26em] uppercase text-[#9E7432]"
          >
            One Team &bull; One Budget &bull; No Stress
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45, ease: EASE }}
            className="mb-5 max-w-lg text-[15px] leading-[1.7] text-[#191614]/80 sm:text-base"
          >
            Across Vellore and Tamil Nadu, we unite architectural
            Muhurtham mandaps, 400-guest feast hospitality, Mangala Vathiyam,
            and milestone birthday craft under a single accountable team.
          </motion.p>

          {/* Editorial Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: EASE }}
            className="mb-7 flex flex-wrap items-center gap-7"
          >
            <a
              href="#package"
              className="group relative inline-flex items-center gap-2.5 border-b border-[#9E7432] pb-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#8C312B] transition-colors hover:text-[#191614] after:absolute after:bottom-[-1px] after:left-0 after:h-[1.5px] after:w-0 after:bg-[#8C312B] after:transition-all after:duration-300 hover:after:w-full"
            >
              <span>Explore Package &bull; Starts From ₹3L</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#lookbook"
              className="inline-flex items-center gap-2 border-b border-[#9E7432]/40 pb-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#191614]/80 transition-colors hover:border-[#8C312B] hover:text-[#8C312B]"
            >
              <span>Browse Event Lookbook</span>
            </a>
          </motion.div>

          {/* Open Inline Stats with Vertical Hairlines (Unboxed) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.68, ease: EASE }}
            className="grid grid-cols-3 border-t border-[#9E7432]/30 pt-5"
          >
            <div className="pr-4">
              <div className="font-serif text-2xl font-semibold text-[#191614] sm:text-3xl">
                One Team
              </div>
              <div className="mt-1 text-[11px] tracking-[0.12em] uppercase text-[#191614]/60">
                Decor, Feast &amp; Logistics
              </div>
            </div>

            <div className="border-l border-[#9E7432]/30 px-4 sm:px-6">
              <div className="font-serif text-2xl font-semibold text-[#191614] sm:text-3xl">
                400+ Guests
              </div>
              <div className="mt-1 text-[11px] tracking-[0.12em] uppercase text-[#191614]/60">
                Turnkey Dining &amp; Gifts
              </div>
            </div>

            <div className="border-l border-[#9E7432]/30 pl-4 sm:pl-6">
              <div className="font-serif text-2xl font-semibold text-[#8C312B] sm:text-3xl">
                5.0 &#9733;
              </div>
              <div className="mt-1 text-[11px] tracking-[0.12em] uppercase text-[#191614]/60">
                Family Trust Rating
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Dual-Layer Parallax Arch Portal + Inset */}
        <div className="relative pb-10 sm:pl-8 lg:col-span-6 lg:pb-12">
          {/* Primary Arched Portal: Entrance.webp */}
          <motion.div
            style={{ y: archY }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            className="relative mx-auto max-w-[425px] border border-[#9E7432]/65 bg-[#F1EAE0] p-2.5 rounded-t-full rounded-b-[8px]"
          >
            <div className="relative aspect-[4/4.35] overflow-hidden rounded-t-full rounded-b-[4px]">
              <Image
                src="/images/royal/wed/Entrance.webp"
                alt="Peach and amber fairy-lit wedding entrance walkway by Royal Event Organizer"
                width={1079}
                height={1080}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-[11px] tracking-[0.14em] uppercase text-[#191614]/75">
              <span>Grand Welcome Corridor</span>
              <span className="font-semibold text-[#8C312B]">REO Signature</span>
            </div>
          </motion.div>

          {/* Secondary Counter-Parallax Inset: wed5.jpg */}
          <motion.div
            style={{ y: insetY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: EASE }}
            className="absolute bottom-0 left-0 z-10 w-[62%] max-w-[305px] border border-[#9E7432] bg-[#FAF6F0] p-2 sm:w-[54%]"
          >
            <div className="relative aspect-[16/9] overflow-hidden border border-[#9E7432]/30 bg-[#F1EAE0]">
              <Image
                src="/images/wed/wed5.jpg"
                alt="Pastel lilac architectural reception stage with white wave panels and floral pedestals"
                width={1020}
                height={566}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2 px-0.5">
              <span className="font-serif text-sm font-semibold text-[#191614]">
                Signature Reception Stage
              </span>
              <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9E7432]">
                Stage Craft
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
