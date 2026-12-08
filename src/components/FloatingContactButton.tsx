"use client";

import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";

export default function FloatingContactButton() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("contact");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 sm:right-7 sm:bottom-7">
      {/* Hover Editorial Tooltip */}
      <span className="pointer-events-none translate-x-2 border border-[#9E7432]/70 bg-[#191614] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#FAF6F0] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Plan Your Event
      </span>

      {/* Circular Magnetic Button with Rotating Dashed Ring & Textured Silk-Metallic Core */}
      <motion.a
        href="#contact"
        onClick={scrollToContact}
        aria-label="Plan Your Event — Scroll to consultation form"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
        className="relative flex h-15 w-15 items-center justify-center rounded-full focus:outline-none"
      >
        {/* Outer 1px Rotating Dashed Brass Ring */}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
          className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#9E7432]"
        />

        {/* Inner Animated Brass-and-Vermilion Woven Silk / Conic Metallic Core */}
        <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#FAF6F0]/35">
          {/* Rotating Conic Metallic Shimmer */}
          <motion.span
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
            style={{
              background:
                "conic-gradient(from 0deg, #6E231D, #9E7432, #8C312B, #C29648, #6E231D)",
            }}
            className="absolute -inset-2"
          />

          {/* Woven Silk Crosshatch Texture Overlay */}
          <span
            aria-hidden="true"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(250,246,240,0.12) 0px, rgba(250,246,240,0.12) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(-45deg, rgba(25,22,20,0.18) 0px, rgba(25,22,20,0.18) 1px, transparent 1px, transparent 4px)",
            }}
            className="absolute inset-0"
          />

          <PhoneCall className="relative z-10 h-5 w-5 text-[#FAF6F0]" />
        </span>
      </motion.a>
    </div>
  );
}
