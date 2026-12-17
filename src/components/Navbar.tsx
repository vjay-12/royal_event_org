"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import InstagramGlyph from "@/components/InstagramGlyph";
import ReoLogo from "@/components/ReoLogo";
import { CONTACT_DETAILS } from "@/data/showcaseData";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Process", href: "#process" },
  { label: "Packages", href: "#package" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLightNav, setIsLightNav] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("home");
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      setIsLightNav(window.scrollY > heroHeight - 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        isLightNav
          ? "border-[#9A7234]/20 bg-[#F7F1E5]/95"
          : "border-[#CFA65B]/15 bg-[#1D1714]/75"
      }`}
    >
      {/* Top 2px Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className={`fixed top-0 right-0 left-0 z-50 h-[2px] origin-left transition-colors duration-300 ${
          isLightNav ? "bg-[#8F2D1E]" : "bg-[#CFA65B]"
        }`}
        aria-hidden="true"
      />

      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:gap-8 lg:px-10">
        {/* REO Crown Mark + Hairline + Two-Line Brand Typography */}
        <Link
          href="#home"
          className="group flex shrink-0 cursor-pointer items-center gap-3"
          aria-label="Royal Event Organizer Home"
        >
          <ReoLogo
            variant={isLightNav ? "light" : "dark"}
            className="h-8 w-auto transition-opacity duration-200 group-hover:opacity-80 md:h-9"
          />

          <span
            aria-hidden="true"
            className={`h-7 w-[1px] shrink-0 transition-colors duration-300 ${
              isLightNav ? "bg-[#9A7234]/25" : "bg-[#CFA65B]/25"
            }`}
          />

          <span className="flex flex-col leading-[1.1]">
            <span
              className={`whitespace-nowrap font-serif text-[11.5px] font-semibold tracking-[0.06em] uppercase transition-colors duration-300 sm:text-[12px] ${
                isLightNav ? "text-[#9A7234]" : "text-[#F7F1E5]"
              }`}
            >
              ROYAL EVENT ORGANIZER
            </span>
            <span
              className={`mt-0.5 hidden whitespace-nowrap text-[9.5px] font-normal leading-tight tracking-wide transition-colors duration-300 sm:block sm:text-[10px] ${
                isLightNav ? "text-[#665B52]" : "text-[#EDE3D2]/80"
              }`}
            >
              Vellore, Tamil Nadu
            </span>
          </span>
        </Link>

        {/* Center 5 Concise Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative whitespace-nowrap py-1 text-xs font-medium tracking-[0.12em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                isLightNav
                  ? "text-[#211B18]/85 hover:text-[#8F2D1E] after:bg-[#8F2D1E]"
                  : "text-[#F7F1E5]/90 hover:text-[#CFA65B] after:bg-[#CFA65B]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Primary Sindoor CTA + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-1 rounded-[4px] bg-[#8F2D1E] py-1 text-[#F7F1E5] transition-colors hover:bg-[#762417] sm:inline-flex"
          >
            <span className="px-4 py-1.5 text-xs font-medium tracking-[0.1em] uppercase">
              Plan Your Event
            </span>
            <span className="mr-1 flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#1D1714]/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-[4px] border transition-colors duration-300 lg:hidden ${
              isLightNav
                ? "border-[#9A7234]/40 text-[#211B18]"
                : "border-[#CFA65B]/35 text-[#F7F1E5]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className={`overflow-hidden border-t transition-colors duration-300 lg:hidden ${
              isLightNav
                ? "border-[#9A7234]/20 bg-[#F7F1E5]"
                : "border-[#CFA65B]/20 bg-[#1D1714]/95"
            }`}
          >
            <div
              className={`flex flex-col divide-y px-6 py-4 ${
                isLightNav ? "divide-[#9A7234]/20" : "divide-[#CFA65B]/15"
              }`}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-xs font-medium tracking-[0.16em] uppercase ${
                    isLightNav ? "text-[#211B18]" : "text-[#F7F1E5]"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <div className="flex items-center justify-between gap-4 pt-4">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#8F2D1E] px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F7F1E5]"
                >
                  <span>Plan Your Event</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={CONTACT_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase ${
                    isLightNav ? "text-[#9A7234]" : "text-[#CFA65B]"
                  }`}
                >
                  <InstagramGlyph className="h-3.5 w-3.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
