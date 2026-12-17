"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING_TIERS } from "@/data/velvetData";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PackagesSection() {
  return (
    <section
      id="package"
      className="scroll-mt-20 border-b border-[#9A7234]/20 bg-[#F7F1E5] py-20 text-[#211B18] lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top Header Split */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TimestampEyebrow
              time="21:00"
              label="Ways to work with us"
              tone="light"
            />
            <h2 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#211B18] sm:text-5xl lg:text-[3.35rem]">
              Choose how much of the celebration{" "}
              <em className="italic text-[#8F2D1E]">we carry.</em>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed font-light text-[#665B52] sm:text-base">
              Every celebration begins with a direct venue &amp; date check and
              closes with effortless family hospitality. Transparent, itemized
              budgets with zero hidden vendor markups.
            </p>
          </div>
        </div>

        {/* 3 Equal-Width Tiers */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const isDark = Boolean(tier.featured);
            return (
              <motion.article
                key={tier.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className={`flex flex-col justify-between rounded-[6px] border p-7 sm:p-8 ${
                  isDark
                    ? "border-[#CFA65B]/45 bg-[#1D1714] text-[#F7F1E5] shadow-md"
                    : "border-[#9A7234]/25 bg-[#EDE3D2] text-[#211B18]"
                }`}
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`text-sm font-medium ${
                        isDark ? "text-[#EDE3D2]" : "text-[#211B18]"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="rounded-[4px] bg-[#8F2D1E] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#F7F1E5]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  {/* Price / Scale Headline */}
                  <div
                    className={`mt-4 font-serif text-3xl font-normal tracking-[-0.02em] tabular-nums sm:text-4xl ${
                      isDark ? "text-[#F7F1E5]" : "text-[#211B18]"
                    }`}
                  >
                    {tier.priceLabel.includes("₹3L") ? (
                      <>
                        Starts From{" "}
                        <em className="italic text-[#CFA65B]">₹3L</em>
                      </>
                    ) : (
                      tier.priceLabel
                    )}
                  </div>

                  <p
                    className={`mt-3 text-xs leading-relaxed font-light sm:text-sm ${
                      isDark ? "text-[#EDE3D2]/80" : "text-[#665B52]"
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  {/* Checkmark Inclusions */}
                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 ${
                      isDark ? "border-[#CFA65B]/20" : "border-[#9A7234]/20"
                    }`}
                  >
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm ${
                          isDark ? "text-[#EDE3D2]/90" : "text-[#211B18]/85"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isDark ? "text-[#CFA65B]" : "text-[#234232]"
                          }`}
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span className="font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="mt-8 pt-2">
                  <SplitArrowButton
                    href={tier.ctaHref}
                    label={tier.ctaLabel}
                    variant={isDark ? "sindoor" : "teak"}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
