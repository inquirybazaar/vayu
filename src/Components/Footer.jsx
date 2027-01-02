"use client";

import React from "react";
import Link from "next/link";
import WhatsAppIcon from "./WhatsAppIcon";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/contact-us" },
];

const productLinks = [
  { label: "Fixed-Speed Screw Compressors", href: "/products/fixed-speed-compressors" },
  { label: "Variable-Speed Screw Compressors", href: "/products/variable-speed-compressors" },
  { label: "Refrigerated Air Dryers", href: "/products/air-dryer" },
  { label: "Air Receivers", href: "/products/air-receivers" },
  { label: "Downstream Line Filters", href: "/products/line-filter" },
];

const galleryImages = [
  "/gallery/01.webp",
  "/gallery/02.webp",
  "/gallery/03.webp",
  "/gallery/04 (1).webp",
  "/gallery/05.webp",
  "/gallery/06.webp",
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/eutairequipments/",
    bg: "#0a66c2",
    icon: (
      <path
        fill="#fff"
        d="M5 9h3v10H5zM6.5 4.5a1.8 1.8 0 110 3.6 1.8 1.8 0 010-3.6zM10 9h2.9v1.4c.5-.9 1.6-1.6 3-1.6 2.3 0 3.1 1.5 3.1 3.9V19h-3v-5.6c0-1.2-.2-2.1-1.4-2.1-1.3 0-1.6 1-1.6 2.2V19h-3z"
      />
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/eutairequipmentsllp",
    bg: "#1155d4",
    icon: (
      <path
        fill="#fff"
        d="M13.2 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.6V13h2.6v8z"
      />
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919582911766",
    bg: "#05b31c",
    icon: (
      <>
        <path
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          d="M4 20l1.2-4A8.2 8.2 0 1112 20.2a8 8 0 01-4-1z"
        />
        <path
          fill="#fff"
          d="M9 7.8c.3-.2.8-.3 1 .2l.8 1.9-.7 1c.7 1.4 1.7 2.4 3.2 3l.8-.9 1.9.9c0 1-.6 1.9-1.8 2-2.6.2-6.2-3.3-6.2-6 0-.9.4-1.7 1-2.1z"
        />
      </>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/eutairequipments",
    bg: "linear-gradient(45deg,#fdb515,#e1306c 50%,#6a34c9)",
    icon: (
      <g fill="none" stroke="#fff" strokeWidth="1.8">
        <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M16.3 7.7h.01" strokeLinecap="round" />
      </g>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@eutairequipments1359",
    bg: "#e0182d",
    icon: (
      <>
        <rect x="3.5" y="6.5" width="17" height="11" rx="3.5" fill="#fff" />
        <path fill="#e0182d" d="M10 9.3l5 2.7-5 2.7z" />
      </>
    ),
  },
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

      <div className="relative mx-auto max-w-[1340px] px-6 sm:px-8 lg:px-10">
        <div className="grid border-b border-white/15 lg:grid-cols-[1.35fr_1fr_1fr]">
    <div className="flex items-center gap-4 border-b border-white/15 py-4 lg:border-b-0 lg:border-r lg:pr-8">
  <div className="flex h-[55px] w-[55px] shrink-0 items-center justify-center self-center rounded-xl bg-[#252c39] text-[#75caff]">
    <MapPin size={28} fill="currentColor" strokeWidth={1.5} />
  </div>

  <div className="space-y-3 text-sm leading-5 text-[#b9c2cd]">
    <div>
      <p className="mb-1 font-extrabold text-white">Head Office</p>
      <p>
      T-3, Third Floor, Ansal Utility Tower, A2 Block, Paschim Vihar,
New Delhi, Delhi - 110063
      </p>
    </div>

     <div>
      <p className="mb-1 font-extrabold text-white">Branch Office</p>
      <p>Xu1, Greater Noida, Ghaziabad, Uttar Pradesh 201308</p>
    </div>
  </div>
</div>

          <div className="flex items-center gap-4 border-b border-white/15 py-8 lg:border-b-0 lg:border-r lg:px-8">
            <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-xl bg-[#252c39] text-[#75caff]">
              <WhatsAppIcon className="h-8 w-8 text-green-400" />
            </div>
            <div className="space-y-2 text-base font-semibold leading-6 text-[#b9c2cd]">
             
              <a className="block transition hover:text-[#8bd5ff]" href="https://wa.me/919582911766">
                +91 95829 11766
              </a>
              <span className="block text-xs font-medium text-[#7f8b99]">
                WhatsApp
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 py-8 lg:pl-8">
            <div className="flex items-center gap-3">
           
              <div className=" rounded-2xl p-0">
                <a href="/">
              <img src="/logofooter-removebg-preview.png" alt="" className="w-[250px]" /> </a>
              
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-extrabold tracking-wide">FOLLOW US</h3>
              <div className="flex gap-2">
                {socialLinks.map(({ label, icon, href, bg }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ background: bg }}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full shadow-md transition hover:-translate-y-1"
                  >
                    <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]" aria-hidden="true">
                      {icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 border-b border-white/15 py-10 md:grid-cols-2 lg:grid-cols-[0.75fr_1.1fr_1.55fr_1.65fr] lg:gap-8">
          <div>
            <h3 className="mb-5 text-base font-extrabold">QUICK LINKS</h3>
            <ul className="space-y-2">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-extrabold">OUR PRODUCTS</h3>
            <ul className="space-y-2">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-extrabold">GALLERY POSTS</h3>
            <div className="grid max-w-[300px] grid-cols-3 gap-2.5">
              {galleryImages.map((src, index) => (
                <div key={src} className=" overflow-hidden bg-[#252c39]">
                  <img
                    src={src}
                    alt={`Eutair Equipments gallery ${index + 1}`}
                    className=" object-cover transition duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-white/15 lg:border-l lg:pl-8">
            <h3 className="mb-5 text-xl font-extrabold">CONTACT OUR TEAM</h3>
            <div className="space-y-4 text-sm text-[#aeb8c5] mb-4">
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-[#75caff]" />
                <div>
                  <p className="mb-1 font-semibold text-white">Email ID</p>
                  <a href="mailto:support@eutair.com" className="transition hover:text-[#8bd5ff]">
                    support@eutair.com
                  </a>
                </div>
              </div>
              
            </div>
         
            <img src="/Vayu logo [ Colored ].png" alt="" className="w-[200px]" />
          </div>
        </div>

        {/* LET'S TALK */}
<div className=" flex-col items-center justify-between gap-8 border-b border-white/15 py-3 lg:flex-row">

  <div className="flex items-center justify-center gap-3 sm:gap-5">
    <ArrowUpRight
      aria-hidden="true"
      className="h-12 w-12 shrink-0 text-[#F54A00] sm:h-20 sm:w-20"
      strokeWidth={4.5}
    />

    <Link
      href="/contact-us"
      className="text-4xl font-black tracking-[-0.055em] text-white transition-colors hover:text-[#8bd5ff] sm:text-6xl"
    >
      LET’S TALK!
    </Link>

    <ArrowUpRight
      aria-hidden="true"
      className="h-12 w-12 shrink-0 -scale-x-100 text-[#F54A00] sm:h-20 sm:w-20"
      strokeWidth={4.5}
    />
  </div>

 
</div>

{/* WEBSITE CREDIT */}
<div className="flex flex-col items-center justify-between gap-2 py-5 text-center sm:flex-row">
  <p className="text-xs text-[#7f8b99]">
   Copyright © 2026 All Rights Reserved Eutair Equipments LLP
  </p>

  <p className="text-sm text-[#aeb8c5]">
    Website Designed By{" "}
    <Link
      href="https://inquirybazaar.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-white transition hover:text-[#75caff]"
    >
      Inquiry Bazaar Pvt. Ltd.
    </Link>
    {" "}
    <Link
      href="https://inquirybazaar.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[#75caff] underline underline-offset-4 hover:text-white"
    >
      B2B Marketplace
    </Link>
  </p>
</div>
      </div>
    </footer>
  );
}
