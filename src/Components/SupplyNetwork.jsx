"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import locations from "@/lib/locations";

export default function SupplyNetwork() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="overflow-hidden bg-white px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#F54A00]">
              Supply Coverage
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#092c50] sm:text-4xl lg:text-5xl">
              Our Supply Network
            </h2>
           
          </motion.div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {locations.map((location, index) => (
              <motion.div
                key={location.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.05 }}
              >
                <Link
                  href={`/${location.slug}`}
                  className="group flex min-h-12 items-center justify-between gap-1 rounded-2xl border border-sky-100 bg-gradient-to-br from-white to-sky-50 p-5 shadow-[0_10px_30px_rgba(9,43,80,0.07)] transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_16px_38px_rgba(9,43,80,0.12)]"
                >
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-[#078bef] transition group-hover:bg-[#078bef] group-hover:text-white">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span className="text-base font-extrabold leading-snug text-[#092c50]">
                      {location.name}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#F54A00] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
