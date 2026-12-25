"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Award, Headset, Layers, Handshake } from "lucide-react";

const STATS = [
  { icon: Award, value: "100%", label: ["Quality Focused", "Solutions"] },
  { icon: Headset, value: "24/7", label: ["Customer", "Support"] },
  { icon: Layers, value: "Wide", label: ["Product", "Portfolio"] },
  { icon: Handshake, value: "Trusted", label: ["Industry", "Partner"] },
];

const group = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

/* Desktop sizes use cqw: px value in the 1717px design / 17.17 */
export default function About({ image = "/Industrial VAYU Compressors in Warehouse.png", href = "/about" }) {
  return (
    <MotionConfig reducedMotion="user">
      {/* <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');
        .eu-body { font-family: Inter, system-ui, sans-serif; }
        .eu-head { font-family: 'Plus Jakarta Sans', Inter, sans-serif; }
        .eu-photo { clip-path: polygon(44.5% 0, 100% 0, 100% 89%, 97% 95%, 92% 100%, 0 100%, 0 93%); }
        @media (max-width: 1023px) {
          .eu-photo { clip-path: polygon(0 12%, 14% 0, 100% 0, 100% 88%, 88% 100%, 0 100%); }
        }
      `}</style> */}

      <section className="eu-body w-full overflow-hidden bg-gray-100  text-[#111c2b] [container-type:inline-size]">
        <div className="relative flex flex-col pb-14 lg:block lg:aspect-[1717/916] lg:pb-7">
          {/* Text */}
          <motion.div
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative z-10 px-5 pt-10 sm:px-10 lg:absolute lg:left-[4.13cqw] lg:top-[3.8cqw] lg:p-0"
          >
            <motion.div variants={item} className="flex items-center gap-3 lg:gap-[1.2cqw]">
              <span className="h-[3px] w-9 bg-[#17a8f5] lg:w-[2.65cqw]" />
              <p className="eu-head text-xs font-bold uppercase tracking-[0.2em] text-[#0b2545] sm:text-sm lg:text-[1.12cqw]">
                About Eutair Equipments
              </p>
            </motion.div>

            <motion.h2
              variants={item}
              className="eu-head mt-5 text-[8.2cqw] font-semibold leading-[1.14] tracking-[-0.02em] text-[#0a2240] sm:text-5xl lg:mt-[1.7cqw] lg:text-[3.32cqw]"
            >
              <span className="lg:block lg:whitespace-nowrap">Compressed Air Experts for </span>
              <span className="relative isolate lg:block lg:w-max">
                <motion.span
                  aria-hidden
                  variants={{
                    hidden: { scaleX: 0 },
                    show: { scaleX: 1, transition: { delay: 0.45, duration: 0.7 } },
                  }}
                  className="absolute -right-6 bottom-0 top-[12%] -z-10 hidden w-[72%] origin-left -skew-x-12 rounded-md bg-gray-100 lg:block"
                />
                Industrial Engineering{" "}
              </span>
              <span className="lg:block">Solutions</span>
            </motion.h2>

            <motion.div
              variants={item}
              className="mt-3 space-y-5 text-[15px] leading-7 sm:max-w-xl sm:text-base lg:mt-[2.6cqw] lg:max-w-none lg:space-y-[1.05cqw] lg:text-[1.22cqw] lg:leading-[1.65cqw]"
            >
              <p>
                Eutair Equipment is a professionally managed engineering <br className="hidden lg:block" />
                company based in New Delhi, India, specializing in <b>compressed</b> <br className="hidden lg:block" />
                <b>air systems</b>, including <b>Screw Air Compressors</b>, <b>Air Dryers</b>, <br className="hidden lg:block" />
                <b>Air Line Filters</b>, <b>Compressor Accessories</b>, and <b>turnkey</b> <br className="hidden lg:block" />
                <b>engineering solutions</b>.
              </p>
              <p>
                We provide end-to-end services from Concept to Commissioning <br className="hidden lg:block" />
                on EP, EPC, and a turnkey basis, serving diverse industries across <br className="hidden lg:block" />
                India, Africa, and the Indian Sub-continent with reliable after-sales <br className="hidden lg:block" />
                support.
              </p>
            </motion.div>

            {/* <motion.a
              variants={item}
              href={href}
              whileHover="hover"
              className="group relative mt-7 inline-flex h-[54px] items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17a8f5] lg:mt-[2.2cqw] lg:h-[3.15cqw]"
            >
              <motion.span
                aria-hidden
                variants={{ hover: { x: 7 } }}
                className="absolute inset-y-0 -right-5 w-10 bg-[#17a8f5] [clip-path:polygon(40%_0,100%_0,60%_100%,0_100%)]"
              />
              <span className="relative flex h-full items-center gap-6 rounded-l-md bg-[#0a2240] pl-7 pr-9 text-sm font-bold uppercase tracking-wider text-white [clip-path:polygon(0_0,100%_0,93%_100%,0_100%)] lg:gap-[1.6cqw] lg:pl-[1.75cqw] lg:pr-[2.1cqw] lg:text-[1.02cqw]">
                Discover Eutair
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 lg:h-[1.2cqw] lg:w-[1.2cqw]" />
              </span>
            </motion.a> */}
          </motion.div>

        {/* Photo */}
<motion.div
  initial={{ opacity: 0, x: 60 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
  className="relative mt-10 w-full lg:absolute lg:left-[38.15cqw] lg:top-0 lg:mt-0 lg:h-[46cqw] lg:w-[61.85cqw]"
>
  <img
    src={image}
    alt="Vayu screw air compressors with an air receiver tank"
    className="block h-auto w-full lg:h-full lg:object-cover lg:object-[70%_bottom] lg:[clip-path:polygon(44.5%_0,100%_0,100%_89%,97%_95%,92%_100%,0_100%,0_93%)]"
  />
  {/* Blue borders */}
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
    fill="none"
    aria-hidden
  >
    <path d="M44.5 0 L0 93" stroke="#bfe3fb" strokeWidth="14" vectorEffect="non-scaling-stroke" />
    <path d="M100 89 C97 97 95 100 90 100 L36 100" stroke="#9fd3f8" strokeWidth="6" vectorEffect="non-scaling-stroke" />
  </svg>
</motion.div>

          {/* Stats card */}
          <motion.ul
            variants={group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative z-20 mx-4 -mt-6 grid grid-cols-2 gap-y-6 rounded-2xl bg-gradient-to-r from-white to-[#e6f3fd] px-3 py-6 shadow-[0_8px_30px_rgba(23,100,170,0.16)] sm:mx-10 sm:grid-cols-4 lg:absolute lg:left-[2.62cqw] lg:top-[42.05cqw] lg:m-0 lg:flex lg:h-[8.04cqw] lg:w-[58.5cqw] lg:items-center lg:rounded-[1.5cqw] lg:p-0 lg:pl-[1.7cqw]"
          >
            {STATS.map(({ icon: Icon, value, label }, i) => (
              <motion.li
                key={value}
                variants={item}
                className={`flex items-center gap-3 px-2 lg:gap-[1cqw] lg:px-0 ${
                  i < 3 ? "lg:border-r lg:border-[#6bb8ee]" : ""
                } ${["lg:w-[16cqw]", "lg:w-[13cqw] lg:pl-[1.6cqw]", "lg:w-[12.9cqw] lg:pl-[1.5cqw]", "lg:pl-[1.5cqw]"][i]}`}
              >
                <Icon strokeWidth={1.4} className="h-9 w-9 shrink-0 text-[#14507f] lg:h-[3.3cqw] lg:w-[3.3cqw]" />
                <div>
                  <p className="eu-head text-xl font-extrabold leading-tight text-[#0a2240] lg:text-[1.75cqw]">{value}</p>
                  <p className="text-xs leading-snug sm:text-sm lg:text-[1.18cqw] lg:leading-[1.4cqw]">
                    {label[0]}
                    <br />
                    {label[1]}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          {/* Bottom wave */}
          <svg viewBox="0 0 1717 70" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 left-0 h-8 w-full lg:h-[3.6cqw]" aria-hidden>
            <path d="M0 24 C250 -10 450 75 800 62 C1150 48 1450 0 1717 8 V70 H0Z" fill="#d6ecfc" />
            <path d="M0 45 C300 15 500 90 900 62 C1250 38 1500 30 1717 40 V70 H0Z" fill="#eaf6fe" />
          </svg>
        </div>
      </section>
    </MotionConfig>
  );
}
