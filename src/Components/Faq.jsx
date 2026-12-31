"use client";

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  HelpCircle,
  Gauge,
  Zap,
  Wrench,
  Headset,
} from "lucide-react";
import { openQuotePopup } from "./openQuotePopup";

const FAQS = [
  {
    icon: HelpCircle,
    q: "Which VAYU compressor size do I need?",
    a: "It depends on the airflow (CFM) and pressure (bar) your machines use, and how that changes during the day. Share your equipment list or current compressor details and we will suggest a suitable model.",
  },
  {
    icon: Gauge,
    q: "Should I choose fixed speed or variable speed?",
    a: "Choose fixed speed for steady air demand. Choose variable speed when demand changes significantly, as the compressor can slow down when less compressed air is needed.",
  },
  {
    icon: Zap,
    q: "Do I need a dryer and filters?",
    a: "An air compressor alone may not provide completely dry and clean air. Compressed air can contain moisture, dust and oil particles. An air dryer helps remove moisture, while air filters remove unwanted contaminants. Whether you need them depends on your industrial application and the air quality it requires.",
  },
  {
    icon: Wrench,
    q: "Do you provide service after installation?",
    a: "Yes. We offer annual maintenance contracts (AMC), preventive maintenance, breakdown support and spare parts to help maintain compressor performance and minimize downtime.",
  },
  {
    icon: Headset,
    q: "What should I check about warranty and after-sales support?",
    a: "Before purchasing a VAYU compressor, check the warranty coverage, availability of spare parts and service support in your location. Also confirm the installation requirements, maintenance schedule and annual maintenance contract (AMC) terms, if applicable.",
  },
];

export default function FaqPipeline({
  image = "/machine (4).webp",
}) {
  const [active, setActive] = useState(0);
  const { q, a } = FAQS[active];
  const progress = `${(active / (FAQS.length - 1)) * 100}%`;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate w-full overflow-hidden bg-[#eff7fc] px-5 py-7 text-[#10243a] sm:px-8 lg:py-15">
        <div className="pointer-events-none absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#b9e5f8]/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-[#d8effa]/70 blur-3xl" />

        <div className="relative mx-auto max-w-[1200px]">
          <header className="text-center">
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#F54A00]">
              <span className="h-px w-8 bg-[#F54A00]" />
              VAYU (ELGi)
              <span className="h-px w-8 bg-[#F54A00]" />
            </span>
            <h2 className="text-4xl font-extrabold tracking-[-0.045em] text-[#102b40] sm:text-6xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm text-[#000000] sm:text-base">
              Follow the air line to learn about VAYU Screw Air Compressors.
            </p>
          </header>

          {/* Pipeline navigation */}
          <div className="relative mt-12 hidden md:block">
            <div className="absolute left-[10%] right-[10%] top-8 h-2 rounded-full bg-[#d5eaf5]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#5ab8e2] to-[#1d83b5]"
                initial={false}
                animate={{ width: progress }}
                transition={{ width: { duration: 0.55, ease: "easeInOut" } }}
              />
            </div>
            <ul className="relative grid grid-cols-5 gap-2">
              {FAQS.map(({ q: question, icon: Icon }, index) => (
                <li key={question} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={index === active}
                    className="group flex max-w-[190px] flex-col items-center gap-4 px-2 text-center"
                  >
                    <span
                      className={`relative grid h-[68px] w-[68px] place-items-center rounded-full border-[5px] transition-all duration-300 group-hover:-translate-y-1 ${
                        index <= active
                          ? "border-[#b7e4f7] bg-[#174b68] text-white"
                          : "border-[#d5eaf5] bg-white text-[#398db7]"
                      } ${
                        index === active
                          ? "scale-110 shadow-[0_0_0_8px_rgba(85,185,226,0.14)]"
                          : "shadow-[0_8px_22px_rgba(30,92,125,0.08)]"
                      }`}
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.8} />
                    </span>
                    <span
                      className={`text-sm font-semibold leading-snug transition-colors ${
                        index === active ? "text-[#123b55]" : "text-[#6a8292]"
                      }`}
                    >
                      {question}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile question navigation */}
          <ul className="mt-9 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:hidden">
            {FAQS.map(({ q: question, icon: Icon }, index) => (
              <li key={question}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={index === active}
                  className={`flex min-h-[62px] w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm font-semibold transition ${
                    index === active
                      ? "border-[#5bb8e2] bg-[#174b68] text-white shadow-lg"
                      : "border-white bg-white/80 text-[#F54A00] hover:bg-white"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {question}
                </button>
              </li>
            ))}
          </ul>

          {/* Active answer */}
          <div
            className="mt-10 grid items-center gap-8 overflow-hidden rounded-[2rem] border border-white bg-white/85 p-5 shadow-[0_26px_70px_rgba(35,105,143,0.13)] backdrop-blur sm:p-9 md:grid-cols-[1.45fr_1fr] lg:gap-12 lg:p-11"
            aria-live="polite"
          >
            <div className="min-w-0 py-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={q}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-flex rounded-full border border-[#d5edf8] bg-[#edf8fd] px-4 py-1.5 text-xs font-bold tracking-wide text-[#287da5]">
                    QUESTION {active + 1} OF {FAQS.length}
                  </span>
                  <h3 className="mt-5 max-w-2xl text-2xl font-bold leading-tight tracking-[-0.025em] text-[#102b40] sm:text-3xl">
                    {q}
                  </h3>
                  <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#5a7181]">
                    {a}
                  </p>
                </motion.div>
              </AnimatePresence>
              <button
                type="button"
                onClick={openQuotePopup}
                className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#F54A00] px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#8bd5f5]"
              >
                Get a quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#e3f1f8] bg-gradient-to-br from-[#f5fbff] to-[#e5f3fa] p-4">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#cce8f5]" />
              <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full border border-[#d9edf7]" />
              <img
                src={image}
                alt="VAYU screw air compressor"
                className="relative mx-auto h-[230px] w-full object-contain drop-shadow-[0_18px_16px_rgba(20,55,75,0.16)] sm:h-[270px]"
              />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
