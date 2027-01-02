"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

const GALLERY_IMAGES = [
  { src: "/gallery/01.webp", title: "VAYU installation view" },
  { src: "/gallery/02.webp", title: "Industrial compressed air equipment" },
  { src: "/gallery/03.webp", title: "VAYU equipment at site" },
  { src: "/gallery/04 (1).webp", title: "Compressor system gallery" },
  { src: "/gallery/05.webp", title: "VAYU industrial application" },
  { src: "/gallery/06.webp", title: "EutAir project installation" },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected === null) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowLeft") {
        setSelected((current) =>
          current === 0 ? GALLERY_IMAGES.length - 1 : current - 1
        );
      }
      if (event.key === "ArrowRight") {
        setSelected((current) =>
          current === GALLERY_IMAGES.length - 1 ? 0 : current + 1
        );
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const showPrevious = () =>
    setSelected((current) =>
      current === 0 ? GALLERY_IMAGES.length - 1 : current - 1
    );

  const showNext = () =>
    setSelected((current) =>
      current === GALLERY_IMAGES.length - 1 ? 0 : current + 1
    );

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#f4f8fc] text-[#0b2a55]">
        <section className="relative overflow-hidden bg-[#08284b] px-5 py-16 sm:px-8 md:py-20">
          <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-orange-400">
              EutAir Equipments
            </p>
            <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl md:text-6xl">
              Project <span className="text-orange-500">Gallery</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-sky-100 sm:text-lg">
              Explore VAYU compressors and industrial compressed air equipment
              installations from our project work.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 md:px-8">
     

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_IMAGES.map((image, index) => (
              <motion.button
                type="button"
                key={image.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onClick={() => setSelected(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-[0_12px_35px_rgba(9,43,80,0.08)] focus:outline-none focus:ring-4 focus:ring-orange-300"
                aria-label={`Open ${image.title}`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#092b50]/70 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-left">
                  
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#0b63e5] shadow-lg">
                    <Expand className="h-5 w-5" />
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-white text-slate-950 shadow-lg hover:bg-orange-500 hover:text-white"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              className="absolute left-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-slate-950 shadow-lg sm:left-6"
              aria-label="Previous image"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>

            <motion.img
              key={GALLERY_IMAGES[selected].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              src={GALLERY_IMAGES[selected].src}
              alt={GALLERY_IMAGES[selected].title}
              className="max-h-[82dvh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={showNext}
              className="absolute right-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-slate-950 shadow-lg sm:right-6"
              aria-label="Next image"
            >
              <ArrowRight className="h-6 w-6" />
            </button>

            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-slate-900">
              {selected + 1} / {GALLERY_IMAGES.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
