"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import WhatsAppIcon from "./WhatsAppIcon";

// Put these five images in /public/vayu
const IMG = "/vayu";

const rnd = Math.random;
const SL = [
  [5, [23, 22, 20, 0], 65, 200, '875 × 650 × 760'],
  [7, [40, 38, 27, 24], 65, 240, '875 × 650 × 760'],
  [11, [68, 64, 55, 43], 74, 365, '1170 × 775 × 965'],
  [15, [85, 80, 68, 58], 74, 385, '1170 × 775 × 965'],
  [18, [111, 104, 91, 65], 76, 395, '1170 × 775 × 965'],
  [22, [130, 127, 104, 83], 76, 415, '1170 × 775 × 965'],
  [30, [179, 163, 141, 125], 76, 590, '1500 × 950 × 1200'],
  [37, [230, 222, 187, 154], 76, 665, '1500 × 950 × 1200'],
  [45, [280, 265, 234, 185], 76, 830, '1500 × 950 × 1200']
];
const BAR = ['7', '8', '9.5', '12.5'];
const DR = [[26, 'DR 25'], [40, 'DR 40'], [68, 'DR 70'], [85, 'DR 85'], [130, 'DR 130'], [179, 'DR 180'], [230, 'DR 230'], [280, 'DR 280'], [300, 'DR 300']];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const many = (n, f) => Array.from({ length: n }, f);
const absBar = (g) => (g + 1.013) / 1.013;
function fit(cv) {
  const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const c = cv.getContext('2d');
  c.setTransform(d, 0, 0, d, 0, 0);
  c.clearRect(0, 0, w, h);
  return [c, w, h];
}

