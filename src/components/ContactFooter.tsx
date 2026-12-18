"use client";

import ConsultationBriefModal from "@/components/ConsultationBriefModal";
import TicketFooter from "@/components/TicketFooter";
import WhatsAppQuickChat from "@/components/WhatsAppQuickChat";

export default function ContactFooter() {
  return (
    <>
      <TicketFooter />
      <ConsultationBriefModal />
      <WhatsAppQuickChat />
    </>
  );
}
