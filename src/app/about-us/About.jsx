"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion, MotionConfig } from "framer-motion";
import { Wind, Gauge, Filter, Wrench, Settings2, Target, Eye, Globe2, ClipboardCheck, Compass, Droplets, ChevronDown, MapPin, MessagesSquare, Factory, Headset } from "lucide-react";
import { openQuotePopup } from "@/Components/openQuotePopup";

const h2 = "text-2xl font-bold text-center text-sky-950 sm:text-3xl md:text-4xl";

const vayuTypes = [
  { icon: Wind, name: "Fixed-speed screw air compressors", text: "Fixed-speed compressors operate at a constant motor speed and can be a practical option where air demand remains relatively steady. They are often considered for applications where machines run consistently during production shifts.", card: "bg-sky-600 text-white" },
  { icon: Gauge, name: "Variable-speed screw air compressors", text: "Variable-speed compressors adjust motor speed to suit changing air demand within their operating range. This option may suit plants with variable production patterns. The appropriate compressor depends on actual demand, pressure and operating conditions.", card: "bg-sky-100" },
  { icon: Filter, name: "Complete compressed air equipment", text: "A compressed air system may also need air dryers, filters and receivers to provide air at the required quality and pressure. Selecting these components together helps customers plan an installation that meets the intended application, rather than considering the compressor in isolation.", card: "bg-white ring-1 ring-sky-200" },
];

const services = [
  { icon: Wrench, name: "Air compressor AMC services", text: "Planned maintenance support for industrial compressed air installations. Discuss preventive servicing, periodic inspection and breakdown support under an agreed annual maintenance contract.", span: "lg:col-span-3 bg-sky-600 text-white" },
  { icon: ClipboardCheck, name: "Compressed air audit services", text: "An audit helps identify potential losses from leakage, pressure variation, unsuitable operating patterns or distribution restrictions, so you understand system performance before making corrective changes.", span: "lg:col-span-3 bg-sky-100" },
  { icon: Compass, name: "Engineering consultancy", text: "Technical guidance for system sizing, equipment selection, plant layout and utility integration, for new factories, plant extensions and upgrades.", span: "lg:col-span-2 bg-cyan-100" },
  { icon: Settings2, name: "Turnkey industrial projects", text: "Coordinated execution of engineering, equipment supply, installation and commissioning. Scope and responsibilities are defined by your facility’s requirements.", span: "lg:col-span-2 bg-white ring-1 ring-sky-200" },
  { icon: Droplets, name: "Wastewater engineering", text: "Effluent treatment, sewage treatment, filtration and other plant options, based on water quality, wastewater flow and treatment objectives.", span: "sm:col-span-2 lg:col-span-2 bg-blue-100" },
];

const approach = [
  ["Understand the application first", "Every facility has a different operating pattern. We start with equipment demand, pressure, available space, operating hours and expected growth."],
  ["Consider the complete system", "A compressor is only part of a wider air system. Equipment selection, air treatment, distribution and storage are considered together so air reaches production equipment at the required conditions."],
  ["Coordinate engineering and execution", "For larger installations, we define equipment, engineering and execution requirements with you. A clearly agreed scope coordinates each stage, from selection and supply to commissioning."],
  ["Plan for ongoing service", "Maintenance matters beyond the first purchase. We offer after-sales support, compressor maintenance services, and spares and consumables supply."],
];

const industries = [
  ["Manufacturing and fabrication", "Air-powered machinery, cutting, clamping and production support."],
  ["Automotive and auto components", "Assembly, pneumatic tooling and industrial utilities."],
  ["Packaging and electronics", "Air-driven equipment used in production and handling."],
  ["Food and beverage processing", "Application-specific air treatment and utility needs."],
  ["Mining, construction and heavy engineering", "Industrial equipment and supporting infrastructure."],
  ["Power and utilities", "Equipment and engineering support for industrial utility applications."],
];

const reasons = [
  [MessagesSquare, "Technical discussions based on your actual equipment and application requirements."],
  [Compass, "Support for system planning, equipment selection and industrial project implementation."],
  [Wrench, "Maintenance, service and spares support for compressed air systems."],
  [Factory, "Experience with industrial utility requirements across different sectors."],
  [Headset, "A single point of discussion for product and engineering service enquiries."],
];

