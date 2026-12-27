"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const PACKAGE_PILLARS = [
  {
    num: "01",
    title: "Mandap & Stage Craft",
    description:
      "Temple pillars, fresh jasmine & marigold garlands & reception floral stage.",
  },
  {
    num: "02",
    title: "700-Guest Feast Hospitality",
    description:
      "Traditional banana-leaf Muhurtham virundhu & disciplined dining flow for up to 700 guests.",
  },
  {
    num: "03",
    title: "Photo, Video & Mangala Vathiyam",
    description: "4K candid/traditional coverage + live Nadaswaram & Thavil.",
  },
  {
    num: "04",
    title: "Single-Point Coordination",
    description:
      "Dedicated floor manager, welcome garlands & return thamboolam bags.",
  },
];

export default function WeddingPackage() {
  return (
    <section
      id="package"
      className="scroll-mt-20 border-y border-[#CFA65B]/20 bg-[#1D1714] py-16 text-[#F7F1E5] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Price Anchor & Action */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5"
          >
            <span className="text-xs font-medium tracking-[0.18em] uppercase text-[#CFA65B]">
              06 &middot; TURNKEY WEDDING LEDGER
            </span>

            <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:text-5xl lg:text-6xl">
              Starts From <em className="italic text-[#CFA65B]">₹2.99L</em>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed font-light text-[#EDE3D2]/85 sm:text-base">
              For up to 700 guests &amp; members&mdash;complete single-team
              Muhurtham &amp; Reception execution across Vellore, itemized and
              stress-free.
            </p>

            <div className="mt-7">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-[4px] bg-[#8F2D1E] px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#762417]"
              >
                <span>BOOK DATE &amp; GET CUSTOM QUOTE</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-3.5">
              <span className="inline-flex items-center gap-2 rounded-[4px] border border-[#CFA65B]/30 bg-[#234232]/90 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#F7F1E5]">
                <Check className="h-3.5 w-3.5 text-[#CFA65B]" />
                <span>ZERO HIDDEN VENDOR MARKUPS</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: 2x2 Inclusion Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PACKAGE_PILLARS.map((card, idx) => (
              <motion.article
                key={card.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                className="rounded-[6px] border border-[#CFA65B]/25 bg-[#261E1A] p-5 transition-colors hover:border-[#CFA65B]/50 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-lg leading-snug font-normal text-[#F7F1E5]">
                    <span className="text-[#CFA65B]">{card.num} &middot; </span>
                    {card.title}
                  </h3>
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[#CFA65B]"
                  />
                </div>

                <p className="mt-2 text-xs leading-relaxed font-light text-[#EDE3D2]/80 sm:text-sm">
                  {card.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
