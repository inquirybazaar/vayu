"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, Plus, Phone } from "lucide-react";

const EMAIL = "sales@eutair.com";
const img = (slug) => `/machine (4).webp`;

// model, kW, CFM, noise, weight, size
const models = [
  ["SL 5", 5, "23 / 22 / 20", 65, 200, "875 × 650 × 760"],
  ["SL 7", 7, "40 / 38 / 27 / 24", 65, 240, "875 × 650 × 760"],
  ["SL 11", 11, "68 / 64 / 55 / 43", 74, 365, "1170 × 775 × 965"],
  ["SL 15", 15, "85 / 80 / 68 / 58", 74, 385, "1170 × 775 × 965"],
  ["SL 18", 18, "111 / 104 / 91 / 65", 76, 395, "1170 × 775 × 965"],
  ["SL 22", 22, "130 / 127 / 104 / 83", 76, 415, "1170 × 775 × 965"],
  ["SL 30", 30, "179 / 163 / 141 / 125", 76, 590, "1500 × 950 × 1200"],
  ["SL 37", 37, "230 / 222 / 187 / 154", 76, 665, "1500 × 950 × 1200"],
  ["SL 45", 45, "280 / 265 / 234 / 185", 76, 830, "1500 × 950 × 1200"],
];

const groups = [["5–11 kW", 0, 11], ["15–22 kW", 12, 22], ["30–45 kW", 23, 45]];

const faqs = [
  ["What is a fixed-speed compressor?", "Its motor runs at one constant speed while producing air."],
  ["When should I choose variable speed?", "When your air demand changes a lot through the day."],
  ["What pressures are available?", "7, 8, 9.5 and 12.5 bar(g). SL 5 goes up to 9.5 bar(g)."],
];

const field = "w-full rounded-2x1 bg-white px-4 py-3 text-slate-800 focus:outline-none focus:ring-4 focus:ring-orange-300";
const button = "inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700";
const wbutton = "inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-7 py-3 font-semibold text-white hover:bg-green-300 mx-10";

const title = "text-3xl font-bold text-sky-950 md:text-4xl";

