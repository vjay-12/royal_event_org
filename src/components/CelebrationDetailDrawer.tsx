"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Users, X } from "lucide-react";
import { CelebrationGuide } from "@/data/services";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const EASE = [0.22, 1, 0.36, 1] as const;

interface CelebrationDetailDrawerProps {
  guide: CelebrationGuide | null;
  onClose: () => void;
}

export default function CelebrationDetailDrawer({
  guide,
  onClose,
}: CelebrationDetailDrawerProps) {
  useModalBackClose(guide !== null, onClose);

  const buildWhatsAppUrl = (message: string) =>
    `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

  return (
    <AnimatePresence>
      {guide && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.32, ease: EASE }}
          role="dialog"
          aria-modal="true"
          aria-label={`${guide.title} Complete Celebration Guide`}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#F8F5F0] text-[#1C191F]"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 border-b border-[#E2D9C9] bg-[#F8F5F0]/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] border border-[#E2D9C9] bg-[#EFE9DF] px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#1C191F] transition-colors hover:border-[#3A1456] hover:text-[#3A1456]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Celebrations</span>
              </button>

              <div className="hidden text-center sm:block">
                <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#8F6D24]">
                  CHAPTER {guide.num} &middot; COMPLETE CELEBRATION GUIDE
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(guide.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-2 rounded-[4px] bg-[#3A1456] px-4 py-2 text-[11px] font-medium tracking-[0.15em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#4A1D6D] sm:inline-flex"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close celebration detail"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#E2D9C9] text-[#1C191F] transition-colors hover:bg-[#3A1456] hover:text-[#F8F5F0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Detail Content Body */}
          <div className="mx-auto max-w-6xl space-y-10 px-5 py-8 sm:px-8 sm:py-12">
            {/* Hero Cover & Editorial Overview */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-[4px] border border-[#C8A44D]/40 bg-[#EFE9DF] px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#3A1456]">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{guide.guestSummary}</span>
                </div>

                <h3 className="mt-4 font-serif text-3xl leading-[1.08] font-normal tracking-[-0.02em] text-[#1C191F] sm:text-4xl lg:text-5xl">
                  {guide.title}
                </h3>

                <p className="mt-2 text-xs font-medium tracking-[0.18em] uppercase text-[#8F6D24]">
                  {guide.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed font-light text-[#1C191F]/85 sm:text-base">
                  {guide.overview}
                </p>

                <div className="mt-5 rounded-[6px] border border-[#E2D9C9] bg-[#EFE9DF] p-4">
                  <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#3A1456]">
                    Cultural Craft Note
                  </div>
                  <p className="mt-1 text-xs leading-relaxed font-light text-[#5B5263] sm:text-sm">
                    {guide.culturalNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[6px] border border-[#E2D9C9] bg-[#EFE9DF] p-2">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EFE9DF]">
                    <Image
                      src={guide.previewImage}
                      alt={guide.previewAlt}
                      width={1200}
                      height={750}
                      className={guide.imageClass}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Curated Chapter Photo Strip (Real Project Photos) */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2D9C9] pb-3">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D24]">
                  Curated Chapter Gallery
                </span>
                <span className="text-xs font-light text-[#5B5263]">
                  Real Vellore setups crafted by Royal Event Organizer
                </span>
              </div>

              <div
                className={`mt-4 grid gap-3 ${
                  guide.galleryPhotos.length === 3
                    ? "grid-cols-1 sm:grid-cols-3"
                    : "grid-cols-2 md:grid-cols-4"
                }`}
              >
                {guide.galleryPhotos.map((photo) => (
                  <figure
                    key={`${guide.slug}-${photo.caption}`}
                    className="group overflow-hidden rounded-[6px] border border-[#E2D9C9] bg-[#EFE9DF] p-1.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#EFE9DF]">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        className={
                          photo.imageClass ??
                          "h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        }
                      />
                    </div>
                    <figcaption className="px-1.5 pt-2 pb-1 text-[11px] font-medium tracking-[0.06em] text-[#1C191F]">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* 4 Concise Deliverable Pillars (2x2 Grid) */}
            <div>
              <div className="border-b border-[#E2D9C9] pb-3">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#3A1456]">
                  Everything Included (End-to-End Execution)
                </span>
                <h4 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-[#1C191F] sm:text-3xl">
                  Single-Team Scope &amp; Deliverables
                </h4>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {guide.deliverablePillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-[6px] border border-[#E2D9C9] bg-[#EFE9DF] p-5"
                  >
                    <h5 className="font-serif text-lg font-medium text-[#1C191F]">
                      <span className="mr-2 text-[#8F6D24]">
                        0{idx + 1} &middot;
                      </span>
                      {pillar.title}
                    </h5>
                    <ul className="mt-3 space-y-2">
                      {pillar.items.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed font-light text-[#5B5263] sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3A1456]"
                            strokeWidth={2.3}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Direct Action Bar */}
            <div className="flex flex-col items-start justify-between gap-5 rounded-[6px] border border-[#C8A44D]/35 bg-[#1A0E24] p-6 text-[#F8F5F0] sm:flex-row sm:items-center">
              <div>
                <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#DFC47B]">
                  Turnkey Execution &middot; Starts From ₹2.99L (Up to 700 Guests)
                </div>
                <p className="mt-1 font-serif text-xl font-normal text-[#F8F5F0] sm:text-2xl">
                  Check dates for{" "}
                  <em className="italic text-[#C8A44D]">{guide.title}</em>
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Namaskaram Royal Event Organizer, we are interested in ${guide.title} (${guide.guestSummary}). ${guide.whatsappPrefill}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-[4px] border border-[#C8A44D]/50 bg-[#C8A44D] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase text-[#1A0E24] transition-colors hover:bg-[#DFC47B]"
              >
                <span>ENQUIRE THIS CHAPTER ON WHATSAPP &rarr;</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
