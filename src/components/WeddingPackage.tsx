"use client";

import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { WEDDING_PACKAGE_ITEMS } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function WeddingPackage() {
  return (
    <section
      id="package"
      className="border-b border-[#9E7432]/30 bg-[#F1EAE0] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        {/* Section Eyebrow */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#8C312B]">
              06 · Turnkey Wedding Ledger
            </span>
            <div className="mt-2 overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: EASE }}
                className="font-serif text-3xl leading-[1.1] font-medium text-[#191614] sm:text-4xl lg:text-5xl"
              >
                Printed Wedding{" "}
                <em className="italic text-[#8C312B]">Invitation Ledger</em>
              </motion.h2>
            </div>
          </div>

          <p className="max-w-sm text-sm text-[#191614]/70">
            One transparent starting figure covering stage craft, catering,
            ritual music, transport, and return gifts.
          </p>
        </div>

        {/* Printed South Indian Wedding Invitation Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="border-2 border-[#9E7432] bg-[#FAF6F0] p-2.5 sm:p-3.5"
        >
          <div className="relative border border-[#9E7432] px-5 py-10 sm:px-10 sm:py-14 lg:px-14">
            {/* Corner Vermilion Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-[#8C312B]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-[#8C312B]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-[#8C312B]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r-2 border-b-2 border-[#8C312B]"
            />

            {/* Invitation Ledger Header */}
            <div className="mx-auto max-w-2xl border-b border-[#9E7432]/35 pb-8 text-center">
              <p className="font-tamil text-xl font-semibold text-[#8C312B] sm:text-2xl">
                திருமண முழு பேக்கேஜ்
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-[#191614] sm:text-5xl">
                Complete South Indian Wedding Suite
              </h3>

              <div className="mt-6 inline-flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 border-y border-[#9E7432]/60 bg-[#F1EAE0]/70 px-7 py-3">
                <span className="font-serif text-2xl font-bold tracking-[0.02em] text-[#8C312B] sm:text-4xl">
                  Package Starts From ₹3L
                </span>
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#191614]/75">
                  All-Inclusive Wedding Suite
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#191614]/75 sm:text-[15px]">
                Engineered around our promise—<em>One Team • One Budget • No Stress</em>—so
                both families enjoy every Muhurtham blessing without vendor coordination.
              </p>
            </div>

            {/* 10-Item Open Ledger Rows */}
            <div className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {WEDDING_PACKAGE_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="flex items-start gap-4 border-b border-dashed border-[#9E7432]/35 py-5"
                >
                  <span className="font-serif text-lg font-semibold italic text-[#9E7432]">
                    {item.index}
                  </span>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-[#191614]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#191614]/70">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Invitation Footer Action */}
            <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#9E7432]/35 pt-7 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#8C312B] bg-[#8C312B]/10 font-serif text-sm font-bold text-[#8C312B]">
                  REO
                </span>
                <div className="text-sm text-[#191614]/75">
                  <strong className="block font-semibold text-[#191614]">
                    Tailored Guest Counts &amp; Stage Upgrades
                  </strong>
                  Custom menu pairings, additional shuttle buses, and live Chenda
                  Melam welcome available.
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex shrink-0 items-center gap-2 bg-[#8C312B] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF6F0] transition-colors hover:bg-[#191614]"
              >
                <span>Reserve This Package</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
