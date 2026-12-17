"use client";

import ReoLogo from "@/components/ReoLogo";
import { CONTACT_DETAILS } from "@/data/showcaseData";
import {
  SplitArrowButton,
  TimestampEyebrow,
} from "@/components/EditorialPrimitives";

const EXPLORE_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Process", href: "#process" },
  { label: "Kind Words", href: "#stories" },
  { label: "Packages", href: "#package" },
  { label: "Consultation", href: "#contact" },
];

export default function TicketFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#1D1714] pt-20 pb-10 text-[#F7F1E5]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top Half: Headline CTA + 3 Ledger Columns */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TimestampEyebrow time="23:30" label="Last call" tone="dark" />
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-[#F7F1E5] sm:text-5xl">
              Have a celebration in mind?{" "}
              <em className="italic text-[#CFA65B]">Let us plan it.</em>
            </h2>
            <div className="mt-7">
              <SplitArrowButton
                href="#contact"
                label="Plan Your Event"
                variant="sindoor"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1: Explore */}
            <div>
              <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#CFA65B]/80">
                Explore
              </div>
              <ul className="mt-4 space-y-2.5 text-sm font-light text-[#EDE3D2]/85">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#CFA65B]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Say Hello */}
            <div>
              <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#CFA65B]/80">
                Say hello
              </div>
              <div className="mt-4 space-y-2.5 text-sm font-light text-[#EDE3D2]/85">
                <div>
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="transition-colors hover:text-[#CFA65B]"
                  >
                    {CONTACT_DETAILS.phone}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="break-all transition-colors hover:text-[#CFA65B]"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                </div>
                <div className="text-[#EDE3D2]/70">
                  {CONTACT_DETAILS.address}
                </div>
              </div>
            </div>

            {/* Column 3: Follow */}
            <div>
              <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#CFA65B]/80">
                Follow
              </div>
              <ul className="mt-4 space-y-2.5 text-sm font-light text-[#EDE3D2]/85">
                <li>
                  <a
                    href={CONTACT_DETAILS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#CFA65B]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#CFA65B]"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_DETAILS.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#CFA65B]"
                  >
                    Google Business
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Half: Perforated Chettinad Silk "Muhurtham Pass" Ticket Banner */}
        <div className="relative mt-16 overflow-hidden rounded-[8px] bg-[#F7F1E5] text-[#211B18]">
          {/* Outer Die-Cut Side Semicircles */}
          <span
            aria-hidden="true"
            className="absolute top-1/2 -left-4 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-[#1D1714]"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -right-4 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-[#1D1714]"
          />

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Wordmark Zone */}
            <div className="flex flex-col justify-between px-8 py-8 sm:px-12 sm:py-10 md:col-span-8">
              <div className="flex items-center justify-between gap-4">
                <ReoLogo variant="light" className="h-7 w-auto" />
                <span className="font-tamil text-xs font-medium text-[#8F2D1E]">
                  உங்கள் திருமணம்... எங்கள் பொறுப்பு!
                </span>
              </div>

              <div className="mt-6 font-serif text-5xl leading-[0.95] font-normal italic tracking-[-0.03em] text-[#211B18] sm:text-7xl lg:text-[6.25rem]">
                Royal Event
              </div>
            </div>

            {/* Right Perforated Ticket Stub */}
            <div className="relative flex flex-col justify-between border-t-2 border-dashed border-[#1D1714]/25 px-8 py-7 sm:px-10 sm:py-10 md:col-span-4 md:border-t-0 md:border-l-2">
              {/* Top & Bottom Seam Punches */}
              <span
                aria-hidden="true"
                className="hidden md:block absolute -top-3.5 -left-3.5 h-7 w-7 rounded-full bg-[#1D1714]"
              />
              <span
                aria-hidden="true"
                className="hidden md:block absolute -bottom-3.5 -left-3.5 h-7 w-7 rounded-full bg-[#1D1714]"
              />

              <div className="text-xs font-medium tracking-[0.14em] uppercase text-[#665B52]">
                Admit one
              </div>

              <div className="my-4 font-sans text-4xl font-light tracking-[-0.02em] text-[#211B18] tabular-nums sm:text-5xl">
                06:00
              </div>

              <div className="text-xs leading-relaxed text-[#665B52]">
                Muhurtham Pass &middot; {CONTACT_DETAILS.address}
              </div>
            </div>
          </div>
        </div>

        {/* Legal / Copyright Micro Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[11px] font-light text-[#EDE3D2]/55">
          <span>
            &copy; 2026 Royal Event Organizer &middot; Vellore, Tamil Nadu
          </span>
          <span>One Team &middot; One Budget &middot; No Stress</span>
        </div>
      </div>
    </footer>
  );
}
