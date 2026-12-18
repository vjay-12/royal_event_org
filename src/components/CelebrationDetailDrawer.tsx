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
          className="fixed inset-0 z-50 overflow-y-auto bg-[#F5EFE8] text-[#14100E]"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 border-b border-[#14100E]/10 bg-[#F5EFE8]/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#14100E]/15 bg-[#ECE4DA] px-3.5 py-2 text-xs font-medium text-[#14100E] transition-colors hover:border-[#D94A1E] hover:text-[#D94A1E]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Services</span>
              </button>

              <div className="hidden text-center sm:block">
                <span className="text-xs font-medium text-[#5C534C] tabular-nums">
                  {guide.num} &middot; {guide.title}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(guide.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-2 rounded-lg bg-[#D94A1E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#c23e16] sm:inline-flex"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close service detail"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#14100E]/15 bg-[#ECE4DA] text-[#14100E] transition-colors hover:bg-[#14100E] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Detail Content Body */}
          <div className="mx-auto max-w-6xl space-y-12 px-5 py-10 sm:px-8 sm:py-14">
            {/* Hero Cover & Overview */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#ECE4DA] px-3.5 py-1.5 text-xs font-medium text-[#14100E]">
                  <Users
                    className="h-3.5 w-3.5 text-[#D94A1E]"
                    aria-hidden="true"
                  />
                  <span>{guide.guestSummary}</span>
                </div>

                <h3 className="mt-4 font-sans text-3xl leading-[1.06] font-bold tracking-[-0.03em] text-[#14100E] sm:text-5xl">
                  {guide.title}
                </h3>

                <p className="mt-2 text-xs font-medium text-[#D94A1E]">
                  {guide.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#5C534C] sm:text-base">
                  {guide.overview}
                </p>

                <div className="mt-6 rounded-2xl bg-[#ECE4DA] p-5">
                  <div className="text-xs font-semibold text-[#14100E]">
                    Planning &amp; Craft Note
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C534C] sm:text-sm">
                    {guide.culturalNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl bg-[#ECE4DA] p-2">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#14100E]">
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

            {/* Curated Chapter Photo Strip */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#14100E]/12 pb-3">
                <span className="text-xs font-semibold text-[#D94A1E]">
                  Selected Venue Installations
                </span>
                <span className="text-xs text-[#5C534C]">
                  Real Vellore setups crafted by Royal Event Organizer
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                {guide.galleryPhotos.map((photo) => (
                  <figure
                    key={`${guide.slug}-${photo.caption}`}
                    className="group overflow-hidden rounded-2xl bg-[#ECE4DA] p-1.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#14100E]">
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
                    <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-[#14100E]">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* 4 Concise Deliverable Pillars */}
            <div>
              <div className="border-b border-[#14100E]/12 pb-3">
                <span className="text-xs font-semibold text-[#D94A1E]">
                  Everything Included
                </span>
                <h4 className="mt-1 font-sans text-2xl font-bold tracking-[-0.025em] text-[#14100E] sm:text-3xl">
                  Single-Team Scope &amp; Deliverables
                </h4>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {guide.deliverablePillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-[#ECE4DA] p-6"
                  >
                    <h5 className="font-sans text-lg font-bold tracking-[-0.015em] text-[#14100E]">
                      <span className="mr-2 text-[#D94A1E] tabular-nums">
                        0{idx + 1}
                      </span>
                      {pillar.title}
                    </h5>
                    <ul className="mt-3.5 space-y-2.5">
                      {pillar.items.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5C534C] sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#D94A1E]"
                            strokeWidth={2.2}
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
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#14100E] p-7 text-[#F5EFE8] sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-medium text-[#D94A1E]">
                  Full Planning &amp; Design &middot; From ₹3L
                </div>
                <p className="mt-1 font-sans text-xl font-bold tracking-[-0.02em] text-[#F5EFE8] sm:text-2xl">
                  Check Vellore dates for {guide.title}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Namaskaram Royal Event Organizer, we are interested in ${guide.title} (${guide.guestSummary}). ${guide.whatsappPrefill}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#D94A1E] px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#c23e16]"
              >
                <span>Enquire on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
