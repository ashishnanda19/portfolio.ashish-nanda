"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAME = "ASHISH NANDA".split("");
const SNAP = [0.76, 0, 0.24, 1] as const;
const SOFT = [0.22, 1, 0.36, 1] as const;

// Timeline (seconds)
const T_SPLIT = 1.7; //  name splits along the centre line
const T_SIGNAL = 2.0; // page starts its entrance as the halves part
const T_END = 2.9; //    overlay removed

function Title() {
  return (
    <motion.div
      className="will-change-transform"
      initial={{ scale: 1 }}
      animate={{ scale: 1.07 }}
      transition={{ delay: 0.2, duration: T_SPLIT, ease: "linear" }}
    >
      <h1
        className="jap flex flex-wrap justify-center text-[clamp(2.2rem,9vw,6.5rem)] leading-none text-white"
        style={{ textShadow: "0 0 40px rgba(255,255,255,0.18)" }}
      >
        {NAME.map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden px-[0.04em] py-[0.12em]">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: "115%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.25 + i * 0.045, duration: 0.8, ease: SOFT }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          </span>
        ))}
      </h1>
    </motion.div>
  );
}

/** Name is on screen from the first moment, then splits along the centre
 *  line and the halves slide apart to reveal the site. Once per session;
 *  click to skip. Transform-only, so it is smooth on any device. */
export default function Intro() {
  const [open, setOpen] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const signalled = useRef(false);

  const signal = useCallback(() => {
    if (signalled.current) return;
    signalled.current = true;
    document.documentElement.dataset.intro = "done";
    window.dispatchEvent(new Event("intro-done"));
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
  }, []);

  const finish = useCallback(() => {
    timers.current.forEach(clearTimeout);
    document.documentElement.style.overflow = "";
    signal();
    setOpen(false);
  }, [signal]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      finish();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    // Keyboard users can skip, same as clicking.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        window.removeEventListener("keydown", onKey);
        finish();
      }
    };
    window.addEventListener("keydown", onKey);
    timers.current = [
      setTimeout(signal, T_SIGNAL * 1000),
      setTimeout(finish, T_END * 1000),
    ];
    return () => {
      window.removeEventListener("keydown", onKey);
      timers.current.forEach(clearTimeout);
      document.documentElement.style.overflow = "";
    };
  }, [finish, signal]);

  const half = (pos: "top" | "bottom") => (
    <motion.div
      className="absolute inset-0 flex items-center justify-center px-4 will-change-transform"
      style={{
        background: "radial-gradient(ellipse at center, #0b1018 0%, #05070b 70%)",
        clipPath: pos === "top" ? "inset(0 0 50% 0)" : "inset(50% 0 0 0)",
      }}
      initial={{ y: 0 }}
      animate={{ y: pos === "top" ? "-100%" : "100%" }}
      transition={{ delay: T_SPLIT, duration: 1.0, ease: SNAP }}
    >
      <Title />
    </motion.div>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[300] cursor-pointer select-none overflow-hidden"
          onClick={finish}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {half("top")}
          {half("bottom")}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
