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
            className="mb-3 w-[315px] overflow-hidden rounded-[6px] border border-[#C8A44D]/35 bg-[#F8F5F0] shadow-lg sm:w-[348px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#C8A44D]/25 bg-[#1A0E24] px-4 py-3.5 text-[#F8F5F0]">
              <div>
                <div className="font-serif text-base font-medium leading-tight">
                  Royal Event Organizer &middot; Vellore
                </div>
                <div className="mt-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#DFC47B]">
                  Replies within ~15 mins
                </div>
              </div>

              <button
                type="button"
                onClick={closePopover}
                aria-label="Close WhatsApp quick-chat"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] border border-[#C8A44D]/40 text-[#F8F5F0] transition-colors hover:bg-[#3A1456]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 3 One-Tap Enquiry Starters */}
            <div className="space-y-2 p-4">
              <div className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#5B5263]">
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
                  className="block rounded-[4px] border border-[#E2D9C9] bg-[#EFE9DF]/55 px-3 py-2 text-xs leading-relaxed font-light text-[#1C191F] transition-colors hover:border-[#3A1456] hover:bg-[#EFE9DF]"
                >
                  {starter}
                </a>
              ))}

              {/* Custom Message Form */}
              <form
                onSubmit={handleCustomSubmit}
                className="mt-3 border-t border-[#E2D9C9] pt-3"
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
                  className="w-full rounded-[4px] border border-[#E2D9C9] bg-white px-3 py-2 text-xs font-light text-[#1C191F] placeholder:text-[#5B5263]/60 focus:border-[#3A1456] focus:outline-none"
                />
                <button
                  type="submit"
                  className="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#C8A44D]/45 bg-[#3A1456] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#4A1D6D]"
                >
                  <span>Send on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circular Aubergine + Antique Gold Trigger + Hover Label */}
      <div className="group flex items-center gap-3">
        {!open && (
          <span className="pointer-events-none hidden translate-x-2 rounded-[4px] border border-[#C8A44D]/65 bg-[#1A0E24] px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F8F5F0] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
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
          className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-[#C8A44D]/75 bg-[#1A0E24] text-[#C8A44D] shadow-lg transition-colors duration-200 hover:bg-[#C8A44D] hover:text-[#1A0E24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A44D]"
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
