"use client";

import { use, useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus, Phone, Check } from "lucide-react";
import { submitEnquiry } from "@/Components/submitEnquiry";
import { openQuotePopup } from "@/Components/openQuotePopup";
import WhatsAppIcon from "@/Components/WhatsAppIcon";
import ProductsRange from "@/Components/Products";
import { PRODUCT_OPTIONS, products } from "@/lib/data";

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

// Helpers for model cards across product types
function flow(list) {
  if (!Array.isArray(list)) return list ?? "—";
  return list.map((c) => (c == null ? "—" : c)).join(" / ");
}

function modelRows(m) {
// Compressor (fixed / variable)
if (m.kw != null) {
  return [
    [m.minCfm ? "Full flow (CFM)" : "Flow (CFM)", flow(m.cfm)],
    ...(m.minCfm ? [["Min-speed flow (CFM)", flow(m.minCfm)]] : []),
    ["Pressure (bar g)", m.bar ?? "—"],
    ["Noise", `${m.noise} dBA`],
    ["Weight", `${m.weight} kg`],
    ["Outlet (BSP)", m.outlet],
    ["Size (mm)", m.size],
  ];
}
  // Dryer
  if (m.cfm != null && m.weight != null && m.bar == null && m.capacity == null) {
    return [
      ["Inlet flow (CFM)", m.cfm],
      ["Weight", `${m.weight} kg`],
      ["Inlet/outlet (BSP)", m.outlet],
      ["Size L × W × H (mm)", m.size],
    ];
  }
  // Air receiver
  if (m.capacity != null) {
    return [
      ["Capacity", `${m.capacity} L`],
      ["Max. WP", `${m.bar} bar`],
      ["End connection", m.outlet],
      ["H × Ø (mm)", m.size],
      ["Shell/dish (mm)", m.shell],
      ["Approx. weight", `${m.weight} kg`],
    ];
  }
  // Line filter housing
  if (m.bar != null && m.cfm != null) {
    return [
      ["Flow at 7 bar (CFM)", m.cfm],
      ["End connection (BSP)", m.outlet],
      ["A × B × H (mm)", m.size],
      ["Max. pressure", `${m.bar} bar`],
    ];
  }
  // Fallback: show any known fields
  return Object.entries(m)
    .filter(([k]) => k !== "name")
    .map(([k, v]) => [k, String(v)]);
}

