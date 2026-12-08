"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { PORTFOLIO_ITEMS, PortfolioCategory } from "@/data/portfolio";

type FilterValue = "all" | PortfolioCategory;

const FILTER_TABS: { label: string; value: FilterValue; count: number }[] = [
  { label: "All", value: "all", count: PORTFOLIO_ITEMS.length },
  {
    label: "Weddings & Stages",
    value: "wedding",
    count: PORTFOLIO_ITEMS.filter((i) => i.category === "wedding").length,
  },
  {
    label: "Birthdays & Milestones",
    value: "birthday",
    count: PORTFOLIO_ITEMS.filter((i) => i.category === "birthday").length,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Lookbook() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const stepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => {
        if (prev === null || visibleItems.length === 0) return null;
        return (prev + delta + visibleItems.length) % visibleItems.length;
      });
    },
    [visibleItems.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="lookbook"
      className="border-b border-[#9E7432]/30 bg-[#FAF6F0] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#9E7432]/35 pb-8 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8C312B]">
              05 · Curated Lookbook
            </span>
            <div className="mt-2 overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: EASE }}
                className="font-serif text-3xl leading-[1.1] font-medium text-[#191614] sm:text-4xl lg:text-5xl"
              >
                Real Stages &amp;{" "}
                <em className="italic text-[#8C312B]">Celebration Frames</em>
              </motion.h2>
            </div>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#191614]/70">
            {PORTFOLIO_ITEMS.length} authentic installations by Royal Event Organizer—filter by
            occasion or select any frame for a fullscreen inspection.
          </p>
        </div>

        {/* Filter Tabs with Shared-Element layoutId Underline */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#9E7432]/25 pb-3">
          <div
            role="tablist"
            aria-label="Filter lookbook by category"
            className="flex flex-wrap items-center gap-6 sm:gap-9"
          >
            {FILTER_TABS.map((tab) => {
              const selected = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(tab.value);
                    setLightboxIndex(null);
                  }}
                  className={`relative pb-2.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                    selected
                      ? "text-[#8C312B]"
                      : "text-[#191614]/60 hover:text-[#191614]"
                  }`}
                >
                  <span>
                    {tab.label} ({tab.count})
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="lookbookTabUnderline"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute right-0 -bottom-[13px] left-0 h-[2px] bg-[#8C312B]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#9E7432]">
            {visibleItems.length} Frames Shown
          </span>
        </div>

        {/* 3-Column Masonry Gallery */}
        <motion.div
          layout
          className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EASE }}
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Open ${item.title} in lightbox`}
                className="group mb-8 break-inside-avoid cursor-pointer border-b border-[#9E7432]/30 pb-4 focus:outline-none"
              >
                <div className="relative overflow-hidden border border-[#9E7432]/35 bg-[#F1EAE0]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 flex h-8 w-8 translate-y-2 items-center justify-center border border-[#9E7432] bg-[#FAF6F0]/90 text-[#191614] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-3">
                  <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8C312B]">
                    {item.tag}
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-medium text-[#191614] transition-colors group-hover:text-[#8C312B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#191614]/65">
                    {item.note}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Spring Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#191614]/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 290, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden border border-[#9E7432] bg-[#FAF6F0] lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center border border-[#9E7432] bg-[#FAF6F0] text-[#191614] transition-colors hover:bg-[#8C312B] hover:text-[#FAF6F0]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex max-h-[68vh] min-h-[280px] items-center justify-center bg-[#191614] lg:col-span-8 lg:max-h-[82vh]">
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="max-h-[68vh] w-auto object-contain lg:max-h-[82vh]"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-[#9E7432]/30 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8C312B]">
                    {activeItem.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl leading-tight font-medium text-[#191614] sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#191614]/75">
                    {activeItem.note}
                  </p>
                </div>

                <div className="border-t border-[#9E7432]/30 pt-4">
                  <div className="mb-3 flex items-center justify-between text-xs tracking-[0.14em] uppercase text-[#9E7432]">
                    <span>
                      Frame {lightboxIndex + 1} / {visibleItems.length}
                    </span>
                    <span>&larr; &rarr; Keys</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      className="flex items-center justify-center gap-1.5 border border-[#9E7432] py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#191614] transition-colors hover:bg-[#F1EAE0]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      className="flex items-center justify-center gap-1.5 border border-[#9E7432] py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#191614] transition-colors hover:bg-[#F1EAE0]"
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
