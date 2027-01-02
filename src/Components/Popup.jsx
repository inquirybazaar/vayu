"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { X, Send } from "lucide-react";
import { submitEnquiry } from "./submitEnquiry";
import { PRODUCT_OPTIONS } from "@/lib/data";

const EMAIL = "support@eutair.com";
const HERO_IMG = "/machine%20(4).webp";

const field = "w-full rounded-2xl border border-sky-200 bg-white px-4 py-3 text-base text-slate-800 focus:outline-none focus:ring-4 focus:ring-orange-300";

export default function Popup({ delay = 15000, open = false, onClose }) {
  const ref = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    const timer = setTimeout(() => {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = "hidden";
      }
    }, delay);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [delay]);

  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
  }, [open]);

  const close = () => ref.current.close();

  const send = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Sending...");
    const d = Object.fromEntries(new FormData(e.currentTarget));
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
      platform: "Quote Popup",
      platformEmail: EMAIL,
    });
    setLoading(false);
    setStatus(result.message);
    if (result.success) {
      e.currentTarget.reset();
      window.setTimeout(close, 3000);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <dialog
        ref={ref}
        aria-labelledby="popup-title"
        onClose={() => {
          document.body.style.overflow = "";
          onClose?.();
        }}
        onClick={(e) => e.target === ref.current && close()}
        className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-sky-950/70 backdrop:backdrop-blur-sm"
      >
        <div className="relative grid md:grid-cols-2">
          <button type="button" onClick={close} aria-label="Close popup" className="absolute right-3 top-3 z-20 rounded-full bg-white p-2 text-sky-950 shadow hover:bg-orange-600 hover:text-white">
            <X size={20} aria-hidden />
          </button>

          {/* Left: machine on a moving air backdrop */}
          <div className="relative isolate flex min-h-52 flex-col justify-end overflow-hidden bg-gradient-to-b from-sky-200 to-sky-50 p-5 md:min-h-[30rem]">
            <span aria-hidden className="absolute inset-x-0 top-3 -z-10 text-center text-7xl font-black text-white/80 md:top-8 md:text-8xl">VAYU</span>

            {/* Air streams */}
            {[30, 48, 66].map((top, i) => (
              <motion.span
                key={top}
                aria-hidden
                style={{ top: `${top}%` }}
                className="absolute left-0 -z-10 h-1.5 w-1/2 rounded-full bg-gradient-to-r from-transparent via-white to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "220%" }}
                transition={{ duration: 2.8, delay: i * 0.6, repeat: Infinity, ease: "linear" }}
              />
            ))}

            <motion.img
              src={HERO_IMG}
              alt="VAYU SL Series screw air compressor"
              className="mx-auto h-36 w-full object-contain mix-blend-multiply md:h-72"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="mt-4 hidden grid-cols-2 gap-3 md:grid">
              <p className="rounded-2xl bg-sky-800 p-3 text-white"><span className="block text-2xl font-black text-orange-300">5–45</span>kW range</p>
              <p className="rounded-2xl bg-orange-600 p-3 text-white"><span className="block text-2xl font-black">7–12.5</span>bar pressure</p>
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={send} className="flex flex-col justify-center gap-3 p-5 sm:p-8">
            <h2 id="popup-title" className="pr-10 text-2xl font-bold text-sky-950 md:text-3xl">Get a compressor price</h2>
            <p className="text-slate-600">Tell us what you need and send it to our sales team.</p>
            <input name="name" required autoComplete="name" placeholder="Name" aria-label="Name" className={field} />
            <input name="phone" type="tel" required pattern="[0-9]{10}" maxLength={10} minLength={10} inputMode="numeric" title="Enter exactly 10 digits" autoComplete="tel" placeholder="Phone number" aria-label="Phone number" className={field} />
            <input name="email" required autoComplete="email" placeholder="Email Id" aria-label="email" className={field} />
            <select name="product" required defaultValue="" aria-label="Select product" className={field}>
              <option value="" disabled>Select Product *</option>
              {PRODUCT_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <textarea name="message" rows={3} placeholder="Your air requirement" aria-label="Your air requirement" className={field} />
            {status && (
              <p className={`text-sm font-semibold ${status.startsWith("✅") ? "text-green-700" : "text-red-600"}`}>
                {status}
              </p>
            )}
            <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Sending..." : "Submit enquiry"} <Send size={18} aria-hidden />
            </button>
          </form>
        </div>
      </dialog>
    </MotionConfig>
  );
}
