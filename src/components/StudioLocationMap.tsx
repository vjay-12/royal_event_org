"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import { CONTACT_DETAILS } from "@/data/showcaseData";

export default function StudioLocationMap() {
  return (
    <div className="bg-[#F7F1E5] pb-16 text-[#1A120B] lg:pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-t border-[#9A7234]/20 pt-12 lg:pt-14">
          {/* Header above map */}
          <div className="mb-6">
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

          {/* Medium-sized interactive Google Maps embed card */}
          <div className="relative h-[360px] w-full overflow-hidden rounded-xl border border-[#1A120B]/15 bg-[#EDE3D2] shadow-sm md:h-[420px]">
            <iframe
              title="Royal Events organizer (REO) Vellore Studio Location"
              src={CONTACT_DETAILS.googleMapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Corner badge to open Google Maps Business Profile directly */}
            <a
              href={CONTACT_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-[4px] border border-[#CFA65B]/50 bg-[#1A120B]/92 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#F7F1E5] shadow-sm backdrop-blur-sm transition-colors hover:border-[#8F2D1E] hover:bg-[#8F2D1E]"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#CFA65B]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
