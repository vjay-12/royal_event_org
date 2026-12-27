"use client";

import { FormEvent, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import { useModalBackClose } from "@/hooks/useModalBackClose";

const QUICK_STARTERS = [
  "Hi REO, we're planning a Wedding and want details on the ₹2.99L package (up to 700 guests).",
  "Hi REO, looking for Mandap Decor & Traditional Feast availability.",
  "Hi REO, we'd like to enquire about a Birthday, Family, or Corporate Event.",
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
      {/* Compact Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Direct WhatsApp Quick-Chat"
            className="mb-3 w-[315px] overflow-hidden rounded-[6px] border border-[#9A7234]/30 bg-[#F7F1E5] shadow-lg sm:w-[348px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#CFA65B]/30 bg-[#1A120B] px-4 py-3.5 text-silk">
              <div>
                <div className="font-serif text-base font-medium leading-tight">
                  Royal Event Organizer &middot; Vellore
                </div>
                <div className="mt-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#CFA65B]">
                  Replies within ~15 mins
                </div>
              </div>

              <button
                type="button"
                onClick={closePopover}
                aria-label="Close WhatsApp quick-chat"
                className="flex h-7 w-7 items-center justify-center rounded-[4px] border border-[#CFA65B]/40 text-silk transition-colors hover:bg-teak"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 3 One-Tap Enquiry Starters */}
            <div className="space-y-2 p-4">
              <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-ink-muted">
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
                  className="block rounded-[4px] border border-[#9A7234]/30 bg-[#FBF8F2] px-3 py-2 text-xs leading-relaxed font-light text-ink-primary transition-colors hover:border-kumkum hover:bg-sand/60"
                >
                  {starter}
                </a>
              ))}

              {/* Custom Message Form */}
              <form
                onSubmit={handleCustomSubmit}
                className="mt-3 border-t border-[#9A7234]/20 pt-3"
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
                  className="w-full rounded-[4px] border border-[#9A7234]/35 bg-white px-3 py-2 text-xs font-light text-ink-primary placeholder:text-ink-muted/60 focus:border-kumkum focus:outline-none"
                />
                <button
                  type="submit"
                  className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#C5A059]/45 bg-[#1A120B] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#8F2D1E]"
                >
                  <span>Send on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular Espresso + Gold Trigger + Hover Pill Label */}
      <div className="group flex items-center gap-3">
        {!open && (
          <span className="pointer-events-none hidden translate-x-2 rounded-[4px] border border-[#CFA65B]/70 bg-teak px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-silk opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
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
          className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-[#C5A059]/70 bg-[#1A120B] text-[#D4AF37] shadow-lg transition-colors duration-200 hover:bg-[#C5A059] hover:text-[#1A120B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA65B]"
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
