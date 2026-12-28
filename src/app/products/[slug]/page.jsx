"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Check, Phone, MessageCircle } from "lucide-react";

const image = "/machine (4).webp";
const pressures = ["7", "8", "9.5", "12.5"];

// model, kW, CFM at each pressure, noise dBA, weight kg
const models = [
  ["SL 5", 5, [23, 22, 20], 65, 200],
  ["SL 7", 7, [40, 38, 27, 24], 65, 240],
  ["SL 11", 11, [68, 64, 55, 43], 74, 365],
  ["SL 15", 15, [85, 80, 68, 58], 74, 385],
  ["SL 18", 18, [111, 104, 91, 65], 76, 395],
  ["SL 22", 22, [130, 127, 104, 83], 76, 415],
  ["SL 30", 30, [179, 163, 141, 125], 76, 590],
  ["SL 37", 37, [230, 222, 187, 154], 76, 665],
  ["SL 45", 45, [280, 265, 234, 185], 76, 830],
];

const applications = [
  "Rubber processing", "Leather manufacturing", "Ceramics production", "Pneumatic machinery",
  "Industrial automation", "Workshops", "Production facilities", "Centralised air systems",
];

export default function ProductDetail2() {
  const [p, setP] = useState(0);
  const [cfm, setCfm] = useState(100);

  // Smallest model that meets the required air at the chosen pressure
  const match = models.find((m) => (m[2][p] ?? 0) >= cfm);
  const max = Math.max(...models.map((m) => m[2][p] ?? 0));
  const message = encodeURIComponent(
    `I need ${cfm} CFM at ${pressures[p]} bar. Please quote for ${match?.[0] ?? "a suitable compressor"}.`
  );

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-white text-slate-600">
        {/* Hero: centred title with product standing on a colour floor */}
        <section className="relative bg-sky-100 px-6 pt-14 text-center">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold text-sky-950 md:text-6xl">VAYU SL Series</h1>
          <p className="mt-3 text-xl font-semibold text-orange-700">Fixed-speed screw air compressors, 5–45 kW</p>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-sky-700 [clip-path:polygon(0_60%,100%_0,100%_100%,0_100%)]" />
          <motion.img
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            src={image}
            alt="VAYU SL Series fixed-speed screw air compressor"
            className="relative mx-auto mt-6 h-72 w-full max-w-xl object-contain drop-shadow-2xl md:h-96"
          />
        </section>

        {/* Sizing tool */}
        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-sky-950">How much air do you need?</h2>
            <p className="mt-6 font-semibold text-sky-950">Working pressure</p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {pressures.map((bar, i) => (
                <button key={bar} aria-pressed={p === i} onClick={() => setP(i)}
                  className={`rounded-xl py-3 font-semibold ${p === i ? "bg-orange-600 text-white" : "bg-sky-50 text-sky-900 hover:bg-sky-100"}`}>
                  {bar} bar
                </button>
              ))}
            </div>
            <label htmlFor="cfm" className="mt-8 flex items-baseline justify-between font-semibold text-sky-950">
              Air required <span className="text-4xl font-bold text-orange-600">{cfm} CFM</span>
            </label>
            <input id="cfm" type="range" min="10" max="280" step="5" value={cfm}
              onChange={(e) => setCfm(Number(e.target.value))} className="mt-4 w-full accent-orange-600" />
          </div>

          <div className="rounded-3xl bg-sky-900 p-8 text-white" aria-live="polite">
            {match ? (
              <motion.div key={match[0]} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <p className="text-sky-200">Suggested model</p>
                <h3 className="text-6xl font-bold text-orange-300">{match[0]}</h3>
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  {[["Air delivery", `${match[2][p]} CFM`], ["Power", `${match[1]} kW`], ["Noise (±3)", `${match[3]} dBA`], ["Weight", `${match[4]} kg`]].map(([k, v]) => (
                    <div key={k} className="border-t border-sky-600 pt-3">
                      <dt className="text-sm text-sky-200">{k}</dt>
                      <dd className="text-xl font-bold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            ) : (
              <p className="text-xl">No single SL model gives {cfm} CFM at {pressures[p]} bar (maximum {max} CFM). Ask us about your options.</p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/919582911766?text=${message}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 font-semibold hover:bg-orange-700">
                <MessageCircle size={18} aria-hidden /> Get a quote on WhatsApp
              </a>
              <a href="tel:+919717159766" className="inline-flex items-center gap-2 rounded-full border border-sky-300 px-6 py-3 font-semibold hover:bg-sky-800">
                <Phone size={18} aria-hidden /> Call us
              </a>
            </div>
          </div>
        </section>

        {/* Full comparison */}
        <section className="bg-sky-50 px-6 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-sky-950">All models</h2>
            <p className="mt-2">Air delivery in CFM at each pressure. The suggested model is highlighted.</p>
            <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-lg shadow-sky-900/5">
              <table className="w-full min-w-[640px] text-center">
                <thead className="bg-sky-700 text-white">
                  <tr>{["Model", "kW", ...pressures.map((b) => `${b} bar`), "dBA", "kg"].map((h) => <th key={h} className="p-4">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {models.map(([name, kw, flow, noise, weight]) => (
                    <tr key={name} className={`border-b border-sky-100 ${match?.[0] === name ? "bg-orange-100 text-slate-900" : ""}`}>
                      <th className="p-4 text-sky-950">{name}</th>
                      <td>{kw}</td>
                      {pressures.map((b, i) => <td key={b}>{flow[i] ?? "–"}</td>)}
                      <td>{noise}</td>
                      <td>{weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Applications */}
        <section className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-3xl font-bold text-sky-950">Where it works</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {applications.map((a) => (
              <li key={a} className="flex items-center gap-2 rounded-full border border-sky-200 px-5 py-3 font-medium">
                <Check size={18} className="text-orange-600" aria-hidden /> {a}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </MotionConfig>
  );
}