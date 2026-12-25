"use client";

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Factory, Car, Pill, Utensils, Shirt, Wrench, Pickaxe, Boxes, ChevronLeft, ChevronRight } from "lucide-react";

const DIR = "/industries";

const INDUSTRIES = [
  { name: "Manufacturing Industry", img: "manufacturing", icon: Factory },
  { name: "Automotive Industry", img: "automotive", icon: Car },
  { name: "Pharmaceutical Industry", img: "pharmaceutical", icon: Pill },
  { name: "Food & Beverage Processing", img: "food", icon: Utensils },
  { name: "Textile Industry", img: "textile", icon: Shirt },
  { name: "Engineering & Fabrication Units", img: "engineering", icon: Wrench },
  { name: "Mining & Construction Industry", img: "mining", icon: Pickaxe },
  { name: "Many More", img: "more", icon: Boxes },
];
const TOTAL = INDUSTRIES.length;

/* Desktop values are cqw = px in the 1705px design / 17.05 */
export default function Industries() {
  const [active, setActive] = useState(0);
  const go = (step) => setActive((a) => (a + step + TOTAL) % TOTAL);
  const visible = [0, 1, 2, 3].map((o) => (active + o) % TOTAL);

  return (
    <MotionConfig reducedMotion="user">

      <section className="w-full overflow-hidden bg-[#fdfdfd]  [container-type:inline-size]">
        <div className="px-5 py-10 lg:px-[2.65cqw] py-15">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4 md:flex-row md:items-center lg:gap-[3.9cqw] lg:pl-[1.7cqw]"
          >
            <h2 className="shrink-0  text-4xl font-bold leading-[1.05] text-[#0b2149] sm:text-5xl lg:text-[5.2cqw]">
              Industries
              <span className="block bg-gradient-to-r from-[#12A8EE] to-[#12A8EE] bg-clip-text text-transparent">We Serve</span>
            </h2>
            <span className="hidden w-0.5 self-center bg-[#12A8EE] md:block md:h-20 lg:h-[5.2cqw]" />
            <p className="max-w-2xl text-sm leading-7 text-[#34415c] lg:max-w-[57cqw] lg:text-[1.38cqw] lg:leading-[2.3cqw]">
              Our compressed air and filtration solutions are trusted across a wide range of industries, supporting efficient,
              reliable and hygienic operations.
            </p>
          </motion.header>

          <div className="relative mt-8 lg:mt-[3.3cqw]">
            <motion.div
              onPanEnd={(_, { offset }) => Math.abs(offset.x) > 50 && go(offset.x < 0 ? 1 : -1)}
              className="flex h-[430px] touch-pan-y gap-3 lg:h-[34.6cqw] lg:gap-[0.9cqw]"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((i, slot) => {
                  const { name, img, icon: Icon } = INDUSTRIES[i];
                  const on = slot === 0;
                  const num = String(i + 1).padStart(2, "0");
                  return (
                    <motion.button
                      type="button"
                      key={img}
                      layout="position"
                      onClick={() => setActive(i)}
                      aria-current={on}
                      initial={{ opacity: 0, flexGrow: 1 }}
                      animate={{ opacity: 1, flexGrow: on ? 3.7 : 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className={`group relative min-w-0 basis-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#40577c] to-[#07193a] text-left text-white shadow-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#d1a84f] lg:rounded-[1.5cqw] ${
                        on ? "" : slot === 1 ? "hidden sm:block" : "hidden lg:block"
                      }`}
                    >
                      {/* A missing image is hidden, leaving the navy background */}
                      <img
                        src={`${DIR}/${img}.jpg`}
                        alt=""
                        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-[#07193a] via-[#07193a]/30 to-transparent" />
                      {on && <span className="absolute left-[6%] right-[6%] top-0 h-1.5 bg-[#12A8EE]" />}
                      <span
                        className={`absolute left-5 top-5 font-bold lg:left-[2.1cqw] lg:top-[2cqw] ${
                          on ? "text-6xl text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.7)] lg:text-[5.6cqw]" : "text-2xl lg:text-[2.2cqw]"
                        }`}
                      >
                        {num}
                      </span>
                      {on && (
                        <span className="absolute right-5 top-5 grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#12A8EE] to-[#12A8EE] lg:right-[2.1cqw] lg:top-[2.6cqw] lg:h-[4.7cqw] lg:w-[4.7cqw]">
                          <Icon className="h-1/2 w-1/2" />
                        </span>
                      )}
                      <span className="absolute inset-x-0 bottom-0 flex flex-col items-start p-4 pb-6 lg:p-[2cqw] lg:pb-[2.3cqw]">
                        {!on && <Icon strokeWidth={1.4} className="mb-3 h-9 w-9 lg:h-[3.4cqw] lg:w-[3.4cqw]" />}
                        <span
                          className={` font-bold leading-tight ${
                            on ? "max-w-[15ch] pl-2 text-3xl sm:text-4xl lg:text-[3.3cqw]" : "text-base lg:text-[1.45cqw]"
                          }`}
                        >
                          {name}
                        </span>
                        <span className={`mt-3 h-1 bg-[#12A8EE] ${on ? "ml-2 w-20 lg:w-[4.4cqw]" : "w-12 lg:w-[3.6cqw]"}`} />
                      </span>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {[[-1, ChevronLeft, "Previous", "-left-4"], [1, ChevronRight, "Next", "-right-4"]].map(([step, Arrow, label, side]) => (
              <button
                key={label}
                type="button"
                onClick={() => go(step)}
                aria-label={label}
                className={`absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0b2149] shadow-xl transition-transform hover:scale-110 lg:h-[3.4cqw] lg:w-[3.4cqw] ${side}`}
              >
                <Arrow className="h-1/2 w-1/2" strokeWidth={2.6} />
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-4 lg:mt-[2cqw]">
            {INDUSTRIES.map(({ name }, i) => (
              <button
                key={name}
                type="button"
                onClick={() => setActive(i)}
                aria-label={name}
                className={`h-3 w-3 rounded-full transition-colors lg:h-[1cqw] lg:w-[1cqw] ${i === active ? "bg-[#12A8EE]" : "bg-[#cfd1d4]"}`}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