const faqs = [
  ["Who is EutAir Equipments LLP?", "EutAir is a New Delhi-based industrial equipment and engineering company working in compressed air systems, industrial utility solutions, project execution and related services."],
  ["Does EutAir manufacture VAYU air compressors?", "VAYU is an ELGi compressor brand. EutAir assists industrial customers with VAYU product enquiries, equipment selection and related engineering and service requirements."],
  ["Does EutAir provide complete compressed air systems?", "Yes. EutAir discusses compressor selection, supporting equipment, distribution design and turnkey project requirements according to the agreed scope."],
  ["Is after-sales maintenance support available?", "EutAir offers AMC services, preventive maintenance discussions, breakdown support arrangements and compressor spares and consumables. Coverage is agreed for each service requirement."],
  ["Where is the EutAir office located?", "T-3, Third Floor, Ansal Utility Tower, A-2 Block, Paschim Vihar, New Delhi 110063."],
];

const items = [
  { icon: Target, title: "Our mission", text: "To deliver reliable compressed air systems and turnkey engineering solutions that keep our customers’ industries running, from concept to commissioning and beyond.", card: "bg-sky-900 text-white", heading: "text-orange-300", badge: "bg-orange-600" },
  { icon: Eye, title: "Our vision", text: "To be a trusted engineering partner for compressed air across India, Africa and the Indian Sub-continent, known for quality work and dependable after-sales support.", card: "bg-sky-100 text-slate-700", heading: "text-orange-700", badge: "bg-sky-700" },
];

