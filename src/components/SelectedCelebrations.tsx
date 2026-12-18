"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FEATURED_CELEBRATIONS,
  FeaturedCelebration,
} from "@/data/velvetData";
import LookbookArchiveModal from "@/components/LookbookArchiveModal";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

function StickyStackCard({
  item,
  index,
  total,
  progress,
  onSelect,
}: {
  item: FeaturedCelebration;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onSelect: (id: string) => void;
}) {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dimOpacity = useTransform(progress, [start, 1], [0, 0.35]);

  return (
    <div
      style={{ top: `${86 + index * 14}px` }}
      className="sticky pb-8 sm:pb-12"
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        onClick={() => onSelect(item.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(item.id);
          }
        }}
        aria-label={`Inspect ${item.title}`}
        className="group relative h-[68vh] min-h-[420px] max-h-[610px] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/12 bg-[#14100E] shadow-2xl"
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 1360px) 100vw, 1280px"
          className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${
            item.imageClass ?? "object-cover object-center"
          }`}
        />

        {/* Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#14100E]/92 via-[#14100E]/25 to-[#14100E]/30" />

        {/* Scroll-Linked Dimming Layer for Covered Cards */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#14100E]"
        />

        {/* Top-Left Translucent Pill */}
        <div className="absolute top-5 left-5 sm:top-7 sm:left-7">
          <span className="inline-block rounded-full border border-white/15 bg-[#14100E]/55 px-3.5 py-1.5 text-xs font-medium text-[#F5EFE8] backdrop-blur-md">
            {item.badge}
          </span>
        </div>

        {/* Bottom Details + Arrow Circle */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-9">
          <div className="max-w-xl">
            <h3 className="font-sans text-2xl leading-[1.1] font-bold tracking-[-0.025em] text-[#F5EFE8] sm:text-4xl">
              {item.title}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-[#F5EFE8]/85 sm:text-sm">
              {item.description}
            </p>

            {/* Bottom Metadata Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-[#14100E]/55 px-3 py-1 text-[11px] font-medium text-[#F5EFE8] backdrop-blur-sm">
                {item.location}
              </span>
              <span className="rounded-full border border-white/15 bg-[#14100E]/55 px-3 py-1 text-[11px] font-medium text-[#F5EFE8] backdrop-blur-sm">
                {item.guests}
              </span>
              <span className="rounded-full border border-white/15 bg-[#14100E]/55 px-3 py-1 text-[11px] font-medium text-[#F5EFE8] backdrop-blur-sm tabular-nums">
                {item.year}
              </span>
            </div>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#14100E]/60 text-[#F5EFE8] transition-all duration-300 group-hover:border-[#D94A1E] group-hover:bg-[#D94A1E]">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </motion.article>
    </div>
  );
}

export default function SelectedCelebrations() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [initialPhotoId, setInitialPhotoId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const openArchive = (photoId: string | null = null) => {
    setInitialPhotoId(photoId);
    setArchiveOpen(true);
  };

  const closeArchive = useCallback(() => {
    setArchiveOpen(false);
    setInitialPhotoId(null);
  }, []);

  return (
    <section
      id="events"
      className="scroll-mt-20 bg-[#14100E] py-20 text-[#F5EFE8] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Split Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TimestampEyebrow
              time="20:30"
              label="Selected evenings"
              tone="dark"
            />
            <h2 className="mt-4 font-sans text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-[#F5EFE8] sm:text-5xl lg:text-[3.75rem]">
              Nights we have planned,{" "}
              <br className="hidden sm:block" />
              from first sketch to final blessing.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#B5ACA4] sm:text-[15px]">
              A few recent Vellore celebrations—each planned, florally dressed,
              catered, and run by the same single team.
            </p>
            <div className="mt-6">
              <SplitArrowButton
                onClick={() => openArchive(null)}
                label="All events"
                variant="light"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Sticky Stacking Page Cards */}
        <div ref={stackRef} className="relative mt-14">
          {FEATURED_CELEBRATIONS.map((item, idx) => (
            <StickyStackCard
              key={item.id}
              item={item}
              index={idx}
              total={FEATURED_CELEBRATIONS.length}
              progress={scrollYProgress}
              onSelect={openArchive}
            />
          ))}
        </div>
      </div>

      <LookbookArchiveModal
        open={archiveOpen}
        onClose={closeArchive}
        initialPhotoId={initialPhotoId}
      />
    </section>
  );
}
