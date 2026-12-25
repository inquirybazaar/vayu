"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Gauge, TrendingUp, Wrench, ShieldCheck } from "lucide-react";

const BENEFITS = [
  {
    title: "Enhanced Operating Efficiency",
    icon: Gauge,
    text: "VAYU (ELGi) Screw Air Compressors are engineered for efficient operation and stable air delivery, helping manufacturers optimize compressed air performance while managing energy and operating costs.",
  },
  {
    title: "Improved Production Productivity",
    icon: TrendingUp,
    text: "A dependable and consistent compressed air supply helps keep production processes running smoothly, reducing interruptions and allowing businesses to maintain productivity across demanding industrial applications.",
  },
  {
    title: "Lower Maintenance Requirements",
    icon: Wrench,
    text: "Designed for practical ownership, VAYU (ELGi) Air Compressors feature robust construction and straightforward maintenance requirements, helping reduce maintenance effort, service costs, and unnecessary downtime.",
  },
  {
    title: "Long-Lasting Performance",
    icon: ShieldCheck,
    text: "Built for real-world manufacturing conditions, VAYU (ELGi) compressors combine rugged construction with dependable engineering to provide consistent performance and lasting value throughout their working life.",
  },
];

const TOTAL = BENEFITS.length;

export default function Benefits({
  image = "/Industrial Orange and Black Air Compressor (1).png",
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const go = (step) => setActive((current) => (current + step + TOTAL) % TOTAL);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setTimeout(() => setActive((current) => (current + 1) % TOTAL), 4500);
    return () => clearTimeout(timer);
  }, [active, paused, reduced]);

  const { title, text, icon: ActiveIcon } = BENEFITS[active];

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#f1f7fb] px-5 py-12 text-[#101c2b] sm:px-8 lg:py-15">
      <div className="pointer-events-none absolute -left-28 top-20 h-80 w-80 rounded-full bg-[#a9ddf6]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-[#d8edfa]/70 blur-3xl" />

      <div className="relative mx-auto max-w-[1300px]">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#2685b8]">
            <span className="h-px w-8 bg-[#55b9e9]" />
            VAYU (ELGi)
            <span className="h-px w-8 bg-[#55b9e9]" />
          </span>
          <h2 className="text-4xl font-extrabold tracking-[-0.045em] text-[#10243a] sm:text-6xl">
            Our Benefits
          </h2>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          {/* Compressor image */}
          <motion.figure
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative min-w-0 overflow-hidden rounded-[2rem] border border-white bg-white/85 p-5 shadow-[0_28px_70px_rgba(28,91,130,0.12)] sm:p-9"
          >
            <div className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-[#8bd7f7] via-[#3c9fd0] to-[#b9e7fa]" />
            <div className="absolute right-7 top-7 h-24 w-24 rounded-full border border-[#d8edf8]" />
            <div className="absolute right-12 top-12 h-14 w-14 rounded-full border border-[#e7f3f9]" />
            <div className="relative flex min-h-[270px] items-center justify-center sm:min-h-[390px]">
              <div className="absolute bottom-7 left-[12%] right-[12%] h-8 rounded-[50%] bg-[#173a55]/10 blur-xl" />
              <img
                src={image}
                alt="VAYU SL 22 screw air compressor"
                className="relative z-10 h-[250px] w-full object-contain drop-shadow-[0_20px_18px_rgba(16,39,57,0.18)] sm:h-[360px]"
              />
            </div>
            <figcaption className="relative z-10 mx-auto flex w-fit items-center gap-3 rounded-full border border-[#d9edf8] bg-[#f4faff] px-5 py-2 text-sm font-bold tracking-[0.12em] text-[#244b66]">
              <span className="h-2 w-2 rounded-full bg-[#49addd]" />
              SL 22
            </figcaption>
          </motion.figure>

          {/* Benefits carousel */}
          <div
            className="min-w-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6d8798]">
                Benefit {String(active + 1).padStart(2, "0")} / 04
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous benefit"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#c9e2f0] bg-white text-[#245d7e] transition hover:border-[#3b9dcc] hover:bg-[#e4f5fd]"
                >
                  <span aria-hidden="true" className="text-xl leading-none">‹</span>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next benefit"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#c9e2f0] bg-white text-[#245d7e] transition hover:border-[#3b9dcc] hover:bg-[#e4f5fd]"
                >
                  <span aria-hidden="true" className="text-xl leading-none">›</span>
                </button>
              </div>
            </div>

            <div className="[perspective:1200px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={title}
                  initial={{ rotateY: reduced ? 0 : 55, opacity: 0, x: 18 }}
                  animate={{ rotateY: 0, opacity: 1, x: 0 }}
                  exit={{ rotateY: reduced ? 0 : -45, opacity: 0, x: -18 }}
                  transition={{ duration: 0.42, ease: "easeInOut" }}
                  drag={reduced ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 70) go(info.offset.x < 0 ? 1 : -1);
                  }}
                  className="relative min-h-[350px] touch-pan-y overflow-hidden rounded-[1.8rem] bg-[#102b40] p-7 text-white shadow-[0_26px_60px_rgba(15,48,70,0.2)] sm:min-h-[330px] sm:p-10"
                >
                  <div className="pointer-events-none absolute -right-4 -top-12 select-none text-[10rem] font-black leading-none text-white/[0.045]">
                    0{active + 1}
                  </div>
                  <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full border border-white/[0.07]" />
                  <div className="pointer-events-none absolute -bottom-16 -right-8 h-44 w-44 rounded-full border border-white/[0.07]" />

                  <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-[#83d2f4] text-[#102b40] shadow-[0_10px_30px_rgba(87,183,224,0.2)]">
                    <ActiveIcon className="h-8 w-8" strokeWidth={1.8} />
                  </div>
                  <h3 className="relative mt-7 max-w-lg text-2xl font-bold leading-tight tracking-[-0.025em] sm:text-3xl">
                    {title}
                  </h3>
                  <p className="relative mt-4 max-w-xl text-[15px] leading-7 text-[#d0e0e9] sm:text-base">
                    {text}
                  </p>
                  <div className="absolute bottom-0 left-0 h-1 w-full bg-white/10">
                    <motion.div
                      key={`${active}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || reduced ? 1 : [0, 1] }}
                      transition={{
                        duration: paused || reduced ? 0 : 4.5,
                        ease: "linear",
                      }}
                      className="h-full origin-left bg-[#79cef2]"
                    />
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3">
              {BENEFITS.map(({ title: itemTitle, icon: Icon }, index) => (
                <button
                  key={itemTitle}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={itemTitle}
                  aria-current={index === active ? "step" : undefined}
                  className={`group relative flex min-h-[82px] flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border px-1 transition-all duration-300 ${
                    index === active
                      ? "-translate-y-1 border-[#65bde6] bg-white text-[#17618b] shadow-[0_12px_30px_rgba(41,130,174,0.13)]"
                      : "border-white/80 bg-white/65 text-[#6c8494] hover:-translate-y-0.5 hover:bg-white"
                  }`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                  <span className="text-xs font-bold tracking-wide">
                    0{index + 1}
                  </span>
                  {index === active && (
                    <motion.span
                      layoutId="benefit-active-line"
                      className="absolute inset-x-0 bottom-0 h-1 bg-[#55b9e9]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
