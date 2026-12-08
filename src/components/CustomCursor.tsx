"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, label, [role="button"], [data-cursor="interactive"]';

const SPRING_CONFIG = {
  stiffness: 220,
  damping: 26,
  mass: 0.4,
};

function subscribeDesktopCursor(callback: () => void) {
  const fineQuery = window.matchMedia("(pointer: fine)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  fineQuery.addEventListener("change", callback);
  motionQuery.addEventListener("change", callback);

  return () => {
    fineQuery.removeEventListener("change", callback);
    motionQuery.removeEventListener("change", callback);
  };
}

function getDesktopCursorSnapshot() {
  const isFine = window.matchMedia("(pointer: fine)").matches;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return isFine && !prefersReduced;
}

export default function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeDesktopCursor,
    getDesktopCursorSnapshot,
    () => false
  );

  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, SPRING_CONFIG);
  const ringY = useSpring(cursorY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      setIsInteractive(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsInteractive(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      {/* Outer 24px -> 36px Antique-Brass Micro-Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          left: ringX,
          top: ringY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          width: isInteractive ? 36 : 24,
          height: isInteractive ? 36 : 24,
          backgroundColor: isInteractive
            ? "rgba(158, 116, 50, 0.08)"
            : "rgba(158, 116, 50, 0)",
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          width: { type: "spring", stiffness: 320, damping: 26 },
          height: { type: "spring", stiffness: 320, damping: 26 },
          backgroundColor: { duration: 0.2 },
          opacity: { duration: 0.22 },
        }}
        className="pointer-events-none fixed z-[9999] rounded-full border border-[#9E7432]/65"
      />

      {/* Inner 5px Temple Vermilion Pinpoint */}
      <motion.div
        aria-hidden="true"
        style={{
          left: cursorX,
          top: cursorY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          scale: isInteractive ? 0.65 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          scale: { type: "spring", stiffness: 420, damping: 28 },
          opacity: { duration: 0.18 },
        }}
        className="pointer-events-none fixed z-[9999] h-[5px] w-[5px] rounded-full bg-[#8C2D19]"
      />
    </>
  );
}
