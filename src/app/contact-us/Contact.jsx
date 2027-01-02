"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import Link from "next/link";
import { submitEnquiry } from "@/Components/submitEnquiry";
import { PRODUCT_OPTIONS } from "@/lib/data";
import {
  Home, ChevronRight, MessageSquareText, User, Mail, Phone, PhoneCall, MapPin,
  ArrowRight, Headphones, Settings, FileText,
} from "lucide-react";

const PHONES = ["+91 9582911766"];
const EMAIL = "support@eutair.com";
const ADDRESS =
  "T-3, Third Floor, Ansal Utility Tower, A 2 Block, Paschim Vihar, New Delhi-110063, Delhi, India";

const features = [
  [Headphones, "Quick", "Response"],
  [Settings, "Technical", "Support"],
  [FileText, "Quick", "Quotation"],
  [MapPin, "On-Site", "Assistance"],
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

function Field({ icon: Icon, label, name, type = "text", area, className = "" }) {
  const Tag = area ? "textarea" : "input";
  return (
    <label className={`flex gap-3 rounded-lg border border-slate-300 bg-white px-4 py-3 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200 ${className}`}>
      <Icon size={20} className="mt-0.5 shrink-0 text-slate-700" aria-hidden />
      <Tag
        name={name}
        type={area ? undefined : type}
        rows={area ? 4 : undefined}
        required
        pattern={type === "tel" ? "[0-9]{10}" : undefined}
        maxLength={type === "tel" ? 10 : undefined}
        minLength={type === "tel" ? 10 : undefined}
        inputMode={type === "tel" ? "numeric" : undefined}
        title={type === "tel" ? "Enter exactly 10 digits" : undefined}
        placeholder={`${label} *`}
        aria-label={label}
        className="w-full min-w-0 bg-transparent text-slate-800 outline-none placeholder:text-slate-500"
      />
    </label>
  );
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <motion.div {...fadeUp} whileHover={{ x: 6 }} className="flex items-start gap-5 rounded-xl border border-white bg-white/70 p-4 shadow-md shadow-slate-900/5">
      <span className="rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 p-4 text-white self-center ">
        <Icon size={26} aria-hidden />
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <div className="mt-1 break-words leading-7">{children}</div>
      </div>
    </motion.div>
  );
}

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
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
      phone: d.mobile,
      email: d.email,
      product: selectedProduct,
      message: d.message,
      place: "N/A",
      platform: "Contact Form",
      platformEmail: EMAIL,
    });
    setLoading(false);
    setStatus(result.message);
    if (result.success) {
      e.currentTarget.reset();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative overflow-hidden bg-gradient-to-b from-slate-200 via-slate-100 to-slate-200 text-slate-700">
        {/* Hero */}
        <section className="relative">
          <img
            src="/VAYU about.webp"
            alt="Screw air compressors in a plant room"
            className="h-52 w-full object-cover md:absolute md:right-0 md:top-0 md:h-full md:w-1/2 md:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
          />
          <motion.div {...fadeUp} className="relative mx-auto max-w-7xl px-6 py-10 md:py-14">
            <h1 className="text-5xl font-extrabold text-black md:text-6xl">
              Contact <span className="text-orange-600">Us</span>
            </h1>
            <span className="mt-3 block h-1 w-16 rounded bg-orange-500" />
            <p className="mt-3 text-xl font-medium text-slate-800 md:max-w-lg md:text-2xl">
              Get in Touch with Our Compressed Air Experts
            </p>
            <nav aria-label="Breadcrumb" className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-5 py-2 text-sm font-medium shadow">
              <Link href="/" className="flex items-center gap-2"><Home size={16} aria-hidden /> Home</Link>
              <ChevronRight size={14} aria-hidden />
              <span className="text-orange-600">Contact Us</span>
            </nav>
          </motion.div>
        </section>

        {/* Form and information */}
        <section className="relative mx-auto grid max-w-7xl gap-10 px-6 py-6 lg:grid-cols-2">
          <motion.div {...fadeUp}>
            <div className="relative z-10 inline-flex items-center gap-3 rounded-tl-3xl rounded-tr-2xl bg-gradient-to-r from-orange-600 to-orange-500 py-4 pl-10 pr-16 text-white [clip-path:polygon(0_0,95%_0,100%_15%,90%_100%,0_100%)]">
              <MessageSquareText size={32} aria-hidden />
              <h2 className="text-2xl font-bold md:text-3xl">Get In Touch</h2>
            </div>
            <form onSubmit={handleSubmit} className="-mt-1 rounded-b-3xl rounded-tr-3xl bg-white/90 p-6 shadow-xl shadow-slate-900/10 md:p-8">
              <p className="leading-7 text-slate-800">
                Fill in the details below and
                our team will get back to you shortly.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field icon={User} label="Name" name="name" />
                <Field icon={Mail} label="Email" name="email" type="email" />
                <Field icon={Phone} label="Mobile Number" name="mobile" type="tel" className="sm:col-span-2" />
                <label className="flex gap-3 rounded-lg border border-slate-300 bg-white px-4 py-3 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200 sm:col-span-2">
                  <Settings size={20} className="mt-0.5 shrink-0 text-slate-700" aria-hidden />
                  <select name="product" required defaultValue="" aria-label="Select product" className="w-full min-w-0 bg-transparent text-slate-800 outline-none">
                    <option value="" disabled>Select Product *</option>
                    {PRODUCT_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <Field icon={MessageSquareText} label="Message" name="message" area className="sm:col-span-2" />
              </div>
              {status && (
                <p className={`mt-4 text-sm font-semibold ${status.startsWith("✅") ? "text-green-700" : "text-red-600"}`}>
                  {status}
                </p>
              )}
              <button type="submit" disabled={loading} className="mt-5 flex w-full items-center justify-center gap-4 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 py-3.5 text-lg font-semibold text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-orange-300 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Sending..." : "Send Message"} <ArrowRight aria-hidden />
              </button>
            </form>
          </motion.div>

          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold text-black">
              More Contact Information
            </h2>
            <span className="block h-1 w-16 rounded bg-blue-800" />
            <p className="pb-3 leading-7">
              Get in touch with us today to learn more. Our team is ready to provide the support and
              expertise you need.
            </p>
            <InfoCard icon={PhoneCall} title="Mobile Number">
              <div className="flex flex-wrap gap-x-4 font-semibold text-black">
                {PHONES.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>)}
              </div>
            </InfoCard>
            <InfoCard icon={Mail} title="Email ID">
              <a href={`mailto:${EMAIL}`} className="font-semibold text-black">{EMAIL}</a>
            </InfoCard>

            <InfoCard icon={MapPin}  >
              <div className="space-y-3 font-semibold text-black ">

                <div className="border-t border-slate-200 pt-3">
                  <p className="font-bold">Head Office</p>
                  <p className="font-normal">
                    T-3, Third Floor, Ansal Utility Tower, A2 Block, Paschim Vihar,
                    New Delhi, Delhi - 110063
                  </p>
                </div>
              </div>
            </InfoCard>
            <InfoCard icon={MapPin} >
              <div className="space-y-3 font-semibold text-black ">
                <div>
                  <p className="font-bold">Branch Office</p>
                  <p className="font-normal">
                    Xu1, Greater Noida, Ghaziabad, Uttar Pradesh 201308
                  </p>
                </div>

              </div>
            </InfoCard>


          </div>
        </section>

        {/* Map */}
        <section className="relative  w-full  py-6">
          <iframe
            title="EutAir Equipment LLP - Noida Office"
            src="https://maps.google.com/maps?q=EutAir%20Equipment%20LLP%2C%20Greater%20Noida%2C%20Uttar%20Pradesh&z=17&output=embed"
            loading="lazy"
            className="h-80 w-full"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>

        {/* Feature strip */}
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-6 py-8 md:grid-cols-4 md:divide-x md:divide-slate-300">
          {features.map(([Icon, a, b]) => (
            <motion.li key={a + b} {...fadeUp} className="flex items-center justify-center gap-4">
              <Icon size={44} strokeWidth={1.8} className="shrink-0 text-orange-600" aria-hidden />
              <span className="text-lg font-bold leading-6 text-blue-950">{a}<br />{b}</span>
            </motion.li>
          ))}
        </ul>

        {/* Bottom wave */}
        <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="block h-16 w-full md:h-24" aria-hidden>
          <path d="M0 0 C260 80 620 105 900 80 L900 110 L0 110 Z" fill="#0b4f94" />
          <path d="M640 110 C900 90 1070 55 1200 5 L1200 110 Z" fill="#f97316" />
        </svg>
      </main>
    </MotionConfig>
  );
}