export default function ProductDetail4() {
  const [group, setGroup] = useState(0);
  const [, min, max] = groups[group];

  const send = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = encodeURIComponent(`Name: ${d.name}\nPhone: ${d.phone}\n\n${d.message}`);
    window.location.href = `mailto:${EMAIL}?subject=Fixed-speed%20compressor%20enquiry&body=${body}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-white text-slate-600">
        {/* 1. Hero with oversized background word */}
        <section className="relative bg-gradient-to-b from-sky-100 to-white px-6 py-14 text-center">
          <span aria-hidden className="absolute inset-x-0 top-24 text-[24vw] font-black leading-none text-sky-200/70">VAYU</span>
          <h1 className={`relative mx-auto max-w-3xl ${title} md:!text-5xl`}>Fixed-speed screw air compressors</h1>
          <motion.img initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} src={img("fixed-speed")} alt="VAYU SL Series screw air compressor" className="relative mx-auto my-6 h-72 w-full max-w-lg object-contain mix-blend-multiply md:h-96" />
         <div className="flex justify-center">
                     <a href="#enquiry" className={`relative ${button}`}>Get a price <ArrowRight size={18} aria-hidden /></a>
                     <a href="#enquiry" className={`relative ${wbutton}`}>WhatsApp Now <ArrowRight size={18} aria-hidden /></a>

          </div>         
        </section>

        {/* 2. Bento highlights */}
        <section className="mx-auto grid  max-w-7xl gap-4 px-6 py-8 md:grid-cols-4">
          <div className="rounded-3xl bg-sky-800 p-6 text-white md:col-span-2 md:row-span-2">
            <h2 className="text-3xl font-bold md:text-4xl">Steady air for steady work</h2>
            <p className="mt-4 text-lg text-sky-100">A constant-speed motor gives dependable airflow where demand stays even.</p>
            <p className="mt-10 text-7xl font-black text-orange-300">5–45</p>
            <p className="text-xl">kW power range</p>
          </div>
          <div className="rounded-3xl bg-orange-600 p-8 text-white md:col-span-2">
            <p className="text-4xl font-black">7–12.5 bar</p>
            <p>Pressure range</p>
          </div>
          <div className="rounded-3xl bg-sky-100 p-6"><h3 className="text-xl font-bold text-sky-950">Simple to run</h3><p className="mt-2">Clear controls and routine servicing.</p></div>
          <div className="rounded-3xl bg-cyan-100 p-6"><h3 className="text-xl font-bold text-sky-950">Long hours</h3><p className="mt-2">Built for manufacturing work.</p></div>
        </section>

        {/* 3. Model cards instead of a table */}
        <section className="bg-sky-50 px-6 py-14">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className={title}>Find your model</h2>
              <div className="flex gap-2 rounded-full bg-white p-1 shadow">
                {groups.map(([label], i) => (
                  <button key={label} aria-pressed={group === i} onClick={() => setGroup(i)} className={`rounded-full px-4 py-2 text-sm font-semibold ${group === i ? "bg-orange-600 text-white" : "text-sky-900"}`}>{label}</button>
                ))}
              </div>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {models.filter((m) => m[1] >= min && m[1] <= max).map(([name, kw, cfm, noise, weight, size]) => (
                <motion.article key={name} initial={{ opacity: 0, rotateY: 40 }} animate={{ opacity: 1, rotateY: 0 }} className="rounded-3xl border-t-8 border-orange-500 bg-white p-6 shadow-lg shadow-sky-900/5">
                  <h3 className="flex items-baseline justify-between text-3xl font-black text-sky-950">{name}<span className="text-lg text-orange-600">{kw} kW</span></h3>
                  <dl className="mt-4 divide-y divide-sky-100 text-sm">
                    {[["Flow (CFM)", cfm], ["Noise", `${noise} dBA`], ["Weight", `${weight} kg`], ["Size (mm)", size]].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-3 py-3"><dt>{k}</dt><dd className="text-right font-semibold text-slate-900">{v}</dd></div>
                    ))}
                  </dl>
                </motion.article>
              ))}
            </div>
            <p className="mt-4 text-sm">Flow is listed from 7 bar upwards. Specifications may change without notice.</p>
          </div>
        </section>

     

   
  </main>

       {/* 6. FAQ and enquiry side by side */}
     <section
  id="enquiry"
  className="relative isolate mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-3xl px-6 py-12 lg:grid-cols-2"
>

  {/* Background Image */}
  <div
    className="absolute inset-0 -z-20 bg-cover bg-center"
    style={{
      backgroundImage: "url('/manufacturing.jpg')",
    }}
  />

  {/* White Overlay */}
  <div className="absolute inset-0 -z-10 bg-white/90" />

  

  {/* FAQ */}
  <div className="relative z-10">
    <h2 className={title}>Common questions</h2>

    {faqs.map(([q, a]) => (
      <details key={q} className="group border-b border-sky-200 py-5">
        <summary className="flex cursor-pointer list-none justify-between gap-4 font-bold text-sky-950">
          {q}
          <Plus className="shrink-0 text-orange-600 transition group-open:rotate-45" aria-hidden />
        </summary>
        <p className="mt-3">{a}</p>
      </details>
    ))}

    <a
      href="tel:+919717159766"
      className="mt-6 inline-flex items-center gap-2 text-xl font-bold text-sky-950"
    >
      <Phone className="text-orange-600" aria-hidden />
      +91 9717159766
    </a>
  </div>

  {/* Enquiry Form */}
  <form
    onSubmit={send}
    className="relative z-10 space-y-4 rounded-[2rem] bg-sky-800 p-8"
  >
    <h2 className="text-2xl font-bold text-white">Ask for a quote</h2>

    <input name="name" required placeholder="Name" aria-label="Name" className={field} />

    <input
      name="email"
      type="email"
      required
      placeholder="Email Id"
      aria-label="Email Id"
      className={field}
    />

    <textarea
      name="message"
      rows={4}
      placeholder="Your air requirement"
      aria-label="Your air requirement"
      className={field}
    />

    <button type="submit" className={`${button} w-full`}>
      Email your enquiry
    </button>
  </form>
</section>
    </MotionConfig>
  );
}