
"use client";

import { useState } from "react";
import { openQuotePopup } from "@/Components/openQuotePopup";
import WhatsAppIcon from "@/Components/WhatsAppIcon";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Factory,
  Recycle,
  Waves,
  Settings,
  FlaskConical,
  ShieldCheck,
  Gauge,
  Leaf,
  Building2,
  Workflow,
  Phone,
  Mail,
  Factory as Industry,
  Cog,
  Pipette,
  Sprout,
} from "lucide-react";

const PHONE = "+91 95829 11766";
const WHATSAPP = "+91 95829 11766";
const EMAIL = "support@eutair.com";

const solutions = [
  {
    number: "01",
    title: "Effluent Treatment Plant (ETP)",
    subtitle: "Industrial Wastewater Treatment",
    description:
      "ETP solutions designed to treat industrial wastewater by addressing project-specific contaminants and discharge requirements.",
    icon: Factory,
    features: [
      "Industrial effluent treatment",
      "Physical and chemical treatment",
      "Biological treatment options",
      "Treated water management",
    ],
    color: "sky",
  },
  {
    number: "02",
    title: "Sewage Treatment Plant (STP)",
    subtitle: "Domestic Wastewater Treatment",
    description:
      "STP systems designed to manage sewage from commercial, residential and institutional facilities.",
    icon: Droplets,
    features: [
      "Sewage collection and treatment",
      "Biological treatment processes",
      "Filtration and disinfection",
      "Treated water reuse planning",
    ],
    color: "orange",
  },
  {
    number: "03",
    title: "Zero Liquid Discharge (ZLD)",
    subtitle: "Water Recovery Solutions",
    description:
      "ZLD engineering solutions focused on water recovery, wastewater minimisation and responsible management of residual streams.",
    icon: Recycle,
    features: [
      "Water recovery planning",
      "Wastewater concentration",
      "Resource recovery options",
      "Residual stream management",
    ],
    color: "navy",
  },
];

const additionalServices = [
  {
    icon: Settings,
    title: "Packaged Treatment Plants",
    text: "Compact and integrated treatment solutions planned around available space, capacity and project requirements.",
  },
  {
    icon: Waves,
    title: "Filtration Systems",
    text: "Filtration solutions to support water clarification and improve treated water quality.",
  },
  {
    icon: Recycle,
    title: "Water Recycling & Reuse",
    text: "Systems designed to support reuse opportunities and reduce freshwater demand wherever feasible.",
  },
  {
    icon: FlaskConical,
    title: "Treatment Process Selection",
    text: "Process selection based on wastewater characteristics, treatment objectives and applicable requirements.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Water Analysis",
    text: "Understand wastewater characteristics, flow and treatment objectives.",
    icon: FlaskConical,
  },
  {
    number: "02",
    title: "Process Planning",
    text: "Identify suitable treatment technologies and process configuration.",
    icon: Workflow,
  },
  {
    number: "03",
    title: "Engineering Design",
    text: "Develop system layouts, equipment selection and engineering details.",
    icon: Settings,
  },
  {
    number: "04",
    title: "Implementation",
    text: "Coordinate project execution, installation and system integration.",
    icon: Cog,
  },
  {
    number: "05",
    title: "Performance Review",
    text: "Review system operation against defined project requirements.",
    icon: Gauge,
  },
];

const benefits = [
  {
    icon: Droplets,
    title: "Responsible Water Management",
    text: "Plan treatment systems that support better wastewater management and water conservation.",
  },
  {
    icon: Recycle,
    title: "Water Reuse Opportunities",
    text: "Explore suitable recycling and reuse applications based on treated water quality.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance-Oriented Planning",
    text: "Consider applicable discharge requirements and project-specific environmental objectives.",
  },
  {
    icon: Settings,
    title: "Application-Based Engineering",
    text: "Select processes and equipment according to wastewater characteristics and operating needs.",
  },
];

