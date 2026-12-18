"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING_TIERS } from "@/data/velvetData";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";
import { triggerPlanEventModal } from "@/components/Navbar";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PackagesSection() {
  return (
    <section
      id="packages"
      className="scroll-mt-20 border-b border-[#14100E]/10 bg-[#F5EFE8] py-20 text-[#14100E] lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Split Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TimestampEyebrow
              time="22:45"
              label="Ways to work with us"
              tone="light"
            />
            <h2 className="mt-4 font-sans text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-[#14100E] sm:text-5xl lg:text-[3.75rem]">
              Choose how much of <br className="hidden sm:block" />
              the evening we carry.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#5C534C] sm:text-[15px]">
              Every package starts with a free call and ends with a calm
              celebration. Fees depend on guest count and venue, so we always
              send a clear written proposal first.
            </p>
          </div>
        </div>

        {/* 3 Equal-Width Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const isDark = Boolean(tier.featured);
            return (
              <motion.article
                key={tier.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                whileHover={{ y: -4 }}
                className={`flex flex-col justify-between rounded-2xl p-7 transition-shadow duration-300 sm:p-8 ${
                  isDark
                    ? "bg-[#14100E] text-[#F5EFE8] shadow-xl"
                    : "border border-[#14100E]/10 bg-[#ECE4DA] text-[#14100E] hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`text-sm font-medium ${
                        isDark ? "text-[#B5ACA4]" : "text-[#5C534C]"
                      }`}
                    >
                      {tier.name}
                    </h3>

                    {tier.badge && (
                      <span className="rounded-full bg-[#D94A1E] px-3 py-1 text-[11px] font-semibold text-white">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div
                    className={`mt-4 font-sans text-4xl font-bold tracking-[-0.03em] tabular-nums sm:text-[2.6rem] ${
                      isDark ? "text-[#F5EFE8]" : "text-[#14100E]"
                    }`}
                  >
                    {tier.priceLabel}
                  </div>

                  <p
                    className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                      isDark ? "text-[#B5ACA4]" : "text-[#5C534C]"
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 ${
                      isDark ? "border-white/12" : "border-[#14100E]/12"
                    }`}
                  >
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm ${
                          isDark ? "text-[#F5EFE8]/90" : "text-[#14100E]/85"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isDark ? "text-[#D94A1E]" : "text-[#14100E]"
                          }`}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <SplitArrowButton
                    onClick={triggerPlanEventModal}
                    label={tier.ctaLabel}
                    variant={isDark ? "accent" : "dark"}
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
