"use client";

import { FormEvent, useMemo, useState } from "react";
import { Check } from "lucide-react";
import { CONTACT_DETAILS } from "@/data/showcaseData";

const CELEBRATION_TYPES = [
  "Muhurtham & Wedding",
  "Reception",
  "Haldi / Sangeet",
  "Birthday / Family",
  "Corporate Events",
] as const;

type CelebrationType = (typeof CELEBRATION_TYPES)[number];

const GUEST_SCALES = [
  "150–300 Guests",
  "300–500 Guests",
  "Up to 700 Guests",
] as const;

type GuestScale = (typeof GUEST_SCALES)[number];

const CELEBRATION_INCLUSIONS: Record<CelebrationType, string[]> = {
  "Muhurtham & Wedding": [
    "Mandap Architecture",
    "Feast",
    "Photo & Video",
    "Mangala Vathiyam",
  ],
  Reception: [
    "Floral Stage Craft",
    "Buffet & Live Counters",
    "4K Candid Cinema",
    "Hall Acoustics & Lighting",
  ],
  "Haldi / Sangeet": [
    "Marigold & Brass Decor",
    "Chenda Melam & Music",
    "Live Chaat & Refreshments",
    "Candid Reels",
  ],
  "Birthday / Family": [
    "Custom Theme Stage",
    "Floral & Balloon Columns",
    "Family Dining Flow",
    "Photo & Video",
  ],
  "Corporate Events": [
    "LED Stage & Podium",
    "Executive Banquet Dining",
    "AV & Acoustic Rigging",
    "Delegate Hospitality",
  ],
};

const CONSULTATION_STEPS = [
  {
    num: "1.",
    title: "Date & Mandapam Check",
    detail: "instant availability across Vellore.",
  },
  {
    num: "2.",
    title: "Custom Stage & Menu Blueprint",
    detail: "tailored cultural aesthetics.",
  },
  {
    num: "3.",
    title: "Single-Budget Proposal",
    detail: "itemized transparency within 24 hours.",
  },
] as const;

