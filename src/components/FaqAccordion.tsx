"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/velvetData";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-[#F5EFE8] py-20 text-[#14100E] lg:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left Sticky Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <TimestampEyebrow time="23:30" label="Good questions" tone="light" />
          <h2 className="mt-4 font-sans text-4xl leading-[1.04] font-bold tracking-[-0.03em] text-[#14100E] sm:text-5xl">
            Things people ask <br className="hidden sm:block" />
            before they book.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C534C]">
            Not seeing yours? Send it over on WhatsApp and we reply within one
            working day.
          </p>

          <div className="mt-7">
            <SplitArrowButton
              href={`${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(
                "Hi REO, we have a question before booking our celebration in Vellore."
              )}`}
              external
              label="Ask us anything"
              variant="light"
            />
          </div>
        </div>

        {/* Right Hairline-Divided Accordion */}
        <div className="divide-y divide-[#14100E]/12 border-t border-b border-[#14100E]/12 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5 sm:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus:outline-none"
                >
                  <span
                    className={`text-base font-medium transition-colors sm:text-lg ${
                      isOpen
                        ? "text-[#D94A1E]"
                        : "text-[#14100E] hover:text-[#D94A1E]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-[#D94A1E] text-white"
                        : "border border-[#14100E]/15 bg-[#ECE4DA] text-[#14100E] hover:border-[#D94A1E]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm leading-relaxed text-[#5C534C]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
