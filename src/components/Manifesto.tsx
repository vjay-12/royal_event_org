"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Manifesto() {
  return (
    <section
      id="craft"
      aria-label="Cultural Manifesto"
      className="scroll-mt-24 border-b border-[#9E7432]/30 bg-[#F1EAE0] pt-6 pb-16 md:pt-8 md:pb-24"
    >
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9E7432]">
          03 · Cultural Ethos &amp; Promise
        </span>

        <div className="mt-3 overflow-hidden">
          <motion.h2
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-tamil text-2xl leading-[1.45] font-semibold text-[#8C312B] sm:text-3xl lg:text-[2.25rem]"
          >
            உங்கள் திருமணம்... எங்கள் பொறுப்பு!
          </motion.h2>
        </div>

        <p className="mt-2.5 font-serif text-2xl italic text-[#191614] sm:text-[2rem]">
          “Your wedding is our responsibility.”
        </p>

        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.82] text-[#191614]/80 sm:text-base">
          Families shouldn’t spend their Muhurtham morning coordinating
          florists, tiffin counters, transport vans, or gift bags. Inspired by
          South India’s heritage wedding ateliers, Royal Event Organizer takes
          single-point ownership of stage architecture, traditional music,
          multi-course hospitality, and guest comfort—so parents and elders can
          simply bless the couple.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#9E7432]/25 pt-5 text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7432]">
          <span>Vellore &amp; Tamil Nadu</span>
          <span aria-hidden="true">&bull;</span>
          <span>In-House Decor &amp; Feast</span>
          <span aria-hidden="true">&bull;</span>
          <span>Transparent Single Budget</span>
        </div>
      </div>
    </section>
  );
}
