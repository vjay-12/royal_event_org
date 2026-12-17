"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  INLINE_STATEMENT_PHOTOS,
  MARQUEE_SERVICES,
} from "@/data/velvetData";
import { PROOF_STATS } from "@/data/showcaseData";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

function InlinePhotoChip({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="mx-1.5 inline-flex h-[0.82em] w-[1.95em] translate-y-[0.06em] overflow-hidden rounded-[6px] border border-[#CFA65B]/45 align-middle shadow-sm">
      <Image
        src={src}
        alt={alt}
        width={180}
        height={90}
        className="h-full w-full object-cover object-center"
      />
    </span>
  );
}

export default function StatementBand() {
  return (
    <section
      id="craft"
      className="scroll-mt-20 overflow-hidden border-t border-[#CFA65B]/15 bg-[#1D1714] pt-16 text-[#F7F1E5] lg:pt-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <TimestampEyebrow time="07:30" label="The studio" tone="dark" />

        {/* Oversized Editorial Statement with Inline Real Photos */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mt-6 max-w-6xl font-serif text-3xl leading-[1.2] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:text-5xl lg:text-[3.55rem]"
        >
          We plan
          <InlinePhotoChip
            src={INLINE_STATEMENT_PHOTOS[0].src}
            alt={INLINE_STATEMENT_PHOTOS[0].alt}
          />
          Muhurtham mandaps,
          <InlinePhotoChip
            src={INLINE_STATEMENT_PHOTOS[1].src}
            alt={INLINE_STATEMENT_PHOTOS[1].alt}
          />
          400-guest feasts and
          <InlinePhotoChip
            src={INLINE_STATEMENT_PHOTOS[2].src}
            alt={INLINE_STATEMENT_PHOTOS[2].alt}
          />
          milestone celebrations for families
          <InlinePhotoChip
            src={INLINE_STATEMENT_PHOTOS[3].src}
            alt={INLINE_STATEMENT_PHOTOS[3].alt}
          />
          who would rather be guests at their own wedding.
        </motion.h2>

        {/* Bottom-Right Vellore Credential Block + Counters */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="font-tamil text-sm font-medium tracking-wide text-[#CFA65B]">
              உங்கள் திருமணம்... எங்கள் பொறுப்பு!
            </p>
            <p className="mt-2.5 text-sm leading-relaxed font-light text-[#EDE3D2]/85 sm:text-base">
              For over a decade across Vellore and Tamil Nadu, one single
              accountable Royal Event Organizer team has held the venue layout,
              floristry, 400-guest dining service, live Mangala Vathiyam, and
              every ritual timing cue in between—so nothing falls through the
              cracks.
            </p>

            {/* Compact Tabular Proof Row */}
            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[#CFA65B]/20 py-4">
              {PROOF_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-2xl font-normal text-[#CFA65B] tabular-nums sm:text-3xl">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="mt-1 text-[10px] font-medium tracking-[0.12em] uppercase text-[#EDE3D2]/70">
                    {stat.label.split(" ").slice(0, 3).join(" ")}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <SplitArrowButton
                href="#process"
                label="Meet the Studio"
                variant="silk"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Bottom Service Marquee */}
      <div className="mt-14 border-t border-[#CFA65B]/20 bg-[#181310] py-7">
        <div className="flex w-max">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex shrink-0 items-center"
          >
            {[0, 1].map((loopIdx) => (
              <div
                key={loopIdx}
                className="flex shrink-0 items-center"
                aria-hidden={loopIdx === 1}
              >
                {MARQUEE_SERVICES.map((item) => (
                  <div
                    key={`${loopIdx}-${item.label}`}
                    className="flex items-center border-r border-[#CFA65B]/20 px-8 sm:px-12"
                  >
                    <span className="mr-3 text-[11px] font-medium tracking-[0.16em] text-[#CFA65B]/80 tabular-nums">
                      {item.time}
                    </span>
                    <span className="whitespace-nowrap font-serif text-2xl italic tracking-[-0.01em] text-[#F7F1E5]/90 sm:text-4xl">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
