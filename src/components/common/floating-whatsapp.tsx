"use client";

import Link from "next/link";
import { Share2 } from "lucide-react";
import { getGeneralEnquiryUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const url = getGeneralEnquiryUrl();
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-fresh text-warm-white font-bold shadow-xl hover:bg-brand-forest transition-colors focus:outline-none focus:ring-2 focus:ring-brand-fresh focus:ring-offset-2"
      aria-label="WhatsApp us"
    >
      <Share2 className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
