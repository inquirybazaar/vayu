"use client";
import { useState } from "react";
import { Building2, MapPin, Phone, Mail, ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import Popup from "./Popup";

const NAV = [
  { label: "About Us", href: "/about-us" },
  {
    label: "Our Products",
    href: "/products",
    items: [
      {
        label: "Fixed-Speed Screw Compressors",
        href: "/products/gg",
      },
   
    ],
  },
  { label: "Blogs", href: "/blogs" },
  {
    label: "Our Services",
    href: "/services",
  },
  { label: "Contact Us", href: "/contact-us" },
];

const CONTACTS = [
  { Icon: Building2, text: "GSTIN: 07AAGFE0760MZZB", show: "hidden xl:flex" },
  { Icon: MapPin, text: "Paschim Vihar, New Delhi-110063", show: "hidden lg:flex" },
  { Icon: Phone, text: "+91 9717159766", href: "tel:+919717159766", show: "flex" },
  { Icon: Mail, text: "sales@eutair.com", href: "mailto:sales@eutair.com", show: "flex" },
];

// Set your social profile links here
const SOCIALS = [
  { name: "LinkedIn", href: "#", bg: "#0a66c2",
    icon: <path fill="#fff" d="M5 9h3v10H5zM6.5 4.5a1.8 1.8 0 110 3.6 1.8 1.8 0 010-3.6zM10 9h2.9v1.4c.5-.9 1.6-1.6 3-1.6 2.3 0 3.1 1.5 3.1 3.9V19h-3v-5.6c0-1.2-.2-2.1-1.4-2.1-1.3 0-1.6 1-1.6 2.2V19h-3z" /> },
  { name: "Facebook", href: "#", bg: "#1155d4",
    icon: <path fill="#fff" d="M13.2 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.3H7.6V13h2.6v8z" /> },
  { name: "WhatsApp", href: "https://wa.me/919717159766", bg: "#05b31c",
    icon: <><path fill="none" stroke="#fff" strokeWidth="1.7" d="M4 20l1.2-4A8.2 8.2 0 1112 20.200a8 8 0 01-4-1z" /><path fill="#fff" d="M9 7.8c.3-.2.8-.3 1 .2l.8 1.9-.7 1c.7 1.400 1.700 2.400 3.200 3l.8-.9 1.900.9c0 1-.6 1.900-1.800 2-2.600.2-6.200-3.300-6.200-6 0-.9.400-1.700 1-2.1z" /></> },
  { name: "Instagram", href: "#", bg: "linear-gradient(45deg,#fdb515,#e1306c 50%,#6a34c9)",
    icon: <g fill="none" stroke="#fff" strokeWidth="1.8"><rect x="4.500" y="4.500" width="15" height="15" rx="4.500" /><circle cx="12" cy="12" r="3.500" /><path d="M16.300 7.700h.01" strokeLinecap="round" /></g> },
  { name: "YouTube", href: "#", bg: "#e0182d",
    icon: <><rect x="3.500" y="6.500" width="17" height="11" rx="3.500" fill="#fff" /><path fill="#e0182d" d="M10 9.300l5 2.700-5 2.700z" /></> },
];

function Socials() {
  return SOCIALS.map((s) => (
    <a key={s.name} href={s.href} aria-label={s.name} target="_blank" rel="noreferrer"
      style={{ background: s.bg }}
      className="grid h-7 w-7 place-items-center rounded-full shadow-md transition hover:-translate-y-0.5 2xl:h-8 2xl:w-8">
      <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]">{s.icon}</svg>
    </a>
  ));
}

