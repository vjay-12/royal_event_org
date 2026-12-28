"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Minus, Plus } from "lucide-react";
import { CONTACT_DETAILS } from "@/data/showcaseData";

const EASE = [0.22, 1, 0.36, 1] as const;

const STUDIO_FAQS = [
  {
    question: "How far in advance should we book our Muhurtham date?",
    answer:
      "For auspicious Tamil Muhurtham weekends and large Kalyana Mandapams, six to nine months is ideal. Intimate ceremonies and milestone birthdays can often come together cleanly in four to eight weeks.",
  },
  {
    question: "Do you handle both Muhurtham and evening reception?",
    answer:
      "Yes. One accountable team coordinates both dawn Muhurtham rituals and grand evening reception stage craft, catering, lighting, and guest flow seamlessly.",
  },
  {
    question: "How do your fees work?",
    answer:
      "Our complete starting wedding package begins at ₹2.99L (for up to 700 guests) with transparent line-item pricing and zero hidden vendor markups.",
  },
  {
    question: "Can we include our own family caterer or priests?",
    answer:
      "Absolutely. We gladly coordinate alongside your preferred family priests, caterers, or photographers so everything runs on schedule.",
  },
  {
    question: "Do you travel across Vellore, Katpadi, Arcot & Tamil Nadu?",
    answer:
      "Yes. We are based in Vellore and regularly execute weddings, receptions, and corporate events across Katpadi, Ranipet, Arcot, Kanchipuram, and nearby cities.",
  },
  {
    question: "What happens on the day itself?",
    answer:
      "Our on-site team manages setup, vendor timing, Mangala Vathiyam cues, feast hospitality, and guest send-off so your family can stay relaxed and enjoy every moment.",
  },
] as const;

const ASK_ANYTHING_WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=919677778841&text=Hi%20REO%2C%20I%20have%20a%20question%20about%20planning%20our%20event.";

export default function StudioLocationMap() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#F7F1E5] pb-16 text-[#1A120B] lg:pb-20">
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="border-t border-[#9A7234]/20 pt-12 lg:pt-14">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left Column — Embedded Google Map */}
            <div>
              <div className="mb-5">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F2D1E]">
                  VISIT US
                </p>
                <a
                  href={CONTACT_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-block"
                >
                  <h3 className="font-serif text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-[#1A120B] transition-colors group-hover:text-[#8F2D1E] sm:text-4xl">
                    Find Our <em className="italic text-[#8F2D1E]">Studio</em>
                  </h3>
                </a>
                <div className="mt-2">
                  <a
                    href={CONTACT_DETAILS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-normal tracking-[0.02em] text-[#5C534C] transition-colors hover:text-[#8F2D1E] sm:text-sm"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#9A7234]"
                      aria-hidden="true"
                    />
                    <span>
                      Royal Events organizer (REO) &middot;{" "}
                      {CONTACT_DETAILS.address}
                    </span>
                  </a>
                </div>
              </div>

              <div className="h-[320px] w-full overflow-hidden rounded-xl border border-[#1A120B]/15 bg-[#EDE3D2] shadow-sm sm:h-[380px] lg:h-[440px]">
                <iframe
                  title="Royal Events organizer (REO) Vellore Studio Location"
                  src={CONTACT_DETAILS.googleMapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Column — FAQ Accordion */}
            <div>
              <div className="mb-5">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F2D1E]">
                  GOOD QUESTIONS
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-[#1A120B] sm:text-4xl">
                  Before You <em className="italic text-[#8F2D1E]">Book</em>
                </h3>
                <p className="mt-2 text-xs font-normal tracking-[0.02em] text-[#5C534C] sm:text-sm">
                  Everything families ask before locking their Muhurtham or
                  celebration dates.
                </p>
              </div>

              <div className="divide-y divide-[#9A7234]/20 border-t border-b border-[#9A7234]/20">
                {STUDIO_FAQS.map((faq, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div key={faq.question} className="py-3.5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenIndex((prev) => (prev === idx ? null : idx))
                        }
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[4px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8F2D1E]/50"
                      >
                        <span
                          className={`font-serif text-[17px] leading-snug font-normal transition-colors sm:text-lg ${
                            isOpen
                              ? "text-[#8F2D1E]"
                              : "text-[#1A120B] group-hover:text-[#8F2D1E]"
                          }`}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                            isOpen
                              ? "border-[#8F2D1E] bg-[#8F2D1E] text-[#F7F1E5]"
                              : "border-[#9A7234]/35 bg-[#EDE3D2]/60 text-[#1A120B] group-hover:border-[#8F2D1E] group-hover:text-[#8F2D1E]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-2.5 pr-9 text-sm leading-relaxed font-light text-[#5C534C]">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Subtle Ask Us Anything WhatsApp Action */}
              <div className="mt-6">
                <a
                  href={ASK_ANYTHING_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-[4px] border border-[#9A7234]/35 bg-[#EDE3D2]/75 py-2 pr-2 pl-4 text-xs font-medium tracking-[0.1em] uppercase text-[#1A120B] transition-colors hover:border-[#8F2D1E] hover:bg-[#EDE3D2]"
                >
                  <span>Ask us anything</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-[3px] bg-[#1A120B] text-[#CFA65B] transition-colors group-hover:bg-[#8F2D1E] group-hover:text-[#F7F1E5]">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
