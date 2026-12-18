"use client";

import { FormEvent, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const QUICK_STARTERS = [
  "Hi REO, we're planning a Wedding in Vellore and want details on the From ₹3L package.",
  "Hi REO, looking for Mandap Decor & 400-Guest Feast availability.",
  "Hi REO, we'd like to enquire about a Birthday / Private Celebration.",
];

export default function WhatsAppQuickChat() {
  const [open, setOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState("");

  const closePopover = useCallback(() => setOpen(false), []);
  useModalBackClose(open, closePopover, { lockScroll: false });

  const openWhatsApp = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const url = `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
      trimmed
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customMessage.trim()) return;
    openWhatsApp(customMessage);
    setCustomMessage("");
  };

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end sm:right-7 sm:bottom-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Direct WhatsApp Quick-Chat"
            className="mb-3 w-[315px] overflow-hidden rounded-2xl border border-[#14100E]/15 bg-[#F5EFE8] shadow-xl sm:w-[348px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 bg-[#14100E] px-5 py-4 text-[#F5EFE8]">
              <div>
                <div className="font-serif text-xl italic leading-tight">
                  Royal Event
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[#D94A1E]">
                  Vellore Desk &middot; Replies within ~15 mins
                </div>
              </div>

              <button
                type="button"
                onClick={closePopover}
                aria-label="Close WhatsApp chat"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-[#F5EFE8] transition-colors hover:bg-[#D94A1E]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 3 Quick Starters + Input */}
            <div className="space-y-2 p-4">
              <div className="text-[11px] font-medium text-[#5C534C]">
                Quick Enquiry Starters
              </div>

              {QUICK_STARTERS.map((starter) => (
                <a
                  key={starter}
                  href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
                    starter
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl bg-[#ECE4DA] px-3.5 py-2.5 text-xs leading-relaxed text-[#14100E] transition-colors hover:bg-[#e2d7ca]"
                >
                  {starter}
                </a>
              ))}

              <form
                onSubmit={handleCustomSubmit}
                className="mt-3 border-t border-[#14100E]/10 pt-3"
              >
                <label htmlFor="wa-custom-msg" className="sr-only">
                  Custom WhatsApp message
                </label>
                <input
                  id="wa-custom-msg"
                  type="text"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Write your date, venue, or guest count..."
                  className="w-full rounded-lg border border-[#14100E]/15 bg-white px-3.5 py-2.5 text-xs text-[#14100E] placeholder:text-[#5C534C]/60 focus:border-[#D94A1E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D94A1E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#c23e16]"
                >
                  <span>Send on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular Vermilion Trigger */}
      <div className="group flex items-center gap-3">
        {!open && (
          <span className="pointer-events-none hidden translate-x-2 rounded-lg bg-[#14100E] px-3 py-1.5 text-xs font-medium text-[#F5EFE8] opacity-0 shadow-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            Chat on WhatsApp
          </span>
        )}

        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close WhatsApp Quick-Chat" : "Chat on WhatsApp"}
          aria-expanded={open}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
          className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#D94A1E] text-white shadow-lg transition-colors hover:bg-[#c23e16] focus:outline-none"
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <MessageCircle className="h-5 w-5" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
