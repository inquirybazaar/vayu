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
  { label: "About Us", href: "/about-us" },
    { label: "Products", href: "/products" },
      { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact-us" },

];

const galleryImages = [
  "/VAYU about.webp",


];

const socialLinks = [
  { label: "LinkedIn", mark: "in", href: "https://www.linkedin.com/company/eutairequipments/" },
  { label: "Facebook", mark: "f", href: "https://www.facebook.com/eutairequipmentsllp" },
  { label: "WhatsApp", mark: "W", href: "https://wa.me/919582911766" },
  { label: "Instagram", mark: "◎", href: "https://www.instagram.com/eutairequipments" },
  { label: "YouTube", mark: "▶", href: "https://www.youtube.com/@eutairequipments1359" },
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
      <p className="mb-1 font-extrabold text-white">Branch Office</p>
      <p>Xu1, Greater Noida, Ghaziabad, Uttar Pradesh 201308</p>
    </div>

    <div>
      <p className="mb-1 font-extrabold text-white">Head Office</p>
      <p>
      T-3, Third Floor, Ansal Utility Tower, A2 Block, Paschim Vihar,
New Delhi, Delhi - 110063
      </p>
    </div>
  </div>
</div>

          <div className="flex items-center gap-4 border-b border-white/15 py-8 lg:border-b-0 lg:border-r lg:px-8">
            <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-xl bg-[#252c39] text-[#75caff]">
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
           
              <div className=" rounded-2xl p-0">
              <img src="/logo (14).png" alt="" className="w-[300px]" />
              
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
                    target="_blank"
                    rel="noopener noreferrer"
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
              {quickLinks.slice(1, 6).map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-extrabold">GALLERY POSTS</h3>
            <div className="grid max-w-[300px] grid-cols-1 gap-2.5">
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
                  <p>sales@eutair.com</p>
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
      href="/contact"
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
