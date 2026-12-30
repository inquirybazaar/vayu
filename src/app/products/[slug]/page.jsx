"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus, Phone, MessageCircle, Check } from "lucide-react";
import { submitEnquiry } from "@/Components/submitEnquiry";
import { products } from "@/lib/data";

const field = "w-full rounded-2xl bg-white px-4 py-3 text-base text-slate-800 focus:outline-none focus:ring-4 focus:ring-orange-300";
const button = "inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700";
const wbutton = "inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-7 py-3 font-semibold text-white hover:bg-green-800";
const title = "text-2xl font-bold text-sky-950 sm:text-3xl md:text-4xl";
const wrap = "mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-12";
const tints = ["bg-sky-100", "bg-cyan-100"];

// A section animates only if it fills at least this share of the screen.
const MIN_SHARE = 0.7;

// flip: tips back as it leaves. under: waits pinned beneath the previous section (both must fill the screen).
function Slide({ children, index, id, flip, under, fills, measure, className = "bg-gray-100" }) {
  const wrapper = useRef(null);
  const enterMark = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress: pinned } = useScroll({ target: enterMark, offset: ["start start", "end start"] });
  const { scrollYProgress: arriving } = useScroll({ target: wrapper, offset: ["start end", "start 0.4"] });
  const { scrollYProgress: exit } = useScroll({ target: wrapper, offset: fills ? ["end end", "end start"] : ["start start", "end start"] });

  const rotateX = useTransform(exit, (v) => (flip && !reduce ? v * 35 : 0));
  const borderRadius = useTransform(exit, (v) => (flip && !reduce ? Math.min(v / 0.15, 1) * 28 : 0));
  const enterScale = (v, from) => from + (1 - from) * v;
  const fromBelow = useTransform(arriving, (v) => (flip && index > 0 && !reduce ? enterScale(v, 0.92) : 1));
  const fromBehind = useTransform(pinned, (v) => (reduce ? 1 : enterScale(v, 0.88)));

  return (
    <div ref={wrapper} className={`pointer-events-none relative ${under ? "-mt-[100lvh]" : ""}`} style={{ zIndex: 8 - index }}>
      <div ref={enterMark} aria-hidden className="absolute inset-x-0 top-0 h-[100lvh]" />
      {id && <span id={id} className={`absolute ${under ? "top-[100lvh]" : "top-0"}`} />}
      <motion.div
        ref={measure}
        style={{ scale: under ? fromBehind : fromBelow, rotateX, borderRadius, transformPerspective: 1200, transformOrigin: fills ? "50% calc(100% - 50lvh)" : "50% 50%" }}
        className={`pointer-events-auto flow-root overflow-clip ${under ? "sticky top-0" : "relative"} ${className}`}
      >
        {children}
      </motion.div>
      {under && <div aria-hidden className="h-[100lvh]" />}
    </div>
  );
}

// Measures every section against the screen, again whenever either changes size.
function useSlides(total) {
  const nodes = useRef([]);
  const [size, setSize] = useState({ screen: 0, heights: [] });

  useEffect(() => {
    // Invisible ruler for the screen height, made here so it always exists before it is observed.
    const ruler = document.createElement("div");
    ruler.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
    document.body.appendChild(ruler);

    const update = () => setSize({ screen: ruler.offsetHeight, heights: nodes.current.map((n) => n.offsetHeight) });
    const observer = new ResizeObserver(update);
    [ruler, ...nodes.current].filter((n) => n instanceof Element).forEach((n) => observer.observe(n));

    return () => {
      observer.disconnect();
      ruler.remove();
    };
  }, []);

  const { screen, heights } = size;
  const big = (i) => screen > 0 && heights[i] >= screen * MIN_SHARE;
  const fills = (i) => screen > 0 && heights[i] >= screen;

  return (index) => ({
    index,
    measure: (n) => { if (n) nodes.current[index] = n; },
    flip: index < total - 1 && big(index),
    under: index > 0 && fills(index - 1) && fills(index),
    fills: fills(index),
  });
}

