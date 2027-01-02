"use client";

import { useRef } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { openQuotePopup } from "./openQuotePopup";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Cta({
  title = "Tell us your required airflow, working pressure, industry and location. Our team will help you shortlist the compressor and air treatment package",
  image = "/Industrial VAYU Compressors in Warehouse.png",
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["-12%", "12%"]
  );

  const buttonBase =
    "group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm px-7 text-sm font-bold uppercase tracking-wide transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8bd7f7]";
  const whatsappHref = `https://wa.me/919582911766?text=${encodeURIComponent(
    "Hello EutAir, I would like to discuss a VAYU compressor quote."
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        className="relative isolate flex  w-full items-center overflow-hidden bg-[#102b40]"
      >
        {/* Parallax industrial background */}
        <motion.div
          aria-hidden="true"
          style={{ y: bgY, backgroundImage: `url("${image}")` }}
          className="absolute inset-x-0 -top-[20%] -z-20 h-[140%] bg-cover bg-center"
        />
        <div className="absolute inset-0 -z-10 bg-[#071725]/80" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b263a]/95 via-[#102b40]/80 to-[#102b40]/55" />

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="pointer-events-none absolute -right-36 -top-64 -z-10 h-[560px] w-[560px] rounded-full border border-[#9bdfff]/30"
        />
        <div className="pointer-events-none absolute -right-20 -top-48 -z-10 h-[420px] w-[420px] rounded-full border border-[#9bdfff]/20" />

        <div className="relative mx-auto flex w-full max-w-[1256px] flex-col gap-9 px-5 py-16 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="relative max-w-[700px]"
          >
            <motion.span
              aria-hidden="true"
              animate={reduced ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="mb-5 block h-1 w-14 rounded-full bg-[#F54A00]"
            />
            <h2 className="text-2xl font-semibold leading-[1.25] tracking-[-0.025em] text-white sm:text-[30px]">
              {title}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="flex shrink-0 flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={openQuotePopup}
              className={`${buttonBase} bg-[#F54A00] text-white shadow-[0_12px_30px_rgba(70,174,220,0.18)] hover:-translate-y-1 hover:bg-white hover:text-black`}
            >
              Request a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} border border-white/35 bg-green-600 text-white backdrop-blur-md hover:-translate-y-1 hover:border-[#8bd7f7] hover:bg-[#75caff]/15`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
