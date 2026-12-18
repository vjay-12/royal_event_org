"use client";

import { CONTACT_DETAILS } from "@/data/showcaseData";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";
import { triggerPlanEventModal } from "@/components/Navbar";

const EXPLORE_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Events", href: "#events" },
  { label: "Studio", href: "#studio" },
  { label: "Packages", href: "#packages" },
];

export default function TicketFooter() {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-[#14100E] pt-20 pb-10 text-[#F5EFE8]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top Half: Headline CTA + 3 Columns */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TimestampEyebrow time="02:00" label="Last call" tone="dark" />
            <h2 className="mt-4 font-sans text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-[#F5EFE8] sm:text-5xl">
              Have a celebration in mind? <br className="hidden sm:block" />
              Let us plan it.
            </h2>
            <div className="mt-7">
              <SplitArrowButton
                onClick={triggerPlanEventModal}
                label="Plan your event"
                variant="accent"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1: Explore */}
            <div>
              <div className="text-xs font-medium text-[#B5ACA4]">Explore</div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5EFE8]/90">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#D94A1E]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Say hello */}
            <div>
              <div className="text-xs font-medium text-[#B5ACA4]">
                Say hello
              </div>
              <div className="mt-4 space-y-2.5 text-sm text-[#F5EFE8]/90">
                <div>
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="break-all transition-colors hover:text-[#D94A1E]"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </div>
                <div>
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="transition-colors hover:text-[#D94A1E]"
                  >
                    {CONTACT_DETAILS.phone}
                  </a>
                </div>
                <div className="text-[#B5ACA4]">{CONTACT_DETAILS.address}</div>
              </div>
            </div>

            {/* Column 3: Follow */}
            <div>
              <div className="text-xs font-medium text-[#B5ACA4]">Follow</div>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F5EFE8]/90">
                <li>
                  <a
                    href={CONTACT_DETAILS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D94A1E]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D94A1E]"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_DETAILS.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D94A1E]"
                  >
                    Google Business
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Half: Signature Cream Perforated Ticket Card */}
        <div className="relative mt-16 overflow-hidden rounded-2xl bg-[#F5EFE8] text-[#14100E]">
          {/* Outer Side Edge Semicircle Cuts */}
          <span
            aria-hidden="true"
            className="absolute top-1/2 -left-4 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-[#14100E]"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -right-4 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-[#14100E]"
          />

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Stub: Oversized Italic Serif Wordmark */}
            <div className="flex items-center px-8 py-10 sm:px-14 sm:py-14 md:col-span-8">
              <span className="font-serif text-[3.75rem] leading-none font-normal italic tracking-[-0.03em] text-[#14100E] sm:text-[6.25rem] lg:text-[7.5rem]">
                Royal Event
              </span>
            </div>

            {/* Right Stub: Dashed Divider + Semicircular Punches + Admit One / 06:00 */}
            <div className="relative flex flex-col justify-between border-t-2 border-dashed border-[#14100E]/20 px-8 py-8 sm:px-10 sm:py-10 md:col-span-4 md:border-t-0 md:border-l-2">
              <span
                aria-hidden="true"
                className="hidden md:block absolute -top-3.5 -left-3.5 h-7 w-7 rounded-full bg-[#14100E]"
              />
              <span
                aria-hidden="true"
                className="hidden md:block absolute -bottom-3.5 -left-3.5 h-7 w-7 rounded-full bg-[#14100E]"
              />

              <div className="text-xs font-medium text-[#5C534C]">
                Admit one
              </div>

              <div className="my-5 font-sans text-4xl font-semibold tracking-[-0.03em] text-[#14100E] tabular-nums sm:text-5xl">
                06:00
              </div>

              <div className="text-xs text-[#5C534C]">
                Muhurtham Pass, {CONTACT_DETAILS.address}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#B5ACA4]/70">
          <span>
            &copy; 2026 Royal Event Organizer &middot; All rights reserved.
          </span>
          <span>Vellore, Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
