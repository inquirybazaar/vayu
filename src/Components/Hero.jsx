
"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function VayuHero({
  video = "/f49b713f-8d00-4ec2-8f31-079e752f68ff.mp4",
  description = "Engineered for dependable performance, efficient operation and reliable compressed air across demanding industrial applications.",
  title = "VAYU Screw Air Compressors",
  ctaText = "Explore Products",
  ctaHref = "/products",
}) {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const slotRef = useRef(null);
  const videoRef = useRef(null);
  const frameRef = useRef(null);

  const [full, setFull] = useState(false);
  const [ended, setEnded] = useState(false);

  const showTitle = () => setEnded(true);

  useEffect(() => {
    const timer = setTimeout(() => setFull(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    if (!full) return;
    if (reduced) return showTitle();

    const pill = slotRef.current.getBoundingClientRect();
    const section = sectionRef.current.getBoundingClientRect();

    const grow = frameRef.current.animate(
      [
        {
          width: `${pill.width}px`,
          height: `${pill.height}px`,
          borderRadius: `${pill.height / 2}px`,
        },
        {
          width: `${section.width}px`,
          height: `${section.height}px`,
          borderRadius: "0px",
        },
      ],
      {
        duration: 1100,
        easing: "cubic-bezier(0.76, 0, 0.24, 1)",
      }
    );

    grow.onfinish = showTitle;
    return () => grow.cancel();
  }, [full, reduced]);

  const ease = [0.76, 0, 0.24, 1];

  const open = {
    duration: 1.3,
    delay: 0.3,
    ease,
  };

  const enter = (y) => ({
    initial: reduced ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.95, ease },
  });

  const word =
    "shrink-0 w-[18vw] text-[12.8vw] font-bold leading-none tracking-[-0.03em] sm:w-[19vw] sm:text-[12.8vw] lg:w-[19vw] lg:text-[12.8vw] 2xl:w-[290px] 2xl:text-[196px]";

  const media = `absolute left-1/2 top-0 h-full max-w-none -translate-x-1/2 object-center ${
    full
      ? "w-full"
      : "w-[48vw] sm:w-[50vw] lg:w-[53vw] 2xl:w-[812px]"
  }`;

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[75svh] min-h-[520px] max-h-[850px] flex-col overflow-hidden bg-[#f4f5f6] text-[#222] sm:h-[78svh] sm:min-h-[580px] lg:h-[80vh] lg:min-h-[620px]"
    >
      {/* Background pattern */}
      <svg
        aria-hidden="true"
        viewBox="0 0 720 540"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 -z-10 h-full w-full"
      >
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            stroke="#fff"
            strokeWidth="13"
            strokeOpacity="0.2"
            d={`M ${-300 + i * 75} 560 C ${60 + i * 60} 380, ${
              -120 + i * 85
            } 180, ${260 + i * 65} -40`}
          />
        ))}
      </svg>

      {/* Main typography and video */}
      <h1
        aria-label="VAYU Screw Air Compressors"
        className="absolute inset-0 flex items-center justify-center px-1"
      >
        <span aria-hidden="true" className={`${word} text-right`}>
          VA
        </span>

        <motion.span
          ref={slotRef}
          className={`${full ? "" : "relative"} block h-[min(27.7vw,40vh,424px)] max-h-[424px]`}
          initial={
            reduced
              ? false
              : { width: "0px", marginInline: "0vw" }
          }
          animate={{
            width: "min(53vw, 812px)",
            marginInline: "2.5vw",
          }}
          transition={open}
        >
          <span
            ref={frameRef}
            className={`absolute left-1/2 top-1/2 z-10 block h-full w-full -translate-x-1/2 -translate-y-1/2 overflow-hidden ${
              full ? "" : "rounded-full"
            }`}
          >
            <video
              ref={videoRef}
              src={video}
              autoPlay={!reduced}
              muted
              loop
              playsInline
              preload="auto"
              aria-label="VAYU industrial screw air compressor"
              className={`${media} object-cover`}
            />
          </span>
        </motion.span>

        <span aria-hidden="true" className={word}>
          YU
        </span>
      </h1>

      {/* Bottom description and CTA */}
      <motion.div
        {...enter(60)}
        className={`${
          full ? "invisible transition-[visibility] duration-1000" : ""
        } absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 px-5 pb-6 sm:flex-row sm:items-center sm:gap-8 sm:px-8 sm:pb-8 lg:gap-10 lg:px-10`}
      >
        <p className="max-w-xs text-[13px] leading-6 sm:text-sm">
          {description}
        </p>

        <span className="hidden h-px flex-1 bg-[#999] sm:block" />

        <Link
          href={ctaHref}
          className="rounded-full bg-[#222] px-6 py-3 text-sm text-white transition-colors hover:bg-[#2688b8] sm:px-7"
        >
          {ctaText}
        </Link>
      </motion.div>

      {/* Final title overlay */}
      {ended && (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: reduced ? 0 : 0.2,
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/20 px-5 pt-12 text-center text-white"
        >
          <h2 className="max-w-4xl text-3xl font-bold uppercase leading-tight sm:text-5xl lg:text-7xl">
            {title}
          </h2>

          <Link
            href={ctaHref}
            className="mt-6 rounded-full bg-white px-7 py-3 text-sm font-bold text-black transition-colors hover:bg-[#8bd7f6] sm:mt-8 sm:px-8"
          >
            {ctaText}
          </Link>
        </motion.div>
      )}
    </section>
  );
}
