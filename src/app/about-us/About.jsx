"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion, MotionConfig } from "framer-motion";
import { Wind, Droplets, Filter, Wrench, Settings2, Target, Eye, Globe2, } from "lucide-react";

const products = [
  { icon: Wind, name: "Screw Air Compressors", text: "Steady compressed air for continuous industrial duty.", span: "lg:col-span-3 bg-sky-600 text-white" },
  { icon: Droplets, name: "Air Dryers", text: "Remove moisture before it reaches your lines and tools.", span: "lg:col-span-3 bg-sky-100" },
  { icon: Filter, name: "Air Line Filters", text: "Hold back oil, dust and water for cleaner air.", span: "lg:col-span-2 bg-cyan-100" },
  { icon: Settings2, name: "Compressor Accessories", text: "The parts that complete and maintain your system.", span: "lg:col-span-2 bg-white ring-1 ring-sky-200" },
  { icon: Wrench, name: "Turnkey Engineering", text: "One team responsible for the complete installation.", span: "lg:col-span-2 bg-blue-100 sm:col-span-2" },
];

const stages = [
  ["Concept", "We study your air demand, site and process."],
  ["Engineering", "We size the equipment and design the layout."],
  ["Procurement", "We source the machines and components."],
  ["Installation", "We build and connect the system on site."],
  ["Commissioning", "We test, tune and hand over a working plant."],
  ["After-sales support", "We stay available to keep it running reliably."],
];

const regions = ["India", "Africa", "Indian Sub-continent"];

// Put your photos in /public/images with these names
const photos = {
  main: { src: "products/vayu.png", alt: "Screw air compressor installation" },
  team: { src: "/Industrial Orange VAYU Compressor Cabinet (1).png", alt: "Engineers working on a compressed air system" },
  plant: { src: "/Industrial Orange VAYU Compressor Cabinet (1).png", alt: "Industrial compressed air plant room" },
};