// Twin screws: air slows and crowds together as its pocket shrinks towards the outlet.
function screwScene(cv, get) {
  const X0 = 0.09, X1 = 0.88;
  const dots = many(520, () => ({ x: rnd(), y: rnd() * 2 - 1, r: 1.3 + rnd() * 0.9, v: 0 }));
  let rho = absBar(7), rate = 1, shift = 0;
  const step = (dt) => dots.forEach((p) => {
    const u = clamp((p.x - X0) / (X1 - X0), 0, 1);
    p.v = 0.3 * rate * (p.x > X1 ? 3 / rho : 1 / (1 + (rho - 1) * u ** 1.5));
    p.x += dt * p.v;
    if (p.x > 1.02) { p.x = -0.02 - rnd() * 0.03; p.y = rnd() * 2 - 1; }
  });
  for (let i = 0; i < 500; i++) step(0.05);
  return { root: cv, draw(dt) {
    const s = get(), k = dt ? 1 - Math.exp(-dt * 3) : 1;
    rho = lerp(rho, absBar(Number(BAR[s.p])), k);
    rate = lerp(rate, 0.5 + (s.cfm / 280) * 1.7, k);
    shift += dt * rate * 75;
    step(dt);
    const [c, W, H] = fit(cv);
    const x0 = W * X0, x1 = W * X1, mid = H / 2, r = H * 0.25, ph = 10;
    const shell = () => { c.beginPath(); c.moveTo(x0, 3); c.lineTo(x1 - 18, 3); c.quadraticCurveTo(x1, 3, x1, 21); c.lineTo(x1, H - 21); c.quadraticCurveTo(x1, H - 3, x1 - 18, H - 3); c.lineTo(x0, H - 3); };
    shell(); c.fillStyle = '#082B49'; c.fill();
    c.save(); c.clip();
    const rotor = (cy, n, dir, lead, w) => {
      const kx = (Math.PI * 2) / lead, off = shift % lead;
      let g = c.createLinearGradient(0, cy - r, 0, cy + r);
      g.addColorStop(0, '#0C3A5D'); g.addColorStop(0.45, '#20658F'); g.addColorStop(1, '#0A3150');
      c.fillStyle = g; c.fillRect(x0, cy - r * 0.9, x1 - x0, r * 1.8);
      g = c.createLinearGradient(0, cy - r, 0, cy + r);
      g.addColorStop(0, '#3D7FA8'); g.addColorStop(0.38, '#D8EBF5'); g.addColorStop(1, '#2A668D');
      const lim = Math.PI / 2, end = lim + w, turns = Math.ceil((x1 - x0) / lead) + 1;
      for (let m = -1; m <= turns; m++) for (let i = 0; i < n; i++) {
        const base = x0 + off + (m + i / n) * lead;
        const pt = (q, e) => [base + (dir * q) / kx, cy + r * Math.sin(clamp(q + e, -lim, lim))];
        c.beginPath();
        for (let a = 0; a <= 14; a++) { const [x, y] = pt(lerp(-end, end, a / 14), -w); a ? c.lineTo(x, y) : c.moveTo(x, y); }
        for (let a = 14; a >= 0; a--) { const [x, y] = pt(lerp(-end, end, a / 14), w); c.lineTo(x, y); }
        c.closePath(); c.fillStyle = g; c.fill();
        c.strokeStyle = 'rgba(8,43,73,.55)'; c.lineWidth = 1; c.stroke();
      }
    };
    rotor(mid - r * 0.86, 4, 1, r * 6, 0.42);
    rotor(mid + r * 0.86, 6, -1, r * 9, 0.29);
    const heat = c.createLinearGradient(x0, 0, x1, 0);
    heat.addColorStop(0, 'rgba(14,63,105,.35)'); heat.addColorStop(0.45, 'rgba(14,63,105,.25)'); heat.addColorStop(1, 'rgba(230,84,4,.72)');
    c.fillStyle = heat; c.fillRect(x0, 0, x1 - x0, H);
    c.restore();
    c.strokeStyle = '#56D4F5'; c.lineWidth = 3; shell(); c.stroke();
    c.fillStyle = '#082B49'; c.fillRect(x1 - 3, mid - ph, W - x1 + 3, ph * 2);
    c.beginPath(); c.moveTo(x1, mid - ph); c.lineTo(W, mid - ph); c.moveTo(x1, mid + ph); c.lineTo(W, mid + ph); c.stroke();
    const n = clamp(Math.round(W / 2), 110, 520);
    c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const p = dots[i], u = (p.x - X0) / (X1 - X0);
      const half = lerp(H * 0.44, ph * 0.55, smooth(0.86, 1, u));
      const x = p.x * W, y = mid + p.y * half;
      c.strokeStyle = u > 1 ? '#FFB27F' : '#FFFFFF'; c.lineWidth = p.r * 2;
      c.beginPath(); c.moveTo(x - (u > 0.86 ? 0 : p.v * W * 0.05), y); c.lineTo(x + 0.01, y); c.stroke();
    }
  } };
}

