"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  ARCHIVE_TABS,
  ArchiveCategory,
  LOOKBOOK_ARCHIVE,
  LookbookEntry,
} from "@/data/lookbook";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const EASE = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHTS = LOOKBOOK_ARCHIVE.filter((item) => item.highlight);

export default function LookbookSection() {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("all");
  const [lightboxList, setLightboxList] = useState<LookbookEntry[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeArchive = useCallback(() => setArchiveOpen(false), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  // Only register outer archive back handler when lightbox isn't stacked on top
  useModalBackClose(archiveOpen && lightboxIndex === null, closeArchive);
  useModalBackClose(lightboxIndex !== null, closeLightbox);

  const filteredArchive =
    activeCategory === "all"
      ? LOOKBOOK_ARCHIVE
      : LOOKBOOK_ARCHIVE.filter((item) => item.category === activeCategory);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null || lightboxList.length === 0) return null;
        return (prev + delta + lightboxList.length) % lightboxList.length;
      });
    },
    [lightboxList.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, stepLightbox]);

  const openPhotoLightbox = (list: LookbookEntry[], clickedId: string) => {
    const photosOnly = list.filter((item) => !item.isPlaceholder && item.src);
    const idx = photosOnly.findIndex((item) => item.id === clickedId);
    if (idx === -1) return;
    setLightboxList(photosOnly);
    setLightboxIndex(idx);
  };

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxList[lightboxIndex] ?? null : null;

  return (
    <section
      id="lookbook"
      className="scroll-mt-20 border-b border-brass-light/30 bg-silk py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-brass-light/35 pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-kumkum">
              05 · Curated Lookbook
            </span>
            <div className="mt-2 overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: EASE }}
                className="font-serif text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-ink-primary sm:text-4xl lg:text-[2.85rem]"
              >
                Signature{" "}
                <em className="italic text-kumkum">Celebration Frames</em>
              </motion.h2>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed font-light text-ink-muted">
            Six essential highlights across our Muhurtham mandaps, grand
            receptions, and milestone celebrations—open the full archive to
            explore every category.
          </p>
        </div>

        {/* 6 Essential Highlights in a Clean 3x2 Uniform Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
              onClick={() => openPhotoLightbox(HIGHLIGHTS, item.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openPhotoLightbox(HIGHLIGHTS, item.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${item.title}`}
              className="group cursor-pointer rounded-[6px] border-b border-brass-light/30 pb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-kumkum/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-brass-light/35 bg-sand">
                <Image
                  src={item.src!}
                  alt={item.title}
                  width={item.width!}
                  height={item.height!}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    item.trimLetterbox ? "scale-[1.06] group-hover:scale-[1.09]" : ""
                  } ${item.focalClass ?? "object-center"}`}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-[4px] border border-brass-light bg-silk/90 text-ink-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.18em] uppercase">
                  <span className="text-kumkum">{item.tag}</span>
                  <span className="text-vaazhai">{item.categoryLabel}</span>
                </div>
                <h3 className="mt-1 font-serif text-xl font-medium tracking-[-0.01em] text-ink-primary transition-colors group-hover:text-kumkum">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed font-light text-ink-muted">
                  {item.note}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Animated Editorial CTA to Open Full Category Archive */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-[4px] border border-brass-light bg-sand/70 px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-ink-primary transition-colors duration-300 hover:border-kumkum hover:bg-silk hover:text-kumkum"
          >
            <span>VIEW ALL GALLERY BY CATEGORY (18+)</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-kumkum transition-transform duration-300 group-hover:scale-x-100"
            />
          </button>
        </div>
      </div>

      {/* Full-Screen Curated Gallery Archive Modal/Drawer */}
      <AnimatePresence>
        {archiveOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Curated Gallery Archive"
            className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F1E5] text-ink-primary"
          >
            {/* Sticky Archive Header & Category Filter Tabs */}
            <div className="sticky top-0 z-20 border-b border-brass-light/30 bg-[#F7F1E5]/95 backdrop-blur-md">
              <div className="mx-auto w-full max-w-[1560px] px-5 pt-4 pb-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-kumkum">
                      Royal Event Organizer · Vellore
                    </span>
                    <h3 className="font-serif text-2xl font-normal tracking-[-0.02em] text-ink-primary sm:text-3xl">
                      Curated Gallery Archive
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={closeArchive}
                    aria-label="Close gallery archive"
                    className="inline-flex items-center gap-2 rounded-[4px] border border-brass-light/50 bg-sand px-3.5 py-2 text-xs font-medium tracking-[0.16em] uppercase text-ink-primary transition-colors hover:bg-kumkum hover:text-silk"
                  >
                    <X className="h-4 w-4" />
                    <span className="hidden sm:inline">Close Archive</span>
                  </button>
                </div>

                {/* Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Archive category filters"
                  className="mt-4 flex flex-wrap items-center gap-3 sm:gap-6"
                >
                  {ARCHIVE_TABS.map((tab) => {
                    const selected = activeCategory === tab.value;
                    return (
                      <button
                        key={tab.value}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveCategory(tab.value)}
                        className={`relative rounded-[4px] px-2 pt-1 pb-2 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors hover:bg-sand/60 ${
                          selected
                            ? "text-kumkum"
                            : "text-ink-muted hover:text-ink-primary"
                        }`}
                      >
                        <span>{tab.label}</span>
                        {selected && (
                          <motion.span
                            layoutId="archiveTabUnderline"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute right-0 bottom-0 left-0 h-[2px] bg-kumkum"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Archive Grid */}
            <div className="mx-auto w-full max-w-[1560px] px-5 py-10 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredArchive.map((entry) =>
                    entry.isPlaceholder ? (
                      <motion.div
                        key={entry.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="flex flex-col justify-between rounded-[6px] border border-dashed border-[#9A7234]/40 bg-[#EDE3D2]/60 p-6"
                      >
                        <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-[4px] border border-dashed border-[#9A7234]/35 bg-[#F7F1E5]/60 p-5 text-center">
                          <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-brass-light">
                            {entry.categoryLabel}
                          </span>
                          <p className="mt-2 font-serif text-xl font-normal text-ink-primary">
                            {entry.title}
                          </p>
                          <span className="mt-3 text-[10px] font-medium tracking-[0.18em] uppercase text-vaazhai">
                            UPCOMING VELLORE INSTALLATION · PHOTO SLOT
                          </span>
                        </div>
                        <div className="mt-3 text-[10px] font-medium tracking-[0.18em] uppercase text-ink-muted">
                          {entry.tag}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.article
                        key={entry.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        onClick={() =>
                          openPhotoLightbox(filteredArchive, entry.id)
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openPhotoLightbox(filteredArchive, entry.id);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`Open ${entry.title} in lightbox`}
                        className="group cursor-pointer border-b border-brass-light/30 pb-4 focus:outline-none"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-brass-light/35 bg-sand">
                          <Image
                            src={entry.src!}
                            alt={entry.title}
                            width={entry.width!}
                            height={entry.height!}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                              entry.trimLetterbox
                                ? "scale-[1.06] group-hover:scale-[1.09]"
                                : ""
                            } ${entry.focalClass ?? "object-center"}`}
                          />
                          <span
                            aria-hidden="true"
                            className="absolute right-3 bottom-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-[4px] border border-brass-light bg-silk/90 text-ink-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                          >
                            <Expand className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <div className="mt-3">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-medium tracking-[0.18em] uppercase">
                            <span className="text-kumkum">{entry.tag}</span>
                            <span className="text-vaazhai">
                              {entry.categoryLabel}
                            </span>
                          </div>
                          <h4 className="mt-1 font-serif text-xl font-medium text-ink-primary transition-colors group-hover:text-kumkum">
                            {entry.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed font-light text-ink-muted">
                            {entry.note}
                          </p>
                        </div>
                      </motion.article>
                    )
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spring Lightbox Modal (Layered cleanly above grid or archive) */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-teak/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 290, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-[6px] border border-brass-light bg-silk lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-[4px] border border-brass-light bg-silk text-ink-primary transition-colors hover:bg-kumkum hover:text-silk"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex max-h-[68vh] min-h-[280px] items-center justify-center bg-teak lg:col-span-8 lg:max-h-[82vh]">
                <Image
                  src={activeLightboxItem.src!}
                  alt={activeLightboxItem.title}
                  width={activeLightboxItem.width!}
                  height={activeLightboxItem.height!}
                  className="max-h-[68vh] w-auto object-contain lg:max-h-[82vh]"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-brass-light/30 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div>
                  <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-kumkum">
                    {activeLightboxItem.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl leading-tight font-normal tracking-[-0.015em] text-ink-primary sm:text-3xl">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed font-light text-ink-muted">
                    {activeLightboxItem.note}
                  </p>
                </div>

                <div className="border-t border-brass-light/30 pt-4">
                  <div className="mb-3 flex items-center justify-between text-xs tracking-[0.18em] uppercase text-brass-light">
                    <span>Curated Lookbook</span>
                    <span>&larr; &rarr; Keys</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      className="flex items-center justify-center gap-1.5 rounded-[4px] border border-brass-light py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-ink-primary transition-colors hover:bg-sand"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      className="flex items-center justify-center gap-1.5 rounded-[4px] border border-brass-light py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-ink-primary transition-colors hover:bg-sand"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