// Shows a blue gradient until the photo file is added
function Photo({ photo, className }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-br from-sky-300 to-cyan-100 shadow-xl shadow-sky-900/15 ${className}`}
    >
      <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />
    </motion.div>
  );
}

const items = [
  {
    icon: Target,
    title: "Our mission",
    text: "To deliver reliable compressed air systems and turnkey engineering solutions that keep our customers’ industries running, from concept to commissioning and beyond.",
    card: "bg-sky-900 text-white",
    heading: "text-orange-300",
    badge: "bg-orange-600",
    x: -40,
  },
  {
    icon: Eye,
    title: "Our vision",
    text: "To be a trusted engineering partner for compressed air across India, Africa and the Indian Sub-continent, known for quality work and dependable after-sales support.",
    card: "bg-sky-100 text-slate-700",
    heading: "text-orange-700",
    badge: "bg-sky-700",
    x: 40,
  },
];

const mainPhoto = "/machine (4).webp";
const sidePhoto = "/VAYU Industrial Pressure Tank (1).png";

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// Drifting streaks that suggest moving air
function AirFlow() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {[12, 26, 44, 63, 78, 90].map((top, i) => (
        <motion.span
          key={top}
          className="absolute h-[2px] w-48 rounded-full bg-gradient-to-r from-transparent via-sky-400 to-transparent"
          style={{ top: `${top}%` }}
          initial={{ left: "-20%" }}
          animate={{ left: "110%" }}
          transition={{ duration: 5 + (i % 3) * 2, delay: i * 0.7, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}

// Pipeline that fills with "air" as the visitor scrolls
function Pipeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <div ref={ref} className="relative pl-14">
      <div className="absolute bottom-0 left-3 top-0 w-3 overflow-hidden rounded-full bg-gray-100">
        <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-gradient-to-b from-gray-100 to-white" />
      </div>
      <ol className="space-y-10">
        {stages.map(([title, text]) => (
          <li key={title} className="relative">
            <motion.span
              aria-hidden
              initial={{ backgroundColor: "#ffffff", scale: 0.8 }}
              whileInView={{ backgroundColor: "#0284c7", scale: 1 }}
              viewport={{ margin: "0px 0px -40% 0px" }}
              className="absolute -left-[3.1rem] top-1 h-5 w-5 rounded-full border-4 border-sky-300"
            />
            <h3 className="text-xl font-semibold text-orange-700">{title}</h3>
            <p className="mt-1 text-slate-600">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function AboutUs() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-gray-50 text-slate-700">
       <section className="relative overflow-hidden bg-gradient-to-br from-sky-200 via-sky-100 to-white px-6 py-12 text-slate-700 md:py-20">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.15 }}>
            <motion.h1 variants={rise} className="text-4xl font-bold leading-tight tracking-tight text-sky-950 md:text-6xl">
              Engineering compressed air that industry can rely on
            </motion.h1>
            <motion.span variants={rise} aria-hidden className="mt-6 block h-1.5 w-28 rounded-full bg-orange-500" />
            <motion.p variants={rise} className="mt-6 max-w-xl text-lg leading-8">
              Eutair Equipment is a professionally managed engineering company based in New Delhi,
              India, specializing in compressed air systems and turnkey engineering solutions.
            </motion.p>
            <motion.div variants={rise}>
              <a
                href="/contact"
                className="mt-8 inline-block rounded-full bg-orange-600 px-8 py-4 font-semibold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-1 hover:bg-orange-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-orange-300"
              >
                Talk to our engineers
              </a>
            </motion.div>
          </motion.div>

          {/* Visual: photo inside a turning gauge ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
          >
            <motion.svg
              aria-hidden
              viewBox="0 0 200 200"
              className="absolute inset-0 h-full w-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            >
              <circle cx="100" cy="100" r="96" fill="none" stroke="#38bdf8" strokeWidth="5" strokeDasharray="1 7.05" />
              <path d="M100 4 A96 96 0 0 1 196 100" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
            </motion.svg>

            <div className="absolute inset-[8%] overflow-hidden rounded-full border-8 border-white bg-gradient-to-br from-sky-600 to-sky-900 shadow-2xl shadow-sky-900/30">
              <img src={mainPhoto} alt="VAYU screw air compressor" className="h-full w-full object-contain p-8" />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-2 left-0 h-32 w-32 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl sm:h-44 sm:w-44"
            >
              <img src={sidePhoto} alt="VAYU compressor cabinet" className="h-full w-full object-cover" />
            </motion.div>

            {[
              [Wrench, "EP, EPC and turnkey", "right-0 top-[12%]", 0],
              [Globe2, "India and Africa", "bottom-[8%] right-0", 1.5],
            ].map(([Icon, label, position, delay]) => (
              <motion.div
                key={label}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, delay, repeat: Infinity }}
                className={`absolute flex items-center gap-2 rounded-full bg-white/95 py-2 pl-2 pr-4 text-sm font-semibold text-sky-950 shadow-lg ${position}`}
              >
                <span className="rounded-full bg-orange-600 p-2 text-white">
                  <Icon size={16} aria-hidden />
                </span>
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    <section className="bg-gray-50 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-sky-950 md:text-4xl">Mission and vision</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {items.map(({ icon: Icon, title, text, card, heading, badge, x }) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -6 }}
                className={`relative overflow-hidden rounded-3xl p-8 shadow-xl shadow-sky-900/10 md:p-10 ${card}`}
              >
                <Icon size={190} strokeWidth={1} aria-hidden className="absolute -bottom-10 -right-10 opacity-10" />
                <span className={`inline-flex rounded-2xl p-4 text-white ${badge}`}>
                  <Icon size={30} aria-hidden />
                </span>
                <h3 className={`mt-6 text-2xl font-bold ${heading}`}>{title}</h3>
                <p className="relative mt-3 text-lg leading-8">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
     

        {/* Products */}
        <section className="mx-auto max-w-7xl px-6 pb-14">
          <h2 className="text-3xl font-bold text-sky-950 md:text-4xl">What we deliver</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {products.map(({ icon: Icon, name, text, span }) => (
              <motion.article key={name} whileHover={{ y: -6 }} className={`rounded-3xl p-8 ${span}`}>
                <Icon size={34} aria-hidden />
                <h3 className={`mt-8 text-xl font-semibold ${span.includes("text-white") ? "text-orange-200" : "text-orange-700"}`}>{name}</h3>
                <p className="mt-2 opacity-90">{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="bg-white px-6 py-14">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
            <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-3xl font-bold text-sky-950 md:text-4xl">How a project moves with us</h2>
              <p className="mt-4 text-lg">One partner for every stage, with support after handover.</p>
              <Photo photo={photos.plant} className="mt-8" />
            </div>
            <Pipeline />
          </div>
        </section>

   
      </main>
    </MotionConfig>
  );
}