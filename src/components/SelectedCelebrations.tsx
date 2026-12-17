"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FEATURED_CELEBRATIONS } from "@/data/velvetData";
import LookbookArchiveModal from "@/components/LookbookArchiveModal";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SelectedCelebrations() {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [initialPhotoId, setInitialPhotoId] = useState<string | null>(null);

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
      id="celebrations"
      className="scroll-mt-20 bg-[#1D1714] py-20 text-[#F7F1E5] lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Header Split */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TimestampEyebrow
              time="13:00"
              label="Selected celebrations"
              tone="dark"
            />
            <h2 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:text-5xl lg:text-[3.3rem]">
              Celebrations we have crafted,{" "}
              <em className="italic text-[#CFA65B]">
                from first sketch to final blessing.
              </em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed font-light text-[#EDE3D2]/80 sm:text-base">
              A few recent Vellore evenings and dawn Muhurthams—each planned,
              florally dressed, catered, and coordinated by our single in-house
              team.
            </p>
            <div className="mt-5">
              <SplitArrowButton
                onClick={() => openArchive(null)}
                label="View Lookbook"
                variant="silk"
              />
            </div>
          </div>
        </div>

        {/* Stacked Wide Real-Photo Showcase Cards */}
        <div className="mt-12 space-y-6">
          {FEATURED_CELEBRATIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE }}
              onClick={() => openArchive(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openArchive(item.id);
                }
              }}
              aria-label={`Inspect ${item.title} in lookbook`}
              className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[6px] border border-[#CFA65B]/25 bg-[#241D19] sm:aspect-[21/9]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${
                  item.imageClass ?? "object-cover object-center"
                }`}
              />

              {/* Dark Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1714]/95 via-[#1D1714]/35 to-[#1D1714]/25" />

              {/* Top-Left Category Badge */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                <span className="inline-block rounded-[4px] border border-[#CFA65B]/35 bg-[#1D1714]/75 px-3 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#F7F1E5] backdrop-blur-sm">
                  {item.badge}
                </span>
              </div>

              {/* Bottom Caption & Location Chips */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-8">
                <div className="max-w-2xl">
                  <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-[#F7F1E5] sm:text-3xl lg:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 hidden text-sm leading-relaxed font-light text-[#EDE3D2]/85 sm:block">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[4px] border border-[#CFA65B]/30 bg-[#1D1714]/75 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase text-[#EDE3D2]">
                    {item.location}
                  </span>
                  <span className="rounded-[4px] border border-[#CFA65B]/30 bg-[#1D1714]/75 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase text-[#CFA65B]">
                    {item.guests}
                  </span>
                  <span className="rounded-[4px] border border-[#CFA65B]/30 bg-[#1D1714]/75 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase text-[#EDE3D2]">
                    {item.tag}
                  </span>
                </div>
              </div>
            </motion.article>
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