// Treatment line: water falls out at the dryer, dust stays in the filter.
function lineScene(cv) {
  const kind = () => { const q = rnd(); return q < 0.52 ? 0 : q < 0.77 ? 1 : 2; };
  const bits = many(260, () => ({ x: rnd(), y: rnd() * 2 - 1, k: kind(), o: rnd(), fall: 0, held: 0 }));
  const again = (p) => { p.x = -0.02 * rnd(); p.y = rnd() * 2 - 1; p.k = kind(); p.o = rnd(); p.fall = 0; p.held = 0; };
  let time = 0;
  const step = (dt) => {
    time += dt;
    const pulse = 1 + 0.85 * Math.sin(time * 4.2);
    bits.forEach((p) => {
      if (p.fall) { p.fall += dt * 0.9; if (p.fall > 2) again(p); return; }
      if (p.held) { p.held += dt / 3; if (p.held > 2) again(p); return; }
      p.x += dt * 0.12 * lerp(pulse, 1, smooth(0.25, 0.32, p.x));
      if (p.k === 1 && p.x > 0.475 + p.o * 0.05) p.fall = 1;
      if (p.k === 2 && p.x > 0.68 + p.o * 0.04) p.held = 1;
      if (p.x > 1.01) again(p);
    });
  };
  for (let i = 0; i < 400; i++) step(0.05);
  return { root: cv, draw(dt) {
    step(dt);
    const [c, W, H] = fit(cv);
    const y0 = H * 0.46, ph = 13, sw = clamp(W * 0.11, 50, 128), foot = H * 0.8;
    const box = (x, w, a, b, rd, g) => { c.beginPath(); c.roundRect(x - w / 2 - g, a - g, w + g * 2, b - a + g * 2, rd); c.fill(); };
    const shape = (g) => {
      c.fillRect(0, y0 - ph - g, W, ph * 2 + g * 2);
      box(W * 0.3, sw, H * 0.05, foot + H * 0.06, sw * 0.42, g);
      box(W * 0.5, sw * 0.86, H * 0.12, foot, 6, g);
      box(W * 0.7, sw * 0.6, H * 0.16, foot + H * 0.04, [6, 6, sw * 0.3, sw * 0.3], g);
      c.fillRect(W * 0.5 - 7 - g, foot - 4, 14 + g * 2, H - foot + 4);
    };
    c.fillStyle = '#56D4F5'; shape(3);
    c.fillStyle = '#0E3F69'; shape(0);
    c.strokeStyle = '#8FE2F8'; c.lineWidth = 2;
    c.beginPath();
    for (let i = 0; i < 4; i++) { const y = H * 0.2 + i * 9; if (y < y0 - ph - 6) { c.moveTo(W * 0.5 - sw * 0.28, y); c.lineTo(W * 0.5 + sw * 0.28, y); } }
    c.stroke();
    c.setLineDash([3, 4]); c.beginPath();
    [-0.12, 0, 0.12].forEach((q) => { c.moveTo(W * 0.7 + q * sw, H * 0.22); c.lineTo(W * 0.7 + q * sw, foot - 4); });
    c.stroke(); c.setLineDash([]);
    const n = clamp(Math.round(W / 4.5), 80, 260);
    for (let i = 0; i < n; i++) {
      const p = bits[i], d = Math.abs(p.x - 0.3) * W, big = 1 - smooth(sw * 0.2, sw * 0.5, d);
      let x = p.x * W, y = y0 + p.y * lerp(ph * 0.65, H * 0.31, big);
      c.globalAlpha = 1;
      if (p.fall) { const q = p.fall - 1; x = lerp(x, W * 0.5 + p.y * 4, smooth(0, 0.5, q)); y = lerp(y, H + 6, q ** 1.6); }
      if (p.held) { y += (p.y * H * 0.16) * smooth(0, 0.3, p.held - 1); c.globalAlpha = 1 - smooth(0.6, 1, p.held - 1); }
      c.fillStyle = ['#56D4F5', '#FFFFFF', '#FF9A5C'][p.k];
      if (p.k === 2) c.fillRect(x - 2.2, y - 2.2, 4.4, 4.4);
      else { c.beginPath(); c.arc(x, y, p.k ? 3.2 : 2.3, 0, 7); c.fill(); }
    }
    c.globalAlpha = 1;
  } };
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap');
.vx{font-family:Archivo,'Helvetica Neue',Arial,sans-serif;font-size:17px;line-height:1.55;color:#08263F;overflow:clip}
.vx *{box-sizing:border-box}
.vx h2,.vx h3,.vx p,.vx dl,.vx dd{margin:0}
.vx a{color:#0E3F69;text-decoration:underline}.vx a:hover{color:#C84A00}
.vx a:focus-visible,.vx button:focus-visible,.vx input:focus-visible{outline:3px solid #FF6A13;outline-offset:3px}
.vx .sec{max-width:1280px;margin:0 auto;display:flex;flex-direction:column}
.vx .h2{font-weight:800;font-stretch:112%;font-size:clamp(32px,3.6vw,52px);line-height:1.06;letter-spacing:-.015em;text-wrap:balance}
.vx .h3{font-weight:800;font-size:28px;line-height:1.2;color:#0E3F69}
.vx .btn{margin-top:auto;background:#C84A00;color:#fff;font-weight:700;padding:15px 22px;border-radius:4px;text-decoration:none;text-align:center}
.vx .btn:hover{background:#A43C00;color:#fff}
.vx .bar:hover .fill{opacity:.8}
.vx input[type=range]{accent-color:#C84A00}
@keyframes vxPopA{from{font-stretch:62%}}@keyframes vxPopB{from{font-stretch:62.1%}}
.vx .popA{animation:vxPopA .5s cubic-bezier(.2,.9,.2,1)}.vx .popB{animation:vxPopB .5s cubic-bezier(.2,.9,.2,1)}
@keyframes vxLift{to{background-position:0 -20px}}
.vx .hot{background-image:repeating-linear-gradient(0deg,transparent 0 13px,rgba(255,255,255,.34) 13px 20px);background-size:100% 20px;animation:vxLift .7s linear infinite}
@keyframes vxRun{to{transform:translateX(-300px)}}.vx .run{animation:vxRun 6s linear infinite}
@keyframes vxShake{0%,100%{transform:rotate(-.9deg)}50%{transform:rotate(.9deg)}}.vx .tremble{animation:vxShake .16s ease-in-out infinite}
@supports (animation-timeline:view()){@keyframes vxRise{from{transform:translateY(70px) scale(.94)}}@keyframes vxOpen{from{transform:scaleX(.6)}}
.vx .rise{animation:vxRise linear both;animation-timeline:view();animation-range:entry 0% cover 32%}
.vx .open{transform-origin:0 50%;animation:vxOpen linear both;animation-timeline:view();animation-range:entry 0% cover 28%}}
@media (prefers-reduced-motion:reduce){.vx *{animation:none!important;transition:none!important}}
@media (max-width:760px){.vx .sec{padding-top:64px!important;padding-bottom:64px!important}.vx .sq{aspect-ratio:4/3!important}.vx .val{font-size:12px!important}.vx .bars{gap:3px!important}}
`;

const col = (gap) => ({ display: "flex", flexDirection: "column", gap });
const card = { background: "#E3F0F7", borderRadius: 6, padding: "12px 16px", ...col(4) };

// Runs a canvas animation only while it is on screen
function useScene(make) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
   if (!(cv instanceof HTMLCanvasElement)) return;

const scene = make(cv);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    const tick = (now) => {
      const dt = calm ? 0 : clamp((now - last) / 1000, 0, 0.05);
      last = now;
      scene.draw(dt);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return ref;
}

function Legend() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "2px 24px", fontSize: 15, fontWeight: 600 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span aria-hidden style={{ width: 22, height: 5, background: "#FF6A13" }} />Motor speed</span>
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span aria-hidden style={{ width: 22, borderTop: "3px dashed #0E3F69" }} />Air demand</span>
    </div>
  );
}

function AirSizing() {
  const [p, setP] = useState(0);
  const [cfm, setCfm] = useState(72);
  const live = useRef({ p, cfm });
  live.current = { p, cfm };
  const screw = useScene((cv) => screwScene(cv, () => live.current));

  const gauge = Number(BAR[p]);
  const i = SL.findIndex((r) => r[1][p] >= cfm);
  const r = SL[i];
  const dryer = r && DR.find((d) => d[0] >= r[1][p]);
  const link = "https://wa.me/919582911766?text=" + encodeURIComponent(
    `I need about ${cfm} CFM at ${BAR[p]} bar.` + (r ? ` Please quote for a VAYU SL ${r[0]}.` : " Please suggest a system.")
  );

  return (
    <section id="size" style={{ background: "#0E3F69", color: "#fff" }}>
      <div className="sec" style={{ padding: "50px 24px 96px", gap: 40 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "16px 48px" }}>
          <h2 className="h2" style={{ maxWidth: "13em" }}>How much air does your plant use?</h2>
          <p style={{ maxWidth: "27em", color: "#D3E6F1" }}>Set your working pressure and flow. The screws speed up with your flow, and the chart picks the smallest VAYU model that covers it.</p>
        </div>

        {/* <div style={col(14)}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <canvas ref={screw} role="img" aria-label="Animation of two screw rotors drawing in loose air and squeezing it towards the outlet" style={{ flex: "1 1 0", minWidth: 0, height: "clamp(150px,17vw,236px)" }} />
            <svg viewBox="0 0 160 160" role="img" aria-label={`Pressure gauge at ${BAR[p]} bar`} style={{ flex: "0 0 clamp(112px,13vw,184px)", width: "clamp(112px,13vw,184px)", height: "auto", marginLeft: -2 }}>
              <circle cx="80" cy="80" r="76" fill="#fff" stroke="#56D4F5" strokeWidth="5" />
              <path d="M37.6 122.4 A60 60 0 1 1 122.4 122.4" fill="none" stroke="#08263F" strokeWidth="9" pathLength="270" strokeDasharray="1.6 32.15" strokeDashoffset="0.8" />
              <g fontSize="15" fontWeight="700" fill="#08263F" textAnchor="middle">
                <text x="50" y="115">0</text><text x="42" y="69">4</text><text x="80" y="42">8</text><text x="118" y="69">12</text><text x="110" y="115">16</text><text x="80" y="136" fontSize="14">bar</text>
              </g>
              <g style={{ transform: `rotate(${-135 + (gauge / 16) * 270}deg)`, transformOrigin: "80px 80px", transition: "transform .9s cubic-bezier(.3,1.7,.5,1)" }}>
                <g className="tremble" style={{ transformOrigin: "80px 80px" }}><path d="M76.5 92 L79 30 L81 30 L83.5 92 Z" fill="#C84A00" /></g>
              </g>
              <circle cx="80" cy="80" r="8" fill="#08263F" />
            </svg>
          </div>
          <p style={{ fontSize: 19, fontWeight: 600 }}>At {BAR[p]} bar, the screws squeeze air into about 1/{Math.round(absBar(gauge))} of the space it filled outside.</p>
        </div> */}

        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 48px", alignItems: "stretch" }}>
          <div style={{ flex: "999 1 560px", minWidth: 0, ...col(28) }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 40px", alignItems: "end" }}>
              <div role="group" aria-label="Working pressure" style={col(8)}>
                <span style={{ fontWeight: 600 }}>Pressure, bar</span>
                <div style={{ display: "flex", gap: 6 }}>
                  {BAR.map((label, k) => (
                    <button key={label} type="button" aria-pressed={k === p} onClick={() => setP(k)} style={{ font: "inherit", fontWeight: 700, minWidth: 58, minHeight: 46, padding: "0 10px", borderRadius: 4, border: "2px solid #56D4F5", cursor: "pointer", background: k === p ? "#56D4F5" : "transparent", color: k === p ? "#08263F" : "#fff" }}>{label}</button>
                  ))}
                </div>
              </div>
              <div style={{ flex: "1 1 260px", ...col(8) }}>
                <label htmlFor="cfm" style={{ fontWeight: 600 }}>Air flow needed: <strong style={{ fontSize: 22, fontVariantNumeric: "tabular-nums" }}>{cfm} CFM</strong></label>
                <input id="cfm" type="range" min="10" max="280" step="1" value={cfm} onChange={(e) => setCfm(Number(e.target.value))} style={{ width: "100%", height: 46, margin: 0, cursor: "pointer" }} />
              </div>
            </div>

            <div style={col(10)}>
              <div className="bars" style={{ position: "relative", height: 300, display: "flex", alignItems: "end", gap: 6, borderBottom: "2px solid #56D4F5" }}>
                {SL.map((s, k) => (
                  <button key={s[0]} className="bar" type="button" aria-label={`SL ${s[0]}, ${s[1][p] ? s[1][p] + " CFM" : "not offered at this pressure"}`} onClick={() => s[1][p] && setCfm(s[1][p])}
                    style={{ flex: "1 1 0", minWidth: 0, height: "100%", padding: 0, border: 0, background: "none", cursor: "pointer", font: "inherit", color: "#fff", justifyContent: "end", alignItems: "stretch", ...col(6) }}>
                    <span className="val" style={{ fontSize: 15, fontWeight: 700, fontVariantNumeric: "tabular-nums", textAlign: "center" }}>{s[1][p] || "–"}</span>
                    <span className={k === i ? "fill hot" : "fill"} style={{ display: "block", height: (s[1][p] / 280) * 262, backgroundColor: k === i ? "#FF6A13" : s[1][p] >= cfm ? "#56D4F5" : "#3F7196", transition: `height .55s cubic-bezier(.34,1.5,.64,1) ${k * 35}ms, background-color .2s` }} />
                  </button>
                ))}
                <div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: (cfm / 280) * 262, borderTop: "2px dashed #fff", pointerEvents: "none", transition: "bottom .25s ease-out" }} />
              </div>
              <div aria-hidden style={{ display: "flex", gap: 6, fontSize: 15, fontWeight: 600, textAlign: "center" }}>
                {SL.map((s) => <span key={s[0]} style={{ flex: "1 1 0", minWidth: 0 }}>{s[0]}</span>)}
              </div>
              <p style={{ fontSize: 15, color: "#D3E6F1" }}>SL model number, which is also its motor kW. Bars show CFM at {BAR[p]} bar; the dashed line is your need.</p>
            </div>
          </div>

          <div aria-live="polite" style={{ flex: "1 1 360px", minWidth: 0, background: "#fff", color: "#08263F", borderRadius: 6, padding: 32, ...col(20) }}>
            {r ? (
              <div style={col(20)}>
                <div>
                  <div style={{ fontWeight: 600 }}>Your match</div>
                  <div className={i % 2 ? "popA" : "popB"} style={{ fontWeight: 800, fontStretch: "125%", fontSize: 60, lineHeight: 1.05, letterSpacing: "-.02em", color: "#C84A00" }}>SL {r[0]}</div>
                </div>
                <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 20px", fontVariantNumeric: "tabular-nums" }}>
                  {[["Motor", `${r[0]} kW`], [`Flow at ${BAR[p]} bar`, `${r[1][p]} CFM`], ["Noise", `${r[2]} dBA ±3`], ["Weight", `${r[3]} kg`], ["Size, mm", r[4]], ["Matching dryer", dryer ? dryer[1] : ""]].map(([k, v]) => (
                    <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd style={{ fontWeight: 700, textAlign: "right" }}>{v}</dd></div>
                  ))}
                </dl>
                <p style={{ fontSize: 15, color: "#42596B" }}>If your demand rises and falls through the shift, ask for the variable-speed SL {r[0]}V. We check leaks, duty and future load before confirming a size.</p>
              </div>
            ) : (
              <div style={col(14)}>
                <div style={{ fontWeight: 800, fontStretch: "112%", fontSize: 34, lineHeight: 1.1, color: "#C84A00" }}>More than one machine</div>
                <p>At {BAR[p]} bar the largest model, SL 45, gives {SL[8][1][p]} CFM. Send us your figures and we will plan a multi-machine system.</p>
              </div>
            )}
            <a className="btn" href={link} target="_blank" rel="noreferrer" style={{ color: "#fff", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <WhatsAppIcon className="h-5 w-5" /> Send this on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const SPEEDS = [
  { title: "Fixed-speed compressors", img: "/machine%20(4).webp", pos: "50% 78%", alt: "Tank-mounted VAYU SL 7 with dryer", href: "/products/fixed-speed-compressors", link: "See SL models and flow",
    text: "For plants that draw about the same air all day. The motor runs at one speed, so there is less to set up and less to maintain.",
    chart: (
      <svg viewBox="0 0 600 90" preserveAspectRatio="none" role="img" aria-label="Steady air demand with the motor held at one speed" style={{ display: "block", width: "100%", height: 84 }}><g className="run" fill="none" strokeLinecap="round"><path vectorEffect="non-scaling-stroke" stroke="#0E3F69" strokeWidth="2.5" strokeDasharray="7 6" d="M0 56 c38 0 38 -9 75 -9 c38 0 38 9 75 9 c38 0 38 -6 75 -6 c38 0 38 6 75 6 c38 0 38 -9 75 -9 c38 0 38 9 75 9 c38 0 38 -6 75 -6 c38 0 38 6 75 6 c38 0 38 -9 75 -9 c38 0 38 9 75 9 c38 0 38 -6 75 -6 c38 0 38 6 75 6"></path></g><path vectorEffect="non-scaling-stroke" fill="none" stroke="#FF6A13" strokeWidth="5" d="M0 30 H600"></path></svg>
    ) },
  { title: "Variable-speed compressors", img: "/Industrial Orange VAYU.png", pos: "50% 82%", alt: "Base-mounted VAYU SL 22", href: "/products/variable-speed-compressors", link: "See SL-V models and flow",
    text: "For plants where demand moves between shifts or batches. The drive slows the motor at part load, so you use less power when you use less air.",
    chart: (
      <svg viewBox="0 0 600 90" preserveAspectRatio="none" role="img" aria-label="Changing air demand with the motor speed following it" style={{ display: "block", width: "100%", height: 84 }}><g className="run" fill="none" strokeLinecap="round"><path vectorEffect="non-scaling-stroke" stroke="#FF6A13" strokeWidth="5" d="M-288 50 c40 0 40 -38 80 -38 c40 0 40 18 80 18 c40 0 40 30 80 30 c30 0 30 -10 60 -10 c40 0 40 -38 80 -38 c40 0 40 18 80 18 c40 0 40 30 80 30 c30 0 30 -10 60 -10 c40 0 40 -38 80 -38 c40 0 40 18 80 18 c40 0 40 30 80 30 c30 0 30 -10 60 -10 c40 0 40 -38 80 -38 c40 0 40 18 80 18 c40 0 40 30 80 30 c30 0 30 -10 60 -10"></path><path vectorEffect="non-scaling-stroke" stroke="#0E3F69" strokeWidth="2.5" strokeDasharray="7 6" d="M0 66 c40 0 40 -38 80 -38 c40 0 40 18 80 18 c40 0 40 30 80 30 c30 0 30 -10 60 -10 c40 0 40 -38 80 -38 c40 0 40 18 80 18 c40 0 40 30 80 30 c30 0 30 -10 60 -10 c40 0 40 -38 80 -38 c40 0 40 18 80 18 c40 0 40 30 80 30 c30 0 30 -10 60 -10"></path></g></svg>
    ) },
];



function ProductRange() {
  const line = useScene(lineScene);
  return (
    <section id="range" style={{ background: "white" }}>
      <div className="sec" style={{ padding: "50px 24px", gap: 44 }}>
     <div
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
    flexWrap: "wrap",
    width: "100%",
  }}
>
  <h2
    className="h2 open"
    style={{
      maxWidth: "15em",
      margin: 0,
      flex: "1 1 350px",
    }}
  >
    Everything from the air end to the last filter
  </h2>

  {/* Warranty Highlight */}
  <motion.div
    initial={{ opacity: 0, x: 25 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    style={{
      display: "flex",
      alignItems: "center",
      gap: 15,
      padding: "14px 22px",
      borderRadius: 16,
      background: "linear-gradient(120deg, #fff5ef, #fff)",
      border: "1px solid #ffd8c5",
      boxShadow: "0 10px 30px rgba(245,74,0,0.08)",
      flexShrink: 0,
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: 13,
        display: "grid",
        placeItems: "center",
        background: "#F54A00",
        color: "white",
        fontSize: 23,
        fontWeight: 800,
      }}
    >
      3
    </div>

    <div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 800,
          color: "#173a55",
          marginBottom: 3,
        }}
      >
        3-Year Warranty
      </div>

     
    </div>

    <div
      style={{
        width: 1,
        height: 38,
        background: "#f0d5c8",
        margin: "0 3px",
      }}
    />

    <div
      style={{
        fontSize: 11,
        fontWeight: 700,
        color: "#F54A00",
        lineHeight: 1.5,
        maxWidth: 105,
      }}
    >
      EXTRA PEACE
      <br />
      OF MIND
    </div>
    
  </motion.div>
  
</div>

  
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(480px,100%),1fr))", gap: "40px 32px" }}>
  {SPEEDS.map((s, index) => (
    <motion.article
      key={s.title}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      style={col(18)}
    >
      {/* IMAGE DESIGN */}
      <motion.figure
        whileHover={{ y: -5 }}
        transition={{ duration: 0.35 }}
        style={{
          position: "relative",
          minWidth: 0,
          overflow: "hidden",
          borderRadius: "24px",
          border: "1px solid #d8edf8",
          background: "linear-gradient(145deg, #e5f3fc, #f8fcff)",
          padding: "24px",
          boxShadow: "0 28px 70px rgba(28,91,130,0.12)",
          margin: 0,
        }}
      >
        {/* Top gradient line */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 32,
          right: 32,
          height: 4,
          borderRadius: "0 0 20px 20px",
          background: "linear-gradient(90deg,#8bd7f7,#F54A00,#b9e7fa)",
        }} />

        {/* Decorative circles */}
        <div style={{
          position: "absolute",
          right: 28,
          top: 28,
          width: 100,
          height: 100,
          borderRadius: "50%",
          border: "1px solid #d8edf8",
        }} />

        <div style={{
          position: "absolute",
          right: 48,
          top: 48,
          width: 60,
          height: 60,
          borderRadius: "50%",
          border: "1px solid #e7f3f9",
        }} />

        {/* Product image */}
        <div style={{
          position: "relative",
          display: "flex",
          minHeight: 320,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute",
            bottom: 20,
            left: "12%",
            right: "12%",
            height: 32,
            borderRadius: "50%",
            background: "rgba(23,58,85,0.13)",
            filter: "blur(14px)",
          }} />

          <img
            src={s.img}
            alt={s.alt}
            style={{
              position: "relative",
              zIndex: 10,
              display: "block",
              width: "100%",
              height: 300,
              objectFit: "contain",
              objectPosition: s.pos,
              filter: "drop-shadow(0 20px 18px rgba(16,39,57,0.20))",
              transition: "transform 0.6s ease",
            }}
          />
        </div>

        {/* Caption */}
        <figcaption style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          width: "fit-content",
          alignItems: "center",
          gap: 10,
          margin: "0 auto",
          padding: "8px 20px",
          borderRadius: 50,
          border: "1px solid #d9edf8",
          background: "#f4faff",
          color: "#244b66",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.12em",
        }}>
          <span style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#F54A00",
          }} />
          {index === 0 ? "FIXED SPEED" : "VARIABLE SPEED"}
        </figcaption>
      </motion.figure>

      {/* CHART */}
      <div style={card}>
        {s.chart}
        <Legend />
      </div>

      <h3 className="h3">{s.title}</h3>
      <p style={{ maxWidth: "34em" }}>{s.text}</p>
      <p style={{ fontWeight: 700 }}>
        5–45 kW, 7–12.5 bar, base or tank mounted
      </p>

      <a
        href={s.href}
        className="btn"
        style={{ alignSelf: "start" }}
      >
        {s.link} ↗
      </a>
    </motion.article>
  ))}
</div>


        {/* <div style={{ paddingTop: 24, ...col(10) }}>
          <h3 className="h3" style={{ marginBottom: 6 }}>Follow the air after the compressor</h3>
          <canvas ref={line} role="img" aria-label="Animation: wet, dusty air enters a receiver, drops its water in the dryer, leaves its dust in the filters and comes out clean" style={{ display: "block", width: "100%", height: "clamp(170px,16vw,220px)" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", fontSize: 15, lineHeight: 1.3, fontWeight: 700, textAlign: "center" }}>
            <span>Wet, dusty air</span><span>Receiver</span><span>Dryer</span><span>Filters</span><span>Clean, dry air</span>
          </div>
          <p style={{ marginTop: 8, fontSize: 16, color: "#42596B" }}>White drops are water, orange specks are dust and oil. The receiver steadies the flow, the dryer drains the water and the filters hold the rest.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: "40px 32px" }}>
          {TREATMENT.map(([img, alt, title, text, spec]) => (
            <article key={title} style={col(14)}>
              <img className="sq rise" src={`${IMG}/${img}`} alt={alt} style={{ display: "block", width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 6 }} />
              <h3 className="h3" style={{ fontSize: 22 }}>{title}</h3>
              <p>{text}</p>
              <p style={{ fontWeight: 700 }}>{spec}</p>
            </article>
          ))}
        </div> */}

      </div>
    </section>
  );
}

export default function VayuSections() {
  return (
    <div className="vx">
      <style>{CSS}</style>
      <AirSizing />
      <ProductRange />
    </div>
  );
}