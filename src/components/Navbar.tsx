"use client";

import { useEffect, useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Events", href: "#events" },
  { label: "Studio", href: "#studio" },
  { label: "Packages", href: "#packages" },
];

export function triggerPlanEventModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-plan-event-modal"));
  }
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(false);

  useEffect(() => {
    const updateContrast = () => {
      const checkY = 88;
      const lightSections = ["services", "process", "packages", "faq"];
      let overLight = false;

      for (const id of lightSections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= checkY && rect.bottom > 40) {
          overLight = true;
          break;
        }
      }
      setIsLightSurface(overLight);
    };

    updateContrast();
    window.addEventListener("scroll", updateContrast, { passive: true });
    window.addEventListener("resize", updateContrast, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateContrast);
      window.removeEventListener("resize", updateContrast);
    };
  }, []);

  const handleScrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash !== "#top") {
      window.history.replaceState(null, "", "#top");
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
        isLightSurface
          ? "border-b border-[#14100E]/10 bg-[#F5EFE8]/92 text-[#14100E] backdrop-blur-md"
          : "border-b border-white/10 bg-[#14100E]/80 text-[#F5EFE8] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Italic Serif Brand Wordmark (Matches Velvet Hour 00:00) */}
        <a
          href="#top"
          onClick={handleScrollToTop}
          className={`shrink-0 cursor-pointer font-serif text-[1.7rem] italic leading-none tracking-[-0.01em] transition-colors ${
            isLightSurface
              ? "text-[#14100E] hover:text-[#D94A1E]"
              : "text-[#F5EFE8] hover:text-[#D94A1E]"
          }`}
        >
          Royal Event
        </a>

        {/* Center 4 Concise Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[13px] font-medium transition-colors ${
                isLightSurface
                  ? "text-[#14100E]/80 hover:text-[#D94A1E]"
                  : "text-[#F5EFE8]/85 hover:text-[#D94A1E]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Primary Vermilion CTA + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={triggerPlanEventModal}
            className="group hidden cursor-pointer items-center gap-1 rounded-[7px] bg-[#D94A1E] py-1 text-white transition-colors hover:bg-[#c23e16] sm:inline-flex"
          >
            <span className="px-4 py-1.5 text-[13px] font-medium tracking-[0.01em]">
              Plan your event
            </span>
            <span className="mr-1 flex h-7 w-7 items-center justify-center rounded-[5px] bg-[#14100E]/25 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border md:hidden ${
              isLightSurface
                ? "border-[#14100E]/20 text-[#14100E]"
                : "border-white/20 text-[#F5EFE8]"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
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
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={`overflow-hidden border-t md:hidden ${
              isLightSurface
                ? "border-[#14100E]/10 bg-[#F5EFE8] text-[#14100E]"
                : "border-white/10 bg-[#14100E] text-[#F5EFE8]"
            }`}
          >
            <div className="flex flex-col divide-y divide-current/10 px-6 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-medium"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    triggerPlanEventModal();
                  }}
                  className="inline-flex w-full items-center justify-between rounded-[7px] bg-[#D94A1E] p-1.5 text-white"
                >
                  <span className="px-3 text-sm font-medium">
                    Plan your event
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-[5px] bg-[#14100E]/25">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
