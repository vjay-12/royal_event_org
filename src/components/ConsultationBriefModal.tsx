"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const CELEBRATION_TYPES = [
  "Muhurtham & Wedding",
  "Reception",
  "Haldi / Sangeet",
  "Birthday / Family",
] as const;

type CelebrationType = (typeof CELEBRATION_TYPES)[number];

const GUEST_SCALES = [
  "150–200 Guests",
  "300–400 Guests",
  "400+ Guests",
] as const;

type GuestScale = (typeof GUEST_SCALES)[number];

function formatBriefDate(isoDate: string): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export default function ConsultationBriefModal() {
  const [open, setOpen] = useState(false);
  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [celebrationType, setCelebrationType] = useState<CelebrationType>(
    "Muhurtham & Wedding"
  );
  const [guestScale, setGuestScale] = useState<GuestScale>("300–400 Guests");
  const [venue, setVenue] = useState("");
  const [eventDate, setEventDate] = useState("");

  const closeModal = useCallback(() => setOpen(false), []);
  useModalBackClose(open, closeModal);

  useEffect(() => {
    const onTrigger = () => setOpen(true);
    const onHash = () => {
      if (window.location.hash === "#contact") {
        setOpen(true);
      }
    };
    window.addEventListener("open-plan-event-modal", onTrigger);
    window.addEventListener("hashchange", onHash);
    const rafId = window.requestAnimationFrame(onHash);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("open-plan-event-modal", onTrigger);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const formattedDate = useMemo(() => formatBriefDate(eventDate), [eventDate]);
  const scaleLabel = guestScale.replace(/ Guests$/, " Guest");
  const summaryHeadline = `${scaleLabel} ${celebrationType} ${
    venue.trim() ? `at ${venue.trim()}` : "in Vellore"
  }${formattedDate ? ` · ${formattedDate}` : ""}`;

  const whatsappUrl = useMemo(() => {
    const lines = [
      "Namaskaram Royal Event Organizer,",
      "",
      `*Celebration Brief:* ${summaryHeadline}`,
      `*Client / Family Name:* ${clientName.trim() || "To be shared"}`,
      `*Phone / WhatsApp:* ${phone.trim() || "To be shared"}`,
      `*Celebration Type:* ${celebrationType}`,
      `*Guest Scale:* ${guestScale}`,
      `*Mandapam / Venue:* ${venue.trim() || "Vellore (TBD)"}`,
      `*Event Date:* ${formattedDate || "Date TBD"}`,
    ];
    return `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [
    summaryHeadline,
    clientName,
    phone,
    celebrationType,
    guestScale,
    venue,
    formattedDate,
  ]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          role="dialog"
          aria-modal="true"
          aria-label="Plan Your Celebration Brief"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#14100E]/85 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.form
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl space-y-5 rounded-2xl bg-[#F5EFE8] p-6 text-[#14100E] shadow-2xl sm:p-8"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#14100E]/10 pb-4">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#5C534C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D94A1E]" />
                  <span>Vellore Studio &middot; +91 93617 24521</span>
                </span>
                <h3 className="mt-1 font-sans text-2xl font-bold tracking-[-0.025em] text-[#14100E] sm:text-3xl">
                  Plan your celebration
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close brief form"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#ECE4DA] text-[#14100E] transition-colors hover:bg-[#14100E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-client-name"
                  className="mb-1.5 block text-xs font-medium text-[#5C534C]"
                >
                  Client / Family Name
                </label>
                <input
                  id="modal-client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Raghavan & Ananya"
                  className="w-full rounded-lg border border-[#14100E]/15 bg-white px-3.5 py-2.5 text-sm text-[#14100E] placeholder:text-[#5C534C]/50 focus:border-[#D94A1E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="mb-1.5 block text-xs font-medium text-[#5C534C]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-lg border border-[#14100E]/15 bg-white px-3.5 py-2.5 text-sm text-[#14100E] placeholder:text-[#5C534C]/50 focus:border-[#D94A1E] focus:outline-none"
                />
              </div>
            </div>

            {/* Celebration Type */}
            <div>
              <span className="mb-1.5 block text-xs font-medium text-[#5C534C]">
                Celebration Type
              </span>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {CELEBRATION_TYPES.map((type) => {
                  const active = celebrationType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setCelebrationType(type)}
                      className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:flex-auto ${
                        active
                          ? "bg-[#D94A1E] text-white"
                          : "bg-[#ECE4DA] text-[#14100E] hover:bg-[#e2d7ca]"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest Scale */}
            <div>
              <span className="mb-1.5 block text-xs font-medium text-[#5C534C]">
                Guest Scale
              </span>
              <div className="grid grid-cols-3 gap-2">
                {GUEST_SCALES.map((scale) => {
                  const active = guestScale === scale;
                  return (
                    <button
                      key={scale}
                      type="button"
                      onClick={() => setGuestScale(scale)}
                      className={`cursor-pointer whitespace-nowrap rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[#14100E] text-white"
                          : "bg-[#ECE4DA] text-[#14100E] hover:bg-[#e2d7ca]"
                      }`}
                    >
                      {scale}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Venue & Date */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-venue"
                  className="mb-1.5 block text-xs font-medium text-[#5C534C]"
                >
                  Mandapam / Venue
                </label>
                <input
                  id="modal-venue"
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Vellore Kalyana Mandapam"
                  className="w-full rounded-lg border border-[#14100E]/15 bg-white px-3.5 py-2.5 text-sm text-[#14100E] placeholder:text-[#5C534C]/50 focus:border-[#D94A1E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-date"
                  className="mb-1.5 block text-xs font-medium text-[#5C534C]"
                >
                  Preferred Date
                </label>
                <input
                  id="modal-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-lg border border-[#14100E]/15 bg-white px-3.5 py-2.5 text-sm text-[#14100E] focus:border-[#D94A1E] focus:outline-none"
                />
              </div>
            </div>

            {/* Summary Preview */}
            <div className="rounded-xl bg-[#ECE4DA] p-4">
              <div className="text-[11px] font-semibold text-[#D94A1E]">
                Live Brief Summary
              </div>
              <div className="mt-1 font-sans text-sm font-bold text-[#14100E]">
                {summaryHeadline}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-[#5C534C]">
                <Check className="h-3.5 w-3.5 text-[#D94A1E]" />
                <span>
                  Instant WhatsApp consultation with venue &amp; menu checklist
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D94A1E] py-3.5 text-xs font-semibold tracking-[0.04em] uppercase text-white transition-colors hover:bg-[#c23e16]"
            >
              <span>Send Brief on WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
