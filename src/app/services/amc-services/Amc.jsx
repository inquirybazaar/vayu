
"use client";

import { useState } from "react";
import { openQuotePopup } from "@/Components/openQuotePopup";
import { motion, MotionConfig } from "framer-motion";
import {
  Wrench, Settings, Zap, ShieldCheck, BarChart3, Search, Filter,
  TriangleAlert, Layers, ClipboardList, CalendarDays, ArrowRight,
  Check, Car, Factory, Cylinder, FlaskConical, MapPin, Phone,
  Mail, Plus
} from "lucide-react";
import WhatsAppIcon from "@/Components/WhatsAppIcon";

/* BACKGROUND OPTIONS */
const BG = {
  hero: { color: "bg-[#061a40]", image: "/VAYU about.webp" },
  highlights: { color: "bg-white", image: "" },
  about: { color: "bg-gradient-to-br from-white to-sky-50", image: "" },
  coverage: { color: "bg-slate-50", image: "" },
  planning: { color: "bg-white", image: "" },
  applications: { color: "bg-slate-50", image: "" },
  faq: { color: "bg-white", image: "" },
};

const PHONE = "+91 95829 11766";
const WHATSAPP = "+91 95829 11766";
const EMAIL = "support@eutair.com";

const tel = `tel:${PHONE.replace(/\s/g, "")}`;
const wa = `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;

const highlights = [
  [Wrench, "Planned", "Maintenance"],
  [Settings, "Preventive", "Servicing"],
  [Zap, "Breakdown", "Support"],
  [ShieldCheck, "Reliable", "Air Supply"],
  [BarChart3, "Better", "Equipment Life"],
];

const coverage = [
  [Wrench, "Preventive Compressor Maintenance", "Planned servicing as per manufacturer’s schedule, running hours and operating environment."],
  [Search, "Compressor Inspection & Performance Review", "Check equipment condition, operating pressure, temperature, vibration, alarms and leakage."],
  [Filter, "Filters, Lubricants and Service Kits", "Replacement of air filters, oil filters, separators and lubricants as per requirements."],
  [TriangleAlert, "Breakdown Maintenance Support", "Support for unexpected faults with a clear process for reporting and service response."],
  [Layers, "Air Treatment & Supporting Equipment", "Review and maintenance of dryers, filters, drains, receivers and other system components (where included)."],
];

const benefits = [
  "Reduced risk of unexpected downtime",
  "Improved energy performance",
  "Better service planning",
  "Improved equipment life",
  "Clearer maintenance costs",
];

const steps = [
  [ClipboardList, "Equipment & Site Assessment", "Share compressor details, operating hours and service history."],
  [Settings, "Define the Maintenance Scope", "Discuss equipment coverage, servicing requirements and parts inclusions."],
  [CalendarDays, "Schedule Maintenance Visits", "Plan service visits around your production and equipment usage."],
  [BarChart3, "Review Findings & Future Needs", "Review service results, required actions and upcoming parts requirements."],
];

const applications = [
  [Car, "Automotive & Auto Components"],
  [Factory, "Manufacturing & Fabrication"],
  [Cylinder, "Textile & Packaging Plants"],
  [Wrench, "Workshops & Service Facilities"],
  [FlaskConical, "Process Industries & Utility Rooms"],
];

const faqs = [
  ["How often should an industrial air compressor be serviced?", "It depends on the manufacturer’s schedule, running hours and operating environment."],
  ["Are spare parts included in an air compressor AMC?", "Parts inclusions depend on the agreed contract. Confirm which filters, separators, lubricants and kits are covered."],
  ["Can EutAir maintain an existing compressor that is not a VAYU model?", "Share the make, model and service history so that service availability can be discussed."],
  ["Does preventive maintenance eliminate breakdowns?", "No. It helps reduce the risk of unexpected faults but cannot remove it completely."],
  ["What affects the cost of an annual maintenance contract?", "Equipment covered, running hours, site location, visit frequency and parts inclusions."],
];

const up = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.12 },
};

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const heading = "text-2xl font-extrabold tracking-tight text-[#0b2a5b] sm:text-3xl lg:text-4xl";
const btn = "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300";

const card = "rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:shadow-xl hover:shadow-sky-900/10";

function Section({ name, className = "", children }) {
  const { color, image } = BG[name];

  return (
    <section
      className={`${color} bg-cover bg-center ${className}`}
      style={image ? { backgroundImage: `url("${image}")` } : undefined}
    >
      {children}
    </section>
  );
}

const Line = ({ center = false }) => (
  <span className={`mt-4 block h-1 w-16 rounded-full bg-orange-500 ${center ? "mx-auto" : ""}`} />
);

export default function AmcServices({ showHeader = true }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip bg-white text-slate-700">

        {/* HERO */}
        <Section name="hero" className="relative isolate overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#04142f]/95 via-[#061a40]/85 to-[#061a40]/55" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute bottom-0 right-0 h-1/2 w-1/2 bg-gradient-to-t from-orange-500/10 to-transparent" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={group}
              initial="hidden"
              animate="show"
              className="flex min-h-[420px] flex-col justify-center py-20 text-center sm:min-h-[480px] md:py-28 lg:min-h-[530px] lg:items-start lg:text-left"
            >
              <motion.div variants={up}>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-300 sm:text-sm">
                  <Settings size={16} />
                  Industrial Air Solutions
                </span>
              </motion.div>

              <motion.h1
                variants={up}
                className="mt-6 text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:max-w-3xl"
              >
                Air Compressor
                <span className="mt-2 block text-orange-500">
                  AMC Services
                </span>
              </motion.h1>

              <motion.p
                variants={up}
                className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-200 sm:text-base md:text-lg lg:mx-0"
              >
                Keep your industrial compressed air system ready for everyday production with planned maintenance and breakdown support from EutAir Equipments LLP.
              </motion.p>

              <motion.div
                variants={up}
                className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
              >
                <button
                  type="button"
                  onClick={openQuotePopup}
                  className={`${btn} bg-orange-600 text-white shadow-lg shadow-orange-950/20 hover:bg-orange-700 hover:shadow-orange-500/20`}
                >
                  Request an AMC Quote
                  <ArrowRight size={18} />
                </button>

                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btn} border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-[#0b2a5b]`}
                >
                  <WhatsAppIcon className="h-[19px] w-[19px] text-green-400" />
                  WhatsApp Now
                </a>
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-orange-500 via-orange-300 to-transparent" />
        </Section>

        {/* HIGHLIGHTS */}
        <Section name="highlights" className="relative z-10 py-7 sm:py-9">
          <div className={wrap}>
            <motion.ul
              variants={group}
              {...inView}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-slate-200"
            >
              {highlights.map(([Icon, a, b]) => (
                <motion.li
                  key={a}
                  variants={up}
                  className="group flex items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:border-orange-200 hover:bg-orange-50/40 sm:justify-start lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none lg:px-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0b4a8f] transition group-hover:bg-orange-500 group-hover:text-white">
                    <Icon size={23} />
                  </span>
                  <span className="text-sm font-bold leading-5 text-[#0b2a5b] sm:text-base">
                    {a}
                    <br />
                    {b}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </Section>

        {/* ABOUT */}
        <Section name="about" className="relative overflow-hidden py-14 sm:py-16 lg:py-10">
          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-sky-100/60 blur-3xl" />

          <div className={`${wrap} relative`}>
            <motion.div
              variants={up}
              {...inView}
              className="mx-auto max-w-7xl rounded-3xl border border-sky-100 bg-white/80 p-4 text-center shadow-sm backdrop-blur-sm sm:p-10 lg:p-10"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                <Wrench size={15} />
                Maintenance Solutions
              </span>

              <h2 className={`${heading} mt-5`}>
                What Is an Air Compressor Annual Maintenance Contract?
              </h2>
              <Line center />

              <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                An Annual Maintenance Contract (AMC) is an agreement for maintaining equipment over a defined period. It helps you arrange periodic inspections, preventive servicing and agreed support for equipment faults. A compressed air installation includes more than the compressor itself, such as dryers, filters, drains, receivers and distribution connections. It is important to identify which equipment is included and how each item needs to be maintained.
              </p>
            </motion.div>
          </div>
        </Section>

        {/* COVERAGE */}
        <Section name="coverage" className="py-14 sm:py-16 lg:py-10">
          <div className={wrap}>
            <motion.div variants={up} {...inView} className="text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Our Expertise
              </span>
              <h2 className={`${heading} mt-3`}>
                What Our Air Compressor AMC Services Cover
              </h2>
              <Line center />
            </motion.div>

            <motion.div
              variants={group}
              {...inView}
              className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
            >
              {coverage.map(([Icon, title, text]) => (
                <motion.article
                  key={title}
                  variants={up}
                  whileHover={{ y: -7 }}
                  className={`${card} group relative overflow-hidden p-5 text-center`}
                >
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-orange-500 transition-transform duration-300 group-hover:scale-x-100" />

                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#0b4a8f] transition duration-300 group-hover:bg-[#0b2a5b] group-hover:text-white">
                    <Icon size={29} />
                  </span>

                  <h3 className="mt-5 text-base font-extrabold leading-snug text-[#0b2a5b]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {text}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </Section>

        {/* BENEFITS AND PLANNING */}
        <Section name="planning" className="py-14 sm:py-16 lg:py-10">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[0.9fr_1.5fr] lg:items-center`}>

            <motion.div
              variants={up}
              {...inView}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b4a8f] to-[#061a40] p-6 text-white shadow-xl shadow-blue-950/15 sm:p-8"
            >
              <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/10" />
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full border border-white/10" />

              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-white">
                  <ShieldCheck size={26} />
                </span>

                <h2 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">
                  Benefits of Planned Air Compressor Maintenance
                </h2>

                <span className="mt-4 block h-1 w-14 rounded-full bg-orange-500" />

                <ul className="mt-7 space-y-4">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm font-medium leading-6 text-blue-50 sm:text-base">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <div>
              <motion.div variants={up} {...inView}>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  Our Process
                </span>
                <h2 className={`${heading} mt-3`}>
                  How We Plan Your Compressor AMC
                </h2>
                <Line />
              </motion.div>

              <motion.ol
                variants={group}
                {...inView}
                className="mt-7 grid gap-4 sm:grid-cols-2"
              >
                {steps.map(([Icon, title, text], i) => (
                  <motion.li
                    key={title}
                    variants={up}
                    className={`${card} relative p-5`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${i % 2 ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-700"}`}>
                        <Icon size={25} />
                      </span>

                      <span className="text-3xl font-black text-slate-100">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-extrabold leading-snug text-[#0b2a5b]">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {text}
                    </p>
                  </motion.li>
                ))}
              </motion.ol>
            </div>
          </div>
        </Section>

        {/* APPLICATIONS */}
        <Section name="applications" className="py-14 sm:py-16 lg:py-10">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center`}>
            <div>
              <motion.div variants={up} {...inView}>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  Industries We Serve
                </span>
                <h2 className={`${heading} mt-3`}>
                  Industrial Applications We Support
                </h2>
                <Line />
              </motion.div>

              <motion.ul
                variants={group}
                {...inView}
                className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3"
              >
                {applications.map(([Icon, label]) => (
                  <motion.li
                    key={label}
                    variants={up}
                    whileHover={{ y: -5 }}
                    className={`${card} flex min-h-32 flex-col items-center justify-center gap-3 p-4 text-center`}
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Icon size={26} />
                    </span>
                    <span className="text-xs font-bold leading-5 text-[#0b2a5b] sm:text-sm">
                      {label}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <motion.div
              variants={up}
              {...inView}
              className="relative flex min-h-[240px] flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-orange-50 to-orange-100 p-6 sm:p-8"
            >
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-orange-200/80" />
              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-orange-200/80" />

              <div className="relative flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
                  <MapPin size={25} />
                </span>

                <div>
                  <h2 className="text-xl font-extrabold leading-snug text-[#0b2a5b] sm:text-2xl">
                    Choosing the Right Maintenance Plan in Delhi NCR
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                    EutAir is based in Paschim Vihar, New Delhi. Share your plant location and compressor details to discuss service availability and an appropriate maintenance plan.
                  </p>
                </div>
              </div>

            </motion.div>
          </div>
        </Section>

        {/* FAQ AND CONTACT */}
        <Section name="faq" className="py-14 sm:py-16 lg:py-10">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start`}>

            <div>
              <motion.div variants={up} {...inView}>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  Need Assistance?
                </span>

                <h2 className={`${heading} mt-3`}>
                  Frequently Asked Questions
                </h2>
                <Line />
              </motion.div>

              <div className="mt-7 space-y-3">
                {faqs.map(([q, a], i) => (
                  <motion.div
                    key={q}
                    variants={up}
                    {...inView}
                    className={`overflow-hidden rounded-xl border transition-all duration-300 ${openFaq === i ? "border-orange-200 bg-orange-50/40 shadow-sm" : "border-slate-200 bg-white hover:border-blue-200"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      aria-expanded={openFaq === i}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                    >
                      <span className="text-sm font-bold leading-6 text-[#0b2a5b] sm:text-base">
                        {q}
                      </span>

                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${openFaq === i ? "rotate-45 bg-orange-500 text-white" : "bg-blue-50 text-blue-700"}`}>
                        <Plus size={19} />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${openFaq === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-5 text-sm leading-7 text-slate-600 sm:px-5">
                          {a}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CONTACT CTA */}
            <motion.div
              variants={up}
              {...inView}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b4a8f] to-[#061a40] p-6 text-white shadow-xl shadow-blue-950/15 sm:p-8 lg:sticky lg:top-8"
            >
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/30 bg-orange-500/15 px-3 py-2 text-xs font-bold uppercase tracking-wider text-orange-300">
                  <Settings size={15} />
                  Talk to Our Team
                </span>

                <h2 className="mt-5 text-2xl font-black leading-tight sm:text-3xl">
                  Get a Quote for Air Compressor AMC Services
                </h2>

                <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                  Avoid leaving compressor upkeep until a production problem occurs. Talk to EutAir about planned maintenance, servicing and breakdown support for your compressed air installation.
                </p>

                <button
                  type="button"
                  onClick={openQuotePopup}
                  className={`${btn} mt-6 w-full bg-orange-600 text-white shadow-lg shadow-orange-950/20 hover:bg-orange-700 sm:w-auto`}
                >
                  Request an AMC Quote
                  <ArrowRight size={18} />
                </button>

                <div className="my-7 h-px bg-white/20" />

                <ul className="space-y-5">
                  {[
                    [Phone, "Call", PHONE, tel],
                    [WhatsAppIcon, "WhatsApp", WHATSAPP, wa],
                    [Mail, "Email", EMAIL, `mailto:${EMAIL}`],
                  ].map(([Icon, label, value, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={label === "WhatsApp" ? "_blank" : undefined}
                        rel={label === "WhatsApp" ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-4"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                          <Icon size={21} />
                        </span>

                        <span className="min-w-0">
                          <span className="block text-xs font-medium text-blue-200">
                            {label}
                          </span>
                          <span className="block break-all text-sm font-bold text-white transition group-hover:text-orange-300 sm:text-base">
                            {value}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </Section>

      </main>
    </MotionConfig>
  );
}
