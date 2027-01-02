
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  Contact,
  Package,
  Phone,
  X,
  ChevronUp,
} from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";


const categories = [
  { name: "Fixed Speed Screw Compressors", slug: "fixed-speed-screw-compressors" },
  { name: "Variable Speed Screw Compressors", slug: "variable-speed-screw-compressors" },
  { name: "Oil Free Screw Compressors", slug: "oil-free-screw-compressors" },
  { name: "Reciprocating Air Compressors", slug: "reciprocating-air-compressors" },
  { name: "Portable Air Compressors", slug: "portable-air-compressors" },
  { name: "Air Dryers", slug: "air-dryers" },
  { name: "Air Receivers", slug: "air-receivers" },
  { name: "Air Filters", slug: "air-filters" },
];

export default function MobileStickyNav({
  categoryBasePath = "/products",
  onCategorySelect,
}) {
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = productsOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [productsOpen]);

  const closePopup = () => setProductsOpen(false);

  return (
    <>
      {/* CATEGORY POPUP */}
      {productsOpen && (
        <div className="fixed inset-0 z-[9998] md:hidden">
          <button
            aria-label="Close categories"
            onClick={closePopup}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          <div className="absolute inset-x-0 bottom-[72px] max-h-[75dvh] overflow-y-auto rounded-t-[22px] bg-white px-4 pb-6 pt-4 shadow-[0_-10px_40px_rgba(0,0,0,0.12)]">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0b2a55]">
                Our Products
              </h3>

              <div className="flex items-center gap-2">
                <Link
                  href="/gallery"
                  onClick={closePopup}
                  className="rounded-full bg-[#eaf4fb] px-3 py-1.5 text-xs font-bold text-[#0b63e5]"
                >
                  Gallery
                </Link>
                <button
                  onClick={closePopup}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700"
                  aria-label="Close popup"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`${categoryBasePath}/${category.slug}`}
                  onClick={() => {
                    onCategorySelect?.(category);
                    closePopup();
                  }}
                  className="group flex min-w-0 items-start"
                >
                  <span className="text-[12px] font-medium leading-[1.5] text-[#283b57] transition-colors group-active:text-[#f54a00]">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STICKY BOTTOM NAV */}
      <div className="fixed bottom-0 left-0 right-0 z-[9999] border-t border-slate-200 bg-white shadow-[0_-5px_20px_rgba(0,0,0,0.08)] md:hidden">
        <div className="mx-auto grid h-[70px] max-w-xl grid-cols-5 items-center px-1 py-2 pb-[env(safe-area-inset-bottom)]">

          {/* HOME */}
          <Link
            href="/"
            className="flex h-full flex-col items-center justify-center gap-1 text-[#0b2a55]"
          >
            <Home size={18} strokeWidth={2.3} />
            <span className="text-[11px] font-semibold">Home</span>
          </Link>

          {/* ABOUT */}
          <Link
            href="/about-us"
            className="flex h-full flex-col items-center justify-center gap-1 text-[#0b2a55]"
          >
            <Contact size={18} strokeWidth={2.3} />
            <span className="text-[11px] font-semibold">About Us</span>
          </Link>

          {/* PRODUCTS */}
          <button
            onClick={() => setProductsOpen(!productsOpen)}
            aria-expanded={productsOpen}
            className="relative flex h-full flex-col items-center justify-center gap-1 text-[#0b2a55]"
          >
            <span
              className={`absolute -top-[25px] flex h-[43px] w-[43px] items-center justify-center rounded-full border-[3px] border-white bg-[#f54a00] text-white shadow-md transition-transform ${
                productsOpen ? "rotate-45" : ""
              }`}
            >
              {productsOpen ? (
                <X size={21} strokeWidth={2.8} />
              ) : (
                <Package size={21} strokeWidth={2.8} />
              )}
            </span>

            <span className="mt-5 text-[11px] font-bold">Products</span>
          </button>

          {/* CALL */}
          <a
            href="tel:+919582911766"
            onClick={() => handleCallClick({ source: "VAYU Mobile Navbar" })}
            className="flex h-full flex-col items-center justify-center gap-1 text-[#0b2a55]"
          >
            <Phone size={18} strokeWidth={2.3} />
            <span className="text-[11px] font-semibold">Call Now</span>
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/919582911766"
            onClick={() =>
              handleWhatsappClick({ source: "VAYU Mobile Navbar" })
            }
            className="flex h-full flex-col items-center justify-center gap-1 text-[#0b2a55]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] text-[#20b15a]" />
            <span className="text-[11px] font-semibold">WhatsApp</span>
          </a>
        </div>
      </div>

      {/* SCROLL TO TOP */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className="fixed bottom-[137px] right-3 z-[9997] flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0b2a55] shadow-md md:hidden"
      >
        <ChevronUp size={21} />
      </button>
    </>
  );
}
