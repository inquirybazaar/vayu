
 "use client";

import {
  BarChart3, MapPin, Settings, ClipboardList, ShieldCheck,
  Layers, Wrench, Truck, Wind, Coins, MessageSquare, Plus,
  ArrowRight, FileText, Camera, Box, CheckCircle2
} from "lucide-react";
import { openQuotePopup } from "./openQuotePopup";
import WhatsAppIcon from "./WhatsAppIcon";

const wrap = "mx-auto w-[min(1280px,92%)]";
const navy = "text-[#092b50]";
const card = "rounded-2xl border border-slate-200/70 bg-white shadow-[0_12px_35px_rgba(9,43,80,0.06)]";
const link = `inline-flex items-center gap-2 text-sm font-bold ${navy} transition-colors hover:text-[#f26a21]`;

function Heading({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#092b50] text-white shadow-lg shadow-blue-950/10">
        <Icon size={22} />
      </span>
      <h2 className={`text-2xl font-extrabold leading-tight tracking-tight md:text-[32px] ${navy}`}>
        {children}
      </h2>
    </div>
  );
}

function Buttons({ wa }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-all duration-300";

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={openQuotePopup}
        className={`${base} bg-[#f26a21] text-white shadow-lg shadow-orange-500/20 hover:-translate-y-1 hover:bg-[#dc5713]`}
      >
        Request Quote <ArrowRight size={17} />
      </button>
      <a
        href={wa}
        className={`${base} border border-slate-200 bg-white text-[#092b50] hover:-translate-y-1 hover:border-green-300 hover:shadow-lg`}
      >
        <WhatsAppIcon className="h-[18px] w-[18px] text-green-500" />
        WhatsApp EutAir
        <ArrowRight size={16} />
      </a>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <span className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#f26a21]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#f26a21]" />
      {children}
    </span>
  );
}