const mainPhoto = "/machine (4).webp";
const sidePhoto = "/VAYU Industrial Pressure Tank (1).png";
const plantPhoto = "/Industrial Orange VAYU Compressor Cabinet (1).png";

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// Line that fills with "air" as the visitor scrolls
function Pipeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <div ref={ref} className="relative pl-14">
      <div className="absolute bottom-0 left-3 top-0 w-3 overflow-hidden rounded-full bg-sky-100">
        <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-gradient-to-b from-sky-400 to-sky-700" />
      </div>
      <ol className="space-y-10">
        {approach.map(([title, text]) => (
          <li key={title} className="relative">
            <motion.span
              aria-hidden
              initial={{ backgroundColor: "#ffffff", scale: 0.8 }}
              whileInView={{ backgroundColor: "#0284c7", scale: 1 }}
              viewport={{ margin: "0px 0px -40% 0px" }}
              className="absolute -left-[3.1rem] top-1 h-5 w-5 rounded-full border-4 border-sky-300"
            />
            <h3 className="text-xl font-semibold text-orange-700">{title}</h3>
            <p className="mt-1 leading-7 text-slate-600">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function AboutUs() {
  const reduce = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip bg-gray-50 text-slate-700">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-sky-200 via-sky-100 to-white px-4 py-10 sm:px-6 md:py-20">
<div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <motion.div className="text-center lg:text-left" initial="hidden" animate="show" transition={{ staggerChildren: 0.15 }}>
              <motion.h1 variants={rise} className="text-3xl font-bold leading-tight tracking-tight text-sky-950 sm:text-4xl md:text-5xl">
                About EutAir Equipments LLP and VAYU
              </motion.h1>
              <motion.span variants={rise} aria-hidden className="mx-auto mt-6 block h-1.5 w-28 rounded-full bg-orange-500 lg:mx-0" />
              <motion.p variants={rise} className="mx-auto mt-6 max-w-xl leading-7 sm:leading-8 lg:mx-0">
                EutAir Equipments LLP is an industrial equipment and engineering company based in New Delhi, India. We support businesses with compressed air equipment, system planning, industrial utilities and after-sales services. Our work focuses on understanding what an industrial facility needs and helping customers select an appropriate solution for their application.
              </motion.p>
              <motion.p variants={rise} className="mx-auto mt-4 max-w-xl leading-7 sm:leading-8 lg:mx-0">
                Through our VAYU air compressor offering, we help growing manufacturing businesses, workshops and industrial plants explore dependable compressed air solutions with support for equipment selection, engineering requirements and ongoing maintenance.
              </motion.p>
              <motion.div variants={rise} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4 lg:justify-start">
                <a href="#vayu" className="rounded-full bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700">Explore VAYU compressors</a>
                <button type="button" onClick={openQuotePopup} className="rounded-full border-2 border-sky-900 px-7 py-3 font-semibold text-sky-950 hover:bg-sky-900 hover:text-white">Contact our team</button>
              </motion.div>
            </motion.div>

            {/* Photo inside a turning gauge ring */}
          <div className="relative order-first mx-auto aspect-square w-full max-w-[20rem] sm:max-w-md lg:order-last lg:max-w-lg">
              <motion.svg
                aria-hidden
                viewBox="0 0 200 200"
                className="absolute inset-0 h-full w-full"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              >
                <circle cx="100" cy="100" r="96" fill="none" stroke="#38bdf8" strokeWidth="5" strokeDasharray="1 7.05" />
                <path d="M100 4 A96 96 0 0 1 196 100" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
              </motion.svg>
              <div className="absolute inset-[8%] overflow-hidden rounded-full border-8 border-white bg-gradient-to-br from-sky-600 to-sky-900 shadow-2xl shadow-sky-900/30">
                <img src={mainPhoto} alt="EutAir industrial compressed air equipment" className="h-full w-full object-contain p-8" />
              </div>
              <div className="absolute -bottom-2 left-0 h-24 w-24 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl sm:h-44 sm:w-44">
                <img src={sidePhoto} alt="VAYU industrial pressure tank" className="h-full w-full object-cover" />
              </div>
              {[
                [Wrench, "EP, EPC and turnkey", "right-0 top-[12%]"],
                [Globe2, "India and Africa", "bottom-[8%] right-0"],
              ].map(([Icon, label, position]) => (
                <div key={label} className={`absolute flex items-center gap-2 rounded-full bg-white/95 py-1 pl-1 pr-3 text-xs sm:py-2 sm:pl-2 sm:pr-4 sm:text-sm font-semibold text-sky-950 shadow-lg ${position}`}>
                  <span className="rounded-full bg-orange-600 p-2 text-white"><Icon size={16} aria-hidden /></span>
                  {label}
                </div>
              ))}
            </div>
          </div>
        </section>

     
{/* VAYU */}
<section
  id="vayu"
  className="scroll-mt-24 bg-white px-4 py-10 sm:px-6 md:py-14"
>
  <div className="mx-auto max-w-7xl">

    <h2 className={h2}>About VAYU air compressors</h2>

    <div className="mt-4 space-y-3 leading-7">
      <p className="text-center">
        VAYU is an air compressor brand introduced by ELGi for industrial users and growing manufacturing businesses in India. The range is positioned to meet everyday compressed air requirements in factories, fabrication units, workshops and other industrial environments.
      </p>
    </div>

    {/* Mobile Slider */}
    <div className="mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-5 scrollbar-hide sm:hidden">
      {vayuTypes.map(({ icon: Icon, name, text, card }) => (
        <article
          key={name}
          className={`min-w-[85%] snap-center rounded-3xl p-6 ${card}`}
        >
          <Icon size={34} aria-hidden />

          <h3 className="mt-6 text-xl font-semibold">
            {name}
          </h3>

          <p className="mt-3 leading-7">
            {text}
          </p>
        </article>
      ))}
    </div>

    {/* Tablet and Desktop Grid */}
    <div className="mt-10 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
      {vayuTypes.map(({ icon: Icon, name, text, card }) => (
        <article
          key={name}
          className={`rounded-3xl p-6 sm:p-8 ${card}`}
        >
          <Icon size={34} aria-hidden />

          <h3 className="mt-6 text-xl font-semibold">
            {name}
          </h3>

          <p className="mt-3 leading-7">
            {text}
          </p>
        </article>
      ))}
    </div>

  </div>
</section>


        {/* Mission and vision */}
        <section className="bg-white px-4 pb-10 sm:px-6">
          <div className="mx-auto max-w-7xl">
                        <div className="grid gap-6 md:grid-cols-2">
              {items.map(({ icon: Icon, title, text, card, heading, badge }) => (
                <article key={title} className={`relative overflow-hidden rounded-3xl p-8 shadow-xl shadow-sky-900/10 md:p-10 ${card}`}>
                  <Icon size={190} strokeWidth={1} aria-hidden className="absolute -bottom-10 -right-10 opacity-10" />
                  <span className={`inline-flex rounded-2xl p-4 text-white ${badge}`}><Icon size={30} aria-hidden /></span>
                  <h3 className={`mt-6 text-2xl font-bold ${heading}`}>{title}</h3>
                  <p className="relative mt-3 text-lg leading-8">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

       
{/* Services */}
<section className="bg-gray-100 px-4 py-10 sm:px-6 md:py-14 lg:px-20">
  <h2 className={h2}>Our industrial products and services</h2>

  {/* Mobile Slider */}
  <div className="mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-5 sm:hidden">
    {services.map(({ icon: Icon, name, text, span }) => (
      <motion.article
        key={name}
        whileTap={{ scale: 0.98 }}
        className={`min-w-[85%] snap-center rounded-3xl p-6 ${span}`}
      >
        <Icon size={34} aria-hidden />

        <h3 className="mt-8 text-xl font-semibold">
          {name}
        </h3>

        <p className="mt-2 leading-7">
          {text}
        </p>
      </motion.article>
    ))}
  </div>

  {/* Tablet and Desktop Grid */}
  <div className="mt-10 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-6">
    {services.map(({ icon: Icon, name, text, span }) => (
      <motion.article
        key={name}
        whileHover={{ y: -6 }}
        className={`rounded-3xl p-6 sm:p-8 ${span}`}
      >
        <Icon size={34} aria-hidden />

        <h3 className="mt-8 text-xl font-semibold">
          {name}
        </h3>

        <p className="mt-2 leading-7">
          {text}
        </p>
      </motion.article>
    ))}
  </div>
</section>


        {/* Approach */}
        <section className="bg-white px-4 py-10 sm:px-6 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className={h2}>Our approach to industrial engineering</h2>
              <p className="mt-4 text-lg">We start with your application and plan through to ongoing service.</p>
            </div>
            <Pipeline />
          </div>
        </section>

        {/* Presence */}
        <section className="bg-sky-900 px-4 py-10 sm:px-6 md:py-14 text-white">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-2xl font-bold sm:text-3xl md:text-4xl">Our presence in India and international markets</h2>
            <div className="mt-8 grid gap-8 leading-8 md:grid-cols-2">
              <p><MapPin aria-hidden className="mb-3 text-orange-300" />EutAir Equipments LLP is based in Paschim Vihar, New Delhi. We support customers looking for industrial compressed air and engineering services in Delhi NCR and discuss project requirements from other locations in India.</p>
              <p><Globe2 aria-hidden className="mb-3 text-orange-300" />Our existing business also includes projects in international markets, including Africa. Export-related activities can involve procurement, equipment inspection, consolidation and logistics coordination based on the agreed commercial requirements.</p>
            </div>
          </div>
        </section>

      
{/* Why EutAir */}
<section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">

  <div className="mx-auto max-w-3xl text-center">
    <h2 className={h2}>Why work with EutAir?</h2>

    <p className="mt-4 leading-8 hidden md:block">
      We believe good industrial equipment selection starts with understanding the customer’s application. Whether you need a new VAYU compressor or support for a wider engineering project, we can discuss the practical requirements before establishing the next step.
    </p>
  </div>

  {/* Mobile Slider */}
  <ul className="mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-5 sm:hidden">
    {reasons.map(([Icon, text]) => (
      <li
        key={text}
        className="group flex min-w-[85%] snap-center flex-col items-center rounded-3xl bg-white p-7 text-center ring-1 ring-sky-200 transition hover:shadow-xl hover:shadow-sky-900/10"
      >
        <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-orange-600 transition group-hover:bg-orange-600 group-hover:text-white">
          <Icon size={30} aria-hidden />
        </span>

        <p className="mt-5 leading-7">{text}</p>
      </li>
    ))}
  </ul>

  {/* Tablet and Desktop Grid */}
  <ul className="mt-10 hidden flex-wrap justify-center gap-4 sm:flex">
    {reasons.map(([Icon, text]) => (
      <li
        key={text}
        className="group w-full rounded-3xl bg-white p-7 text-center ring-1 ring-sky-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-900/10 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
      >
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-orange-600 transition group-hover:bg-orange-600 group-hover:text-white">
          <Icon size={30} aria-hidden />
        </span>

        <p className="mt-5 leading-7">{text}</p>
      </li>
    ))}
  </ul>

</section>


        {/* FAQ and contact */}
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-[3fr_2fr]">
          <div>
            <h2 className={h2}>Frequently asked questions</h2>
            <div className="mt-8 space-y-3">
              {faqs.map(([q, a]) => (
                <details key={q} className="group rounded-2xl bg-white p-5 ring-1 ring-sky-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-sky-950">
                    {q}
                    <ChevronDown aria-hidden className="shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-7">{a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-sky-200 via-sky-100 to-white p-6 text-center ring-1 ring-sky-200 sm:p-8 lg:sticky lg:top-24 lg:self-start lg:py-16">
            <h2 className={h2}>Discuss your requirement</h2>
            <p className="mt-4 leading-8">Tell us about your air demand, equipment and site, and we will talk through the next step.</p>
            <button type="button" onClick={openQuotePopup} className="mt-8 inline-block rounded-full bg-orange-600 px-8 py-3 font-semibold text-white hover:bg-orange-700">Contact our team</button>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}