"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  ARCHIVE_TABS,
  ArchiveCategory,
  LOOKBOOK_ARCHIVE,
  LookbookEntry,
} from "@/data/lookbook";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const EASE = [0.22, 1, 0.36, 1] as const;

interface LookbookArchiveModalProps {
  open: boolean;
  onClose: () => void;
  initialCategory?: ArchiveCategory;
  initialPhotoId?: string | null;
}

interface LookbookArchiveInnerProps {
  onClose: () => void;
  initialCategory: ArchiveCategory;
  initialPhotoId: string | null;
}

function LookbookArchiveInner({
  onClose,
  initialCategory,
  initialPhotoId,
}: LookbookArchiveInnerProps) {
  const [activeTab, setActiveTab] = useState<ArchiveCategory>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(() => {
    if (!initialPhotoId) return null;
    const photos = LOOKBOOK_ARCHIVE.filter((item) => Boolean(item.src));
    const idx = photos.findIndex((p) => p.id === initialPhotoId);
    return idx >= 0 ? idx : null;
  });

  const realPhotos = LOOKBOOK_ARCHIVE.filter((item) => Boolean(item.src));
  const archiveFiltered =
    activeTab === "all"
      ? LOOKBOOK_ARCHIVE
      : LOOKBOOK_ARCHIVE.filter((item) => item.category === activeTab);

  const closeArchive = useCallback(() => {
    setLightboxIndex(null);
    onClose();
  }, [onClose]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  useModalBackClose(lightboxIndex === null, closeArchive);
  useModalBackClose(lightboxIndex !== null, closeLightbox);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % realPhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + realPhotos.length) % realPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, realPhotos.length]);

  const openPhotoLightbox = (entry: LookbookEntry) => {
    if (!entry.src) return;
    const idx = realPhotos.findIndex((p) => p.id === entry.id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: EASE }}
        role="dialog"
        aria-modal="true"
        aria-label="Full Vellore Celebration Gallery Archive"
        className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F1E5] text-[#211B18]"
      >
        {/* Sticky Archive Header */}
        <div className="sticky top-0 z-20 border-b border-[#9A7234]/25 bg-[#F7F1E5]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1260px] flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#8F2D1E]">
                  Vellore Installations Archive
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#211B18]">
                  Celebration Gallery by Category
                </h3>
              </div>

              <button
                type="button"
                onClick={closeArchive}
                aria-label="Close gallery archive"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#9A7234]/40 text-[#211B18] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5] lg:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {ARCHIVE_TABS.map((tab) => {
                const active = activeTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveTab(tab.value)}
                    className={`relative cursor-pointer rounded-[4px] px-3.5 py-2 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? "bg-[#8F2D1E] text-[#F7F1E5]"
                        : "border border-[#9A7234]/35 bg-[#EDE3D2]/60 text-[#665B52] hover:border-[#9A7234] hover:text-[#211B18]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={closeArchive}
                aria-label="Close gallery archive"
                className="ml-2 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#9A7234]/40 text-[#211B18] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5] lg:flex"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Archive Grid */}
        <div className="mx-auto max-w-[1260px] px-5 py-10 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {archiveFiltered.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[6px] border border-[#9A7234]/30 bg-[#EDE3D2]/50 p-2"
              >
                {item.isPlaceholder || !item.src ? (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[4px] border border-dashed border-[#9A7234]/40 bg-[#EDE3D2]/60 px-6 text-center">
                    <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#9A7234]">
                      {item.categoryLabel}
                    </span>
                    <span className="mt-2 font-serif text-lg text-[#211B18]">
                      {item.title}
                    </span>
                    <span className="mt-2 text-[10px] font-medium tracking-[0.16em] uppercase text-[#665B52]">
                      {item.note}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => openPhotoLightbox(item)}
                    className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[4px] bg-[#EDE3D2] text-left focus:outline-none"
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      width={item.width ?? 1080}
                      height={item.height ?? 810}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] ${
                        item.focalClass ?? "object-center"
                      } ${item.trimLetterbox ? "scale-[1.06]" : ""}`}
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#1D1714]/80 via-[#1D1714]/15 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#CFA65B]">
                        Inspect Photo
                      </span>
                      <Expand className="h-3.5 w-3.5 text-[#F7F1E5]" />
                    </div>
                  </button>
                )}

                <div className="px-1.5 pt-2.5 pb-1">
                  <div className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#8F2D1E]">
                    {item.tag}
                  </div>
                  <h4 className="mt-0.5 font-serif text-lg text-[#211B18]">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && realPhotos[lightboxIndex]?.src && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1D1714]/94 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={realPhotos[lightboxIndex].title}
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[6px] border border-[#CFA65B]/45 bg-[#EDE3D2] p-3 sm:p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#9A7234]/25 pb-3">
                <div>
                  <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#8F2D1E]">
                    {realPhotos[lightboxIndex].tag} &bull;{" "}
                    {realPhotos[lightboxIndex].categoryLabel}
                  </span>
                  <h4 className="font-serif text-xl font-medium text-[#211B18] sm:text-2xl">
                    {realPhotos[lightboxIndex].title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photo lightbox"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[4px] border border-[#9A7234]/40 text-[#211B18] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex max-h-[68vh] min-h-[300px] items-center justify-center overflow-hidden rounded-[6px] bg-[#1D1714]">
                <Image
                  src={realPhotos[lightboxIndex].src!}
                  alt={realPhotos[lightboxIndex].title}
                  width={realPhotos[lightboxIndex].width ?? 1080}
                  height={realPhotos[lightboxIndex].height ?? 810}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="max-w-2xl text-xs font-light text-[#665B52] sm:text-sm">
                  {realPhotos[lightboxIndex].note}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + realPhotos.length) %
                          realPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#9A7234]/40 text-[#211B18] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="px-2 text-[11px] font-medium tracking-[0.16em] text-[#665B52] tabular-nums">
                    {lightboxIndex + 1} / {realPhotos.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % realPhotos.length)
                    }
                    aria-label="Next photo"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#9A7234]/40 text-[#211B18] transition-colors hover:bg-[#8F2D1E] hover:text-[#F7F1E5]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function LookbookArchiveModal({
  open,
  onClose,
  initialCategory = "all",
  initialPhotoId = null,
}: LookbookArchiveModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <LookbookArchiveInner
          key={`${initialCategory}-${initialPhotoId ?? "grid"}`}
          onClose={onClose}
          initialCategory={initialCategory}
          initialPhotoId={initialPhotoId}
        />
      )}
    </AnimatePresence>
  );
}
