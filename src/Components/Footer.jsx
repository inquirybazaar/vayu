"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Fixed-Speed Compressors", href: "/products/fixed-speed-compressors" },
  { label: "Variable-Speed Compressors", href: "/products/variable-speed-compressors" },
  { label: "Air Dryers", href: "/products/air-dryers" },
  { label: "Filters", href: "/products/filters" },
  { label: "Air Receivers", href: "/products/air-receivers" },
  { label: "Contact", href: "/contact" },
];

const galleryImages = [
  "/images/gallery/gallery-1.webp",
  "/images/gallery/gallery-2.webp",
  "/images/gallery/gallery-3.webp",
  "/images/gallery/gallery-4.webp",
  "/images/gallery/gallery-5.webp",
  "/images/gallery/gallery-6.webp",
];

const socialLinks = [
  { label: "LinkedIn", mark: "in", href: "#" },
  { label: "X", mark: "𝕏", href: "#" },
  { label: "Instagram", mark: "◎", href: "#" },
  { label: "Facebook", mark: "f", href: "#" },
];

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1 text-[15px] leading-7 text-[#aeb8c5] transition-colors hover:text-[#8bd5ff]"
    >
      {children}
      <ArrowUpRight
        size={13}
        className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#10141f] text-white">
      <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-[#56b9ec]/[0.07] blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-14">
        <div className="grid border-b border-white/15 lg:grid-cols-[1.35fr_1fr_1fr]">
          <div className="flex items-center gap-4 border-b border-white/15 py-8 lg:border-b-0 lg:border-r lg:pr-8">
            <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-xl bg-[#252c39] text-[#75caff]">
              <MapPin size={31} fill="currentColor" strokeWidth={1.5} />
            </div>
            <div className="space-y-2 text-sm font-semibold leading-6 text-[#b9c2cd] sm:text-base">
              <p>
                T-3, Third Floor, Ansal Utility Tower,
                <br />
                A-2 Block, Paschim Vihar, New Delhi 110063
              </p>
              <p className="text-xs font-medium text-[#7f8b99]">
                Registered Office: 37C, 2nd Floor, Gate No. 3,
                <br className="hidden sm:block" />
                Opp. IDBI Bank, Chaudhary Balbir Singh Marg,
                <br className="hidden sm:block" />
                A3 Block, Paschim Vihar, New Delhi 110063
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-white/15 py-8 lg:border-b-0 lg:border-r lg:px-8">
            <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-xl bg-[#252c39] text-[#75caff]">
              <Phone size={30} fill="currentColor" strokeWidth={1.5} />
            </div>
            <div className="space-y-2 text-base font-semibold leading-6 text-[#b9c2cd]">
              <a className="block transition hover:text-[#8bd5ff]" href="tel:+919717159766">
                +91 97171 59766
              </a>
              <a className="block transition hover:text-[#8bd5ff]" href="https://wa.me/919582911766">
                +91 95829 11766
              </a>
              <span className="block text-xs font-medium text-[#7f8b99]">
                Phone & WhatsApp
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 py-8 lg:pl-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center text-[#75caff]">
                <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
                  <path d="M7 39V13L17 7V39M17 39V19L27 13V39M27 39V24L40 17V39" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="text-xl font-extrabold tracking-tight sm:text-2xl">Eutair</p>
                <p className="-mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b98a7]">
                  Equipments LLP
                </p>
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-extrabold tracking-wide">FOLLOW US</h3>
              <div className="flex gap-2">
                {socialLinks.map(({ label, mark, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center bg-[#252c39] text-sm font-extrabold text-white transition hover:bg-[#75caff] hover:text-[#10141f]"
                  >
                    {mark}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 border-b border-white/15 py-10 md:grid-cols-2 lg:grid-cols-[0.75fr_1.1fr_1.55fr_1.65fr] lg:gap-8">
          <div>
            <h3 className="mb-5 text-base font-extrabold">QUICK LINKS</h3>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-extrabold">OUR PRODUCTS</h3>
            <ul className="space-y-3">
              {quickLinks.slice(1, 6).map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-extrabold">GALLERY POSTS</h3>
            <div className="grid max-w-[270px] grid-cols-3 gap-2.5">
              {galleryImages.map((src, index) => (
                <div key={src} className="aspect-square overflow-hidden bg-[#252c39]">
                  <img
                    src={src}
                    alt={`Eutair Equipments gallery ${index + 1}`}
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-white/15 lg:border-l lg:pl-8">
            <h3 className="mb-5 text-xl font-extrabold">CONTACT OUR TEAM</h3>
            <div className="space-y-4 text-sm text-[#aeb8c5]">
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-[#75caff]" />
                <div>
                  <p className="mb-1 font-semibold text-white">Sales email</p>
                  <p>[add sales email]</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle size={18} className="mt-0.5 shrink-0 text-[#75caff]" />
                <div>
                  <p className="mb-1 font-semibold text-white">Support email</p>
                  <p>[add support email]</p>
                </div>
              </div>
            </div>
            <p className="mt-9 text-sm font-semibold leading-6 text-[#aeb8c5]">
              Copyright © {new Date().getFullYear()} All Rights Reserved Eutair Equipments LLP
            </p>
          </div>
        </div>

        <div className="flex  items-center justify-center gap-5 py-12 sm:gap-8">
          <ArrowUpRight
            aria-hidden="true"
            className="h-16 w-16 shrink-0 text-[#75caff] sm:h-24 sm:w-24"
            strokeWidth={4.5}
          />
          <Link
            href="/contact"
            className="text-center text-4xl font-black tracking-[-0.055em] text-white transition-colors hover:text-[#8bd5ff] sm:text-6xl lg:text-6xl"
          >
            LET’S TALK!
          </Link>
          <ArrowUpRight
            aria-hidden="true"
            className="h-16 w-16 shrink-0 -scale-x-100 text-[#75caff] sm:h-24 sm:w-24"
            strokeWidth={4.5}
          />
        </div>
      </div>
    </footer>
  );
}
