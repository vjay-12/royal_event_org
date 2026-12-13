"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Plus, X } from "lucide-react";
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
          aria-label={`${guide.title} A to Z Celebration Guide`}
          className="fixed inset-0 z-50 overflow-y-auto bg-silk text-ink-primary"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 border-b border-brass-light/30 bg-silk/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-[4px] border border-brass-light/45 bg-sand/60 px-3.5 py-2 text-xs font-medium tracking-[0.16em] uppercase text-ink-primary transition-colors hover:border-kumkum hover:text-kumkum"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Celebrations</span>
              </button>

              <div className="hidden text-center sm:block">
                <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-brass-light">
                  Chapter {guide.num} &bull; Complete A–Z Celebration Guide
                </span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={buildWhatsAppUrl(guide.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-2 rounded-[4px] bg-kumkum px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-silk transition-colors hover:bg-teak sm:inline-flex"
                >
                  <span>WhatsApp Enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close celebration detail"
                  className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-brass-light/45 text-ink-primary transition-colors hover:bg-kumkum hover:text-silk"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Detail Content Body */}
          <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-14">
            {/* Overview & Cultural Craft Note */}
            <div className="grid grid-cols-1 items-center gap-8 border-b border-brass-light/30 pb-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-kumkum">
                  Chapter {guide.num} &bull; Vellore &amp; Tamil Nadu
                </span>
                <h3 className="mt-2 font-serif text-3xl leading-[1.06] font-normal tracking-[-0.02em] text-ink-primary sm:text-5xl">
                  {guide.title}
                </h3>
                <p className="mt-2 text-xs font-medium tracking-[0.18em] uppercase text-brass-light">
                  {guide.subtitle}
                </p>
                <p className="mt-5 text-base leading-[1.78] font-light text-ink-primary/85">
                  {guide.overview}
                </p>
                <div className="mt-5 rounded-[6px] border border-brass-light/35 bg-sand/70 p-5">
                  <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-vaazhai">
                    Cultural Craft Note
                  </div>
                  <p className="mt-1.5 text-sm leading-[1.72] font-light text-ink-muted">
                    {guide.culturalNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[6px] border border-brass-light/45 bg-sand p-2">
                  <div className="aspect-[4/3] overflow-hidden rounded-[4px]">
                    <Image
                      src={guide.previewImage}
                      alt={guide.previewAlt}
                      width={1080}
                      height={810}
                      className={guide.imageClass}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Guest Scale Configurations */}
            <div className="border-b border-brass-light/30 py-10">
              <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-brass-light">
                Guest Scale Configurations
              </span>
              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-[6px] border border-brass-light/35 bg-sand/60 p-6">
                  <div className="text-xs font-medium tracking-[0.16em] uppercase text-vaazhai">
                    {guide.scaleSpecs.intimate.guests}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-ink-muted">
                    {guide.scaleSpecs.intimate.scope}
                  </p>
                </div>
                <div className="rounded-[6px] border border-brass-light/45 bg-[#FBF8F2] p-6">
                  <div className="text-xs font-medium tracking-[0.16em] uppercase text-kumkum">
                    {guide.scaleSpecs.grand.guests}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-ink-muted">
                    {guide.scaleSpecs.grand.scope}
                  </p>
                </div>
              </div>
            </div>

            {/* Included in Starts From ₹3L vs Bespoke Add-ons */}
            <div className="border-b border-brass-light/30 py-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-vaazhai">
                    Included in Starts From ₹3L Suite
                  </span>
                  <ul className="mt-4 space-y-3">
                    {guide.includedInBase.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-light text-ink-primary"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vaazhai" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-brass-light">
                    Bespoke Upgrades &amp; Add-Ons
                  </span>
                  <ul className="mt-4 space-y-3">
                    {guide.bespokeAddOns.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-light text-ink-muted"
                      >
                        <Plus className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Complete A–Z Execution Checklist */}
            <div className="py-10">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-kumkum">
                    Complete Execution Checklist
                  </span>
                  <h4 className="mt-1 font-serif text-2xl font-normal tracking-[-0.015em] text-ink-primary sm:text-3xl">
                    A–Z Celebration Standards
                  </h4>
                </div>
                <span className="text-xs font-medium tracking-[0.16em] uppercase text-brass-light">
                  26 Accountable Checkpoints
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {guide.azChecklist.map((row) => (
                  <div
                    key={row.letter}
                    className="flex items-start gap-4 rounded-[6px] border border-brass-light/30 bg-[#FBF8F2] p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-brass-light/50 bg-sand font-serif text-base font-medium text-kumkum">
                      {row.letter}
                    </span>
                    <div>
                      <div className="font-serif text-lg font-medium text-ink-primary">
                        {row.title}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed font-light text-ink-muted">
                        {row.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Direct WhatsApp CTA */}
            <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[6px] border border-brass-dark/45 bg-teak p-7 text-silk sm:flex-row sm:items-center sm:p-9">
              <div>
                <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-brass-dark">
                  Direct Vellore Concierge
                </div>
                <h5 className="mt-1 font-serif text-2xl font-normal text-silk">
                  Discuss {guide.title} for your dates
                </h5>
              </div>

              <a
                href={buildWhatsAppUrl(guide.whatsappPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2.5 rounded-[4px] bg-kumkum px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-silk transition-colors hover:bg-brass-dark hover:text-teak"
              >
                <span>Enquire About This Celebration on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
