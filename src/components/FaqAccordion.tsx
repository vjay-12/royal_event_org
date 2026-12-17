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
      className="scroll-mt-20 border-b border-[#9A7234]/20 bg-[#F7F1E5] py-20 text-[#211B18] lg:py-24"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Sticky Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <TimestampEyebrow time="22:00" label="Good questions" tone="light" />
          <h2 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[#211B18] sm:text-5xl">
            Things families ask{" "}
            <em className="italic text-[#8F2D1E]">before they book.</em>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed font-light text-[#665B52] sm:text-base">
            Not seeing your question? Send a quick message on WhatsApp and our
            Vellore planning desk replies within one working day.
          </p>

          <div className="mt-7">
            <SplitArrowButton
              href={`${CONTACT_DETAILS.whatsappHref}?text=${encodeURIComponent(
                "Hi REO, we have a question about our upcoming celebration in Vellore."
              )}`}
              external
              label="Ask Us on WhatsApp"
              variant="silk"
            />
          </div>
        </div>

        {/* Right Hairline-Divided Accordion */}
        <div className="divide-y divide-[#9A7234]/25 border-t border-b border-[#9A7234]/25 lg:col-span-7">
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
                    className={`font-serif text-lg font-normal transition-colors sm:text-xl ${
                      isOpen
                        ? "text-[#8F2D1E]"
                        : "text-[#211B18] hover:text-[#8F2D1E]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-[#8F2D1E] text-[#F7F1E5]"
                        : "border border-[#9A7234]/35 text-[#211B18] hover:border-[#8F2D1E]"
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
                      <p className="pt-3 pr-10 text-sm leading-relaxed font-light text-[#665B52]">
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
