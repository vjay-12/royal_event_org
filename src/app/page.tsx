import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatementBand from "@/components/StatementBand";
import WhatWePlanAccordion from "@/components/WhatWePlanAccordion";
import SelectedCelebrations from "@/components/SelectedCelebrations";
import ProcessTimeline from "@/components/ProcessTimeline";
import KindWordsCarousel from "@/components/KindWordsCarousel";
import PackagesSection from "@/components/PackagesSection";
import FaqAccordion from "@/components/FaqAccordion";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[#14100E] text-[#F5EFE8]">
      <Navbar />
      <main>
        <Hero />
        <StatementBand />
        <WhatWePlanAccordion />
        <SelectedCelebrations />
        <ProcessTimeline />
        <KindWordsCarousel />
        <PackagesSection />
        <FaqAccordion />
      </main>
      <ContactFooter />
    </div>
  );
}
