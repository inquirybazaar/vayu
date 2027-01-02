"use client";

import { Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingContactButtons() {
  return (
    <div className=" fixed bottom-5 right-4 z-[70] flex flex-col gap-3 sm:bottom-6 sm:right-6 hidden md:block">
      <a
        href="tel:+919582911766"
        aria-label="Call EutAir"
        title="Call us"
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_8px_24px_rgba(10,99,201,.35)] transition hover:-translate-y-1 hover:bg-[#078bef] sm:h-14 sm:w-14"
      >
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" />
      </a>

      <a
        href="https://wa.me/919582911766"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with EutAir on WhatsApp"
        title="WhatsApp us"
        className="group flex mt-2 h-12 w-12 items-center justify-center rounded-full bg-[#0e8138] text-white shadow-[0_8px_24px_rgba(37,211,102,.35)] transition hover:-translate-y-1 hover:bg-[#20bd5a] sm:h-14 sm:w-14"
      >
        <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
      </a>
    </div>
  );
}
