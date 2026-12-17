"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ACCORDION_PILLARS } from "@/data/velvetData";
import { CELEBRATION_GUIDES, CelebrationGuide } from "@/data/services";
import CelebrationDetailDrawer from "@/components/CelebrationDetailDrawer";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

export default function WhatWePlanAccordion() {
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const [selectedGuide, setSelectedGuide] = useState<CelebrationGuide | null>(
    null
  );

  const openGuideByNum = (guideNum: string) => {
    const match = CELEBRATION_GUIDES.find((g) => g.num === guideNum) ?? null;
    setSelectedGuide(match);
  };

  const closeGuide = useCallback(() => setSelectedGuide(null), []);

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[#F7F1E5] py-20 text-[#211B18] lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Header Split */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TimestampEyebrow time="10:00" label="What we plan" tone="light" />
            <h2 className="mt-4 font-serif text-4xl leading-[1.04] font-normal tracking-[-0.02em] text-[#211B18] sm:text-5xl lg:text-[3.4rem]">
              Every kind of celebration,{" "}
              <em className="italic text-[#8F2D1E]">planned end to end.</em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed font-light text-[#665B52] sm:text-base">
              One team for the stagecraft, 400-guest feast hospitality, and the
              ceremony itself. Hover or click any panel to preview, or tap the
              arrow to open its full visual guide.
            </p>
            <div className="mt-5">
              <SplitArrowButton
                onClick={() => openGuideByNum(ACCORDION_PILLARS[activeIdx].guideNum)}
                label="Explore Active Guide"
                variant="silk"
              />
            </div>
          </div>
        </div>

        {/* Desktop Horizontal Expandable Vertical Slats */}
        <div className="mt-10 hidden h-[470px] gap-2.5 lg:flex">
          {ACCORDION_PILLARS.map((panel, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={panel.num}
                layout
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  if (isActive) {
                    openGuideByNum(panel.guideNum);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isActive) openGuideByNum(panel.guideNum);
                    else setActiveIdx(idx);
                  }
                }}
                aria-label={`${panel.num} ${panel.title}`}
                className={`relative cursor-pointer overflow-hidden rounded-[6px] border transition-colors ${
                  isActive
                    ? "flex-[3.3] border-[#9A7234]/40 bg-[#1D1714]"
                    : `flex-[0.82] border-[#9A7234]/20 ${panel.swatchClass}`
                }`}
              >
                {/* Photo Backdrop on Active State */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={panel.image}
                    alt={panel.alt}
                    fill
                    sizes="(max-width: 1280px) 60vw, 720px"
                    className={`h-full w-full ${
                      panel.imageClass ?? "object-cover object-center"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D1714]/95 via-[#1D1714]/35 to-[#1D1714]/20" />
                </div>

                {/* Inactive Vertical Spine Layout */}
                {!isActive && (
                  <div
                    className={`relative z-10 flex h-full flex-col justify-between p-5 ${panel.accentTextClass}`}
                  >
                    <span className="font-sans text-3xl font-light tracking-[-0.02em] opacity-85 tabular-nums">
                      {panel.num}
                    </span>
                    <div className="flex items-end justify-center pb-2">
                      <span className="origin-bottom-left whitespace-nowrap font-serif text-lg tracking-wide [writing-mode:vertical-rl] rotate-180">
                        {panel.title}
                      </span>
                    </div>
                  </div>
                )}

                {/* Active Expanded Card Content */}
                {isActive && (
                  <div className="relative z-10 flex h-full flex-col justify-between p-7 text-[#F7F1E5]">
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-sans text-4xl font-light text-[#F7F1E5]/90 tabular-nums">
                        {panel.num}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openGuideByNum(panel.guideNum);
                        }}
                        aria-label={`Open full visual guide for ${panel.title}`}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#8F2D1E] text-[#F7F1E5] shadow-md transition-transform duration-300 hover:scale-105 hover:bg-[#762417]"
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="max-w-lg">
                      <h3 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#F7F1E5]">
                        {panel.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed font-light text-[#EDE3D2]/85">
                        {panel.summary}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Clean Stacked Cards */}
        <div className="mt-8 space-y-4 lg:hidden">
          {ACCORDION_PILLARS.map((panel) => (
            <div
              key={panel.num}
              onClick={() => openGuideByNum(panel.guideNum)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openGuideByNum(panel.guideNum);
                }
              }}
              className="group relative cursor-pointer overflow-hidden rounded-[6px] border border-[#9A7234]/25 bg-[#1D1714] text-[#F7F1E5]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={panel.image}
                  alt={panel.alt}
                  fill
                  sizes="100vw"
                  className={`h-full w-full ${
                    panel.imageClass ?? "object-cover object-center"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1714] via-[#1D1714]/45 to-transparent" />
                <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#8F2D1E] text-[#F7F1E5]">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
                <span className="absolute top-3.5 left-4 font-sans text-xl font-light text-[#CFA65B] tabular-nums">
                  {panel.num}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-serif text-2xl font-normal text-[#F7F1E5]">
                  {panel.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed font-light text-[#EDE3D2]/80">
                  {panel.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Photo-Rich Complete Celebration Overview Modal */}
      <CelebrationDetailDrawer guide={selectedGuide} onClose={closeGuide} />
    </section>
  );
}