export default function City({ loc, others }) {
  const wa = `https://wa.me/919582911766?text=${encodeURIComponent(
    `Hello Eutair, please confirm coverage and quote for a VAYU screw compressor in ${loc.name}.`
  )}`;

  const chooseIcons = [Settings, ClipboardList];
  const planIcons = [Box, Wrench];
  const quoteIcons = [Truck, Wind, Coins];
  const quoteLinks = [
    "/products/fixed-speed-compressors",
    "/products/air-dryer",
    "/services/amc-services"
  ];

  return (
    <main className="overflow-hidden bg-white text-[15px] leading-7 text-slate-600">

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071e3a]">
        <div className="absolute -right-32 -top-40 -z-10 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-20 -z-10 h-[350px] w-[350px] rounded-full border border-white/10" />
        <div className="absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

        <div className={`${wrap} grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-13`}>
          <div className="relative z-10">
            <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-100/60">
              <a href="/" className="transition hover:text-white">Home</a>
              <span>/</span>
              <a href="/products" className="transition hover:text-white">VAYU</a>
              <span>/</span>
              <span className="text-orange-400">{loc.name}</span>
            </nav>

            <div className="mt-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-xs font-bold tracking-wide text-orange-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
                INDUSTRIAL AIR SOLUTIONS
              </span>
            </div>

            <h1 className="mt-6 max-w-2xl text-3xl font-extrabold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[48px]">
              {loc.heading}
            </h1>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#f26a21]" />

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/75">
              {loc.intro}
            </p>

            <Buttons wa={wa} />

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs font-semibold text-blue-100/70">
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-orange-400" />
                Industrial Solutions
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-orange-400" />
                Technical Support
              </span>
            </div>
          </div>

          <figure className="relative">
            <div className="absolute -inset-3 rounded-[32px] border border-white/10" />
            <div className="relative overflow-hidden rounded-[26px] bg-white p-3 shadow-2xl shadow-black/30">
              <img
                src="/machine (4).webp"
                alt={loc.imageAlt}
                className="aspect-[4/3] w-full rounded-2xl bg-slate-100 object-contain"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-xl border border-white/70 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-orange-50 text-[#f26a21]">
                  <Camera size={20} />
                </span>
                <span className="text-xs font-bold leading-5 text-[#092b50]">
                  {loc.imageAlt}
                </span>
              </figcaption> */}
            </div>
          </figure>
        </div>
      </section>

      {/* INDUSTRIAL CHALLENGES & AREAS */}
      <section className={`${wrap} grid gap-8 py-14 lg:grid-cols-[1.15fr_.85fr] lg:py-13`}>
        <div>
          <SectionLabel>Understanding Your Requirements</SectionLabel>
          <Heading icon={BarChart3}>{loc.problem.title}</Heading>

          <div className="mt-8 space-y-6 border-l-2 border-orange-100 pl-6 md:ml-6">
            {loc.problem.items.map((x, i) => (
              <div key={x.title} className="relative">
                <span className="absolute -left-[31px] top-1 grid h-5 w-5 place-items-center rounded-full border-4 border-white bg-[#f26a21] shadow-sm" />
                <h3 className={`text-lg font-extrabold ${navy}`}>{x.title}</h3>
                <p className="mt-1 leading-7">{x.text}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className={`${card} relative self-start overflow-hidden p-6 md:p-7`}>
          <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-sky-50" />
          <div className="relative">
            <SectionLabel>{loc.areasTag}</SectionLabel>
            <h3 className={`text-2xl font-extrabold ${navy}`}>{loc.areasTitle}</h3>

            <div className="mt-5 flex flex-wrap gap-2">
              {loc.areas.map((a) => (
                <span key={a} className="rounded-lg border border-sky-100 bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#092b50]">
                  {a}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-[#092b50] p-4 text-white">
              <div className="flex items-center gap-2 text-sm font-bold">
                <MapPin size={19} className="text-orange-400" />
                Service Area PIN Codes
              </div>
              <p className="mt-2 text-sm leading-6 text-blue-100/75">
                {loc.pins.replace(/^Area PINs\s*·\s*/, "")}
              </p>
            </div>

            <p className="mt-4 text-sm">{loc.areasNote}</p>

            <div className="my-6 h-px bg-slate-100" />

            <SectionLabel>{loc.example.tag}</SectionLabel>
            <h3 className={`text-lg font-extrabold ${navy}`}>{loc.example.title}</h3>
            <p className="mt-2 text-sm">{loc.example.text}</p>
          </div>
        </aside>
      </section>

      {/* COMPRESSOR SELECTION */}
      <section className="relative overflow-hidden bg-[#f3f7fc] py-14 lg:py-13">
        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
        <div className={`${wrap} relative`}>
          <SectionLabel>{loc.choose.tag}</SectionLabel>
          <Heading icon={Layers}>{loc.choose.title}</Heading>

          <div className="mt-9 grid gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              {loc.choose.items.map((x, i) => {
                const Icon = chooseIcons[i] || Settings;
                return (
                  <div key={x.title} className="group flex gap-4 rounded-2xl border border-transparent bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-[#f26a21] transition group-hover:bg-[#f26a21] group-hover:text-white">
                      <Icon size={23} />
                    </span>
                    <div>
                      <h3 className={`font-extrabold ${navy}`}>{x.title}</h3>
                      <p className="mt-1 text-sm leading-6">{x.text}</p>
                    </div>
                  </div>
                );
              })}

              <a href="/services/air-audit-service" className={`${link} mt-2 px-2`}>
                <ShieldCheck size={25} className="text-[#f26a21]" />
                Discuss an air audit
                <ArrowRight size={17} />
              </a>
            </div>

            {/* SPECIFICATIONS */}
            <div className={`${card} min-w-0 overflow-hidden`}>
              <div className="bg-[#092b50] px-5 py-5 text-white md:px-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-orange-400">
                    <FileText size={21} />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold">{loc.specs.heading}</h3>
                    <p className="text-xs text-blue-100/70">Technical reference</p>
                  </div>
                </div>
              </div>

              <div className="p-5 md:p-6">
                <p className="text-sm">{loc.specs.intro}</p>

                <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[300px] text-left text-sm">
                    <caption className="bg-[#f26a21] px-4 py-3 text-left font-bold text-white">
                      {loc.specs.caption}
                    </caption>
                    <thead>
                      <tr className="bg-slate-100 text-[#092b50]">
                        {loc.specs.columns.map((c) => (
                          <th key={c} className="px-4 py-3 font-extrabold">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {loc.specs.rows.map((r, i) => (
                        <tr key={r[0]} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                          <td className="border-t border-slate-100 px-4 py-3 font-semibold text-[#092b50]">{r[0]}</td>
                          <td className="border-t border-slate-100 px-4 py-3 font-semibold">{r[1]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h4 className={`mt-5 font-extrabold ${navy}`}>{loc.specs.howToTitle}</h4>
                <p className="mt-1 text-sm">{loc.specs.note}</p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="/products/fixed-speed-compressors" className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-bold text-[#092b50] transition hover:bg-orange-50 hover:text-[#f26a21]">
                    Fixed Speed <ArrowRight size={13} className="ml-1 inline" />
                  </a>
                  <a href="/products/variable-speed-compressors" className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-bold text-[#092b50] transition hover:bg-orange-50 hover:text-[#f26a21]">
                    Variable Speed <ArrowRight size={13} className="ml-1 inline" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLANNING */}
      <section className={`${wrap} py-14 lg:py-13`}>
        <SectionLabel>Planning & Implementation</SectionLabel>
        <Heading icon={Layers}>{loc.plan.title}</Heading>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {loc.plan.items.map((x, i) => {
            const Icon = planIcons[i] || Box;
            return (
              <div key={x.title} className={`${card} group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl`}>
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#092b50] text-orange-400 transition group-hover:bg-[#f26a21] group-hover:text-white">
                    <Icon size={24} />
                  </span>
                  <h3 className={`text-lg font-extrabold ${navy}`}>{x.title}</h3>
                </div>
                <p className="mt-4 leading-7">{x.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#f3f7fc] py-14 lg:py-13">
        <div className={wrap}>
          <SectionLabel>Our Solutions</SectionLabel>
          <Heading icon={ClipboardList}>{loc.compare.title}</Heading>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {loc.compare.items.map((x, i) => {
              const Icon = quoteIcons[i] || Truck;
              return (
                <div key={x.title} className={`${card} group flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}>
                  <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-orange-50 text-[#f26a21] transition group-hover:bg-[#f26a21] group-hover:text-white">
                    <Icon size={25} />
                  </span>
                  <h3 className={`text-lg font-extrabold ${navy}`}>{x.title}</h3>
                  <p className="mb-6 mt-3 flex-1 text-sm leading-7">{x.text}</p>
                  <a href={quoteLinks[i]} className={`${link} border-t border-slate-100 pt-4`}>
                    {x.link.label.replace(" →", "")}
                    <ArrowRight size={16} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${wrap} py-14 lg:py-13 `}>
        <SectionLabel>Frequently Asked Questions</SectionLabel>
        <Heading icon={MessageSquare}>{loc.faqTitle}</Heading>

        <div className={`${card} mt-8 divide-y divide-slate-100 overflow-hidden`}>
          {loc.faqs.map((f, i) => (
            <details key={f.q} className="group px-5 py-5 transition hover:bg-slate-50/70 md:px-7">
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 font-bold ${navy}`}>
                <span className="flex items-start gap-3">
                  <span className="text-xs font-extrabold text-[#f26a21]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f.q}
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-[#f26a21] transition group-open:rotate-45 group-open:bg-orange-50">
                  <Plus size={19} />
                </span>
              </summary>
              <p className="mt-4 max-w-4xl pl-7 text-sm leading-7">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={`${wrap} pb-14`}>
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#092b50] px-6 py-10 md:px-10 md:py-12">
          <div className="absolute -right-12 -top-24 -z-10 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="absolute bottom-0 right-40 -z-10 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-400">
              LET'S DISCUSS YOUR REQUIREMENTS
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white md:text-3xl">
              {loc.quoteTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-blue-100/75">
              {loc.quoteText}
            </p>
            <Buttons wa={wa} />
          </div>
        </div>
      </section>

      {/* OTHER LOCATIONS */}
      <nav aria-label="Other industrial areas" className="border-t border-slate-100 bg-slate-50 py-8">
        <div className={`${wrap} flex items-start gap-4`}>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-[#f26a21]">
            <MapPin size={22} />
          </span>
          <div className="min-w-0">
            <h2 className={`font-extrabold ${navy}`}>Explore other industrial areas</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {others.map((o) => (
                <a
                  key={o.slug}
                  href={`/${o.slug}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#092b50] transition hover:border-orange-300 hover:text-[#f26a21]"
                >
                  {o.name}
                  <ArrowRight size={12} className="ml-1 inline" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

    </main>
  );
}