export default function Navbaar() {
  const [active, setActive] = useState("About Us");
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const select = (label) => { setActive(label); setOpen(false); };

  return (
    <header className="relative z-50 w-full text-[#0b2a55] [font-family:Nunito,Inter,system-ui,sans-serif]">
      {/* Top bar */}
      <div className="flex min-h-[40px] items-stretch justify-between bg-[#0c2a52] text-white lg:h-[54px]">
        <ul className="flex flex-1 items-center justify-center gap-4 px-3 text-xs sm:text-sm lg:justify-start lg:gap-0 lg:pl-10 2xl:pl-14 2xl:text-base">
          {CONTACTS.map(({ Icon, text, href, show }) => (
            <li key={text} className={`${show} items-center lg:border-l lg:border-white/70 lg:px-5 lg:first:border-0 xl:first:pl-0 2xl:px-8`}>
              <a href={href} className="flex items-center gap-2 whitespace-nowrap">
                <Icon className="h-4 w-4 lg:h-5 lg:w-5" />{text}
              </a>
            </li>
          ))}
        </ul>
        <div className="relative hidden w-[310px] shrink-0 md:block 2xl:w-[360px]">
          <div className="absolute inset-0 bg-[#078bef] [clip-path:polygon(40px_0,100%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 bg-[#e8f1fc] [clip-path:polygon(56px_0,100%_0,100%_100%,16px_100%)]" />
          <div className="relative flex h-full items-center justify-end gap-3 pr-8 2xl:pr-12"><Socials /></div>
        </div>
      </div>

      {/* Main bar */}
      <div className="relative">
        <div className="absolute left-0 top-0 h-12 w-16 bg-[#0c2a52]" />
        <nav className="relative flex  items-center justify-between gap-4 rounded-l-[32px] bg-white px-5 shadow-[0_10px_24px_-8px_rgba(20,60,120,.22)] py-4 xl:rounded-l-[42px] xl:pl-16 xl:pr-12 2xl:pl-20">
          {/* Bottom-right blue swoosh */}
          <svg aria-hidden="true" viewBox="0 0 302 176" className="pointer-events-none absolute bottom-0 right-0 hidden h-full xl:block">
            <path fill="#0a63c9" d="M40 176C170 172 245 140 302 48V130C270 165 240 176 190 176Z" />
            <path fill="#078bef" d="M130 176C220 165 270 135 302 90V135C275 165 245 176 205 176Z" />
          </svg>

          <a href="/" className="shrink-0">
            <img src="/logo (14).png" alt="EutAir, Expanding by Compression" className="w-auto lg:h-[58px]" />
          </a>
          <span className="hidden h-12 w-px bg-[#0b2a55] xl:block" />

          
<ul className="hidden flex-1 items-center justify-evenly self-stretch xl:flex">
  {NAV.map((n) => (
    <li key={n.label} className="group relative flex h-full items-center">

      <a
        href={n.href}
        onClick={() => select(n.label)}
        className="relative flex items-center gap-1 whitespace-nowrap py-2 text-[17px] font-semibold hover:text-[#0b63e5] 2xl:text-xl"
      >
        {n.label}

        {n.items && (
          <ChevronDown
            strokeWidth={3}
            className="h-4 w-4 transition group-hover:rotate-180"
          />
        )}

        {active === n.label && (
          <span className="absolute inset-x-0 -bottom-1 h-1 rounded-full bg-[#0b63e5]" />
        )}
      </a>

      {n.items && (
        <ul className="invisible absolute left-0 top-[85%] min-w-[240px] rounded-xl bg-white py-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">

          {n.items.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                className="block px-5 py-2.5 font-bold hover:bg-[#e8f1fc] hover:text-[#0b63e5]"
              >
                {i.label}
              </a>
            </li>
          ))}

        </ul>
      )}

    </li>
  ))}
</ul>


          <button type="button" onClick={() => setQuoteOpen(true)} className="relative hidden shrink-0 items-center gap-5 rounded-full bg-[#F54A00] py-2 pl-7 pr-3 text-[17px] font-extrabold text-white shadow-lg transition hover:brightness-110 md:ml-auto md:flex xl:ml-0 2xl:text-xl">
            Get a Quote
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#0a57c9]"><ArrowRight strokeWidth={3} className="h-5 w-5" /></span>
          </button>

          <button type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="rounded-lg p-2 xl:hidden">
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </nav>

        {/* Mobile and tablet menu */}
        {open && (
          <div className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto bg-white px-5 pb-5 shadow-xl xl:hidden">
            {NAV.map((n) => (
              <div key={n.label} className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <a href={n.href} onClick={() => select(n.label)}
                    className={`flex-1 py-3.5 font-extrabold ${active === n.label ? "text-[#0b63e5]" : ""}`}>{n.label}</a>
                  {n.items && (
                    <button type="button" onClick={() => setSub(sub === n.label ? null : n.label)}
                      aria-label={`Show ${n.label}`} aria-expanded={sub === n.label} className="p-3">
                      <ChevronDown className={`h-5 w-5 transition ${sub === n.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {sub === n.label && n.items.map((i) => (
                  <a key={i} href={n.href} onClick={() => select(n.label)} className="block py-2.5 pl-4 font-semibold">{i}</a>
                ))}
              </div>
            ))}
            <button type="button" onClick={() => { setOpen(false); setQuoteOpen(true); }} className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-[#0a62f0] py-3 font-extrabold text-white md:hidden">
              Get a Quote <ArrowRight className="h-5 w-5" />
            </button>
            <div className="mt-4 flex justify-center gap-4 md:hidden"><Socials /></div>
            <p className="mt-4 text-center text-xs">GSTIN: 07AAGFE0760MZZB<br />Paschim Vihar, New Delhi-110063</p>
          </div>
        )}
      </div>
      <Popup open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </header>
  );
}