const industries = [
  { icon: Factory, title: "Manufacturing Industries" },
  { icon: Pipette, title: "Chemical & Pharmaceutical" },
  { icon: Industry, title: "Food & Beverage Processing" },
  { icon: Building2, title: "Commercial Buildings" },
  { icon: Sprout, title: "Textile & Processing Units" },
  { icon: Waves, title: "Institutional Facilities" },
];

const faqs = [
  {
    q: "What are wastewater engineering services?",
    a: "Wastewater engineering services involve planning, designing and developing systems for the collection, treatment, filtration, recycling and responsible management of wastewater from industrial, commercial and domestic applications.",
  },
  {
    q: "What is the difference between an ETP and an STP?",
    a: "An Effluent Treatment Plant (ETP) is generally designed to treat industrial wastewater, while a Sewage Treatment Plant (STP) is designed to treat domestic sewage from residential, commercial and institutional facilities. The treatment process depends on the wastewater characteristics.",
  },
  {
    q: "What is a Zero Liquid Discharge system?",
    a: "A Zero Liquid Discharge (ZLD) system is designed to recover water from wastewater and minimise liquid discharge. The system may involve multiple treatment, concentration and recovery processes depending on the project.",
  },
  {
    q: "Can treated wastewater be reused?",
    a: "Treated wastewater may be reused for suitable applications such as utility operations, gardening, cooling or flushing, depending on the treatment quality, intended use and applicable requirements.",
  },
  {
    q: "How is a wastewater treatment plant designed?",
    a: "Design begins with an assessment of wastewater characteristics, flow rate, treatment objectives, available space and applicable requirements. Suitable treatment processes and equipment are then selected for the project.",
  },
  {
    q: "Which industries require wastewater treatment systems?",
    a: "Manufacturing, chemical, pharmaceutical, textile, food processing, commercial and institutional facilities may require wastewater treatment systems depending on their operations and wastewater generation.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Wastewater() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white text-[#071B3A]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071B3A]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#38BDF8]/10 blur-[100px]" />
          <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-[#F97316]/10 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:55px_55px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:py-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-4 py-2 text-sm font-semibold text-[#7DD3FC]">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              ENGINEERING • TREATMENT • WATER REUSE
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[62px]">
              Advanced{" "}
              <span className="text-[#38BDF8]">
                Wastewater Engineering
              </span>{" "}
              Services
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Engineered wastewater treatment solutions for industrial,
              commercial and institutional applications. From ETP and STP
              systems to ZLD and water reuse planning, we focus on practical
              engineering for responsible water management.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={openQuotePopup}
                className="inline-flex items-center gap-3 rounded-lg bg-[#F97316] px-7 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Discuss Your Project
                <ArrowUpRight size={19} />
              </button>

              <a
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-3 rounded-lg border border-white/25 px-7 py-4 font-bold text-white transition hover:border-[#38BDF8] hover:bg-white/10"
              >
                <Phone size={18} />
                Call Our Team
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#38BDF8]" />
                Application-Based Design
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#38BDF8]" />
                Integrated Solutions
              </span>
            </div>
          </motion.div>

          {/* HERO TECHNICAL VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div className="absolute -inset-5 rounded-[35px] bg-[#38BDF8]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0D2B50] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-bold tracking-[.2em] text-[#38BDF8]">
                    WATER TREATMENT SYSTEM
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-white">
                    Integrated Process
                  </h2>
                </div>
                <div className="rounded-xl bg-[#38BDF8]/10 p-3 text-[#38BDF8]">
                  <Droplets size={27} />
                </div>
              </div>

              <div className="relative py-8">
                <div className="absolute bottom-10 left-1/2 top-10 w-px -translate-x-1/2 border-l border-dashed border-[#38BDF8]/40" />

                {[
                  { title: "Wastewater Inlet", sub: "Collection & screening", icon: Waves, color: "sky" },
                  { title: "Primary Treatment", sub: "Initial separation", icon: FlaskConical, color: "orange" },
                  { title: "Biological Treatment", sub: "Process-based treatment", icon: Recycle, color: "sky" },
                  { title: "Filtration & Reuse", sub: "Final treatment stage", icon: Droplets, color: "orange" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="relative z-10 mb-4 flex items-center gap-4 last:mb-0">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${item.color === "sky" ? "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]" : "border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]"}`}>
                        <Icon size={22} />
                      </div>
                      <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#12365F] px-4 py-3">
                        <p className="font-bold text-white">{item.title}</p>
                        <p className="mt-1 text-xs text-slate-400">{item.sub}</p>
                      </div>
                      <span className="text-xs font-bold text-slate-500">0{i + 1}</span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                {[
                  ["ETP", "Industrial"],
                  ["STP", "Sewage"],
                  ["ZLD", "Recovery"],
                ].map(([name, label]) => (
                  <div key={name} className="rounded-xl bg-white/5 px-2 py-3 text-center">
                    <p className="text-lg font-semibold text-[#38BDF8]">{name}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-white/10 bg-[#F97316] px-5 py-3 text-sm font-bold text-white shadow-xl sm:block">
              Engineering for Water Reuse
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#F0F9FF] py-20 lg:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold uppercase tracking-[.2em] text-[#F97316]">
              Wastewater Solutions
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-4xl">
              Engineering Better Ways to Manage Water
            </h2>
            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#38BDF8]" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-base leading-8 text-slate-600">
              Effective wastewater management requires more than selecting
              treatment equipment. It involves understanding wastewater
              characteristics, identifying suitable processes and planning
              systems around the needs of each facility.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-600">
              EutAir Equipments LLP provides wastewater engineering support
              for projects requiring effluent treatment, sewage treatment,
              water filtration and reuse solutions. Our approach considers
              process requirements, plant configuration, operational
              considerations and project-specific objectives.
            </p>
            <Link
              href="/services/engineering-consultancy"
              className="mt-7 inline-flex items-center gap-3 font-bold text-[#071B3A] transition hover:text-[#F97316]"
            >
              Explore Engineering Consultancy
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MAIN SOLUTIONS */}
      <section className="py-20 lg:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[.2em] text-[#F97316]">
              Our Core Solutions
            </span>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-4xl">
              Wastewater Treatment Systems
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              Treatment solutions planned around the source of wastewater,
              required treatment quality and intended application.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {solutions.map((item, index) => {
              const Icon = item.icon;
              const isOrange = item.color === "orange";
              const isNavy = item.color === "navy";

              return (
                <motion.article
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_12px_40px_rgba(7,27,58,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_55px_rgba(7,27,58,0.12)]"
                >
                  <div className={`absolute right-0 top-0 h-28 w-28 rounded-bl-[100px] ${isOrange ? "bg-orange-50" : isNavy ? "bg-blue-50" : "bg-sky-50"}`} />

                  <div className="relative flex items-start justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${isOrange ? "bg-[#F97316] text-white" : isNavy ? "bg-[#071B3A] text-white" : "bg-[#38BDF8] text-[#071B3A]"}`}>
                      <Icon size={27} />
                    </div>
                    <span className="text-4xl font-black text-slate-100">
                      {item.number}
                    </span>
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-[.15em] text-[#F97316]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-4 min-h-[104px] leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="my-6 h-px bg-slate-100" />

                  <ul className="space-y-3">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#38BDF8]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ADDITIONAL SERVICES */}
      <section className="bg-[#071B3A] py-20 text-white lg:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-[.2em] text-[#38BDF8]">
                More Engineering Capabilities
              </span>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-4xl">
                Integrated Water Treatment Services
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-300">
              Supporting treatment system planning through complementary
              processes and water management solutions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {additionalServices.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition hover:border-[#38BDF8]/50 hover:bg-white/[0.1]"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS FLOW */}
      <section className="overflow-hidden bg-[#F0F9FF] py-20 lg:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[.2em] text-[#F97316]">
              Our Engineering Approach
            </span>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-4xl">
              From Assessment to Implementation
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              A structured project approach helps align treatment technology,
              engineering design and implementation requirements.
            </p>
          </div>

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="absolute left-[10%] right-[10%] top-8 hidden border-t-2 border-dashed border-[#38BDF8]/50 lg:block" />

            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative text-center"
                >
                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[#F0F9FF] bg-[#071B3A] text-[#38BDF8] shadow-lg">
                    <Icon size={25} />
                  </div>
                  <span className="mt-5 block text-xs font-black tracking-[.2em] text-[#F97316]">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-[220px] text-sm leading-7 text-slate-500">
                    {step.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 lg:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[.2em] text-[#F97316]">
              Why Wastewater Engineering Matters
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-4xl">
              Better Treatment Planning. Smarter Water Management.
            </h2>
            <p className="mt-6 leading-8 text-slate-500">
              A properly planned wastewater treatment system can help
              facilities manage wastewater responsibly, evaluate reuse
              opportunities and align treatment processes with their
              operational and environmental objectives.
            </p>
            <Link
              href="/services/turnkey-projects"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#071B3A] px-6 py-4 font-bold text-white transition hover:bg-[#123A66]"
            >
              Explore Turnkey Projects
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#38BDF8] hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0284C7]">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-[#F0F9FF] py-20 lg:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[.2em] text-[#F97316]">
              Industries We Support
            </span>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-4xl">
              Wastewater Solutions Across Industries
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              Treatment requirements vary by industry, process and wastewater
              composition. Solutions are planned around the specific
              application.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {industries.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:-translate-y-1 hover:border-[#38BDF8] hover:shadow-lg"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071B3A] text-[#38BDF8] transition group-hover:bg-[#38BDF8] group-hover:text-[#071B3A]">
                    <Icon size={26} />
                  </div>
                  <h3 className="mt-4 text-sm font-bold leading-6">
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[.2em] text-[#F97316]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              Wastewater Engineering FAQs
            </h2>
            <p className="mt-5 leading-8 text-slate-500">
              Find answers to common questions about wastewater treatment
              systems, engineering and water reuse.
            </p>

            <div className="mt-8 rounded-2xl bg-[#071B3A] p-6 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">
                Need More Information?
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Discuss your wastewater treatment requirements with our team.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-bold text-[#38BDF8] hover:text-white"
              >
                <WhatsAppIcon className="h-[17px] w-[17px]" /> Ask Your Question <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-xl border transition ${isOpen ? "border-[#38BDF8] bg-[#F0F9FF]" : "border-slate-200 bg-white"}`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="font-bold leading-6 text-[#071B3A]">
                      {faq.q}
                    </span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "rotate-180 bg-[#071B3A] text-white" : "bg-slate-100 text-[#071B3A]"}`}>
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6">
                      <div className="h-px bg-[#38BDF8]/30" />
                      <p className="pt-4 text-sm leading-7 text-slate-600">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-[#071B3A] py-20 lg:py-12">
        <div className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-[#38BDF8]/15 blur-[90px]" />
        <div className="absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-[#F97316]/15 blur-[90px]" />

        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
            <Droplets size={32} />
          </div>

          <span className="mt-7 block text-sm font-semibold uppercase tracking-[.2em] text-[#38BDF8]">
            Let's Discuss Your Requirements
          </span>

          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-4xl">
            Looking for Wastewater Engineering Solutions?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Connect with EutAir Equipments LLP to discuss your ETP, STP, ZLD,
            filtration or water reuse project requirements.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={openQuotePopup}
              className="inline-flex items-center gap-3 rounded-lg bg-[#F97316] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-orange-600"
            >
              <WhatsAppIcon className="h-[19px] w-[19px]" />
              Get Project Consultation
              <ArrowUpRight size={18} />
            </button>

            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-3 rounded-lg border border-white/25 px-7 py-4 font-bold text-white transition hover:border-[#38BDF8] hover:bg-white/10"
            >
              <Phone size={18} />
              {PHONE}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400">
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 transition hover:text-[#38BDF8]">
              <Mail size={16} />
              {EMAIL}
            </a>
            <span className="hidden h-1 w-1 rounded-full bg-slate-500 sm:block" />
            <span>EutAir Equipments LLP</span>
          </div>
        </div>
      </section>

    </main>
  );
}
