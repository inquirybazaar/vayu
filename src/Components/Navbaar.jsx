
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import Popup from "./Popup";

const NAV = [
  { label: "About Us", href: "/about-us" },
  {
    label: "Our Products",
    href: "/products",
    items: [
      {
        label: "Fixed-Speed Screw Compressors",
        href: "/products/fixed-speed",
      },
      {
        label: "Variable-Speed Screw Compressors",
        href: "/products/variable-speed",
      },
      {
        label: "Refrigerated Air Dryers",
        href: "/products/air-dryer",
      },
      {
        label: "Air Receivers",
        href: "/products/air-receiver",
      },
      {
        label: "Downstream Line Filters",
        href: "/products/line-filter",
      },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  {
    label: "Our Services",
    href: "/services",
    items: [
      { label: "AMC Service", href: "/services/amc-services" },
      { label: "Air Audit Service", href: "/services/air-audit-service" },
      { label: "Engineering Consultancy", href: "/services/engineering-consultancy" },
      { label: "Wastewater Engineering", href: "/services/wastewater-engineering" },
      { label: "Turnkey Project", href: "/services/turnkey-project" },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];

const CONTACTS = [
  {
    Icon: Building2,
    text: "GSTIN: 07AAGFE0760MZZB",
    href: "/",
    show: "hidden xl:flex",
  },
  {
    Icon: MapPin,
    text: "Paschim Vihar, New Delhi-110063",
    show: "hidden lg:flex",
  },
  {
    Icon: Phone,
    text: "+91 9582911766",
    href: "tel:+919582911766",
    show: "flex",
  },
  {
    Icon: Mail,
    text: "support@eutair.com",
    href: "mailto:support@eutair.com",
    show: "flex",
  },
];

const SOCIALS = [
  {
    name: "LinkedIn",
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
    name: "Facebook",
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
    name: "WhatsApp",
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
    name: "Instagram",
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
    name: "YouTube",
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

function Socials() {
  return (
    <>
      {SOCIALS.map((s) => (
        <a
          key={s.name}
          href={s.href}
          aria-label={s.name}
          target="_blank"
          rel="noreferrer"
          style={{ background: s.bg }}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full shadow-md transition hover:-translate-y-1 sm:h-9 sm:w-9"
        >
          <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]">
            {s.icon}
          </svg>
        </a>
      ))}
    </>
  );
}

export default function Navbar() {
  const router = useRouter();
  const [active, setActive] = useState("About Us");
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    const handleQuotePopup = () => {
      setOpen(false);
      setQuoteOpen(true);
    };
    window.addEventListener("eutair:open-quote-popup", handleQuotePopup);
    return () =>
      window.removeEventListener("eutair:open-quote-popup", handleQuotePopup);
  }, []);

  const select = (label) => {
    setActive(label);
    setOpen(false);
    setSub(null);
  };

  const openQuote = () => {
    setOpen(false);
    setQuoteOpen(true);
  };

  return (
    <header className="relative z-50 w-full text-[#0b2a55] [font-family:Nunito,Inter,system-ui,sans-serif]">

      {/* TOP CONTACT BAR */}
      <div className="bg-[#0c2a52] text-white">

        <div className="mx-auto flex min-h-[40px] max-w-[1600px] items-center justify-between lg:min-h-[45px]">

          {/* Contact details */}
          <ul className="flex min-w-0 flex-1 items-center justify-center gap-3 px-3 py-2 sm:gap-5 lg:justify-start lg:gap-0 lg:pl-8 2xl:pl-14">

            {CONTACTS.map(({ Icon, text, href, show }) => (
              <li
                key={text}
                className={`${show} min-w-0 items-center lg:border-l lg:border-white/40 lg:px-4 xl:px-5 lg:first:border-0`}
              >
                <a
                  href={href || "#"}
                  className="flex items-center gap-2 whitespace-nowrap text-[10px] sm:text-xs lg:text-sm 2xl:text-base"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#38BDF8] lg:h-[18px] lg:w-[18px]" />
                  <span>{text}</span>
                </a>
              </li>
            ))}

          </ul>

          {/* Social icons */}
          <div className="hidden shrink-0 items-center justify-end gap-3 bg-[#e8f1fc] px-6 py-2 md:flex lg:w-[260px] xl:w-[310px] 2xl:w-[360px]">
            <Socials />
          </div>

        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="relative">

        <div className="absolute left-0 top-0 h-8 w-10 bg-[#0c2a52] sm:h-12 sm:w-16" />

        <nav className="relative mx-auto flex max-w-[1600px] items-center justify-between gap-2 rounded-l-[24px] bg-white px-3 py-1.5 shadow-[0_10px_24px_-8px_rgba(20,60,120,.22)] sm:rounded-l-[32px] sm:gap-3 sm:px-5 sm:py-2 xl:rounded-l-[42px] xl:pl-8 xl:pr-8 2xl:pl-12 2xl:pr-10">

          {/* Bottom-right blue swoosh */}
          <svg
            aria-hidden="true"
            viewBox="0 0 302 176"
            className="pointer-events-none absolute bottom-0 right-0 hidden h-full xl:block"
          >
            <path
              fill="#0a63c9"
              d="M40 176C170 172 245 140 302 48V130C270 165 240 176 190 176Z"
            />
            <path
              fill="#078bef"
              d="M130 176C220 165 270 135 302 90V135C275 165 245 176 205 176Z"
            />
          </svg>

          {/* LOGO */}
          <Link
            href="/"
            onClick={() => select("About Us")}
            className="relative z-10 shrink-0"
          >
            <img
              src="/logo (14).png"
              alt="EutAir, Expanding by Compression"
              className="h-10 w-auto object-contain sm:h-12 lg:h-[50px]"
            />
          </Link>

          <span className="hidden h-12 w-px bg-[#0b2a55] xl:block" />

          {/* DESKTOP NAVIGATION */}
         <ul className="hidden flex-1 items-center justify-center gap-5 self-stretch xl:flex 2xl:gap-7">
            {NAV.map((n) => (
              <li
                key={n.label}
                className="group relative flex h-full items-center"
              >
                <Link
                  href={n.href}
                  onClick={() => select(n.label)}
className="relative flex items-center gap-1 whitespace-nowrap py-4 text-[16px] font-semibold transition hover:text-[#0b63e5] 2xl:text-[16px]"                >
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
                </Link>

                {n.items && (
<ul className="invisible absolute left-0 top-[85%] z-50 w-max min-w-max whitespace-nowrap rounded-xl bg-white py-2 opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">                    {n.items.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          onClick={() => select(n.label)}
                          className="block px-5 py-3 text-sm font-bold transition hover:bg-[#e8f1fc] hover:text-[#0b63e5]"
                        >
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

           <img src="/Vayu logo [ Colored ].png" alt="" className="w-[130px]" />

          {/* QUOTE BUTTON - TABLET AND DESKTOP */}
          <button
            type="button"
            onClick={openQuote}
            className="relative z-10 hidden shrink-0 items-center gap-3 rounded-full bg-[#F54A00] py-2 pl-5 pr-2.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110 md:flex xl:ml-0 2xl:gap-5 2xl:pl-7 2xl:pr-3 2xl:text-xl"
          >
            <span className="whitespace-nowrap">Get a Quote</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#0a57c9] 2xl:h-9 2xl:w-9">
              <ArrowRight strokeWidth={3} className="h-5 w-5" />
            </span>
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="relative z-10 rounded-lg bg-[#e8f1fc] p-2 text-[#0c2a52] transition hover:bg-[#d8eafe] xl:hidden"
          >
            {open ? (
              <X className="h-6 w-6 sm:h-7 sm:w-7" />
            ) : (
              <Menu className="h-6 w-6 sm:h-7 sm:w-7" />
            )}
          </button>

        </nav>

        {/* MOBILE AND TABLET MENU */}
        {open && (
          <div className="absolute inset-x-0 top-full z-50 max-h-[calc(100vh-100px)] overflow-y-auto border-t border-slate-100 bg-white px-4 pb-6 shadow-2xl sm:px-6 xl:hidden">

            <div className="mx-auto max-w-3xl">

              {/* Navigation items */}
              <div className="divide-y divide-slate-100">

                {NAV.map((n) => (
                  <div key={n.label}>

                    <div className="flex items-center justify-between">

                      <Link
                        href={n.href}
                        onClick={() => select(n.label)}
                        className={`flex-1 py-4 text-sm font-extrabold sm:text-base ${
                          active === n.label
                            ? "text-[#0b63e5]"
                            : "text-[#0c2a52]"
                        }`}
                      >
                        {n.label}
                      </Link>

                      {n.items && (
                        <button
                          type="button"
                          onClick={() =>
                            setSub(sub === n.label ? null : n.label)
                          }
                          aria-label={`Show ${n.label}`}
                          aria-expanded={sub === n.label}
                          className="rounded-lg p-3 text-[#0c2a52] hover:bg-[#e8f1fc]"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition ${
                              sub === n.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}

                    </div>

                    {/* Accordion submenu */}
                    {n.items && sub === n.label && (
                      <div className="mb-3 ml-3 overflow-hidden rounded-xl bg-[#F0F7FF]">

                        {n.items.map((i) => (
                          <Link
                            key={i.href}
                            href={i.href}
                            onClick={(event) => {
                              event.preventDefault();
                              setActive(n.label);
                              setOpen(false);
                              setSub(null);
                              router.push(i.href);
                            }}
                            className="flex items-center justify-between border-b border-blue-100/70 px-4 py-3 text-sm font-semibold text-[#24456d] last:border-0 hover:bg-[#e1efff] hover:text-[#0b63e5]"
                          >
                            {i.label}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        ))}

                      </div>
                    )}

                  </div>
                ))}

              </div>

              {/* Mobile and tablet quote button */}
              <button
                type="button"
                onClick={openQuote}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#F54A00] py-3.5 font-extrabold text-white shadow-lg transition hover:bg-orange-600 md:hidden"
              >
                Get a Quote
                <ArrowRight className="h-5 w-5" />
              </button>

              {/* Tablet quote button */}
              <button
                type="button"
                onClick={openQuote}
                className="mt-5 hidden w-full items-center justify-center gap-3 rounded-full bg-[#F54A00] py-3.5 font-extrabold text-white shadow-lg transition hover:bg-orange-600 md:flex"
              >
                Get a Quote
                <ArrowRight className="h-5 w-5" />
              </button>

              {/* Social icons */}
              <div className="mt-6 flex justify-center gap-4">
                <Socials />
              </div>

              {/* Contact information */}
              <div className="mt-6 space-y-3 rounded-xl bg-[#F0F7FF] p-4 text-xs text-[#0c2a52] sm:text-sm">

                <a
                  href="tel:+919582911766"
                  className="flex items-center gap-3"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#078bef]" />
                  +91 9582911766
                </a>

                <a
                  href="mailto:support@eutair.com"
                  className="flex items-center gap-3"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#078bef]" />
                  support@eutair.com
                </a>

                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#078bef]" />
                  Paschim Vihar, New Delhi-110063
                </p>

                <p className="flex items-center gap-3">
                  <Building2 className="h-4 w-4 shrink-0 text-[#078bef]" />
                  GSTIN: 07AAGFE0760MZZB
                </p>

              </div>

            </div>
          </div>
        )}

      </div>

      <Popup open={quoteOpen} onClose={() => setQuoteOpen(false)} />

    </header>
  );
}
