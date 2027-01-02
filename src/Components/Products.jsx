
"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const DIR = "/images/";

const PRODUCTS = [
  {
    number: "01",
    eyebrow: "SL SERIES / FIXED SPEED",
    name: ["Fixed-Speed", "Screw Air Compressors"],
    img: "fixed-speed",
    href: "/products/fixed-speed-compressors",
    description: "Reliable compressed air for consistent, demanding operations.",
    accent: "#56B8F2",
    imageClass: "h-[76%] w-[82%]",
  },
  {
    number: "02",
    eyebrow: "SL SERIES / VFD TECHNOLOGY",
    name: ["Variable-Speed", "Screw Air Compressors (VFD)"],
    img: "variable-speed",
    href: "/products/variable-speed-compressors",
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
    href: "/products/air-receivers",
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
  const { name, img, href, imageClass } = product;

  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-[1.6rem] border border-[#d8e8f3] bg-white shadow-[0_18px_55px_rgba(10,47,83,0.08)] transition-shadow duration-500 hover:shadow-[0_26px_70px_rgba(10,47,83,0.16)]"
    >
      {/* Product Image */}
      <div className="relative h-[190px] overflow-hidden bg-white sm:h-[290px] md:h-[310px] lg:h-auto lg:min-h-[15vw]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(255,255,255,0.95),transparent_34%),linear-gradient(145deg,#e0f0fb_0%,#f6fbff_52%,#d8eaf7_100%)]" />

        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#8cc9ef]/40" />
        <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#8cc9ef]/30" />

        <div className="absolute bottom-5 left-1/2 z-10 h-8 w-[58%] -translate-x-1/2 rounded-[50%] bg-[#6e9dbb]/20 blur-xl" />

        <Link
          href={href}
          aria-label={`View ${name.join(" ")}`}
          className="absolute inset-0 z-20"
        >
          <span className="sr-only">View {name.join(" ")}</span>
          <img
            src={`${DIR}${img}.png`}
            alt={name.join(" ")}
            loading="lazy"
            className={`absolute bottom-[4%] left-1/2 z-10 -translate-x-1/2 object-contain object-bottom drop-shadow-[0_20px_18px_rgba(20,55,80,0.2)] transition-transform duration-700 ease-out group-hover:scale-[1.055] ${imageClass}`}
          />
        </Link>

        <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-[#1689d2] transition-transform duration-500 group-hover:scale-x-100" />
      </div>

      {/* Product Content */}
      <div className="relative flex flex-1 flex-col px-3 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-5 lg:px-7">
        <div className="mb-5">
          <h3 className="text-[13px] font-semibold leading-[1.2] tracking-[-0.04em] text-[#0b2f55] sm:text-[18px] lg:text-[20px]">
            {name.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h3>
        </div>

        <Link
          href={href}
className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F54A00] px-3 py-2.5 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#d93f00] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
        >
          View More
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>
    </motion.div>
  );
}

export default function ProductsRange() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-[#f4f9fd] px-4 py-10 sm:px-6 sm:py-12 md:px-8 md:py-14 lg:px-[6.2vw] lg:py-14">

        {/* Background detailing */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full border border-[#c9e4f5]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-16 -z-10 h-[25rem] w-[25rem] rounded-full border border-[#d8ebf7]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 -z-10 h-64 w-[42%] bg-[linear-gradient(135deg,rgba(86,184,242,0.08),transparent_70%)]"
        />

        <div className="mx-auto max-w-[1500px]">

        {/* Section Heading + ELGi Badge */}
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.65 }}
  className="mb-9 flex flex-col items-start justify-between gap-6 sm:mb-10 md:mb-12 lg:mb-16 lg:flex-row lg:items-center"
>
  {/* LEFT CONTENT */}
  <div className="max-w-4xl text-left">
    <div className="mb-4 flex items-center gap-3 sm:mb-5">
      <span className="h-px w-8 bg-gray-400 sm:w-10" />
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F54A00] sm:text-[11px] sm:tracking-[0.28em]">
        Engineered for performance
      </p>
    </div>

    <h2 className="max-w-4xl text-[clamp(34px,6vw,50px)] font-black leading-[0.98] tracking-[-0.065em] text-[#092c50] lg:text-[50px] lg:leading-[0.94] lg:tracking-[-0.075em]">
      Industrial Compressed
      <span className="mt-2 block text-[#F54A00]">
        Air Systems
      </span>
    </h2>

    <p className="mt-5 max-w-2xl text-[13px] leading-6 text-[#5e7689] sm:text-sm sm:leading-7 md:text-base">
      Start with how your plant uses air. Compare the two compressor types,
      then choose a dryer, receiver and filters to suit your production line.
    </p>
  </div>

  {/* RIGHT - ELGi BRAND BADGE */}
  <div className="relative z-20 flex shrink-0 justify-center lg:justify-end">
    <div className="flex items-center gap-2 rounded-2xl border border-[#dceaf2] bg-white px-4 py-2.5 shadow-[0_8px_25px_rgba(16,43,64,0.16)] sm:px-6 sm:py-3">
      <div className="flex items-center gap-2">
        <span className="text-xs italic text-[#0a141b] sm:text-sm">
          A Brand of
        </span>
        <span className="text-2xl font-black tracking-tight text-[#102b40] sm:text-3xl">
          ELGi
        </span>
      </div>
    </div>
  </div>
</motion.div>

          {/* Responsive Product Grid */}
<div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:gap-6 xl:grid-cols-5 xl:gap-4">
              {PRODUCTS.map((product, index) => (
              <ProductCard
                key={product.img}
                product={product}
                index={index}
              />
            ))}
          </div>

        </div>
      </section>
    </MotionConfig>
  );
}
