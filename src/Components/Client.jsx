 "use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";

const defaultClients = [
  { name: "Real Estate", logo: "/1.webp" },
  { name: "Building", logo: "/2.webp" },
  { name: "BCS Building Construction Solutions", logo: "/3.webp" },
  { name: "BCS Building Construction Solutions", logo: "/4.webp" },
  { name: "Construction Services", logo: "/5.webp" },
  { name: "Real Estate Management", logo: "/6.webp" },
  { name: "Fowler", logo: "/7.webp" },
  { name: "Building Constructions", logo: "/8.webp" },
  { name: "Building Constructions", logo: "/9 (1).webp" },
  { name: "Building Constructions", logo: "/9.webp" },
  { name: "Building Constructions", logo: "/19.webp" },
  { name: "Building Constructions", logo: "/21.webp" },
  { name: "Building Constructions", logo: "/22.webp" },
  { name: "Building Constructions", logo: "/23.webp" },
];

export default function Clint({ clients = defaultClients }) {
  const loopClients = [...clients, ...clients];

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="client-heading"
        className="relative isolate w-full overflow-hidden bg-[#f2f8fc] py-14 text-[#0b2945] sm:py-16 lg:py-14"
      >
        <div aria-hidden className="pointer-events-none absolute -left-28 -top-36 -z-10 h-80 w-80 rounded-full border border-[#d3e9f6]" />
        <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-44 -z-10 h-96 w-96 rounded-full border border-[#d3e9f6]" />

        <div className="mb-9 px-5 text-center sm:mb-12">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#F54A00] sm:w-12" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#F54A00] sm:text-xs">
              Our Client
            </span>
            <span className="h-px w-8 bg-[#F54A00] sm:w-12" />
          </div>
          <h2
            id="client-heading"
            className="m-0 text-[clamp(2rem,4vw,3.6rem)] font-black leading-none tracking-[-0.055em] text-[#0a2542]"
          >
           Our Clientele
          </h2>
          <span className="mx-auto mt-4 block h-1 w-14 rounded-full bg-[#6fc5f2]" />
        </div>

        <div className="relative mx-auto w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f2f8fc] to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f2f8fc] to-transparent sm:w-24" />

          <motion.div
            className="group flex w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                duration: Math.max(22, clients.length * 5.2),
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              },
            }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {loopClients.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex h-[132px] w-[205px] shrink-0 items-center justify-center px-3 sm:h-[150px] sm:w-[245px] md:h-[165px] md:w-[270px] md:px-4"
              >
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#d7e9f5] bg-white px-5 py-4 shadow-[0_10px_30px_rgba(18,76,115,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#91cdec] hover:shadow-[0_16px_38px_rgba(18,76,115,0.13)]">
                  <span className="absolute left-0 top-0 h-1 w-0 bg-[#168bca] transition-all duration-500 hover:w-full" />
                  {client.logo ? (
                    <img
                      className="block max-h-[72px] w-full object-contain opacity-90 transition duration-300 hover:scale-105 hover:opacity-100 sm:max-h-[82px] md:max-h-[92px]"
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      draggable="false"
                    />
                  ) : (
                    <span className="text-center text-sm font-bold text-[#31536d]">
                      {client.name}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
