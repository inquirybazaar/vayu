
"use client";

import { motion, MotionConfig } from "framer-motion";
import { Award, Headset, Layers, Handshake } from "lucide-react";

const STATS = [
  { icon: Award, value: "100%", label: ["Quality Focused", "Solutions"] },
  { icon: Headset, value: "24/7", label: ["Customer", "Support"] },
  { icon: Layers, value: "Wide", label: ["Product", "Portfolio"] },
  { icon: Handshake, value: "Trusted", label: ["Industry", "Partner"] },
];

const group = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About({
  image = "/VAYU about.webp",
  href = "/about",
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate w-full overflow-hidden bg-[#f1f7fb] px-5 py-12 text-[#10243a] sm:px-8 lg:py-15">
        <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#b9e5f8]/45 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-12 h-96 w-96 rounded-full bg-[#d9effb]/80 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px]">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">

            {/* CONTENT */}
            <motion.div
              variants={group}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="relative z-10 order-2 lg:order-1"
            >
              <motion.div variants={item} className="mb-5 flex items-center gap-3">
                <span className="h-[3px] w-9 bg-[#F54A00]" />
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F54A00] sm:text-sm">
                  About EutAir
                </p>
              </motion.div>

              <motion.h2
                variants={item}
                className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-[-0.045em] text-[#102b40] sm:text-5xl xl:text-[48px]"
              >
                VAYU Compressor Supplier in{" "}
                <span className="relative inline-block text-[#258bb9]">
                  India
                  <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-[#F54A00]" />
                </span>
              </motion.h2>

              <motion.div
                variants={item}
                className="mt-7 max-w-xl space-y-5 text-[15px] leading-7 text-[#000000] sm:text-base sm:leading-8"
              >


                <p>
                  Eutair Equipments LLP supplies VAYU screw air compressors, refrigerated air dryers, line filters and air receivers to factories and workshops across India.
                  To size your system, we start with the machines that run together during your busiest shift. We check the airflow and pressure each one needs, then plan the equipment and piping from the compressor room to your production line. Our New Delhi team also handles installation, commissioning and maintenance.

                </p>


              </motion.div>
            </motion.div>

            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: 42 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative order-1 min-w-0 lg:order-2"
            >
              <div className="absolute -right-3 -top-3 h-28 w-28 rounded-tr-[2.5rem] border-r-2 border-t-2 border-[#F54A00] sm:-right-5 sm:-top-5 sm:h-40 sm:w-40" />

              <div className="absolute -bottom-3 -left-3 h-28 w-28 rounded-bl-[2.5rem] border-b-2 border-l-2 border-[#a8ddf4] sm:-bottom-5 sm:-left-5 sm:h-40 sm:w-40" />

              <div className="relative overflow-hidden rounded-[2rem] border-[7px] border-white bg-[#dcecf5] shadow-[0_28px_70px_rgba(22,74,105,0.16)] sm:rounded-[2.5rem] sm:border-[10px]">
                <img
                  src={image}
                  alt="VAYU screw air compressors with an air receiver tank"
                  className="block w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d2638]/20 via-transparent to-white/10" />
              </div>

              {/* ELGi BRAND BADGE */}
              <div className="absolute -bottom-4 right-4 z-20 sm:-bottom-5 sm:right-7">
                <div className="flex items-center gap-2 border border-[#dceaf2] bg-white px-4 py-2.5 rounded-2xl shadow-[0_8px_25px_rgba(16,43,64,0.16)] sm:px-6 sm:py-3">
                  <span className="h-8 w-1.5 -skew-x-12 bg-[#F54A00] sm:h-10" />

                  <div className="flex items-center gap-2">
                    <span className="text-xs italic text-[#526b7c] sm:text-sm">
                      A Brand of
                    </span>
                    <span className="text-2xl font-black tracking-tight text-[#102b40] sm:text-3xl">
                      ELGi
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>



          {/* STATS */}
          <motion.ul
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-20 mt-16 grid grid-cols-2 overflow-hidden rounded-[1.75rem] border border-white bg-white/90 shadow-[0_20px_55px_rgba(31,103,143,0.12)] backdrop-blur sm:grid-cols-4"
          >
            {STATS.map(({ icon: Icon, value, label }, index) => (
              <motion.li
                key={value}
                variants={item}
                className={`flex min-h-[122px] items-center gap-3 px-4 py-5 sm:gap-4 sm:px-6 sm:py-7 ${index < 3 ? "sm:border-r sm:border-[#d9edf7]" : ""
                  } ${index < 2 ? "border-b border-[#d9edf7] sm:border-b-0" : ""
                  }`}
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff3e8] text-[#F54A00] sm:h-14 sm:w-14">
                  <Icon strokeWidth={1.6} className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                <div className="min-w-0">
                  <p className="text-xl font-extrabold leading-tight tracking-tight text-[#102b40] sm:text-2xl">
                    {value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#617887] sm:text-sm">
                    {label[0]}<br />{label[1]}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 -z-10 h-12 w-full sm:h-16"
          aria-hidden="true"
        >
          <path
            d="M0 38 C260 2 440 90 760 66 C1040 45 1220 10 1440 30 V90 H0Z"
            fill="#dceffa"
          />
        </svg>
      </section>
    </MotionConfig>
  );
}
