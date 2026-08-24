"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Preloader() {
  const [show, setShow] = useState(true);
  const [exitDuration, setExitDuration] = useState(0.28);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const raf = requestAnimationFrame(() => {
      setExitDuration(reduce ? 0.15 : fine ? 0.28 : 0.16);
    });
    const t = setTimeout(() => {
      document.documentElement.classList.remove("pre-loading");
      setShow(false);
    }, reduce ? 120 : fine ? 280 : 130);
    const releaseGate = () => document.documentElement.classList.remove("pre-loading");
    if (document.readyState === "complete") {
      releaseGate();
    } else {
      window.addEventListener("load", releaseGate, { once: true });
    }
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("load", releaseGate);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pre-autohide fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: exitDuration, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="pre-fade">
            <Image
              src="/logo-white.png"
              alt="Juridico Consultancy & Partners"
              width={220}
              height={80}
              priority
              className="h-auto w-[200px] md:w-[220px]"
            />
          </div>
          <div className="pre-bar mt-7 h-px w-40 bg-gold" />
          <span className="label-sm pre-fade mt-5 text-fog" style={{ animationDelay: "0.12s" }}>
            Consultancy &amp; Partners
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