export default function ProductDetail4({ slug = "fixed-speed-compressors" }) {
  const product = products[slug];
  const { type, category, name: productName, contact, hero, highlights, steps, pressures, groups, models, uses, compare, faqs } = product;
  const TEL = contact.tel;
  const WHATSAPP = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hello, I want a price for a ${productName}.`)}`;

  const slide = useSlides(7);
  const [group, setGroup] = useState(0);
  const [cfmNeed, setCfmNeed] = useState("");
  const [bar, setBar] = useState(pressures[0]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [, min, max] = groups[group];

  const p = pressures.indexOf(bar);
  const match = Number(cfmNeed) > 0 ? models.find((m) => m.cfm[p] >= Number(cfmNeed)) : null;

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget; // keep it: currentTarget is empty after await
    setLoading(true);
    setStatus("Sending...");
    const d = Object.fromEntries(new FormData(form));
    const result = await submitEnquiry({
      name: d.name,
      phone: d.phone,
      email: d.email,
      product: `${type} ${category}`,
      message: d.message,
      place: "N/A",
      platform: "Product Quote Form",
      platformEmail: contact.email,
    });
    setLoading(false);
    setStatus(result.message);
    if (result.success) form.reset();
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip bg-gray-100 pb-20 text-slate-600 md:pb-0">
        {/* 1. Hero */}
        <Slide {...slide(0)}>
          <section className="relative bg-gradient-to-b from-sky-100 to-gray-100 px-4 py-10 text-center sm:px-6 md:py-14">
            <span aria-hidden className="absolute inset-x-0 top-24 text-[24vw] font-black leading-none text-sky-200/70">{hero.watermark}</span>
            <h1 className={`relative mx-auto max-w-3xl ${title} md:!text-5xl`}>{hero.title}</h1>
            <p className="relative mx-auto mt-4 max-w-xl">{hero.text}</p>
            <div className="relative mx-auto my-6 grid max-w-6xl grid-cols-2 items-center gap-3 md:grid-cols-[1fr_minmax(0,32rem)_1fr] md:gap-6">
              <motion.img initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} src={hero.image} alt={hero.alt} className="relative col-span-2 mx-auto h-56 w-full max-w-lg object-contain mix-blend-multiply sm:h-72 md:order-2 md:col-span-1 md:h-116" />
              <div className="relative -top-30 -left-25 rounded-2xl bg-white px-16 py-13 shadow-lg shadow-black-900/5 md:order-1 md:self-center">
                <h2 className="text-sm font-bold text-sky-950 sm:text-base">{hero.cards[0].title}</h2>
                <p className="mt-2 text-sm">{hero.cards[0].text}</p>
              </div>
              <div className="relative top-30 -right-25 self-stretch rounded-2xl bg-white px-13 py-13 shadow-lg shadow-black-900/5 md:order-3 md:self-center">
                <h2 className="text-sm font-bold text-sky-950 sm:text-base">{hero.cards[1].title}</h2>
                <p className="mt-2 text-sm">{hero.cards[1].text}</p>
              </div>
            </div>
            <div className="relative flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#enquiry" className={button}>Get a price <ArrowRight size={18} aria-hidden /></a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={wbutton}>WhatsApp now <MessageCircle size={18} aria-hidden /></a>
            </div>
          </section>
        </Slide>

        {/* 2. Bento highlights */}
        <Slide {...slide(1)}>
          <section className={`${wrap} grid gap-4 sm:grid-cols-2 md:grid-cols-4`}>
            <div className="rounded-3xl bg-sky-800 p-6 text-white sm:col-span-2 md:row-span-2">
              <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">{highlights.title}</h2>
              <p className="mt-4 text-lg text-sky-100">{highlights.text}</p>
              <p className="mt-8 text-6xl font-black text-orange-300 md:text-7xl">{highlights.power}</p>
              <p className="text-xl">kW power range</p>
            </div>
            <div className="rounded-3xl bg-orange-600 p-6 text-white sm:col-span-2 md:p-8">
              <p className="text-4xl font-black">{highlights.pressure}</p>
              <p>Pressure range</p>
            </div>
            {highlights.features.map(([h, t], i) => (
              <div key={h} className={`rounded-3xl p-6 ${tints[i % 2]}`}><h3 className="text-xl font-bold text-sky-950">{h}</h3><p className="mt-2">{t}</p></div>
            ))}
          </section>
        </Slide>

        {/* 3. How it works */}
        <Slide {...slide(2)}>
          <section className={wrap}>
            <h2 className={title}>How a screw compressor works</h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([h, t], i) => (
                <li key={h} className="border-t-4 border-orange-500 pt-4">
                  <h3 className="text-lg font-bold text-sky-950">{i + 1}. {h}</h3>
                  <p className="mt-2">{t}</p>
                </li>
              ))}
            </ol>
          </section>
        </Slide>

        {/* 4. Models and selector */}
        <Slide {...slide(3)} className="bg-sky-50">
          <section>
            <div className={wrap}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className={title}>Find your model</h2>
                <div className="grid grid-cols-3 gap-1 rounded-full bg-white p-1 shadow">
                  {groups.map(([label], i) => (
                    <button key={label} aria-pressed={group === i} onClick={() => setGroup(i)} className={`rounded-full px-3 py-2 text-sm font-semibold ${group === i ? "bg-orange-600 text-white" : "text-sky-900"}`}>{label}</button>
                  ))}
                </div>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {models.filter((m) => m.kw >= min && m.kw <= max).map((m) => (
                  <motion.article key={m.name} initial={{ opacity: 0, rotateY: 40 }} animate={{ opacity: 1, rotateY: 0 }} className="rounded-3xl border-t-8 border-orange-500 bg-white p-5 shadow-lg shadow-sky-900/5 sm:p-6">
                    <h3 className="flex items-baseline justify-between text-3xl font-black text-sky-950">{m.name}<span className="text-lg text-orange-600">{m.kw} kW</span></h3>
                    <dl className="mt-4 divide-y divide-sky-100 text-sm">
                      {[["Flow (CFM)", m.cfm.map((c) => c ?? "—").join(" / ")], ["Noise", `${m.noise} dBA`], ["Weight", `${m.weight} kg`], ["Outlet (BSP)", m.outlet], ["Size (mm)", m.size]].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-3 py-3"><dt>{k}</dt><dd className="text-right font-semibold text-slate-900">{v}</dd></div>
                      ))}
                    </dl>
                  </motion.article>
                ))}
              </div>
              <p className="mt-4 text-sm">Flow is listed at {pressures.join(" / ")} bar(g). {product.modelNote}</p>

              <div className="mt-8 rounded-3xl bg-white p-5 sm:p-8">
                <h3 className="text-xl font-bold text-sky-950">Know your air requirement?</h3>
                <p className="mt-2">{product.sizingNote}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="font-semibold">Air needed (CFM)
                    <input type="number" min="1" inputMode="decimal" value={cfmNeed} onChange={(e) => setCfmNeed(e.target.value)} className={`${field} mt-1 border border-sky-200`} />
                  </label>
                  <label className="font-semibold">Working pressure
                    <select value={bar} onChange={(e) => setBar(Number(e.target.value))} className={`${field} mt-1 border border-sky-200`}>
                      {pressures.map((x) => <option key={x} value={x}>{x} bar(g)</option>)}
                    </select>
                  </label>
                </div>
                <p aria-live="polite" className="mt-4 font-semibold text-sky-950">
                  {!(Number(cfmNeed) > 0) ? "Enter your CFM to see a suggested model." : match ? `Smallest model that covers it: ${match.name} (${match.cfm[p]} CFM). Ask us to confirm the margin.` : "This is above our single-model range. Please call us."}
                </p>
              </div>
            </div>
          </section>
        </Slide>

        {/* 5. Applications */}
        <Slide {...slide(4)}>
          <section className={wrap}>
            <h2 className={title}>Where compressed air is used</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {uses.map(([h, t]) => (
                <li key={h} className="flex gap-3 rounded-3xl bg-sky-100 p-5">
                  <Check className="shrink-0 text-orange-600" aria-hidden />
                  <div><h3 className="font-bold text-sky-950">{h}</h3><p className="mt-1">{t}</p></div>
                </li>
              ))}
              <li className="rounded-3xl bg-sky-800 p-5 text-white">
                <h3 className="font-bold">Complete air system</h3>
                <p className="mt-1">{product.system}</p>
              </li>
            </ul>
          </section>
        </Slide>

        {/* 6. Fixed vs variable */}
        <Slide {...slide(5)}>
          <section className={wrap}>
            <h2 className={title}>Fixed speed or variable speed?</h2>
            <table className="mt-6 w-full table-fixed text-left text-sm sm:text-base">
              <thead className="text-sky-950"><tr><th className="p-2 sm:p-3"><span className="sr-only">Feature</span></th><th className="bg-orange-100 p-2 sm:p-3">Fixed speed</th><th className="p-2 sm:p-3">Variable speed</th></tr></thead>
              <tbody>
                {compare.map(([k, a, b]) => (
                  <tr key={k} className="border-b border-sky-100 align-top"><th className="p-2 text-sky-950 sm:p-3">{k}</th><td className="bg-orange-50 p-2 sm:p-3">{a}</td><td className="p-2 sm:p-3">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </section>
        </Slide>

        {/* 7. FAQ and enquiry */}
        <Slide {...slide(6)} id="enquiry">
          <section className="relative isolate mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
            <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "url('/manufacturing.jpg')" }} />
            <div className="absolute inset-0 -z-10 bg-gray-100/90" />

            <div>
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
              <a href={`tel:${TEL}`} className="mt-6 inline-flex items-center gap-2 text-xl font-bold text-sky-950">
                <Phone className="text-orange-600" aria-hidden /> {contact.phone}
              </a>
            </div>

            <form onSubmit={send} className="space-y-4 self-start rounded-[2rem] bg-sky-800 p-5 sm:p-8">
              <h2 className="text-2xl font-bold text-white">Ask for a quote</h2>
              <input name="name" required autoComplete="name" placeholder="Name" aria-label="Name" className={field} />
              <input name="phone" type="tel" required autoComplete="tel" placeholder="Phone number" aria-label="Phone number" className={field} />
              <input name="email" type="email" required autoComplete="email" placeholder="Email ID" aria-label="Email ID" className={field} />
              <textarea name="message" rows={4} placeholder="Required CFM, pressure and operating hours" aria-label="Your air requirement" className={field} />
              {status && (
                <p className={`text-sm font-semibold ${status.startsWith("✅") ? "text-green-200" : "text-red-200"}`}>{status}</p>
              )}
              <button type="submit" disabled={loading} className={`${button} w-full disabled:cursor-not-allowed disabled:opacity-60`}>
                {loading ? "Sending..." : "Submit your enquiry"}
              </button>
            </form>
          </section>
        </Slide>

        {/* Mobile call / WhatsApp bar */}
        <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 border-t border-sky-100 bg-white p-3 md:hidden">
          <a href={`tel:${TEL}`} className={button}><Phone size={18} aria-hidden /> Call</a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={wbutton}><MessageCircle size={18} aria-hidden /> WhatsApp</a>
        </div>
      </main>
    </MotionConfig>
  );
}