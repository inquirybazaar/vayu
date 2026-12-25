 "use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import {
  Award,
  Gauge,
  Wrench,
  Monitor,
  RefreshCw,
  Headset,
  Plus,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const POINTS = [
  {
    title: "Dependable Performance",
    icon: Award,
    short: "Stable and reliable compressed air for demanding manufacturing conditions.",
    more: "Built for demanding manufacturing conditions, VAYU (ELGi) Screw Air Compressors deliver stable and reliable compressed air through robust construction and consistent performance. Designed for real-world industrial applications, they help businesses maintain smooth production across different operating environments.",
  },
  {
    title: "Efficient Operation",
    icon: Gauge,
    short: "Optimized performance while keeping energy and operating costs under control.",
    more: "VAYU (ELGi) Air Compressors are engineered for efficient operation, helping industries optimize compressed air performance while keeping energy consumption and operating costs under control. Their practical design makes them a dependable choice for manufacturers seeking efficient industrial screw air compressors.",
  },
  {
    title: "Built for Easy Ownership",
    icon: Wrench,
    short: "Competitive pricing, straightforward maintenance and durable construction.",
    more: "VAYU (ELGi) compressors are designed with practical ownership in mind. Competitive pricing, straightforward maintenance, and durable construction help provide lasting value throughout the working life of the compressor.",
  },
  {
    title: "Simple Usability",
    icon: Monitor,
    short: "An intuitive controller makes monitoring and operation simple and convenient.",
    more: "An intuitive controller makes monitoring and operating VAYU (ELGi) Screw Air Compressors simple and convenient. Easy-to-understand controls help operators monitor compressor performance efficiently while staying focused on production.",
  },
  {
    title: "Reliable Continuous Operation",
    icon: RefreshCw,
    short: "Dependable compressed air for continuous and intermittent operations.",
    more: "Designed for demanding industrial applications, VAYU Air Compressors provide dependable compressed air for continuous and intermittent operations. Their robust construction and stable air delivery help manufacturers maintain productivity and keep production running smoothly.",
  },
  {
    title: "Service That Stays Close",
    icon: Headset,
    short: "Responsive service and dependable parts support to reduce downtime.",
    more: "As a dependable VAYU Compressor Supplier, we believe reliable equipment should be supported by reliable service. VAYU is backed by responsive service and dependable parts support, helping customers maintain compressor performance, reduce downtime, and keep their operations moving.",
  },
];

const PAGES = Math.ceil(POINTS.length / 3);

const slide = {
  enter: (direction) => ({ y: direction > 0 ? 48 : -48, opacity: 0 }),
  center: { y: 0, opacity: 1 },
  exit: (direction) => ({ y: direction > 0 ? -48 : 48, opacity: 0 }),
};

function ValueCard({ point, index, isOpen, onToggle }) {
  const Icon = point.icon;

  return (
    <motion.article
      layout
      className="group relative overflow-hidden rounded-[1.35rem] border border-[#d9eaf5] bg-white shadow-[0_12px_36px_rgba(9,44,80,0.07)] transition-shadow duration-300 hover:shadow-[0_18px_48px_rgba(9,44,80,0.13)]"
    >
      <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#42b4f2] to-[#0b5791]" />
      <div className="flex items-start gap-4 p-5 sm:gap-5 sm:p-6">
        <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#e8f5fd] text-[#087fc3] transition-colors duration-300 group-hover:bg-[#0b7fc0] group-hover:text-white sm:h-14 sm:w-14">
          <Icon strokeWidth={1.7} className="h-6 w-6 sm:h-7 sm:w-7" />
          <span className="absolute -right-1 -top-1 text-[9px] font-bold text-[#6aaed4]">
            0{index + 1}
          </span>
        </div>

        <div className="min-w-0 flex-1 pb-8">
          <h3 className="text-lg font-bold tracking-[-0.025em] text-[#102f4d] sm:text-xl">
            {point.title}
          </h3>
          <p id={`point-${index}`} className="mt-2 text-sm leading-6 text-[#63798b] sm:text-[15px]">
            {isOpen ? point.more : point.short}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`point-${index}`}
          aria-label={`${isOpen ? "Hide" : "Show"} details: ${point.title}`}
          className="absolute bottom-5 right-5 grid h-8 w-8 place-items-center rounded-full border border-[#b9dced] text-[#087fc3] transition-all hover:border-[#087fc3] hover:bg-[#087fc3] hover:text-white"
        >
          <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
        </button>
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#36a9e8] transition-all duration-500 group-hover:w-full" />
    </motion.article>
  );
}

