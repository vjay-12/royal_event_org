"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import InstagramGlyph from "@/components/InstagramGlyph";
import TestimonialsMarquee from "@/components/TestimonialsMarquee";
import FloatingContactButton from "@/components/FloatingContactButton";
import { CONTACT_DETAILS } from "@/data/showcaseData";

export default function ContactFooter() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState(
    "Complete Wedding Package (Starts From ₹3L)"
  );
  const [eventDate, setEventDate] = useState("");
  const [city, setCity] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const displayDate = eventDate || "Date TBD";
    const displayCity = city.trim() || "Tamil Nadu";
    setSubmittedSummary(
      `Consultation brief prepared for ${name.trim()} (${phone.trim()}) — ${eventType} · ${displayDate} · ${displayCity}.`
    );
  };

  return (
    <>
      {/* 07A. Animated 5-Card Horizontal Scrolling Family Stories */}
      <TestimonialsMarquee />

      {/* 07B. Dark Charcoal Consultation Section with Architectural Underline Inputs */}
      <footer
        id="contact"
        className="scroll-mt-16 bg-[#191614] pt-16 pb-12 text-[#FAF6F0] sm:pt-22"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 border-b border-[#FAF6F0]/15 pb-16 lg:grid-cols-12 lg:gap-16">
            {/* Left Atelier Info */}
            <div className="lg:col-span-5">
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9E7432]">
                Private Consultation
              </span>
              <h2 className="mt-3 font-serif text-3xl leading-[1.08] font-medium text-[#FAF6F0] sm:text-5xl">
                Let us compose your{" "}
                <em className="italic text-[#9E7432]">celebration</em>.
              </h2>
              <p className="mt-5 text-sm leading-[1.8] text-[#FAF6F0]/70">
                Share your Muhurtham or birthday date to preview stage concepts,
                20+ item dinner menus, and venue availability across Vellore
                and Tamil Nadu.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#FAF6F0]/15 pt-6 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#FAF6F0]/12 pb-3">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#FAF6F0]/55">
                    Address
                  </span>
                  <span className="text-right font-serif text-lg text-[#FAF6F0]">
                    {CONTACT_DETAILS.address}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[#FAF6F0]/12 pb-3">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#FAF6F0]/55">
                    Phone
                  </span>
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="font-serif text-lg text-[#FAF6F0] transition-colors hover:text-[#9E7432]"
                  >
                    {CONTACT_DETAILS.phone}
                  </a>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[#FAF6F0]/12 pb-3">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#FAF6F0]/55">
                    WhatsApp
                  </span>
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-lg text-[#FAF6F0] transition-colors hover:text-[#9E7432]"
                  >
                    {CONTACT_DETAILS.whatsapp}
                  </a>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[#FAF6F0]/12 pb-3">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#FAF6F0]/55">
                    Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="break-all text-right font-serif text-lg text-[#FAF6F0] transition-colors hover:text-[#9E7432]"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-[#FAF6F0]/12 pb-3">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#FAF6F0]/55">
                    Social
                  </span>
                  <div className="flex flex-wrap items-center justify-end gap-5">
                    <a
                      href={CONTACT_DETAILS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow Royal Event Organizer on Instagram"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF6F0] transition-colors hover:text-[#9E7432]"
                    >
                      <InstagramGlyph className="h-3.5 w-3.5 text-[#9E7432]" />
                      <span>INSTAGRAM</span>
                    </a>
                    <a
                      href={CONTACT_DETAILS.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF6F0] transition-colors hover:text-[#9E7432]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#9E7432]" />
                      <span>Google Business</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-4 pt-0.5">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#FAF6F0]/55">
                    Flagship Suite
                  </span>
                  <span className="font-serif text-lg text-[#9E7432]">
                    Package Starts From ₹3L
                  </span>
                </div>
              </div>
            </div>

            {/* Right Architectural Underline Inputs (UI Demo) */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7"
              aria-label="Consultation inquiry form"
            >
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9E7432]"
                  >
                    Family / Client Name
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Raghavan & Ananya"
                    className="mt-2 w-full border-b border-[#FAF6F0]/30 bg-transparent pb-2.5 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 focus:border-[#9E7432] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-phone"
                    className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9E7432]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full border-b border-[#FAF6F0]/30 bg-transparent pb-2.5 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 focus:border-[#9E7432] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-type"
                    className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9E7432]"
                  >
                    Celebration Package
                  </label>
                  <select
                    id="consult-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-2 w-full border-b border-[#FAF6F0]/30 bg-[#191614] pb-2.5 text-sm text-[#FAF6F0] focus:border-[#9E7432] focus:outline-none"
                  >
                    <option value="Complete Wedding Package (Starts From ₹3L)">
                      Complete Wedding Package (Starts From ₹3L)
                    </option>
                    <option value="Muhurtham & Reception Stage Craft">
                      Muhurtham &amp; Reception Stage Craft
                    </option>
                    <option value="Haldi, Mehendi & Sangeet">
                      Haldi, Mehendi &amp; Sangeet
                    </option>
                    <option value="Milestone Birthday & 1st Year Party">
                      Milestone Birthday &amp; 1st Year Party
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="consult-date"
                    className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9E7432]"
                  >
                    Preferred Muhurtham / Event Date
                  </label>
                  <input
                    id="consult-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-2 w-full border-b border-[#FAF6F0]/30 bg-transparent pb-2.5 text-sm text-[#FAF6F0] [color-scheme:dark] focus:border-[#9E7432] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="consult-city"
                  className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9E7432]"
                >
                  City, Mandapam &amp; Notes
                </label>
                <input
                  id="consult-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Vellore, Tamil Nadu · ~400 Dinner Guests · Lotus stage"
                  className="mt-2 w-full border-b border-[#FAF6F0]/30 bg-transparent pb-2.5 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 focus:border-[#9E7432] focus:outline-none"
                />
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-[#8C312B] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#FAF6F0] transition-colors hover:bg-[#9E7432]"
                >
                  <span>Prepare Inquiry Summary</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <span className="text-[11px] tracking-[0.12em] uppercase text-[#FAF6F0]/45">
                  Interactive Consultation Demo
                </span>
              </div>

              {submittedSummary && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="mt-6 border-l-2 border-[#9E7432] pl-4 text-sm text-[#FAF6F0]/90"
                >
                  <p>{submittedSummary}</p>
                  <p className="mt-1 text-xs text-[#9E7432]">
                    Send this note directly via Instagram or our WhatsApp desk
                    for an immediate floor-plan callback.
                  </p>
                </motion.div>
              )}
            </form>
          </div>

          {/* Bottom Copyright Strip */}
          <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#FAF6F0]/55 sm:flex-row sm:items-center">
            <div>
              <span className="font-serif text-base text-[#FAF6F0]">
                Royal Event Organizer
              </span>{" "}
              &bull; One Team &bull; One Budget &bull; No Stress
            </div>
            <div className="flex items-center gap-3">
              <span className="font-tamil text-[#9E7432]">
                உங்கள் திருமணம்... எங்கள் பொறுப்பு!
              </span>
              <span>&bull;</span>
              <a
                href="https://www.instagram.com/reo20_1/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#FAF6F0]/80 transition-colors hover:text-[#9E7432]"
              >
                <InstagramGlyph className="h-3.5 w-3.5 text-[#9E7432]" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Circular Animated Textured Floating Contact Button */}
      <FloatingContactButton />
    </>
  );
}