export default function ProductDetail4({ params }) {
  const resolvedParams = params ? use(params) : {};
  const slug = resolvedParams?.slug ?? "fixed-speed-compressors";
  const product = products[slug];
  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className={title}>Product not found</h1>
        <p className="mt-4">No product data for slug “{slug}”.</p>
      </main>
    );
  }

  const {
    type,
  
    name: productName,
    contact,
    hero,
    highlights,
    steps,
    pressures = [],
    groups = [],
    models = [],
    grades,
    uses,
    compare = [],
    faqs,
    quote,
    modelNote = "",
    sizingNote = "",
    system = "",
  } = product;

  const TEL = contact.tel;
  const WHATSAPP = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hello, I want a price for a ${productName}`)}`;

  const isCompressor = type === "Fixed Speed" || type === "Variable Speed";
  const variable = type === "Variable Speed";
  const hasGroups = groups.length > 0;
  const hasPressures = pressures.length > 0;
  // Compare table: highlight the column of the product being viewed (compressors only).
  const tone = (isVariable) => isVariable === variable;
  // Detect 3-col fixed/variable compare vs multi-col grade compare
  const isFixedVarCompare = isCompressor && compare.length > 0 && compare[0]?.length === 3;

  const slide = useSlides(7);
  const [group, setGroup] = useState(0);
  const [cfmNeed, setCfmNeed] = useState("");
  const [bar, setBar] = useState(pressures[0] ?? null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [, min = 0, max = Infinity] = groups[group] || ["All", 0, Infinity];

  // Compressor CFM matcher
  const p = hasPressures ? pressures.indexOf(bar) : -1;
  const match =
    isCompressor && Number(cfmNeed) > 0 && p >= 0
      ? models.find((m) => Array.isArray(m.cfm) && m.cfm[p] != null && m.cfm[p] >= Number(cfmNeed))
      : null;
  const belowMin = match?.minCfm && Number(cfmNeed) < match.minCfm[p];

  // Dryer / filter simple CFM match (single number)
  const simpleMatch =
    !isCompressor && Number(cfmNeed) > 0
      ? models.find((m) => typeof m.cfm === "number" && m.cfm >= Number(cfmNeed))
      : null;

  const visibleModels = hasGroups
    ? models.filter((m) => m.kw != null && m.kw >= min && m.kw <= max)
    : models;

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget; // keep it: currentTarget is empty after await
    setLoading(true);
    setStatus("Sending...");
    const d = Object.fromEntries(new FormData(form));
    const selectedProduct =
      typeof d.product === "string" ? d.product.trim() : "";
    if (!selectedProduct) {
      setLoading(false);
      setStatus("❌ Please select a product.");
      return;
    }
    const result = await submitEnquiry({
      name: d.name,
      phone: d.phone,
      email: d.email,
      product: selectedProduct,
      message: d.message,
      place: "N/A",
      platform: "Product Quote Form",
      platformEmail: contact.email,
    });
    setLoading(false);
    setStatus(result.message);
    if (result.success) form.reset();
  };

  // Power / capacity label under the big number in highlights
  const powerLabel = isCompressor
    ? "kW power range"
    : type === "Vertical"
      ? "litre capacity"
      : type === "Refrigerated"
        ? "CFM capacity range"
        : "CFM at 7 bar";

  return (
    <MotionConfig reducedMotion="user">
    <main className="overflow-x-clip bg-gray-100 pb-24 text-slate-600 md:pb-0">
        {/* 1. Hero */}
        <Slide {...slide(0)}>
<section className="relative bg-gradient-to-b from-sky-100 to-gray-100 px-4 py-8 text-center sm:px-6 sm:py-10 md:py-14">
          <span
  aria-hidden
  className="absolute inset-x-0 top-24 overflow-hidden text-[22vw] font-black leading-none text-sky-200/70 sm:text-[24vw]"
>
  {hero.watermark}
</span>
            <h1 className={`relative mx-auto max-w-5xl ${title} md:!text-5xl`}>{hero.title}</h1>
            <p className="relative mx-auto mt-4 max-w-5xl text-black">{hero.text}</p>
         
            <div className="relative mx-auto my-2 grid max-w-6xl grid-cols-2 items-center gap-3 md:grid-cols-[1fr_minmax(0,32rem)_1fr] md:gap-6">
              <motion.img
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                src={hero.image}
                alt={hero.alt}
                className="relative col-span-2 mx-auto h-56 w-full max-w-lg object-contain mix-blend-multiply sm:h-72 md:order-2 md:col-span-1 md:h-116"
              />
              {hero.cards.map((c, i) => (
                <div
                  key={c.title}
                 className={`rounded-2xl bg-white p-3 text-left shadow-lg shadow-sky-900/5 sm:p-5 md:self-center md:p-10 ${
  i ? "md:order-3 md:translate-y-20" : "md:order-1 md:-translate-y-20"
}`}
                >
                  <h2 className="text-sm font-bold text-sky-950 sm:text-base">{c.title}</h2>
                  <p className="mt-2 text-sm">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="relative flex  justify-center gap-3 px-2 sm:flex-row sm:px-0">
              <button type="button" onClick={openQuotePopup} className={button}>
                Get a Quote <ArrowRight size={18} aria-hidden />
              </button>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={wbutton}>
                <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp now
              </a>
            </div>
            {/* ELGi BRAND BADGE */}
            <div className="relative z-20 mt-5 flex justify-center">
              <div className="flex items-center gap-2 rounded-2xl border border-[#dceaf2] bg-white px-4 py-2.5 shadow-[0_8px_25px_rgba(16,43,64,0.16)] sm:px-6 sm:py-3">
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
          </section>
        </Slide>

        {/* Product range */}
        <ProductsRange />

        {/* 2. Bento highlights */}
        <Slide {...slide(1)}>
<section className={`${wrap} grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4`}>
              <div className="rounded-3xl bg-sky-800 p-6 text-white sm:col-span-2 md:row-span-2">
              <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">{highlights.title}</h2>
              <p className="mt-4 text-lg text-sky-100">{highlights.text}</p>
           <p className="mt-8 text-5xl font-black text-orange-300 sm:text-6xl md:text-7xl">
  {highlights.power}
</p>
              <p className="text-xl">{powerLabel}</p>
            </div>
            <div className="rounded-3xl bg-orange-600 p-6 text-white sm:col-span-2 md:p-8">
              <p className="text-4xl font-black">{highlights.pressure}</p>
              <p>Pressure range</p>
            </div>
            {highlights.features.map(([h, t], i) => (
              <div key={h} className={`rounded-3xl p-6 ${tints[i % 2]}`}>
                <h3 className="text-xl font-bold text-sky-950">{h}</h3>
                <p className="mt-2">{t}</p>
              </div>
            ))}
          </section>
        </Slide>

        {/* 3. How it works */}
        <Slide {...slide(2)}>
          <section className={wrap}>
            <h2 className={title}>How a {product.name} works</h2>
<ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">              {steps.map(([h, t], i) => (
                <li key={h} className="border-t-4 border-orange-500 pt-4">
                  <h3 className="text-lg font-bold text-sky-950">
                    {i + 1}. {h}
                  </h3>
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
                {hasGroups && (
                  <div className="grid grid-cols-3 gap-1 rounded-full bg-white p-1 shadow">
                    {groups.map(([label], i) => (
                      <button
                        key={label}
                        aria-pressed={group === i}
                        onClick={() => setGroup(i)}
                        className={`rounded-full px-3 py-2 text-sm font-semibold ${
                          group === i ? "bg-orange-600 text-white" : "text-sky-900"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Optional filter grades (filters product) */}
              {grades?.length > 0 && (
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {grades.map((g) => (
                    <div key={g.name} className="rounded-2xl bg-white p-5 shadow-sm">
                      <h3 className="text-lg font-bold text-sky-950">{g.name}</h3>
                      <dl className="mt-3 space-y-1 text-sm">
                        <div className="flex justify-between gap-2">
                          <dt>Particle</dt>
                          <dd className="font-semibold text-slate-900">{g.particle}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt>Max oil</dt>
                          <dd className="font-semibold text-slate-900">{g.oil}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt>Max inlet temp</dt>
                          <dd className="font-semibold text-slate-900">{g.temp}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt>Replace</dt>
                          <dd className="font-semibold text-slate-900">{g.interval}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleModels.map((m) => (
                  <motion.article
                    key={m.name}
                    initial={{ opacity: 0, rotateY: 40 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    className="rounded-3xl border-t-8 border-orange-500 bg-white p-5 shadow-lg shadow-sky-900/5 sm:p-6"
                  >
                    <h3 className="flex items-baseline justify-between text-3xl font-black text-sky-950">
                      {m.name}
                      {m.kw != null && <span className="text-lg text-orange-600">{m.kw} kW</span>}
                      {m.capacity != null && (
                        <span className="text-lg text-orange-600">{m.capacity} L</span>
                      )}
                      {m.cfm != null && m.kw == null && m.capacity == null && (
                        <span className="text-lg text-orange-600">{m.cfm} CFM</span>
                      )}
                    </h3>
                    <dl className="mt-4 divide-y divide-sky-100 text-sm">
                      {modelRows(m).map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-3 py-3">
                          <dt>{k}</dt>
                          <dd className="text-right font-semibold text-slate-900">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </motion.article>
                ))}
              </div>

              {modelNote && (
                <p className="mt-4 text-sm">
                  {hasPressures && isCompressor && (
                    <>Flow is listed at {pressures.join(" / ")} bar(g). </>
                  )}
                  {modelNote}
                </p>
              )}

            

{/* Sizing helper — shown when there is CFM or capacity data */}
{(isCompressor || models.some((m) => m.cfm != null)) && (
  <div className="mt-8 rounded-3xl bg-white p-5 sm:p-8">
    <h3 className="text-xl font-bold text-sky-950">
      Know your air requirement?
    </h3>

    {sizingNote && (
      <p className="mt-2 text-slate-600">{sizingNote}</p>
    )}

    <form
      onSubmit={(e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        const name = formData.get("name");
        const mobile = formData.get("mobile");
        const cfm = formData.get("cfm");
        const selectedProduct = formData.get("product");

        const message = `Air Requirement Enquiry

Product: ${selectedProduct}
Name: ${name}
Mobile: ${mobile}
Air Needed: ${cfm} CFM
Working Pressure: ${
          isCompressor && bar
            ? `${bar} bar(g)`
            : "Not specified"
        }
Suggested Model: ${
          match?.name || simpleMatch?.name || "Not available"
        }`;

        window.open(
          `https://wa.me/919717159766?text=${encodeURIComponent(message)}`,
          "_blank"
        );
      }}
      className="mt-5"
    >
      {/* Name and Mobile */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-semibold text-sky-950">
          Your Name *
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Enter your name"
            className={`${field} mt-2 border border-sky-200`}
          />
        </label>

        <label className="font-semibold text-sky-950">
          Mobile Number *
          <input
            type="tel"
            name="mobile"
            required
            pattern="[0-9]{10}"
            maxLength={10}
            minLength={10}
            inputMode="numeric"
            autoComplete="tel"
            placeholder="Enter 10 digit mobile number"
            className={`${field} mt-2 border border-sky-200`}
          />
        </label>
      </div>

      <label className="mt-4 block font-semibold text-sky-950">
        Select Product *
        <select
          name="product"
          required
          defaultValue={productName}
          className={`${field} mt-2 border border-sky-200`}
        >
          <option value="" disabled>Select Product</option>
          {PRODUCT_OPTIONS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>

      {/* CFM and Pressure */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="font-semibold text-sky-950">
          Air Needed (CFM) *
          <input
            type="number"
            name="cfm"
            min="1"
            required
            inputMode="decimal"
            value={cfmNeed}
            onChange={(e) => setCfmNeed(e.target.value)}
            placeholder="Enter required CFM"
            className={`${field} mt-2 border border-sky-200`}
          />
        </label>

        {hasPressures && isCompressor && (
          <label className="font-semibold text-sky-950">
            Working Pressure
            <select
              name="pressure"
              value={bar ?? ""}
              onChange={(e) => setBar(Number(e.target.value))}
              className={`${field} mt-2 border border-sky-200`}
            >
              {pressures.map((x) => (
                <option key={x} value={x}>
                  {x} bar(g)
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Suggested Model */}
      <div
        aria-live="polite"
        className="mt-5 rounded-2xl bg-sky-50 p-4 font-semibold text-sky-950"
      >
        {!(Number(cfmNeed) > 0) ? (
          "Enter your CFM to see a suggested model."
        ) : isCompressor && match ? (
          <>
            Smallest model that covers it: {match.name} ({match.cfm[p]} CFM).
            Ask us to confirm the margin.
            {belowMin &&
              ` Your demand is below its minimum-speed flow (${match.minCfm[p]} CFM), so it may unload or stop.`}
          </>
        ) : isCompressor ? (
          "This is above our single-model range. Please contact us."
        ) : simpleMatch ? (
          <>
            Smallest model that covers it: {simpleMatch.name} ({simpleMatch.cfm} CFM).
            Ask us to confirm suitability.
          </>
        ) : (
          "This is above our listed range. Please contact us."
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F54A00] px-7 py-3 font-bold text-white shadow-md transition hover:bg-orange-600 sm:w-auto"
      >
        Submit Enquiry
        <ArrowRight className="h-5 w-5" />
      </button>
    </form>
  </div>
)}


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
                  <div>
                    <h3 className="font-bold text-sky-950">{h}</h3>
                    <p className="mt-1">{t}</p>
                  </div>
                </li>
              ))}
              {system && (
                <li className="rounded-3xl bg-sky-800 p-5 text-white">
                  <h3 className="font-bold">Complete air system</h3>
                  <p className="mt-1">{system}</p>
                </li>
              )}
            </ul>
          </section>
        </Slide>

        {/* 6. Compare table */}
        <Slide {...slide(5)}>
          <section className={wrap}>
            <h2 className={title}>
              {isFixedVarCompare
                ? "Fixed speed or variable speed?"
                : type === "Downstream"
                  ? "FP, FF or FC filter grade?"
                  : type === "Refrigerated"
                    ? "Refrigerated or desiccant?"
                    : type === "Vertical"
                      ? "Wet receiver or dry receiver?"
                      : "Compare options"}
            </h2>
            {compare.length > 0 && (
              <table className="mt-6 w-full table-fixed text-left text-sm sm:text-base">
                <thead className="text-sky-950">
                  <tr>
                    <th className="p-2 sm:p-3">
                      <span className="sr-only">Feature</span>
                    </th>
                    {isFixedVarCompare ? (
                      <>
                        <th className={`p-2 sm:p-3 ${tone(false) ? "bg-orange-100" : ""}`}>
                          Fixed speed
                        </th>
                        <th className={`p-2 sm:p-3 ${tone(true) ? "bg-orange-100" : ""}`}>
                          Variable speed
                        </th>
                      </>
                    ) : (
                      // Multi-column header from first row of compare (e.g. filter grades)
                      compare[0].slice(1).map((h, i) => (
                        <th key={i} className="p-2 sm:p-3">
                          {h}
                        </th>
                      ))
                    )}
                  </tr>
                </thead>
                <tbody>
                  {(isFixedVarCompare ? compare : compare.slice(1)).map((row) => {
                    const [k, ...rest] = row;
                    return (
                      <tr key={k} className="border-b border-sky-100 align-top">
                        <th className="p-2 text-sky-950 sm:p-3">{k}</th>
                        {isFixedVarCompare ? (
                          <>
                            <td className={`p-2 sm:p-3 ${tone(false) ? "bg-orange-50" : ""}`}>
                              {rest[0]}
                            </td>
                            <td className={`p-2 sm:p-3 ${tone(true) ? "bg-orange-50" : ""}`}>
                              {rest[1]}
                            </td>
                          </>
                        ) : (
                          rest.map((cell, i) => (
                            <td key={i} className="p-2 sm:p-3">
                              {cell}
                            </td>
                          ))
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </section>
        </Slide>

        {/* 7. FAQ and enquiry */}
        <Slide {...slide(6)} id="enquiry">
          <section className="relative isolate mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
            <div
              className="absolute inset-0 -z-20 bg-cover bg-center"
              style={{ backgroundImage: "url('/manufacturing.jpg')" }}
            />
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
              <h2 className="text-2xl font-bold text-white">{quote.title}</h2>
              <p className="break-words text-sky-100">{quote.text}</p>
              <input name="name" required autoComplete="name" placeholder="Name" aria-label="Name" className={field} />
              <input
                name="phone"
                type="tel"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                minLength={10}
                inputMode="numeric"
                title="Enter exactly 10 digits"
                autoComplete="tel"
                placeholder="Phone number"
                aria-label="Phone number"
                className={field}
              />
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Email ID"
                aria-label="Email ID"
                className={field}
              />
              <select name="product" required defaultValue={productName} aria-label="Select product" className={field}>
                <option value="" disabled>Select Product *</option>
                {PRODUCT_OPTIONS.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <textarea
                name="message"
                rows={4}
                placeholder="Required CFM, pressure and operating hours"
                aria-label="Your air requirement"
                className={field}
              />
              {status && (
                <p
                  className={`text-sm font-semibold ${
                    status.startsWith("✅") ? "text-green-200" : "text-red-200"
                  }`}
                >
                  {status}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className={`${button} w-full disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {loading ? "Sending..." : "Submit your enquiry"}
              </button>
            </form>
          </section>
        </Slide>

        {/* Mobile call / WhatsApp bar */}
        <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 border-t border-sky-100 bg-white p-3 md:hidden">
          <a href={`tel:${TEL}`} className={button}>
            <Phone size={18} aria-hidden /> Call
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={wbutton}>
            <WhatsAppIcon className="h-[18px] w-[18px]" /> WhatsApp
          </a>
        </div>
      </main>
    </MotionConfig>
  );
}