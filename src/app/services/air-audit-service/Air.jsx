
"use client";

import { useState } from "react";
import { openQuotePopup } from "@/Components/openQuotePopup";
import { motion, MotionConfig } from "framer-motion";
import {
  Activity, Gauge, Zap, Search, Wind, ShieldCheck, ArrowRight,
  Phone, Mail, MapPin, Check, Plus, Factory,
  Car, Boxes, Wrench, ClipboardList, Settings, BarChart3,FlaskConical,
  Droplets, CircleAlert, ChartNoAxesCombined, Waves,
  Thermometer, Target, SlidersHorizontal, ArrowDownRight,
  CircleCheck, Network, ScanSearch, BatteryCharging
} from "lucide-react";
import WhatsAppIcon from "@/Components/WhatsAppIcon";

/* SAME EUTAIR COLOUR PALETTE */
const BG = {
  hero: { color: "bg-[#061a40]", image: "/VAYU about.webp" },
  intro: { color: "bg-white", image: "" },
  assessment: { color: "bg-slate-50", image: "" },
  warning: { color: "bg-white", image: "" },
  process: { color: "bg-[#f0f7fc]", image: "" },
  benefits: { color: "bg-white", image: "" },
  industries: { color: "bg-slate-50", image: "" },
  faq: { color: "bg-white", image: "" },
};

const PHONE = "+91 95829 11766";
const WHATSAPP = "+91 95829 11766";
const EMAIL = "support@eutair.com";

