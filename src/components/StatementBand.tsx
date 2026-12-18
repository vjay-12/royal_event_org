"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  INLINE_STATEMENT_PHOTOS,
  MARQUEE_SERVICES,
} from "@/data/velvetData";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

function InlinePhotoPill({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="mx-2 inline-flex h-[0.76em] w-[1.8em] translate-y-[0.06em] overflow-hidden rounded-full border border-white/15 align-middle">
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
      id="studio"
      className="scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#14100E] pt-20 text-[#F5EFE8] lg:pt-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <TimestampEyebrow time="18:30" label="The studio" tone="dark" />

        {/* Large Instrument Serif Editorial Statement with Inline Photos */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-6 max-w-6xl font-serif text-[2.35rem] leading-[1.15] font-normal tracking-[-0.015em] text-[#F5EFE8] sm:text-5xl lg:text-[4.1rem]"
        >
          We plan
          <InlinePhotoPill
            src={INLINE_STATEMENT_PHOTOS[0].src}
            alt={INLINE_STATEMENT_PHOTOS[0].alt}
          />
          weddings, milestone parties
          <InlinePhotoPill
            src={INLINE_STATEMENT_PHOTOS[1].src}
            alt={INLINE_STATEMENT_PHOTOS[1].alt}
          />
          and family nights
          <InlinePhotoPill
            src={INLINE_STATEMENT_PHOTOS[2].src}
            alt={INLINE_STATEMENT_PHOTOS[2].alt}
          />
          for people who would rather be guests
          <InlinePhotoPill
            src={INLINE_STATEMENT_PHOTOS[3].src}
            alt={INLINE_STATEMENT_PHOTOS[3].alt}
          />
          at their own event.
        </motion.h2>

        {/* Bottom-Right Studio Copy Block */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-sm leading-relaxed text-[#B5ACA4] sm:text-[15px]">
              Since 2014 our planners and crew have delivered 250+ celebrations
              across Vellore and Tamil Nadu. One small team holds the venue, the
              vendors, the 400-guest dining timeline, and every decision in
              between, so nothing falls through the cracks.
            </p>

            <div className="mt-6">
              <SplitArrowButton
                href="#process"
                label="Meet the studio"
                variant="light"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Endless Smooth Horizontal Italic Serif Marquee */}
      <div className="mt-20 border-t border-white/12 py-8">
        <div className="flex w-max">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 24,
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
                    className="flex flex-col border-r border-white/12 px-10 sm:px-14"
                  >
                    <span className="text-[11px] font-medium text-[#D94A1E] tabular-nums">
                      {item.time}
                    </span>
                    <span className="mt-0.5 whitespace-nowrap font-serif text-4xl italic tracking-[-0.015em] text-[#F5EFE8]/95 sm:text-6xl">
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
