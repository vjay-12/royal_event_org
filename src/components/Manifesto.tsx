"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Manifesto() {
  return (
    <section
      id="craft"
      aria-label="Cultural Manifesto"
      className="border-b border-[#9E7432]/30 bg-[#F1EAE0] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-6">
          <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9E7432]">
            03 · Cultural Ethos &amp; Promise
          </span>
          <div className="mt-3 overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: EASE }}
              className="font-tamil text-2xl leading-[1.45] font-semibold text-[#8C312B] sm:text-3xl lg:text-[2.1rem]"
            >
              உங்கள் திருமணம்... எங்கள் பொறுப்பு!
            </motion.h2>
          </div>
          <p className="mt-2 font-serif text-xl italic text-[#191614]/85 sm:text-2xl">
            “Your wedding is our responsibility.”
          </p>
        </div>

        <div className="border-t border-[#9E7432]/30 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <p className="text-[15px] leading-[1.82] text-[#191614]/85 sm:text-base">
            Families shouldn’t spend their Muhurtham morning coordinating
            florists, tiffin counters, transport vans, or gift bags. Inspired by
            South India’s heritage wedding ateliers, Royal Event Organizer takes
            single-point ownership of stage architecture, traditional music,
            multi-course hospitality, and guest comfort—so parents and elders can
            simply bless the couple.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7432]">
            <span>Vellore &amp; Tamil Nadu</span>
            <span aria-hidden="true">&bull;</span>
            <span>In-House Decor &amp; Feast</span>
            <span aria-hidden="true">&bull;</span>
            <span>Transparent Single Budget</span>
          </div>
        </div>
      </div>
    </section>
  );
}