function formatBriefDate(isoDate: string): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export default function Contact() {
  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [celebrationType, setCelebrationType] = useState<CelebrationType>(
    "Muhurtham & Wedding"
  );
  const [guestScale, setGuestScale] = useState<GuestScale>("Up to 700 Guests");
  const [venue, setVenue] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  const scaleLabel =
    guestScale === "Up to 700 Guests"
      ? "700-Guest"
      : guestScale.replace(/ Guests$/, " Guest");
  const formattedDate = useMemo(() => formatBriefDate(eventDate), [eventDate]);
  const inclusions = CELEBRATION_INCLUSIONS[celebrationType];

  const summaryHeadline = useMemo(() => {
    const locationPart = venue.trim() ? ` at ${venue.trim()}` : "";
    const datePart = formattedDate ? ` · ${formattedDate}` : "";
    return `Signature ${scaleLabel} ${celebrationType}${locationPart}${datePart}`;
  }, [scaleLabel, celebrationType, venue, formattedDate]);

  const whatsappUrl = useMemo(() => {
    const lines = [
      "Namaskaram Royal Event Organizer,",
      "",
      `*Celebration Brief:* ${summaryHeadline}`,
      `*Client / Family Name:* ${clientName.trim() || "To be shared"}`,
      `*Phone / WhatsApp:* ${phone.trim() || "To be shared"}`,
      `*Celebration Type:* ${celebrationType}`,
      `*Guest Scale:* ${guestScale}`,
      `*Mandapam / Venue:* ${venue.trim() || "To be decided"}`,
      `*Event Date:* ${formattedDate || "Date TBD"}`,
      "",
      `Includes: ${inclusions.join(" · ")}`,
    ];

    return `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [
    summaryHeadline,
    clientName,
    phone,
    celebrationType,
    guestScale,
    venue,
    formattedDate,
    inclusions,
  ]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLastWhatsappUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden bg-[#F7F1E5] pt-20 pb-12 text-[#211B18] lg:pt-24 lg:pb-14"
    >
      <div className="mx-auto grid w-full max-w-[1560px] grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:px-16 2xl:px-20">
        {/* Left Column — Editorial Promise & Studio Ledger */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8F2D1E]">
              07 &middot; PRIVATE CONSULTATION
            </p>

            <h2 className="mt-3 font-serif text-4xl leading-[1.1] font-normal tracking-[-0.02em] text-[#211B18] sm:text-5xl">
              Let us compose your{" "}
              <em className="italic text-[#8F2D1E]">celebration.</em>
            </h2>

            <p className="mt-4 text-sm leading-relaxed font-light text-[#5C534C] sm:text-base">
              Share your Muhurtham or family milestone details below to preview
              stage concepts, custom menus, and venue availability across Vellore
              and Tamil Nadu.
            </p>

            {/* 3-Step Consultation Promise Box */}
            <div className="mt-7 border-t border-b border-[#9A7234]/20 py-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9A7234]">
                3-STEP CONSULTATION PROMISE
              </p>
              <ol className="mt-3.5 space-y-2.5">
                {CONSULTATION_STEPS.map((step) => (
                  <li key={step.num} className="flex items-baseline gap-2.5">
                    <span className="font-serif text-sm font-medium text-[#8F2D1E]">
                      {step.num}
                    </span>
                    <p className="text-xs leading-relaxed text-[#5C534C] sm:text-sm">
                      <span className="font-medium text-[#211B18]">
                        {step.title}
                      </span>{" "}
                      <span className="font-light">&mdash; {step.detail}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Studio Contact Ledger */}
          <div className="mt-7 space-y-3.5 lg:mt-6">
            <div className="grid grid-cols-12 items-baseline gap-3">
              <span className="col-span-4 text-[11px] font-medium tracking-[0.12em] uppercase text-[#9A7234]">
                STUDIO
              </span>
              <span className="col-span-8 text-sm font-normal text-[#211B18]">
                {CONTACT_DETAILS.address}
              </span>
            </div>

            <div className="grid grid-cols-12 items-baseline gap-3">
              <span className="col-span-4 text-[11px] font-medium tracking-[0.12em] uppercase text-[#9A7234]">
                DIRECT DESK
              </span>
              <div className="col-span-8 text-sm font-normal text-[#211B18]">
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="transition-colors hover:text-[#8F2D1E]"
                >
                  {CONTACT_DETAILS.phone}
                </a>
                <span className="text-[#5C534C]"> &middot; </span>
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="transition-colors hover:text-[#8F2D1E]"
                >
                  Call
                </a>
                <span className="text-[#5C534C]"> &amp; </span>
                <a
                  href={CONTACT_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#8F2D1E]"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-12 items-baseline gap-3">
              <span className="col-span-4 text-[11px] font-medium tracking-[0.12em] uppercase text-[#9A7234]">
                EMAIL
              </span>
              <a
                href={`mailto:${CONTACT_DETAILS.email}`}
                className="col-span-8 break-all text-sm font-normal text-[#211B18] transition-colors hover:text-[#8F2D1E]"
              >
                {CONTACT_DETAILS.email}
              </a>
            </div>

            <div className="grid grid-cols-12 items-baseline gap-3">
              <span className="col-span-4 text-[11px] font-medium tracking-[0.12em] uppercase text-[#9A7234]">
                SOCIAL
              </span>
              <div className="col-span-8 flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase text-[#211B18]">
                <a
                  href={CONTACT_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#8F2D1E]"
                >
                  INSTAGRAM
                </a>
                <span aria-hidden="true" className="text-[#9A7234]">
                  &middot;
                </span>
                <a
                  href={CONTACT_DETAILS.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#8F2D1E]"
                >
                  GOOGLE BUSINESS
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Interactive Dossier Card */}
        <form
          onSubmit={handleSubmit}
          aria-label="Interactive celebration brief form"
          className="space-y-4 rounded-[6px] border border-[#9A7234]/25 bg-[#EDE3D2]/90 p-5 shadow-sm sm:p-6 lg:col-span-7"
        >
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9A7234]">
            INTERACTIVE CELEBRATION BRIEF
          </p>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-client-name"
                className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C534C]"
              >
                CLIENT / FAMILY NAME
              </label>
              <input
                id="brief-client-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Raghavan & Ananya"
                className="w-full rounded-[4px] border border-[#9A7234]/20 bg-[#F7F1E5] px-3.5 py-2.5 text-sm text-[#211B18] placeholder:text-[#5C534C]/55 focus:border-[#8F2D1E] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brief-phone"
                className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C534C]"
              >
                PHONE / WHATSAPP
              </label>
              <input
                id="brief-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-[4px] border border-[#9A7234]/20 bg-[#F7F1E5] px-3.5 py-2.5 text-sm text-[#211B18] placeholder:text-[#5C534C]/55 focus:border-[#8F2D1E] focus:outline-none"
              />
            </div>
          </div>

          {/* Celebration Type Toggle Chips */}
          <div>
            <span className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C534C]">
              CELEBRATION TYPE
            </span>
            <div
              role="group"
              aria-label="Celebration type"
              className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
            >
              {CELEBRATION_TYPES.map((type) => {
                const isActive = celebrationType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCelebrationType(type)}
                    className={`cursor-pointer whitespace-nowrap rounded-[4px] border px-3 py-2 text-center text-[11px] transition-colors sm:flex-auto ${
                      isActive
                        ? "border-[#8F2D1E] bg-[#9A7234]/15 font-semibold text-[#8F2D1E]"
                        : "border-[#9A7234]/20 bg-[#F7F1E5] font-medium text-[#211B18] hover:border-[#9A7234]/50"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guest Scale Toggle Chips */}
          <div>
            <span className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C534C]">
              GUEST SCALE
            </span>
            <div
              role="group"
              aria-label="Guest scale"
              className="flex flex-wrap gap-2 sm:grid sm:grid-cols-3"
            >
              {GUEST_SCALES.map((scale) => {
                const isActive = guestScale === scale;
                return (
                  <button
                    key={scale}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setGuestScale(scale)}
                    className={`min-w-[118px] flex-1 cursor-pointer whitespace-nowrap rounded-[4px] border px-3 py-2 text-center text-[11px] transition-colors ${
                      isActive
                        ? "border-[#8F2D1E] bg-[#9A7234]/15 font-semibold text-[#8F2D1E]"
                        : "border-[#9A7234]/20 bg-[#F7F1E5] font-medium text-[#211B18] hover:border-[#9A7234]/50"
                    }`}
                  >
                    {scale}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mandapam & Date */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-venue"
                className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C534C]"
              >
                MANDAPAM / VENUE
              </label>
              <input
                id="brief-venue"
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g., Vellore Kalyana Mandapam"
                className="w-full rounded-[4px] border border-[#9A7234]/20 bg-[#F7F1E5] px-3.5 py-2.5 text-sm text-[#211B18] placeholder:text-[#5C534C]/55 focus:border-[#8F2D1E] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brief-date"
                className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C534C]"
              >
                EVENT DATE
              </label>
              <input
                id="brief-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-[4px] border border-[#9A7234]/20 bg-[#F7F1E5] px-3.5 py-2.5 text-sm text-[#211B18] focus:border-[#8F2D1E] focus:outline-none"
              />
            </div>
          </div>

          {/* Live Brief Summary Box */}
          <div className="rounded-[4px] border border-[#9A7234]/20 bg-[#F7F1E5] p-3.5">
            <p className="text-[10px] font-semibold tracking-widest uppercase text-[#9A7234]">
              YOUR BRIEF SUMMARY:
            </p>
            <p className="mt-1 font-serif text-sm font-medium text-[#211B18]">
              {summaryHeadline}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#5C534C]">
              {inclusions.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-1">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#9A7234]/70">
                      &middot;
                    </span>
                  )}
                  <Check
                    className="h-3 w-3 text-[#234232]"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </p>
          </div>

          {/* Primary WhatsApp CTA */}
          <div>
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#8F2D1E] px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase text-[#F7F1E5] transition-colors hover:bg-[#762417]"
            >
              <span>GENERATE BRIEF &amp; CHAT ON WHATSAPP &rarr;</span>
            </button>
            <p className="mt-2 text-center text-[11px] text-[#5C534C]/80">
              &#10003; Instantly pre-fills consultation details for our team on
              WhatsApp
            </p>

            {lastWhatsappUrl && (
              <p
                role="status"
                className="mt-2.5 text-center text-xs text-[#234232]"
              >
                WhatsApp brief ready &mdash;{" "}
                <a
                  href={lastWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline underline-offset-4 hover:text-[#8F2D1E]"
                >
                  open chat if it didn&apos;t launch automatically
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
