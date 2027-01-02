
"use client";

import { useState } from "react";
import { openQuotePopup } from "@/Components/openQuotePopup";
import WhatsAppIcon from "@/Components/WhatsAppIcon";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AirVent,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  CircleGauge,
  ClipboardCheck,
  Factory,
  Gauge,
  Layers3,
  LayoutDashboard,
  Mail,
  MapPin,
  Phone,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
  Zap,
} from "lucide-react";

const PHONE = "+91 95829 11766";
const WHATSAPP = "+91 95829 11766";
const EMAIL = "support@eutair.com";

const phoneLink = `tel:${PHONE.replace(/\s/g, "")}`;
const waLink = `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;
const emailLink = `mailto:${EMAIL}`;

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

const heading =
  "text-3xl font-black leading-tight tracking-tight text-black sm:text-4xl lg:text-5xl";

const up = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const group = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.12 },
};

const services = [
  {
    number: "01",
    icon: CircleGauge,
    title: "Air Demand Assessment and Compressor Sizing",
    tag: "Capacity Planning",
    text: "The correct compressor capacity depends on how much air the facility uses, the working pressure needed and the pattern of demand throughout a shift. Airflow is often expressed in cubic feet per minute (CFM) or cubic metres per minute.",
  },
  {
    number: "02",
    icon: Settings,
    title: "Compressor Selection and Configuration",
    tag: "Equipment Selection",
    text: "A fixed-speed screw air compressor can be suitable for applications with relatively steady compressed air demand. Variable-speed compressors may be worth considering when air demand changes significantly during operation.",
  },
  {
    number: "03",
    icon: AirVent,
    title: "Air Treatment and Receiver Planning",
    tag: "Air Quality",
    text: "The compressed air quality required depends on the application. Moisture, particles and oil contamination can affect tools, equipment or process requirements. Selecting suitable dryers and filters helps address these concerns.",
   
    number: "04",
    icon: Layers3,
    title: "Compressed Air Piping and Distribution Design",
    tag: "Piping Design",
    text: "The distribution network carries air from the compressor room to production equipment. Pipe size, layout, fittings, distance to users and demand patterns can influence pressure loss and airflow.",
   
  },
  {
    number: "05",
    icon: LayoutDashboard,
    title: "Compressor Room Layout and Utility Integration",
    tag: "Plant Layout",
    text: "Equipment placement affects maintenance access, ventilation, cooling and the arrangement of electrical and piping connections. A well-planned compressor room considers these requirements from the beginning.",
  }
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Define the Application",
    text: "We begin by understanding your manufacturing process, production schedule, equipment list and required air quality. For an existing system, share available operating data, layout drawings and performance issues.",
  },
  {
    number: "02",
    icon: Activity,
    title: "Evaluate System Requirements",
    text: "Assess air demand, working pressure, space availability and potential future capacity requirements. Different compressor and supporting equipment configurations can then be discussed.",
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    title: "Develop a Suitable System Approach",
    text: "Review the proposed equipment arrangement, air treatment requirements, storage options and distribution concept. Confirm which technical documents, drawings or site assessments are needed within the consultancy scope.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Move Towards Implementation",
    text: "Once the approach is agreed, you can discuss equipment supply and turnkey compressed air projects with EutAir. Implementation requirements and responsibilities are defined separately according to the project.",
  },
];

const benefits = [
  {
    icon: Gauge,
    title: "Equipment Matched to Demand",
    text: "Avoid choosing compressor capacity without considering actual consumption and pressure requirements.",
  },
  {
    icon: Zap,
    title: "Better Operating Efficiency",
    text: "Identify potential inefficiencies in distribution, compressor configuration or supporting equipment before installation.",
  },
  {
    icon: Wrench,
    title: "Practical Maintenance Access",
    text: "Consider equipment clearance and servicing needs during the layout stage.",
  },
  {
    icon: Layers3,
    title: "Scalability",
    text: "Allow for realistic future production requirements without unnecessary oversizing.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Project Planning",
    text: "Align equipment specifications and installation requirements before procurement begins.",
  },
];

const applications = [
  {
    icon: Factory,
    title: "New Factory and Workshop Setups",
    text: "Planning the compressed air system early helps coordinate utilities, machinery placement and equipment selection before production begins. This can reduce avoidable changes later in the installation process.",
  },
  {
    icon: Building2,
    title: "Expansion and Modernisation Projects",
    text: "When adding machinery or new production lines, it is important to assess whether the existing compressor, dryer, receiver and piping network can handle the additional requirement.",
  },
  {
    icon: Activity,
    title: "Existing System Performance Improvement",
    text: "If your current system experiences frequent pressure shortages or increased operating costs, compressed air engineering consultancy can help identify suitable design changes. A compressed air audit is often a useful way to establish current performance before selecting upgrades.",
  },
];

const faqs = [
  {
    q: "What does compressed air engineering consultancy include?",
    a: "It involves technical planning for air demand, compressor sizing, equipment selection, layout and distribution. The agreed consultancy scope determines the precise assessment and design deliverables.",
  },
  {
    q: "Can you help me choose between fixed-speed and variable-speed compressors?",
    a: "Yes. Your operating hours and air demand pattern can be reviewed to discuss which compressor technology is more suitable for your application.",
  },
  {
    q: "Is a larger compressor always better for future expansion?",
    a: "No. Excess capacity may lead to inefficient operation. The appropriate approach balances current demand, realistic growth and the ability to add capacity later.",
  },
  {
    q: "Can I get support for an existing compressed air installation?",
    a: "Yes. Share the equipment details, layout and current operating concerns so the engineering team can discuss how to assess or upgrade the installation.",
  },
  {
    q: "Do you provide installation after completing consultancy?",
    a: "EutAir also offers turnkey project services. The supply, installation and commissioning scope would be agreed separately after the engineering discussion.",
  },
];

function Section({ children, className = "", name }) {
  return (
    <section id={name} className={className}>
      {children}
    </section>
  );
}

function Line({ center = false }) {
  return (
    <div
      className={`mt-5 h-1 w-16 rounded-full bg-orange-500 ${
        center ? "mx-auto" : ""
      }`}
    />
  );
}

export default function Engineering() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white text-slate-700">

    
{/* HERO - LIGHT DESIGN */}
<Section
  name="hero"
  className="relative isolate overflow-hidden bg-sky-50 py-16 sm:py-20 lg:py-16"
>
  {/* Background Decoration */}
  <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(249,115,22,0.10),transparent_30%),radial-gradient(circle_at_10%_90%,rgba(14,165,233,0.12),transparent_35%)]" />

  <div className="absolute -right-24 top-10 -z-10 h-72 w-72 rounded-full border border-sky-200/70 sm:h-96 sm:w-96" />

  <div className="absolute -right-12 top-24 -z-10 h-52 w-52 rounded-full border border-sky-200/70 sm:h-72 sm:w-72" />

  <div className={wrap}>
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

      {/* HERO CONTENT */}
      <motion.div {...inView} variants={up}>
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-700 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-orange-500" />
          Industrial Engineering Support
        </span>

        <h1 className="mt-6 text-4xl font-black leading-[1.12] tracking-tight text-sky-950 sm:text-5xl lg:text-6xl">
          Compressed Air
          <span className="block text-sky-600">
            Engineering Consultancy
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          Design an industrial compressed air system around your real
          production requirements, not just the rated capacity of a
          compressor. EutAir Equipments LLP offers compressed air
          engineering consultancy in Delhi NCR for new factories, plant
          expansions and existing system upgrades.
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          From understanding air demand to planning compressor capacity,
          equipment configuration and distribution, our engineering
          support helps businesses make informed decisions before
          purchasing or installing industrial equipment.
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
          >
            Discuss Your Engineering Requirement
            <ArrowRight size={18} />
          </a>

          <button
            type="button"
            onClick={openQuotePopup}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-6 py-4 text-sm font-bold text-sky-800 shadow-sm transition hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-100"
          >
            <Phone size={17} />
            Request a Quote
          </button>
        </div>

       
      </motion.div>

      {/* HERO OVERVIEW CARD */}
      <motion.div
        variants={up}
        {...inView}
        className="relative mx-auto w-full max-w-lg"
      >
        <div className="absolute -inset-3 rounded-[2rem] border border-sky-200" />

        <div className="relative overflow-hidden rounded-[1.7rem] border border-sky-100 bg-white p-5 shadow-xl shadow-sky-900/10 sm:p-7">

          {/* CARD HEADER */}
          <div className="flex items-center justify-between border-b border-sky-100 pb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
                Engineering Overview
              </p>

              <h2 className="mt-2 text-xl font-extrabold text-sky-900">
                Compressed Air System
              </h2>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              <Settings size={25} />
            </div>
          </div>

          {/* OVERVIEW GRID */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              {
                icon: CircleGauge,
                title: "Air Demand",
                sub: "Capacity planning",
              },
              {
                icon: Settings,
                title: "Compressor",
                sub: "Equipment selection",
              },
              {
                icon: AirVent,
                title: "Air Treatment",
                sub: "Dryers & filters",
              },
              {
                icon: Layers3,
                title: "Distribution",
                sub: "Piping network",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-sky-100 bg-sky-50/70 p-4 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:bg-sky-100"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-sky-700 shadow-sm">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-4 text-sm font-extrabold text-sky-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.sub}
                  </p>
                </div>
              );
            })}
          </div>

          {/* BOTTOM HIGHLIGHT */}
          <div className="mt-4 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-white">
                <LayoutDashboard size={21} />
              </div>

              <div>
                <p className="text-sm font-extrabold text-sky-900">
                  System Planning
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  From demand to distribution
                </p>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  </div>
</Section>


      {/* ENGINEERING SUPPORT */}
      <Section
        name="engineering-support"
        className="py-16 sm:py-20 lg:py-12"
      >
        <div className={wrap}>
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

            <motion.div variants={up} {...inView}>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Engineering Support
              </span>

              <h2 className={`${heading} mt-3`}>
                Engineering Support for Industrial Compressed Air Systems
              </h2>

              <Line />

              <p className="mt-6 text-base leading-8 text-slate-600">
                A compressed air system is a connected network of equipment
                that generates, stores, treats and delivers air to different
                points of use. Each part of the system affects how efficiently
                it operates and how reliably it supports production.
              </p>

             
            </motion.div>

            <motion.div
              variants={group}
              {...inView}
              className="grid gap-4 sm:grid-cols-2"
            >
              {[
                {
                  icon: Gauge,
                  title: "Undersized Compressor",
                  text: "May fail to provide enough air during peak demand.",
                },
                {
                  icon: Activity,
                  title: "Oversized Equipment",
                  text: "Could work inefficiently when demand is low.",
                },
                {
                  icon: Layers3,
                  title: "Inadequate Piping",
                  text: "Can create pressure and airflow challenges across the network.",
                },
                {
                  icon: AirVent,
                  title: "Air Treatment & Ventilation",
                  text: "Unsuitable arrangements can create operating problems.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    variants={up}
                    className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold text-black">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* CONSULTANCY SERVICES */}
      <Section
        name="services"
        className="bg-gray-100 py-16 sm:py-20 lg:py-12"
      >
        <div className={wrap}>
          <motion.div
            variants={up}
            {...inView}
            className="mx-auto mb-12  text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Our Expertise
            </span>

            <h2 className={`${heading} mt-3`}>
              Our Compressed Air Engineering Consultancy Services
            </h2>

            <Line center />

            <p className="mt-5 text-base leading-8 text-slate-600">
              Technical planning for compressor capacity, equipment
              configuration, air treatment and industrial air distribution.
            </p>
          </motion.div>

          <motion.div
            variants={group}
            {...inView}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {services.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  variants={up}
                  whileHover={{ y: -7 }}
                  className="group relative overflow-hidden rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-900/10 sm:p-7"
                >
                  <span className="absolute right-5 top-4 text-5xl font-black text-sky-50 transition group-hover:text-sky-100">
                    {item.number}
                  </span>

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 transition-all duration-300 group-hover:bg-sky-200">
                    <Icon size={27} />
                  </div>

                  <span className="mt-5 inline-flex rounded-full bg-sky-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-700">
                    {item.tag}
                  </span>

                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-black">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.detail}
                  </p>

                  <div className="mt-6 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-full" />
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* CONSULTANCY PROCESS */}
      <Section
        name="process"
        className="bg-white py-12 sm:py-14 lg:py-12"
      >
        <div className={wrap}>
          <motion.div
            variants={up}
            {...inView}
            className="mb-9 text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Our Working Method
            </span>

            <h2 className={`${heading} mt-3 text-2xl sm:text-3xl lg:text-4xl`}>
              How Our Engineering Consultancy Process Works
            </h2>

            <Line center />
          </motion.div>

          <motion.div
            variants={group}
            {...inView}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {process.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  variants={up}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-sky-300 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">

                  </div>

                  <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700 transition-all duration-300 group-hover:bg-sky-200">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 min-h-[48px] text-base font-extrabold leading-snug text-black">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-slate-600 sm:text-sm">
                    {item.text}
                  </p>

                  <div className="mt-5 h-1 w-10 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-full" />
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* BENEFITS */}
      <Section
        name="benefits"
        className="bg-[#061a40] py-16 sm:py-20 lg:py-12"
      >
        <div className={wrap}>
          <motion.div
            variants={up}
            {...inView}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              Why Plan Before Installation?
            </span>

            <h2 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Benefits of Professional Compressed Air System Design
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-orange-500" />
          </motion.div>

          <motion.div
            variants={group}
            {...inView}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={up}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition hover:border-sky-300/50 hover:bg-white/[0.09]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-blue-100/70">
                    {item.text}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* APPLICATIONS */}
      <Section
        name="applications"
        className="bg-white-50 py-16 sm:py-20 lg:py-12"
      >
        <div className={wrap}>
          <motion.div
            variants={up}
            {...inView}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Project Applications
            </span>

            <h2 className={`${heading} mt-3`}>
              Engineering Consultancy for New and Existing Plants
            </h2>

            <Line center />
          </motion.div>

          <motion.div
            variants={group}
            {...inView}
            className="grid gap-5 lg:grid-cols-3"
          >
            {applications.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  variants={up}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition hover:border-sky-300 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-sky-100 bg-sky-100/70 p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm">
                      <Icon size={27} />
                    </div>

                 
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-extrabold leading-snug text-black">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>

                    {i === 2 && (
                      <Link
                        href="/air-audit"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition hover:gap-3"
                      >
                        Explore Compressed Air Audit
                        <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* FAQ */}
      <Section
        name="faq"
        className="bg-white py-16 sm:py-20 lg:py-12"
      >
        <div className={wrap}>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

            <motion.div variants={up} {...inView}>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Frequently Asked Questions
              </span>

              <h2 className={`${heading} mt-3`}>
                Compressed Air Engineering Consultancy FAQs
              </h2>

              <Line />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Find answers to common questions about compressor selection,
                system design and engineering support.
              </p>

              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#061a40] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-orange-500"
              >
                Ask Your Question
                <ArrowRight size={17} />
              </a>
            </motion.div>

            <motion.div
              variants={group}
              {...inView}
              className="space-y-3"
            >
              {faqs.map((item, i) => {
                const isOpen = openFaq === i;

                return (
                  <motion.div
                    variants={up}
                    key={item.q}
                    className={`overflow-hidden rounded-2xl border transition ${
                      isOpen
                        ? "border-sky-200 bg-sky-50 shadow-sm"
                        : "border-sky-100 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <span className="text-sm font-extrabold leading-6 text-black sm:text-base">
                        {item.q}
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen
                            ? "rotate-180 bg-orange-500 text-white"
                            : "bg-sky-100 text-sky-700"
                        }`}
                      >
                        <ChevronDown size={19} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className="px-5 pb-6 text-sm leading-7 text-slate-600 sm:px-6">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <Section
        name="contact"
        className="relative overflow-hidden bg-[#061a40] py-16 sm:py-20 lg:py-12"
      >
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className={`${wrap} relative`}>
          <motion.div
            variants={up}
            {...inView}
            className="mx-auto text-center"
          >
            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
              Let's Plan Your System
            </span>

            <h2 className="mt-5  font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Discuss Your Compressed Air System Design
            </h2>

            <p className="mx-auto mt-6  text-base leading-8 text-blue-100/75">
              Whether you are planning a new production facility or upgrading
              an existing air network, speak to EutAir about compressed air
              engineering consultancy that addresses your actual application
              and budget. Share your equipment requirements and plant layout
              to begin the discussion.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-4 text-sm font-extrabold text-white transition hover:bg-orange-600"
              >
                Discuss Your Project
                <ArrowRight size={18} />
              </a>

              <a
                href={phoneLink}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={17} />
                Call {PHONE}
              </a>
            </div>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 text-sm text-blue-100/70 sm:flex-row sm:gap-8">
              <a
                href={phoneLink}
                className="inline-flex items-center gap-2 transition hover:text-orange-400"
              >
                <Phone size={16} className="text-sky-300" />
                {PHONE}
              </a>

              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-orange-400"
              >
                <WhatsAppIcon className="h-4 w-4 text-green-400" />
                WhatsApp {WHATSAPP}
              </a>

              <a
                href={emailLink}
                className="inline-flex items-center gap-2 transition hover:text-orange-400"
              >
                <Mail size={16} className="text-sky-300" />
                {EMAIL}
              </a>
            </div>
          </motion.div>
        </div>
      </Section>
    </main>
  );
}
