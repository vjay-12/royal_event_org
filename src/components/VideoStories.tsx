"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ActiveReelItem {
  id: string;
  badge: string;
  title: string;
  src: string;
  previewSrc: string;
  poster?: string;
  ariaLabel: string;
}

const ACTIVE_REELS: ActiveReelItem[] = [
  {
    id: "reel-01",
    badge: "Reel 01 \u2022 Live Sound",
    title: "Grand Muhurtham Mandap & Entry \u00B7 Vellore",
    src: "/videos/reel-01.mp4",
    previewSrc: "/videos/reel-01.mp4",
    poster: "/images/milestones/milestone-chenda-melam-01.webp",
    ariaLabel: "Play Reel 01: Grand Muhurtham Mandap and Entry in Vellore",
  },
  {
    id: "reel-02",
    badge: "Reel 02 \u2022 Live Sound",
    title: "Mascot Welcome & Reception Entertainment \u00B7 Vellore",
    src: "/videos/reel-02.mp4",
    previewSrc: "/videos/reel-02.mp4#t=0.1",
    ariaLabel:
      "Play Reel 02: Mascot Welcome and Reception Entertainment in Vellore",
  },
];

// TODO: Add /videos/reel-03.mp4 when additional wedding reel is exported
const COMING_SOON_REELS = [
  {
    id: "reel-03",
    label: "REEL 03 · VIRUNDHU & FAMILY BLESSINGS — COMING SOON",
    sublabel: "Banana-Leaf Feast & Mangala Vathiyam",
    slotLabel: "Reel 03 Slot",
  },
];

function ActiveReelCard({
  reel,
  onOpen,
}: {
  reel: ActiveReelItem;
  onOpen: (item: ActiveReelItem) => void;
}) {
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  const handleHoverPlay = () => {
    const vid = previewVideoRef.current;
    if (!vid) return;
    vid.play().catch(() => {
      // Autoplay hover fallback ignored gracefully
    });
  };

  const handleHoverPause = () => {
    const vid = previewVideoRef.current;
    if (!vid) return;
    vid.pause();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: EASE }}
      onMouseEnter={handleHoverPlay}
      onMouseLeave={handleHoverPause}
      onClick={() => onOpen(reel)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(reel);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={reel.ariaLabel}
      className="group relative aspect-[9/16] cursor-pointer overflow-hidden rounded-[6px] border border-[#9A7234]/45 bg-[#EDE3D2] focus:outline-none"
    >
      <video
        ref={previewVideoRef}
        src={reel.previewSrc}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1714]/85 via-transparent to-[#1D1714]/25"
      />

      <div className="absolute top-3.5 left-3.5 rounded-[4px] border border-[#CFA65B]/50 bg-[#1D1714]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#CFA65B] backdrop-blur-sm">
        {reel.badge}
      </div>

      {/* Centered Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-13 w-13 items-center justify-center rounded-full border border-[#CFA65B] bg-[#1D1714]/75 text-silk transition-transform duration-300 group-hover:scale-110 group-hover:bg-kumkum">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      </div>

      <div className="absolute right-4 bottom-4 left-4">
        <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#CFA65B]">
          Active Feature
        </div>
        <p className="mt-1 font-serif text-lg leading-snug font-normal text-silk">
          {reel.title}
        </p>
      </div>
    </motion.article>
  );
}

export default function VideoStories() {
  const [selectedReel, setSelectedReel] = useState<ActiveReelItem | null>(null);

  const closeReelModal = useCallback(() => setSelectedReel(null), []);
  useModalBackClose(Boolean(selectedReel), closeReelModal);

  return (
    <div className="mx-auto mt-10 max-w-[1260px] px-5 sm:px-8 lg:px-10">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-vaazhai">
          Celebration Reels &amp; Moments
        </span>
        <span className="text-[11px] font-normal tracking-[0.14em] uppercase text-ink-muted">
          Hover to Preview &bull; Tap for Sound
        </span>
      </div>

      {/* 3-Card Vertical 9:16 Reels Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {/* Reels 01 & 02 (Active Local Videos) */}
        {ACTIVE_REELS.map((reel) => (
          <ActiveReelCard key={reel.id} reel={reel} onOpen={setSelectedReel} />
        ))}

        {/* Reel 03 (Aged Teakwood Editorial Placeholder) */}
        {COMING_SOON_REELS.map((reel) => (
          <div
            key={reel.id}
            className="relative flex aspect-[9/16] flex-col items-center justify-between overflow-hidden rounded-[6px] border border-[#CFA65B]/40 bg-[#1D1714] p-5 text-center"
          >
            {/* Subtle Arch Framing */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-t-full rounded-b-[4px] border border-[#CFA65B]/25"
            />

            <div className="relative z-10 pt-3 text-[10px] font-medium tracking-[0.18em] uppercase text-[#CFA65B]/85">
              Vellore Archive
            </div>

            <div className="relative z-10 flex flex-col items-center px-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#CFA65B]/45 bg-[#241D19] text-[#CFA65B]/80">
                <Play className="ml-0.5 h-4 w-4" />
              </span>
              <p className="mt-5 text-[11px] font-medium leading-relaxed tracking-[0.16em] uppercase text-[#CFA65B]">
                {reel.label}
              </p>
              <p className="mt-2 font-serif text-base italic text-silk/70">
                {reel.sublabel}
              </p>
            </div>

            <div className="relative z-10 pb-2 text-[10px] tracking-[0.16em] uppercase text-silk/45">
              {reel.slotLabel}
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Reel Player Modal (With Sound) */}
      <AnimatePresence>
        {selectedReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeReelModal}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedReel.id.toUpperCase()} Video Player`}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1D1714]/92 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 290, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[400px] overflow-hidden rounded-[6px] border border-[#CFA65B] bg-[#1D1714]"
            >
              <button
                type="button"
                onClick={closeReelModal}
                aria-label="Close video player"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#CFA65B]/60 bg-[#1D1714]/85 text-silk transition-colors hover:bg-kumkum"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[9/16] w-full bg-[#1D1714]">
                <video
                  src={selectedReel.src}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="border-t border-[#CFA65B]/30 px-4 py-3 text-center">
                <p className="font-serif text-base text-silk">
                  {selectedReel.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