const tel = `tel:${PHONE.replace(/\s/g, "")}`;
const wa = `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

const heading =
  "text-2xl font-extrabold tracking-tight text-[#0b2a5b] sm:text-3xl lg:text-4xl";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300";

const card =
  "rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-blue-950/10";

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
  <span
    className={`mt-4 block h-1 w-16 rounded-full bg-orange-500 ${
      center ? "mx-auto" : ""
    }`}
  />
);

/* AUDIT ASSESSMENTS */
const assessments = [
  {
    icon: Search,
    number: "01",
    title: "Air Leak Detection and Loss Assessment",
    text: "Air escaping from pipes, hoses, couplings, valves or other connections increases demand without contributing to production. A leak assessment helps identify likely loss areas and prioritise corrective action. Leakage detection methods and survey conditions depend on plant access and the agreed audit scope.",
    tag: "Leak Assessment",
  },
  {
    icon: Gauge,
    number: "02",
    title: "Pressure Drop and Distribution Review",
    text: "The pressure available at the point of use may differ from the pressure at the compressor. Restrictions in piping, fittings, filters or other components can contribute to pressure loss. Reviewing the air network helps establish where further investigation may be required and whether the system can better meet process pressure needs.",
    tag: "Pressure Analysis",
  },
  {
    icon: Activity,
    number: "03",
    title: "Compressor Performance and Operating Patterns",
    text: "An effective air audit considers how compressors operate during different production conditions. Relevant operating data may include power consumption, loaded and unloaded running behaviour, working pressure and airflow where measurements are available. This information helps assess whether the current compressor configuration matches the demand pattern.",
    tag: "Performance Review",
  },
  {
    icon: Wind,
    number: "04",
    title: "Air Demand and End-Use Assessment",
    text: "Air demand changes when production machines start, stop or run at different speeds. Reviewing major compressed air users can reveal unnecessary consumption or demand peaks that affect system performance. The objective is to understand what the plant actually needs rather than assuming every machine uses its maximum rated air volume continuously.",
    tag: "Demand Assessment",
  },
  {
    icon: Droplets,
    number: "05",
    title: "Air Treatment and Storage Review",
    text: "Dryers, filters and air receivers influence the quality, pressure and availability of compressed air. An assessment may consider their condition and suitability, particularly when moisture, pressure instability or restrictions are affecting downstream equipment.",
    tag: "System Review",
  },
];

/* OPERATING CONCERNS */
const concerns = [
  [Zap, "Rising Electricity Costs", "Electricity costs are rising while production remains broadly unchanged."],
  [Activity, "Continuous Compressor Running", "The compressor continues running during periods of low production demand."],
  [Gauge, "Unstable Air Pressure", "Air-operated machines experience slow operation or inconsistent pressure."],
  [CircleAlert, "Frequent Air Leaks", "Frequent leaks, moisture issues or repeated service problems occur."],
  [Factory, "Production Expansion", "Production expansion is planned and you are unsure whether existing capacity is sufficient."],
  [Settings, "Multiple Compressor Operation", "Multiple compressors operate together without a clearly defined control strategy."],
];

/* AUDIT PROCESS */
const steps = [
  {
    icon: ClipboardList,
    title: "Understand the Existing Installation",
    text: "Share compressor specifications, equipment layout, operating schedules, required pressure and the issues experienced by your team. This establishes the objectives and scope of the assessment.",
  },
  {
    icon: Activity,
    title: "Review System Performance",
    text: "Depending on the agreed scope, relevant operating information can be collected or reviewed across compressor generation, air storage, distribution and end-use areas. A baseline helps distinguish normal production changes from avoidable performance losses.",
  },
  {
    icon: Search,
    title: "Identify Improvement Opportunities",
    text: "The review helps prioritise potential improvements such as addressing leakage, removing unnecessary restrictions, assessing control settings or evaluating suitability of existing equipment. Recommendations should be supported by observations or measurements, not assumptions about savings.",
  },
  {
    icon: Target,
    title: "Plan Corrective Actions",
    text: "Discuss practical steps, estimated requirements and suitable priorities with the engineering team. EutAir also provides compressed air engineering consultancy if the findings indicate that system redesign, capacity changes or distribution upgrades are needed.",
  },
];

/* BENEFITS */
const benefits = [
  {
    icon: BarChart3,
    title: "Better Understanding of Energy Consumption",
    text: "An audit gives maintenance managers and utility teams a clearer picture of where compressed air is being used and where avoidable operating losses may arise. This helps decisions about energy efficiency focus on relevant improvements.",
  },
  {
    icon: Gauge,
    title: "More Consistent Air Availability",
    text: "Investigating pressure loss and demand variations can help identify the causes of unreliable air delivery. Addressing those causes may improve the performance of machines that depend on stable working pressure.",
  },
  {
    icon: ShieldCheck,
    title: "Better Decisions About Equipment Investment",
    text: "New compressors are not always the first solution to an air shortage. Depending on the findings, leak repairs, maintenance, storage adjustments or changes to the distribution network may be more appropriate. Actual changes should be evaluated against the plant's requirements.",
  },
];

/* INDUSTRIES */
const industries = [
  [Car, "Automotive Facilities"],
  [Factory, "Manufacturing Plants"],
  [Wrench, "Fabrication Workshops"],
  [Boxes, "Textile Operations"],
  [Network, "Packaging Lines"],
  [FlaskConical, "Process Industries"],
];

/* FAQ */
const faqs = [
  [
    "What is the difference between an air audit and compressor maintenance?",
    "Maintenance focuses on equipment upkeep and servicing. An air audit reviews how the wider system performs, including energy use, distribution and demand. Both can be useful together. Our air compressor AMC services can be discussed when the findings indicate maintenance-related problems.",
  ],
  [
    "Can a compressed air audit reduce electricity consumption?",
    "It can identify opportunities for reducing avoidable losses. The actual reduction depends on measured performance, the corrective actions taken and subsequent operating conditions.",
  ],
  [
    "Can leaks be checked without stopping all production?",
    "Some inspections may be possible while the plant operates. Other measurements may require specific operating conditions or planned access. The method should be discussed before the survey.",
  ],
  [
    "Will the audit recommend a variable-speed compressor?",
    "Only if the findings support that option. Variable-speed equipment may suit changing air demand, while other control or system improvements may be more suitable in different circumstances.",
  ],
  [
    "How much does an industrial air audit cost?",
    "The quotation depends on the number of compressors, site size, assessment depth, measurement requirements and expected deliverables.",
  ],
];

export default function Air({ showHeader = true }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip bg-white text-slate-700">

        {/* =====================================
            HERO - ENGINEERING DASHBOARD DESIGN
        ====================================== */}
        <Section name="hero" className="relative isolate overflow-hidden">

          <div className="absolute inset-0 bg-gradient-to-r from-[#04142f]/95 via-[#061a40]/90 to-[#061a40]/65" />

          <div className="absolute -right-20 top-0 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-5 top-16 h-72 w-72 rounded-full border border-white/10" />

          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-orange-500 via-orange-300 to-transparent" />

          <div className={`${wrap} relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28`}>

            <motion.div
              variants={group}
              initial="hidden"
              animate="show"
              className="text-center lg:text-left"
            >
              <motion.span
                variants={up}
                className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-300"
              >
                <Activity size={16} />
                Compressed Air Performance
              </motion.span>

              <motion.h1
                variants={up}
                className="mt-6 text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                Compressed Air
                <span className="mt-2 block text-orange-500">
                  Audit Services
                </span>
              </motion.h1>

              <motion.p
                variants={up}
                className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-200 sm:text-base lg:mx-0"
              >
                Discover where your compressed air system is losing energy, pressure or useful capacity. EutAir Equipments LLP provides compressed air audit services to help industrial facilities understand existing system performance and identify practical improvements.
              </motion.p>

              <motion.p
                variants={up}
                className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300 lg:mx-0"
              >
                If your compressors run for long hours, pressure fluctuations affect machines, or electricity consumption has increased without a similar rise in production, an air audit is a useful starting point.
              </motion.p>

              <motion.div
                variants={up}
                className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
              >
                <button
                  type="button"
                  onClick={openQuotePopup}
                  className={`${btn} bg-orange-600 text-white shadow-lg shadow-orange-950/20 hover:bg-orange-700`}
                >
                  Request an Air Audit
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

            {/* VISUAL AUDIT PANEL */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="rounded-3xl border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">

                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-200">
                      System Overview
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-white">
                      Air Performance Audit
                    </h3>
                  </div>

                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
                    <Gauge size={25} />
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    [Gauge, "Air Pressure", "Pressure Review"],
                    [Zap, "Power Usage", "Energy Review"],
                    [Wind, "Air Leakage", "Leak Assessment"],
                    [Activity, "Air Demand", "Usage Analysis"],
                  ].map(([Icon, title, label]) => (
                    <div
                      key={title}
                      className="rounded-2xl border border-white/10 bg-white/[0.07] p-4"
                    >
                      <Icon size={23} className="text-orange-400" />
                      <p className="mt-4 text-sm font-bold text-white">
                        {title}
                      </p>
                      <p className="mt-1 text-xs text-blue-200">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-[#04152f]/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">
                      System Assessment
                    </span>
                    <Activity size={18} className="text-orange-400" />
                  </div>

                  <div className="mt-4 space-y-3">
                    {[
                      ["Energy Performance", "bg-orange-500"],
                      ["Pressure Distribution", "bg-sky-400"],
                      ["Air Demand", "bg-orange-400"],
                    ].map(([label, color]) => (
                      <div key={label}>
                        <div className="mb-2 flex items-center justify-between text-xs text-blue-100">
                          <span>{label}</span>
                          <Check size={14} className="text-green-400" />
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div className={`h-full w-full rounded-full ${color}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-center text-[10px] leading-5 text-blue-200">
                  Audit parameters depend on the agreed assessment scope.
                </p>
              </div>

              <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xl sm:flex">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <ScanSearch size={22} />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#0b2a5b]">
                    Engineering Review
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Performance & Efficiency
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Section>

        {/* =====================================
            INTRO - SPLIT LAYOUT
        ====================================== */}
        <Section name="intro" className="py-14 sm:py-16 lg:py-12">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center`}>

            <motion.div
              variants={up}
              {...inView}
              className="relative overflow-hidden rounded-3xl bg-[#061a40] p-7 text-white sm:p-9"
            >
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />

              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500">
                  <ScanSearch size={29} />
                </span>

                <h2 className="mt-6 text-2xl font-extrabold leading-tight sm:text-3xl">
                  What Is a Compressed Air Audit?
                </h2>

                <span className="mt-4 block h-1 w-14 rounded-full bg-orange-500" />

                <p className="mt-5 text-sm leading-7 text-blue-100">
                  A compressed air audit is a systematic review of how compressed air is produced, transported and consumed across a facility.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={up}
              {...inView}
              className="space-y-5"
            >
              <p className="text-sm leading-8 text-slate-600 sm:text-base">
                It helps identify problems that may not be visible when engineers look only at the compressor's rated capacity or the pressure displayed on its control panel.
              </p>

              <div className="rounded-2xl border-l-4 border-orange-500 bg-sky-50 p-5 sm:p-6">
                <div className="flex gap-3">
                  <span className="mt-1 text-orange-600">
                    <CircleAlert size={22} />
                  </span>

                  <p className="text-sm leading-7 text-slate-600 sm:text-base">
                    For example, a machine at the far end of a production line may receive inadequate pressure even though the compressor reaches its set pressure. The problem could be related to distribution restrictions, excessive demand, leaks or maintenance conditions rather than a shortage of compressor capacity.
                  </p>
                </div>
              </div>

              <p className="text-sm leading-8 text-slate-600 sm:text-base">
                EutAir's compressed air audit services help building and production teams examine these issues before planning corrective work or investing in new equipment. The extent of measurements, testing and reporting is agreed according to the facility's requirements.
              </p>
            </motion.div>
          </div>
        </Section>

      
{/* =====================================
    AUDIT ASSESSMENTS - BOX CARDS
====================================== */}
<Section name="assessment" className="py-14 sm:py-16 lg:py-12">
  <div className={wrap}>

    <motion.div
      variants={up}
      {...inView}
      className="mb-10 text-center"
    >
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
        Technical Assessment
      </span>

      <h2 className={`${heading} mt-3`}>
        What Our Compressed Air Audit Services Assess
      </h2>

      <Line center />
    </motion.div>

    <motion.div
      variants={group}
      {...inView}
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {assessments.map((item, i) => {
        const Icon = item.icon;

        return (
          <motion.article
            key={item.number}
            variants={up}
            whileHover={{ y: -7 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-orange-300 hover:shadow-xl hover:shadow-blue-900/10 sm:p-7"
          >
            {/* Decorative number */}
            <span className="absolute right-5 top-4 text-5xl font-black text-slate-100 transition group-hover:text-orange-50">
              {item.number}
            </span>

            {/* Icon */}
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b2a5b] text-white transition-all duration-300 group-hover:bg-orange-500 group-hover:shadow-lg group-hover:shadow-orange-500/20">
              <Icon size={27} />
            </div>

            {/* Tag */}
            <span className="mt-5 inline-flex rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-orange-600">
              {item.tag}
            </span>

            {/* Content */}
            <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#0b2a5b]">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              {item.text}
            </p>

            {/* Bottom accent */}
            <div className="mt-6 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-full" />
          </motion.article>
        );
      })}
    </motion.div>

  </div>
</Section>


        {/* =====================================
            WARNING SIGNS - DARK SECTION
        ====================================== */}
        <Section name="warning" className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-12">
          <div className={`${wrap} relative`}>

            <motion.div
              variants={up}
              {...inView}
              className="mb-9 text-center"
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Identify System Issues
              </span>

              <h2 className={`${heading} mt-3`}>
                When Does Your Facility Need an Air Audit?
              </h2>

              <Line center />
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {concerns.map(([Icon, title, text], i) => (
                <motion.div
                  key={title}
                  variants={up}
                  {...inView}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
                >
                  <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-slate-50 transition group-hover:bg-orange-50" />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0b4a8f] transition group-hover:bg-orange-500 group-hover:text-white">
                        <Icon size={24} />
                      </span>

                      <span className="text-2xl font-black text-slate-100">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-extrabold text-[#0b2a5b]">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      {text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* =====================================
            PROCESS - VERTICAL TIMELINE
        ====================================== */}
        <Section name="process" className="relative overflow-hidden py-14 sm:py-16 lg:py-12">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" />

          <div className={`${wrap} relative`}>
            <motion.div
              variants={up}
              {...inView}
              className="text-center"
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Our Working Method
              </span>

              <h2 className={`${heading} mt-3`}>
                How a Compressed Air Audit Works
              </h2>

              <Line center />
            </motion.div>

            <div className="relative mx-auto mt-12 max-w-5xl">

              <div className="absolute bottom-10 left-[27px] top-10 hidden w-px bg-gradient-to-b from-orange-500 via-blue-300 to-transparent sm:block md:left-[35px]" />

              <div className="space-y-5">
                {steps.map((item, i) => {
                  const Icon = item.icon;

                  return (
                    <motion.article
                      key={item.title}
                      variants={up}
                      {...inView}
                      className="relative grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg sm:grid-cols-[70px_1fr] sm:items-center sm:p-7"
                    >
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b2a5b] text-white shadow-lg shadow-blue-900/20">
                        <Icon size={25} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-black tracking-widest text-orange-600">
                            STEP 0{i + 1}
                          </span>

                          <span className="h-px w-10 bg-orange-300" />
                        </div>

                        <h3 className="mt-2 text-lg font-extrabold text-[#0b2a5b]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-slate-600">
                          {item.text}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </Section>

        {/* =====================================
            BENEFITS - THREE COLUMN DESIGN
        ====================================== */}
        <Section name="benefits" className="py-14 sm:py-16 lg:py-12">
          <div className={wrap}>

            <motion.div
              variants={up}
              {...inView}
              className="mb-10 text-center"
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                System Improvement
              </span>

              <h2 className={`${heading} mt-3`}>
                Benefits of Compressed Air System Optimisation
              </h2>

              <Line center />
            </motion.div>

            <motion.div
              variants={group}
              {...inView}
              className="grid gap-5 md:grid-cols-3"
            >
              {benefits.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    variants={up}
                    className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-7"
                  >
                    <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-sky-50 transition group-hover:bg-orange-50" />

                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b2a5b] text-white transition group-hover:bg-orange-500">
                          <Icon size={27} />
                        </span>

                        <span className="text-4xl font-black text-slate-100">
                          0{i + 1}
                        </span>
                      </div>

                      <h3 className="mt-7 text-lg font-extrabold leading-snug text-[#0b2a5b]">
                        {item.title}
                      </h3>

                      <span className="mt-3 block h-1 w-12 rounded-full bg-orange-500 transition-all group-hover:w-20" />

                      <p className="mt-4 text-sm leading-7 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </Section>

        {/* =====================================
            INDUSTRIES - DARK LEFT PANEL
        ====================================== */}
        <Section name="industries" className="py-14 sm:py-16 lg:py-12">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center`}>

            <motion.div
              variants={up}
              {...inView}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b4a8f] to-[#061a40] p-7 text-white sm:p-9"
            >
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />

              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500">
                  <Factory size={29} />
                </span>

                <h2 className="mt-6 text-2xl font-extrabold leading-tight sm:text-3xl">
                  Compressed Air Audit Services for Industries
                </h2>

                <span className="mt-4 block h-1 w-14 rounded-full bg-orange-500" />

                <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
                  EutAir supports audit discussions for automotive facilities, manufacturing plants, fabrication workshops, textile operations, packaging lines and process industries. Facilities with multiple shifts or varying air requirements may particularly benefit from understanding their consumption patterns.
                </p>

                <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                  Based in New Delhi, EutAir supports industrial customers looking to improve compressed air performance in India. Share your location, number of compressors and operating concerns to discuss the appropriate assessment.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={group}
              {...inView}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              {industries.map(([Icon, label]) => (
                <motion.div
                  key={label}
                  variants={up}
                  className={`${card} flex min-h-36 flex-col items-center justify-center gap-4 p-4 text-center`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-[#0b4a8f]">
                    <Icon size={27} />
                  </span>

                  <span className="text-sm font-bold leading-5 text-[#0b2a5b]">
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Section>

        {/* =====================================
            FAQ - INTERACTIVE ACCORDION
        ====================================== */}
        <Section name="faq" className="py-14 sm:py-16 lg:py-12">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start`}>

            <motion.div
              variants={up}
              {...inView}
              className="lg:sticky lg:top-8"
            >
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Need More Information?
              </span>

              <h2 className={`${heading} mt-3`}>
                Frequently Asked Questions
              </h2>

              <Line />

              <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
                Find answers to common questions about compressed air audits, energy efficiency, leakage detection and system performance.
              </p>
            </motion.div>

            <div className="space-y-3">
              {faqs.map(([q, a], i) => (
                <motion.div
                  key={q}
                  variants={up}
                  {...inView}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    openFaq === i
                      ? "border-orange-200 bg-orange-50/40 shadow-sm"
                      : "border-slate-200 bg-white hover:border-blue-200"
                  }`}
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

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                        openFaq === i
                          ? "rotate-45 bg-orange-500 text-white"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      <Plus size={20} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      openFaq === i
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    }`}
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
        </Section>

        {/* =====================================
            FINAL CTA - CONTACT DESIGN
        ====================================== */}
        <section className="relative overflow-hidden bg-[#061a40] py-14 sm:py-16 lg:py-12">

          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full border border-white/10" />
          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-orange-500 via-orange-300 to-transparent" />

          <div className={`${wrap} relative`}>
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">

              <motion.div variants={up} {...inView}>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-300">
                  <Activity size={15} />
                  Compressed Air Solutions
                </span>

                <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                  Request Your
                  <span className="block text-orange-500">
                    Compressed Air Audit
                  </span>
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                  Find out whether your existing air system can work more effectively before investing in additional capacity. Contact EutAir to discuss compressed air audit services suited to your plant's operating requirements.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={openQuotePopup}
                    className={`${btn} bg-orange-600 text-white hover:bg-orange-700`}
                  >
                    Request an Air Audit
                    <ArrowRight size={18} />
                  </button>

                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btn} border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[#0b2a5b]`}
                  >
                    <WhatsAppIcon className="h-[19px] w-[19px] text-green-400" />
                    WhatsApp Now
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={up}
                {...inView}
                className="rounded-3xl border border-white/15 bg-white/[0.08] p-6 backdrop-blur-xl sm:p-8"
              >
                <h3 className="text-xl font-extrabold text-white">
                  Contact EutAir
                </h3>

                <span className="mt-3 block h-1 w-12 rounded-full bg-orange-500" />

                <div className="mt-7 space-y-6">

                  {[
                    [Phone, "Call Us", PHONE, tel],
                    [WhatsAppIcon, "WhatsApp", WHATSAPP, wa],
                    [Mail, "Email Us", EMAIL, `mailto:${EMAIL}`],
                  ].map(([Icon, label, value, href]) => (
                    <a
                      key={label}
                      href={href}
                      target={label === "WhatsApp" ? "_blank" : undefined}
                      rel={label === "WhatsApp" ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                        <Icon size={22} />
                      </span>

                      <span className="min-w-0">
                        <span className="block text-xs text-blue-200">
                          {label}
                        </span>

                        <span className="mt-1 block break-all text-sm font-bold text-white transition group-hover:text-orange-300 sm:text-base">
                          {value}
                        </span>
                      </span>
                    </a>
                  ))}

                </div>
              </motion.div>
            </div>
          </div>
        </section>

      </main>
    </MotionConfig>
  );
}