export default function WhyChooseSlider({ image = "/manufacturing.png" }) {
  const [[page, direction], setPage] = useState([0, 1]);
  const [open, setOpen] = useState(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const goTo = (next, nextDirection) => {
    setOpen(null);
    setPage([(next + PAGES) % PAGES, nextDirection]);
  };

  useEffect(() => {
    if (paused || reduced || open !== null) return;
    const timer = setTimeout(() => goTo(page + 1, 1), 5000);
    return () => clearTimeout(timer);
  }, [page, paused, reduced, open]);

  const arrowClass =
    "grid h-10 w-10 place-items-center rounded-full border border-[#b9dced] bg-white text-[#0b4772] transition-all hover:border-[#087fc3] hover:bg-[#087fc3] hover:text-white sm:h-11 sm:w-11";

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate w-full overflow-hidden bg-[#f2f8fc] px-4 py-14 sm:px-7 lg:px-[5.5vw] lg:py-20">
        <div aria-hidden className="pointer-events-none absolute -right-36 -top-44 -z-10 h-[34rem] w-[34rem] rounded-full border border-[#cce5f4]" />
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-28 -z-10 h-[24rem] w-[24rem] rounded-full border border-[#dceef8]" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 -z-10 h-52 w-[38%] bg-gradient-to-tr from-[#dceffc]/70 to-transparent" />

        <div className="mx-auto grid max-w-[1500px] items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.24em] text-[#1689c9] sm:text-sm">
              <span className="h-px w-8 bg-[#1689c9]" />
              Our Value
              <span className="h-px w-8 bg-[#1689c9]" />
            </p>

            <h2 className="mt-5 max-w-[14ch] text-[clamp(2.45rem,5vw,5.3rem)] font-black leading-[0.98] tracking-[-0.065em] text-[#102f4d]">
              Why Choose
              <span className="block text-[#1689c9]">VAYU Screw</span>
              <span className="block">Air Compressors?</span>
            </h2>

            <div className="mt-6 h-[3px] w-20 rounded-full bg-[#1689c9]" />

            <div className="relative mt-8 overflow-hidden rounded-[1.8rem] border border-white/80 bg-gradient-to-br from-[#e0f1fb] via-[#f8fcff] to-[#d6eaf7] p-4 shadow-[0_20px_55px_rgba(13,68,105,0.1)] sm:p-6">
              <div className="absolute -right-10 -top-12 h-44 w-44 rounded-full border border-[#9bcce8]/50" />
              <div className="absolute -right-2 -top-4 h-28 w-28 rounded-full border border-[#9bcce8]/40" />
              <img
                src={image}
                alt="VAYU screw air compressor"
                className="relative z-10 mx-auto max-h-[390px] w-full object-contain drop-shadow-[0_22px_18px_rgba(15,48,70,0.18)]"
              />
            </div>
          </motion.div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="min-w-0"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#6b8ca4]">
                VAYU advantages
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#1689c9]">
                0{page + 1} <span className="text-[#a4bac9]">/ 0{PAGES}</span>
              </span>
            </div>

            <div className="min-h-[560px] sm:min-h-[590px]">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={page}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  {POINTS.slice(page * 3, page * 3 + 3).map((point, index) => {
                    const pointIndex = page * 3 + index;
                    return (
                      <ValueCard
                        key={point.title}
                        point={point}
                        index={pointIndex}
                        isOpen={open === pointIndex}
                        onToggle={() => setOpen(open === pointIndex ? null : pointIndex)}
                      />
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#d8e8f2] pt-5">
              <div className="flex items-center gap-2">
                {Array.from({ length: PAGES }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goTo(index, index > page ? 1 : -1)}
                    aria-label={`Slide ${index + 1}`}
                    aria-current={index === page ? "page" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === page ? "w-9 bg-[#1689c9]" : "w-3 bg-[#c5dce9] hover:bg-[#7db9d9]"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => goTo(page - 1, -1)} aria-label="Previous slide" className={arrowClass}>
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => goTo(page + 1, 1)} aria-label="Next slide" className={arrowClass}>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
