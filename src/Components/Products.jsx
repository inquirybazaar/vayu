 "use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const DIR = "/images/";

const PRODUCTS = [
  {
    number: "01",
    eyebrow: "SL SERIES / FIXED SPEED",
    name: ["VAYU SL Series Fixed-Speed", "Screw Air Compressors"],
    img: "fixed-speed",
    href: "/products/fixed-speed",
    description: "Reliable compressed air for consistent, demanding operations.",
    accent: "#56B8F2",
    imageClass: "h-[76%] w-[82%]",
  },
  {
    number: "02",
    eyebrow: "SL SERIES / VFD TECHNOLOGY",
    name: ["VAYU SL Series Variable-Speed", "Screw Air Compressors (VFD)"],
    img: "variable-speed",
    href: "/products/variable-speed",
    description: "Intelligent output that adapts to your air demand.",
    accent: "#8ACDF5",
    imageClass: "h-[76%] w-[82%]",
  },
  {
    number: "03",
    eyebrow: "AIR TREATMENT",
    name: ["VAYU Refrigerated", "Air Dryers"],
    img: "air-dryer",
    href: "/products/air-dryer",
    description: "Dry, clean air to protect your downstream equipment.",
    accent: "#56B8F2",
    imageClass: "h-[82%] w-[76%]",
  },
  {
    number: "04",
    eyebrow: "AIR STORAGE",
    name: ["VAYU Air", "Receivers"],
    img: "air-receiver",
    href: "/products/air-receiver",
    description: "Stable air storage for a balanced compressed-air system.",
    accent: "#8ACDF5",
    imageClass: "h-[82%] w-[76%]",
  },
  {
    number: "05",
    eyebrow: "AIR TREATMENT",
    name: ["VAYU Downstream", "Line Filters"],
    img: "line-filter",
    href: "/products/line-filter",
    description: "Help remove contaminants before they reach your process.",
    accent: "#56B8F2",
    imageClass: "h-[82%] w-[76%]",
  },
];

function ProductCard({ product, index }) {
  const { number, eyebrow, name, img, href, description, accent, imageClass } = product;

  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.6rem] border border-[#d8e8f3] bg-white shadow-[0_18px_55px_rgba(10,47,83,0.08)] transition-shadow duration-500 hover:shadow-[0_26px_70px_rgba(10,47,83,0.16)]"
    >
      <div className="relative min-h-[300px] overflow-hidden bg-white sm:min-h-[330px] lg:min-h-[15vw]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(255,255,255,0.95),transparent_34%),linear-gradient(145deg,#e0f0fb_0%,#f6fbff_52%,#d8eaf7_100%)]" />
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#8cc9ef]/40" />
        <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#8cc9ef]/30" />
      
        <div className="absolute bottom-5 left-1/2 z-10 h-8 w-[58%] -translate-x-1/2 rounded-[50%] bg-[#6e9dbb]/20 blur-xl" />
        <img
          src={`${DIR}/${img}.png`}
          alt={name.join(" ")}
          className={`absolute bottom-[4%] left-1/2 z-10 -translate-x-1/2 object-contain object-bottom drop-shadow-[0_20px_18px_rgba(20,55,80,0.2)] transition-transform duration-700 ease-out group-hover:scale-[1.055] ${imageClass}`}
        />
        <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-[#1689d2] transition-transform duration-500 group-hover:scale-x-100" />
      </div>

      <div className="relative flex flex-1 flex-col px-6 pb-6 pt-5 sm:px-7">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-[15px] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#0b2f55] sm:text-[1.45rem]">
            {name.map((line) => <span key={line} className="block">{line}</span>)}
          </h3>
          <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#c9e3f4] text-[#0b75bb] transition-all duration-300 group-hover:border-[#0b75bb] group-hover:bg-[#0b75bb] group-hover:text-white">
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>
       
       
      </div>
    </motion.a>
  );
}

export default function ProductsRange() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-[#f4f9fd] px-5 py-12 sm:px-8 lg:px-[6.2vw] lg:py-14">
        {/* Background detailing */}
        <div aria-hidden className="pointer-events-none absolute -right-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full border border-[#c9e4f5]" />
        <div aria-hidden className="pointer-events-none absolute -right-24 top-16 -z-10 h-[25rem] w-[25rem] rounded-full border border-[#d8ebf7]" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 -z-10 h-64 w-[42%] bg-[linear-gradient(135deg,rgba(86,184,242,0.08),transparent_70%)]" />

        <div className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-[1fr_auto] lg:items-end"
          >
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-gray-100" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#2876a8]">Engineered for performance</p>
              </div>
              <h2 className="max-w-4xl text-[50px] font-black leading-[0.94] tracking-[-0.075em] text-[#092c50]">
                Compressed air.
                <span className="mt-2 block text-[#1689d2]">Perfected.</span>
              </h2>
            </div>
            <div className="max-w-sm border-l-2 border-[#79c7f2] pl-5 lg:mb-2">
              <p className="text-sm leading-7 text-[#5e7689] sm:text-base">
                Explore the VAYU range of dependable air solutions, designed to keep your operations moving with confidence.
              </p>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#2876a8]">The VAYU product ecosystem</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5 xl:gap-4">
            {PRODUCTS.map((product, index) => (
              <ProductCard key={product.img} product={product} index={index} />
            ))}
          </div>

        </div>
      </section>
    </MotionConfig>
  );
}
