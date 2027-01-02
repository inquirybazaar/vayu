
"use client";

import { useState } from "react";
import { openQuotePopup } from "@/Components/openQuotePopup";
import WhatsAppIcon from "@/Components/WhatsAppIcon";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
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
  PackageCheck,
  Network,
  HardHat,
  Activity,
  Clock3,
  Truck,
  Cable,
  FileCheck2,
} from "lucide-react";

const PHONE = "+91 95829 11766";
const WHATSAPP = "+91 95829 11766";
const EMAIL = "support@eutair.com";

const phoneLink = `tel:${PHONE.replace(/\s/g, "")}`;
const waLink = `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;
const emailLink = `mailto:${EMAIL}`;

const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8";

const heading =
  "text-3xl font-bold tracking-tight text-sky-950 sm:text-4xl lg:text-[38px]";

const up = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const group = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const inView = {
  once: true,
  amount: 0.15,
};

const projectServices = [
  {
    icon: Gauge,
    title: "Compressed Air System Engineering",
    text: "Planning compressor capacity, working pressure, air demand and system configuration according to your production requirements.",
  },
  {
    icon: PackageCheck,
    title: "Compressor & Equipment Supply",
    text: "Selection and supply planning for VAYU screw compressors, air dryers, filters, air receivers and supporting equipment.",
  },
  {
    icon: Network,
    title: "Industrial Piping & Distribution",
    text: "Planning compressed air distribution, piping routes, connections and valves according to the facility layout.",
  },
  {
    icon: Settings,
    title: "Equipment Installation",
    text: "Coordination of equipment installation and integration with existing plant infrastructure within the approved scope.",
  },
  {
    icon: Zap,
    title: "Utility Integration",
    text: "Planning installation requirements around electrical connections, ventilation, cooling and available equipment space.",
  },
  {
    icon: ClipboardCheck,
    title: "Testing & Commissioning",
    text: "Agreed system checks, commissioning activities and project handover based on project-specific acceptance requirements.",
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Requirement & Site Discussion",
    text: "Share your project location, machinery requirements, available layout, air demand and expected project timeline.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Scope & Technical Planning",
    text: "Review equipment configuration, installation concept, distribution requirements and utility responsibilities.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Equipment Supply & Site Preparation",
    text: "Coordinate the supply of agreed equipment alongside the preparations required at your facility.",
  },
  {
    number: "04",
    icon: HardHat,
    title: "Installation & Integration",
    text: "Bring equipment and associated components together according to the approved project plan.",
  },
  {
    number: "05",
    icon: FileCheck2,
    title: "Commissioning & Handover",
    text: "Complete agreed commissioning activities and review the system against project-specific requirements.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Clearer Project Responsibilities",
    text: "Define equipment, installation, utility and commissioning responsibilities before execution begins.",
  },
  {
    icon: Layers3,
    title: "Equipment Compatibility",
    text: "Plan compressors, treatment equipment, storage and distribution as parts of one complete system.",
  },
  {
    icon: Activity,
    title: "Better Project Coordination",
    text: "Align equipment supply and installation requirements under an agreed project plan.",
  },
  {
    icon: LayoutDashboard,
    title: "Future-Ready Planning",
    text: "Consider existing equipment, available space and realistic production expansion during system design.",
  },
  {
    icon: Wrench,
    title: "Maintenance Planning",
    text: "Discuss ongoing maintenance and support requirements for the completed compressed air system.",
  },
];

const applications = [
  {
    icon: Factory,
    title: "New Manufacturing Plant Setups",
    text: "Coordinate compressor selection, supporting equipment and installation requirements with the broader facility setup.",
  },
  {
    icon: Building2,
    title: "Factory Expansion & Capacity Upgrades",
    text: "Review existing capacity, additional compressor requirements, storage and piping changes for growing production needs.",
  },
  {
    icon: Network,
    title: "Compressed Air Distribution Upgrades",
    text: "Assess piping routes, distribution layout and equipment compatibility when improving an existing air network.",
  },
];

const faqs = [
  {
    q: "What is included in a turnkey compressed air project?",
    a: "The agreed project scope can cover engineering, equipment supply, piping, installation, integration and commissioning. Exact inclusions, exclusions and responsibilities are confirmed in the project proposal.",
  },
  {
    q: "Can EutAir upgrade an existing compressor plant?",
    a: "Yes. Existing compressed air installations can be considered for expansion or modernisation. Equipment condition, available capacity, distribution requirements and site constraints need to be reviewed.",
  },
  {
    q: "Does a turnkey project include civil and electrical work?",
    a: "Not automatically. Relevant civil work, electrical connections and supporting utilities must be explicitly agreed in the project scope.",
  },
  {
    q: "How long does a compressed air installation take?",
    a: "The timeline depends on equipment availability, project complexity, site readiness, installation conditions and commissioning requirements. It is agreed separately for each project.",
  },
  {
    q: "Can I request maintenance support after installation?",
    a: "Yes. EutAir also provides AMC services and compressed air audits. Maintenance arrangements can be discussed for your completed system.",
  },
];

function Section({ children, className = "", id }) {
  return (
    <section id={id} className={`py-16 sm:py-20 lg:py-12 ${className}`}>
      {children}
    </section>
  );
}

function Line() {
  return (
    <div className="mt-5 h-1 w-16 rounded-full bg-orange-500" />
  );
}

function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <motion.div
      variants={up}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
      className={center ? "mx-auto mb-12 max-w-3xl text-center" : "mb-12 max-w-3xl"}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-100/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-700">
          <span className="h-2 w-2 rounded-full bg-orange-500" />
          {eyebrow}
        </span>
      )}

      <h2 className={`${heading} mt-5`}>
        {title}
      </h2>

      {center ? (
        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-orange-500" />
      ) : (
        <Line />
      )}

      {description && (
        <p className="mt-6 text-[16px] leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default function Turnkey() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-sky-50 py-16 sm:py-20 lg:py-12">

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-sky-200/40 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-orange-100/60 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(#075985_1px,transparent_1px),linear-gradient(90deg,#075985_1px,transparent_1px)] [background-size:42px_42px]" />
        </div>

        <div className={`${wrap} relative`}>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={group}
            >
              <motion.div variants={up}>
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-700 shadow-sm">
                  <Settings size={15} className="text-orange-500" />
                  Complete Industrial Air Solutions
                </span>
              </motion.div>

              <motion.h1
                variants={up}
                className="mt-7 text-4xl font-bold leading-[1.13] tracking-tight text-sky-950 sm:text-5xl lg:text-[58px]"
              >
                Turnkey{" "}
                <span className="text-sky-600">
                  Compressed Air Projects
                </span>{" "}
                for Industries
              </motion.h1>

              <motion.div variants={up}>
                <Line />
              </motion.div>

              <motion.p
                variants={up}
                className="mt-7 max-w-2xl text-[16px] leading-8 text-slate-600 sm:text-lg"
              >
                Get coordinated engineering, equipment supply, installation
                and commissioning support for your industrial compressed air
                project. EutAir helps factories plan complete air
                installations, upgrade existing networks and establish
                utilities for new production requirements.
              </motion.p>

              <motion.p
                variants={up}
                className="mt-4 max-w-2xl !text-[16px] leading-7 text-slate-500 sm:text-[16px]"
              >
                Bring the major stages of system implementation together
                under an agreed project scope, with attention to equipment
                compatibility and the complete installation.
              </motion.p>

              <motion.div
                variants={up}
                className="mt-9 flex flex-wrap gap-4"
              >
                <button
                  type="button"
                  onClick={openQuotePopup}
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
                >
                  Request a Project Quote
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </button>

                <a
                  href={phoneLink}
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-sky-200 bg-white px-7 py-4 text-sm font-bold text-sky-900 shadow-sm transition hover:-translate-y-1 hover:border-sky-400"
                >
                  <Phone size={17} className="text-sky-600" />
                  Call Our Team
                </a>
              </motion.div>

             
            </motion.div>

            {/* HERO OVERVIEW CARD */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-sky-200/50 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-sky-100 bg-white p-6 shadow-[0_25px_70px_rgba(14,116,144,0.12)] sm:p-8">

                <div className="flex items-center justify-between gap-4 border-b border-sky-100 pb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-sky-600">
                      Project Overview
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-sky-950">
                      Complete Air System
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                    <AirVent size={29} />
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  {[
                    {
                      icon: Gauge,
                      title: "System Engineering",
                      desc: "Air demand and equipment planning",
                    },
                    {
                      icon: PackageCheck,
                      title: "Equipment Supply",
                      desc: "Compressors and supporting products",
                    },
                    {
                      icon: Network,
                      title: "Piping & Distribution",
                      desc: "Industrial air network coordination",
                    },
                    {
                      icon: Wrench,
                      title: "Installation & Integration",
                      desc: "Equipment and utility coordination",
                    },
                    {
                      icon: ClipboardCheck,
                      title: "Testing & Commissioning",
                      desc: "System checks and project handover",
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="flex items-center gap-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 transition hover:border-sky-200 hover:bg-sky-50"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm">
                          <Icon size={22} />
                        </div>

                        <div className="min-w-0">
                          <h4 className="font-bold text-sky-950">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            {item.desc}
                          </p>
                        </div>

                        <span className="ml-auto text-sm font-bold text-sky-300">
                          0{index + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>

               

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <Section>
        <div className={wrap}>
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <motion.div
              variants={up}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
            >
              <span className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
                Understanding Turnkey Projects
              </span>

              <h2 className={`${heading} mt-4`}>
                What Is a Turnkey Compressed Air Project?
              </h2>

              <Line />

              <p className="mt-6 leading-8 text-slate-600">
                A turnkey compressed air project is a coordinated approach
                to delivering an industrial compressed air installation.
                Depending on project requirements, it may include system
                engineering, compressor and supporting equipment supply,
                piping installation, equipment integration, testing and
                commissioning.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Purchasing an air compressor is only one part of setting up
                an industrial air system. The compressor must work with the
                air dryer, filters, air receiver, piping, available utility
                connections and production demand.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                EutAir offers turnkey project support for new installations
                and existing system upgrades. Engineering and execution
                requirements can be discussed together to define
                responsibilities before procurement and implementation.
              </p>

              <Link
                href="/services/engineering-consultancy"
                className="mt-7 inline-flex items-center gap-2 font-bold text-sky-700 transition hover:text-orange-500"
              >
                Explore Engineering Consultancy
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              variants={up}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
              className="relative"
            >
              <div className="rounded-[2rem] border border-sky-100 bg-sky-50 p-6 sm:p-8">
                <div className="grid grid-cols-2 gap-4">

                  {[
                    { icon: Gauge, title: "Air Demand", text: "System requirement planning" },
                    { icon: Settings, title: "Equipment", text: "Suitable product selection" },
                    { icon: Network, title: "Distribution", text: "Piping and network planning" },
                    { icon: ClipboardCheck, title: "Commissioning", text: "Testing and handover" },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                          <Icon size={23} />
                        </div>

                        <h3 className="mt-5 font-bold text-sky-950">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {item.text}
                        </p>
                      </div>
                    );
                  })}

                </div>

                <div className="mt-5 rounded-2xl bg-sky-900 p-5 text-white">
                  <div className="flex items-center gap-3">
                    <CircleGauge size={25} className="text-sky-200" />
                    <h3 className="font-bold">One Coordinated Project Scope</h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-sky-100">
                    Plan the major system components together according to
                    your facility and production requirements.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </Section>

      {/* SERVICES */}
      <Section className="bg-sky-50/70">
        <div className={wrap}>
          <SectionHeading
            eyebrow="Our Project Scope"
            title="Scope of Our Turnkey Project Services"
            center
          />

          <motion.div
            variants={group}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {projectServices.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={up}
                  className="group rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-sky-200 hover:shadow-[0_20px_45px_rgba(14,116,144,0.10)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 transition group-hover:bg-sky-700 group-hover:text-white">
                      <Icon size={26} />
                    </div>
                   
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-sky-950">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-orange-500 transition-all group-hover:w-16" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* PROJECT PROCESS */}
      <Section className="bg-gray-50">
        <div className={wrap}>
          <SectionHeading
            eyebrow="Our Working Process"
            title="How Our Turnkey Compressed Air Projects Progress"
            center
          />

          <div className="relative">
            <div className="absolute left-6 top-8 hidden h-[calc(100%-64px)] w-px bg-sky-200 lg:left-1/2 lg:block" />

            <div className="space-y-5">
              {process.map((item, index) => {
                const Icon = item.icon;
                const reverse = index % 2 !== 0;

                return (
                  <motion.div
                    key={item.number}
                    variants={up}
                    initial="hidden"
                    whileInView="visible"
                    viewport={inView}
                    className={`relative grid items-center gap-5 lg:grid-cols-2 lg:gap-14 ${
                      reverse ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className={`flex ${reverse ? "lg:justify-start" : "lg:justify-end"}`}>
                      <div className="w-full rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition hover:shadow-lg sm:p-7">
                        <div className="flex items-start gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                            <Icon size={25} />
                          </div>

                          <div>
                          

                            <h3 className="mt-2 text-lg font-bold text-sky-950 sm:text-xl">
                              {item.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-600">
                              {item.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className={`hidden lg:flex ${reverse ? "justify-end" : "justify-start"}`}>
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-sky-100 text-lg font-bold text-sky-800 shadow-md">
                        {item.number}
                      </div>
                    </div>

                    <div className="absolute left-0 top-7 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-sky-100 text-sm font-bold text-sky-800 shadow-sm lg:hidden">
                      {item.number}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* BENEFITS */}
      <Section className="relative overflow-hidden bg-sky-950">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-sky-700/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />

        <div className={`${wrap} relative`}>
          <motion.div
            variants={up}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <span className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">
              Project Advantages
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Why Choose a Coordinated Turnkey Approach?
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-orange-500" />

          
          </motion.div>

          <motion.div
            variants={group}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={up}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition hover:-translate-y-1 hover:bg-white/[0.10] sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-sky-100/75">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* APPLICATIONS */}
      <Section className="bg-sky-50/70">
        <div className={wrap}>
          <SectionHeading
            eyebrow="Industrial Applications"
            title="Turnkey Solutions for Different Industrial Facilities"
            center
          />

          <motion.div
            variants={group}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="grid gap-6 lg:grid-cols-3"
          >
            {applications.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={up}
                  className="group overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative overflow-hidden bg-sky-100 p-7">
                    <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border-[18px] border-sky-200/70" />

                    <div className="relative flex items-center justify-between">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-sky-700 shadow-sm">
                        <Icon size={30} />
                      </div>
                    </div>
                  </div>

                  <div className="p-7">
                    <h3 className="text-xl font-bold text-sky-950">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Section>

      {/* LOCATION & SUPPORT */}
      <Section>
        <div className={wrap}>
          <div className="grid items-center gap-10 rounded-[2rem] border border-sky-100 bg-white p-7 shadow-[0_15px_50px_rgba(14,116,144,0.08)] sm:p-10 lg:grid-cols-[1fr_0.75fr] lg:p-12">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
                EutAir Equipments LLP
              </span>

              <h2 className={`${heading} mt-4`}>
                Discuss Your Industrial Project Requirements
              </h2>

              <Line />

              <p className="mt-6 leading-8 text-slate-600">
                EutAir is based in Paschim Vihar, New Delhi, and supports
                industrial project enquiries in Delhi. Our wider engineering
                business has experience with industrial projects in India
                and overseas.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Share your project location and scope to discuss the
                engineering, equipment and execution requirements.
              </p>

              <div className="mt-7 flex items-start gap-3 text-slate-600">
                <MapPin className="mt-1 shrink-0 text-sky-600" size={21} />
                <span className="text-sm leading-7">
                  Paschim Vihar, New Delhi, India
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-sky-50 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-sky-950">
                Connect With Our Team
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-500">
                Discuss your project scope and requirements with EutAir.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={phoneLink}
                  className="flex items-center gap-4 rounded-xl border border-sky-100 bg-white p-4 transition hover:border-sky-300"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <WhatsAppIcon className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Call Us</span>
                    <span className="font-bold text-sky-950">{PHONE}</span>
                  </div>
                </a>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-sky-100 bg-white p-4 transition hover:border-sky-300"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <WhatsAppIcon className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">WhatsApp</span>
                    <span className="font-bold text-sky-950">{WHATSAPP}</span>
                  </div>
                </a>

                <a
                  href={emailLink}
                  className="flex items-center gap-4 rounded-xl border border-sky-100 bg-white p-4 transition hover:border-sky-300"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <Mail size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs text-slate-500">Email Us</span>
                    <span className="break-all font-bold text-sky-950">{EMAIL}</span>
                  </div>
                </a>
              </div>
            </div>

          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-sky-50/70">
        <div className={`${wrap} max-w-5xl`}>
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            center
          />

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <motion.div
                  key={faq.q}
                  variants={up}
                  initial="hidden"
                  whileInView="visible"
                  viewport={inView}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen
                      ? "border-sky-300 shadow-md"
                      : "border-sky-100 shadow-sm"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sm font-bold text-sky-700">
                        0{index + 1}
                      </span>

                      <span className="font-bold leading-7 text-sky-950">
                        {faq.q}
                      </span>
                    </span>

                    <ChevronDown
                      size={21}
                      className={`shrink-0 text-sky-700 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-sky-100 px-6 pb-6 pt-4 pl-[4.5rem] text-sm leading-7 text-slate-600">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <Section className="relative overflow-hidden bg-sky-950">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className={`${wrap} relative`}>
          <motion.div
            variants={up}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-sky-200">
              <Settings size={15} />
              Start Your Project
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Start Your Turnkey Compressed Air Project
            </h2>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-orange-500" />

            <p className="mx-auto mt-6 max-w-3xl text-[16px] leading-8 text-sky-100/80 sm:text-lg">
              Whether you are establishing a new factory or planning an
              upgrade to your existing industrial air network, share your
              requirements with EutAir. Our team can discuss the engineering,
              equipment and execution scope suited to your facility.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={openQuotePopup}
                className="group inline-flex items-center gap-3 rounded-xl bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Request a Project Quote
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </button>

              <a
                href={phoneLink}
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/15"
              >
                <Phone size={17} />
                Call {PHONE}
              </a>
            </div>

            <p className="mt-7 text-sm text-sky-200/70">
              Email:{" "}
              <a
                href={emailLink}
                className="font-semibold text-white underline underline-offset-4"
              >
                {EMAIL}
              </a>
            </p>
          </motion.div>
        </div>
      </Section>

    </main>
  );
}
