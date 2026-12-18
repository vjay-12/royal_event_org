"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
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
      className="scroll-mt-20 bg-[#F5EFE8] pt-14 pb-20 text-[#14100E] md:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Split Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TimestampEyebrow time="19:00" label="What we plan" tone="light" />
            <h2 className="mt-4 font-sans text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-[#14100E] sm:text-5xl lg:text-[3.75rem]">
              Every kind of celebration,{" "}
              <br className="hidden sm:block" />
              planned end to end.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#5C534C] sm:text-[15px]">
              One team for the stage design, the 400-guest feast, and the
              ceremony itself. Pick a pillar to preview, or explore full details.
            </p>
            <div className="mt-6">
              <SplitArrowButton
                onClick={() => openGuideByNum(ACCORDION_PILLARS[activeIdx].guideNum)}
                label="All services"
                variant="light"
              />
            </div>
          </div>
        </div>

        {/* Desktop 5-Panel Horizontal Expandable Vertical Accordion (01 - 05) */}
        <div className="mt-10 hidden h-[520px] gap-2.5 lg:flex">
          {ACCORDION_PILLARS.map((panel, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={panel.num}
                style={{
                  flex: isActive ? 3.8 : 0.72,
                  transition: "flex 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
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
                className="relative min-w-[78px] cursor-pointer overflow-hidden rounded-2xl bg-[#14100E] transition-colors duration-300"
              >
                {/* Real Background Photo Always Visible Across Both Collapsed & Active Strips */}
                <div className="absolute inset-0">
                  <Image
                    src={panel.image}
                    alt={panel.alt}
                    fill
                    sizes="(max-width: 1280px) 55vw, 720px"
                    className={`h-full w-full transition-transform duration-700 ${
                      panel.imageClass ?? "object-cover object-center"
                    }`}
                  />
                  {/* Scrim: dark overlay for crisp vertical labels on collapsed strips; bottom vignette on active strip */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-[#14100E]/92 via-[#14100E]/25 to-[#14100E]/20"
                        : "bg-black/45"
                    }`}
                  />
                </div>

                {/* Collapsed Vertical Spine */}
                {!isActive && (
                  <div className="relative z-10 flex h-full flex-col items-center justify-between px-3 pt-5 pb-7 text-white">
                    <span className="text-4xl font-semibold tracking-[-0.03em] tabular-nums">
                      {panel.num}
                    </span>
                    <div className="flex flex-1 items-end justify-center">
                      <span className="whitespace-nowrap text-xl font-semibold tracking-tight text-white [writing-mode:vertical-rl] rotate-180 md:text-2xl">
                        {panel.title}
                      </span>
                    </div>
                  </div>
                )}

                {/* Expanded Active Panel */}
                {isActive && (
                  <div className="relative z-10 flex h-full flex-col justify-between p-7 text-[#F5EFE8]">
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-4xl font-semibold tracking-[-0.03em] text-[#F5EFE8] tabular-nums">
                        {panel.num}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openGuideByNum(panel.guideNum);
                        }}
                        aria-label={`Open details for ${panel.title}`}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#D94A1E] text-white shadow-md transition-transform duration-300 hover:scale-105 hover:bg-[#c23e16]"
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="max-w-lg">
                      <h3 className="text-3xl font-bold tracking-[-0.025em] text-[#F5EFE8]">
                        {panel.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F5EFE8]/85">
                        {panel.summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Stacked Cards */}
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
              className="relative cursor-pointer overflow-hidden rounded-2xl bg-[#14100E] text-[#F5EFE8]"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#14100E] via-[#14100E]/40 to-transparent" />
                <span className="absolute top-3.5 left-4 text-xl font-semibold text-[#F5EFE8] tabular-nums">
                  {panel.num}
                </span>
                <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#D94A1E] text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#F5EFE8]">
                  {panel.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B5ACA4]">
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
