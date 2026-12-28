"use client";

import Contact from "@/components/Contact";
import InstagramGlyph from "@/components/InstagramGlyph";
import ReoLogo from "@/components/ReoLogo";
import StudioLocationMap from "@/components/StudioLocationMap";
import TestimonialsMarquee from "@/components/TestimonialsMarquee";
import WhatsAppQuickChat from "@/components/WhatsAppQuickChat";
import { CONTACT_DETAILS } from "@/data/showcaseData";

export default function ContactFooter() {
  return (
    <>
      {/* 07A. Animated 5-Card Horizontal Scrolling Family Stories */}
      <TestimonialsMarquee />

      {/* 07B. Interactive Celebration Brief & Studio Map */}
      <footer className="bg-[#F7F1E5] text-[#211B18]">
        <Contact />
        <StudioLocationMap />

        {/* Aged Teakwood Bottom Brand / Copyright / Social Footer */}
        <div className="border-t border-brass-dark/30 bg-teak py-10 text-silk">
          <div className="mx-auto flex w-full max-w-[1560px] flex-col items-center gap-4 px-5 text-center sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
            <a
              href="#home"
              aria-label="Back to top — Royal Event Organizer"
              className="transition-opacity hover:opacity-85"
            >
              <ReoLogo variant="dark" className="h-11 w-auto sm:h-12" />
            </a>

            <div className="font-serif text-base tracking-[0.04em] text-[#CFA65B] sm:text-lg">
              Royal Event Organizer &bull; Vellore, Tamil Nadu
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-silk/70">
              <span>One Team &bull; One Budget &bull; No Stress</span>
              <span aria-hidden="true">&bull;</span>
              <span className="font-tamil text-brass-dark">
                உங்கள் திருமணம்... எங்கள் பொறுப்பு!
              </span>
              <span aria-hidden="true">&bull;</span>
              <a
                href={CONTACT_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-silk/85 transition-colors hover:text-brass-dark"
              >
                <InstagramGlyph className="h-3.5 w-3.5 text-brass-dark" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Direct WhatsApp Quick-Chat Widget */}
      <WhatsAppQuickChat />
    </>
  );
}
