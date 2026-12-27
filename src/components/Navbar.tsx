"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import InstagramGlyph from "@/components/InstagramGlyph";
import ReoLogo from "@/components/ReoLogo";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Craft", href: "#craft" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "From ₹2.99L", href: "#package" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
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
          ? "border-[#E2D9C9] bg-[#F8F5F0]/95"
          : "border-[#C8A44D]/25 bg-[#1A0E24]/90"
      }`}
    >
      {/* Top 2px Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className={`fixed top-0 right-0 left-0 z-50 h-[2px] origin-left transition-colors duration-300 ${
          isLightNav ? "bg-[#3A1456]" : "bg-[#C8A44D]"
        }`}
        aria-hidden="true"
      />

      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:gap-8 lg:px-10">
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
              isLightNav ? "bg-[#E2D9C9]" : "bg-[#C8A44D]/25"
            }`}
          />

          <span className="flex flex-col leading-[1.1]">
            <span
              className={`whitespace-nowrap font-serif text-[11.5px] font-semibold tracking-[0.06em] uppercase transition-colors duration-300 sm:text-[12px] ${
                isLightNav ? "text-[#3A1456]" : "text-[#F8F5F0]"
              }`}
            >
              ROYAL EVENT ORGANIZER
            </span>
            <span
              className={`mt-0.5 hidden whitespace-nowrap text-[9.5px] font-normal leading-tight tracking-wide transition-colors duration-300 sm:block sm:text-[10px] ${
                isLightNav ? "text-[#5B5263]" : "text-[#F8F5F0]/75"
              }`}
            >
              Vellore, Tamil Nadu
            </span>
          </span>
        </Link>

        {/* Desktop Links (switches to drawer below 1280px to prevent crowding/wrapping) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 xl:flex 2xl:gap-5"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full xl:text-xs ${
                isLightNav
                  ? "text-[#1C191F]/85 hover:text-[#3A1456] after:bg-[#3A1456]"
                  : "text-[#F8F5F0]/90 hover:text-[#C8A44D] after:bg-[#C8A44D]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Instagram Link + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-4">
          <a
            href="https://www.instagram.com/reo20_1/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Royal Event Organizer on Instagram"
            className={`hidden whitespace-nowrap items-center gap-1.5 border-b pb-0.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-300 sm:inline-flex ${
              isLightNav
                ? "border-[#8F6D24]/55 text-[#1C191F] hover:border-[#3A1456] hover:text-[#3A1456]"
                : "border-[#C8A44D]/55 text-[#C8A44D] hover:border-[#F8F5F0] hover:text-[#F8F5F0]"
            }`}
          >
            <InstagramGlyph
              className={`h-3.5 w-3.5 transition-colors duration-300 ${
                isLightNav ? "text-[#8F6D24]" : "text-[#C8A44D]"
              }`}
            />
            <span>INSTAGRAM</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-[4px] border transition-colors duration-300 xl:hidden ${
              isLightNav
                ? "border-[#E2D9C9] text-[#1C191F]"
                : "border-[#C8A44D]/35 text-[#F8F5F0]"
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
            className={`overflow-hidden border-t transition-colors duration-300 xl:hidden ${
              isLightNav
                ? "border-[#E2D9C9] bg-[#F8F5F0]"
                : "border-[#C8A44D]/20 bg-[#1A0E24]/95"
            }`}
          >
            <div
              className={`flex flex-col divide-y px-6 py-4 ${
                isLightNav ? "divide-[#E2D9C9]" : "divide-[#C8A44D]/15"
              }`}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-xs font-medium tracking-[0.18em] uppercase ${
                    isLightNav ? "text-[#1C191F]" : "text-[#F8F5F0]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://www.instagram.com/reo20_1/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 py-3 text-xs font-medium tracking-[0.18em] uppercase ${
                  isLightNav ? "text-[#8F6D24]" : "text-[#C8A44D]"
                }`}
              >
                <InstagramGlyph
                  className={`h-3.5 w-3.5 ${
                    isLightNav ? "text-[#8F6D24]" : "text-[#C8A44D]"
                  }`}
                />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
