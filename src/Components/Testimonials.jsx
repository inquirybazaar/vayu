"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowDown, ArrowUpRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "The VAYU (ELGi) screw air compressor delivers dependable performance for our day-to-day manufacturing operations. Its efficient operation helps us maintain a consistent compressed air supply.",
    name: "Manufacturing Client",
    role: "Industrial Manufacturing",
    initials: "MC",
  },
  {
    quote:
      "We value the compressor's reliable performance and straightforward maintenance. It has been a practical compressed air solution for our production environment.",
    name: "Automotive Client",
    role: "Automotive Industry",
    initials: "AC",
  },
  {
    quote:
      "A dependable solution for our workshop requirements. The equipment is designed for demanding industrial conditions, and the service and parts support are important to our operations.",
    name: "Engineering Client",
    role: "Engineering Workshop",
    initials: "EC",
  },
];

export default function Testimonials() {
  const listRef = useRef(null);

  const scrollTestimonials = (direction) => {
    if (!listRef.current) return;
    listRef.current.scrollBy({
      top: direction === "down" ? 300 : -300,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="reviews"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden bg-[#101820] px-5 py-10 text-white sm:px-8 lg:px-14 lg:py-15"
    >
      <div className="pointer-events-none absolute -left-24 bottom-[-8rem] h-96 w-96 rounded-full bg-[#16415b]/35 blur-3xl" />
      <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] h-96 w-96 rounded-full bg-[#12A8EE]/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:54px_54px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative"
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="h-[2px] w-8 bg-[#12A8EE]" />
            <span className="text-sm font-semibold tracking-wide text-[#12A8EE]">
              Testimonials
            </span>
          </div>

          <h2
            id="testimonials-heading"
            className="max-w-xl text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-white sm:text-5xl"
          >
            What Our
            <br className="hidden sm:block" /> Customers Say
          </h2>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#b5c0c9]">
            Eutair Equipments LLP is a trusted VAYU (ELGi) Screw Air Compressors
            Supplier, offering dependable and high-performance compressed air
            solutions for a wide range of industrial applications. VAYU (ELGi)
            screw air compressors are designed to deliver reliable performance,
            efficient operation, easy maintenance, and long-term value in
            demanding manufacturing environments.
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#b5c0c9]">
            Built in India for manufacturers across the world, VAYU (ELGi)
            compressors are engineered for real operating conditions and backed
            by responsive service and parts support.
          </p>

          <a
            href="#reviews"
            className="group mt-9 inline-flex min-h-14 items-center gap-5 bg-[#12A8EE] px-7 text-sm font-bold tracking-wide text-white transition-colors duration-300 hover:bg-[#12A8EE]"
          >
            ALL REVIEWS
            <ArrowUpRight
              size={19}
              strokeWidth={2.8}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <div className="pointer-events-none absolute -bottom-32 right-0 hidden select-none text-[17rem] font-black leading-none text-white/[0.045] lg:block">
            <span className="block -rotate-12">➜</span>
          </div>
        </motion.div>

        <div className="relative">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#81909c]">
              Customer feedback
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTestimonials("up")}
                aria-label="Scroll testimonials up"
                className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.04] text-white transition hover:border-[#12A8EE] hover:bg-[#12A8EE]"
              >
                <ArrowUp size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollTestimonials("down")}
                aria-label="Scroll testimonials down"
                className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.04] text-white transition hover:border-[#12A8EE] hover:bg-[#12A8EE]"
              >
                <ArrowDown size={18} />
              </button>
            </div>
          </div>

          <div
            ref={listRef}
            className="max-h-[590px] space-y-6 overflow-y-auto scroll-smooth pr-2 [scrollbar-width:thin] [scrollbar-color:#12A8EE_#26323b]"
          >
            {testimonials.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className={`relative ${
                  index === 1
                    ? "border-l-[4px] border-[#12A8EE] bg-[#1c2933] px-6 py-7 shadow-[0_18px_50px_rgba(0,0,0,0.2)] sm:px-8"
                    : "border-l border-white/10 bg-white/[0.025] px-6 py-7 sm:px-8"
                }`}
              >
                <p className="max-w-2xl pr-9 text-[15px] font-medium italic leading-7 text-[#c4cdd4]">
                  “{item.quote}”
                </p>

                <div className="mt-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#263e4e] text-sm font-bold text-[#ffad88] ring-4 ring-white/[0.04]">
                    {item.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold leading-tight text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#91a0ab]">{item.role}</p>
                  </div>
                </div>

                <div
                  className={`absolute right-5 top-7 flex h-11 w-11 items-center justify-center ${
                    index === 1
                      ? "bg-[#12A8EE] text-white"
                      : "text-[#12A8EE]/70"
                  }`}
                  aria-hidden="true"
                >
                  <Quote size={25} fill="currentColor" strokeWidth={1.5} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
