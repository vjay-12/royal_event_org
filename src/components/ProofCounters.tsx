"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PROOF_STATS } from "@/data/showcaseData";

const EASE = [0.22, 1, 0.36, 1] as const;
const COUNT_DURATION_MS = 1700;

function AnimatedStatNumber({
  target,
  suffix,
  active,
  delayMs,
}: {
  target: number;
  suffix: string;
  active: boolean;
  delayMs: number;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let startTime: number | null = null;

    const timeoutId = window.setTimeout(() => {
      if (prefersReduced) {
        setDisplayValue(target);
        return;
      }

      const step = (timestamp: number) => {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / COUNT_DURATION_MS, 1);
        // Gentle decelerating ease-out quartic curve
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayValue(Math.round(eased * target));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, target, delayMs]);

  return (
    <div className="font-serif text-4xl font-normal tracking-[-0.02em] text-[#9A7234] tabular-nums md:text-5xl">
      <span className="tabular-nums">
        {displayValue.toLocaleString("en-IN")}
      </span>
      <span>{suffix}</span>
    </div>
  );
}

export default function ProofCounters() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.4 });

  return (
    <div
      ref={containerRef}
      aria-label="Track Record Metrics"
      className="mt-12 border-t border-[#9A7234]/25 pt-10"
    >
      <div className="grid grid-cols-1 divide-y divide-[#9A7234]/25 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {PROOF_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.65, delay: idx * 0.12, ease: EASE }}
            className={`py-5 sm:py-1 ${
              idx === 0
                ? "sm:pr-8"
                : idx === 1
                ? "sm:px-8"
                : "sm:pl-8"
            }`}
          >
            <AnimatedStatNumber
              target={stat.value}
              suffix={stat.suffix}
              active={isInView}
              delayMs={idx * 120}
            />
            <p className="mt-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#665B52]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
