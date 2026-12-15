"use client";

import { useEffect, useState } from "react";
import { waLink, WA } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Persistent WhatsApp button, bottom-right on every screen.
 * Sits above the grain overlay (z 9999) but below the custom cursor (z 999998),
 * so the cursor still draws on top of it.
 */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Let the hero animation land first so the button doesn't fight it.
    const t = setTimeout(() => setShow(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={waLink(WA.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AVG Traders on WhatsApp"
      className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[10000] inline-flex items-center gap-2.5
        rounded-full bg-[#25D366] text-white font-poppins font-semibold text-sm
        shadow-lg shadow-soil/25 ring-1 ring-black/5
        px-4 py-3.5 sm:px-5
        transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
        hover:bg-[#1EBE5A] hover:shadow-xl hover:-translate-y-0.5
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Get a Quote</span>
    </a>
  );
}
