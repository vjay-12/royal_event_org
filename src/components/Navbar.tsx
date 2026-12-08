"use client";

import { useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import InstagramGlyph from "@/components/InstagramGlyph";

const NAV_LINKS = [
  { label: "Our Craft", href: "#craft" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Starts From ₹3L", href: "#package" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 px-3 pt-1 sm:px-6 pointer-events-none">
      {/* Top 2px Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#8C312B]"
        aria-hidden="true"
      />

      <div className="pointer-events-auto mx-auto mt-4 flex max-w-6xl items-center justify-between border border-[#9E7432]/25 bg-[#FAF6F0]/75 px-6 py-3.5 backdrop-blur-md">
        {/* REO Monogram Crest */}
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Royal Event Organizer Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-t-full rounded-b-[4px] border border-[#9E7432] bg-[#F1EAE0] font-serif text-xs font-semibold tracking-[0.1em] text-[#8C312B] transition-colors group-hover:bg-[#8C312B] group-hover:text-[#FAF6F0]">
            REO
          </span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap font-serif text-base font-semibold tracking-[0.02em] text-[#191614] sm:text-lg">
              Royal Event Organizer
            </span>
            <span className="whitespace-nowrap text-[9px] font-semibold tracking-[0.2em] uppercase text-[#9E7432]">
              Vellore · Tamil Nadu
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex xl:gap-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative whitespace-nowrap py-1 text-[11px] font-semibold tracking-[0.13em] uppercase text-[#191614]/80 transition-colors hover:text-[#8C312B] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#8C312B] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Instagram Link + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="https://www.instagram.com/reo20_1/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Royal Event Organizer on Instagram"
            className="hidden whitespace-nowrap items-center gap-1.5 border-b border-[#9E7432]/60 pb-0.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#191614] transition-colors hover:border-[#8C312B] hover:text-[#8C312B] sm:inline-flex"
          >
            <InstagramGlyph className="h-3.5 w-3.5 text-[#8C312B]" />
            <span>INSTAGRAM</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#9E7432]/40 text-[#191614] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl overflow-hidden border border-[#9E7432]/25 bg-[#FAF6F0]/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#9E7432]/20 px-6 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#191614]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://www.instagram.com/reo20_1/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#9E7432]"
              >
                <InstagramGlyph className="h-3.5 w-3.5" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
