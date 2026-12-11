"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Leaf } from "./Leaves";
import { RANDOM_LEAVES, isLowPower, onLeafRelease, releaseLeaves, type LeafSpec } from "./autumnFx";

// Short-lived leaves released by interactions: they pop or let go, flutter down
// a few hundred pixels, and fade. Capped so a burst of clicks never piles up.

type Flying = LeafSpec & {
  id: number;
  x: number;
  y: number;
  dur: number;
  path: { x: number[]; y: number[]; rotate: number[] };
  flutter: string;
};

const MAX = 28;

// Clicking these should never shower leaves: it's content, or it does something.
const CONTENT =
  'a, button, input, textarea, select, label, summary, iframe, img, video, p, li, span, code, pre, h1, h2, h3, h4, h5, h6, nav, footer, [role="button"], [data-music-toggle], .BentoCard, .skillsDoubleBorder';

let nextId = 1;
const r = (a: number, b: number) => a + Math.random() * (b - a);

function flight(spec: LeafSpec, x: number, y: number, mode: "burst" | "drop"): Flying {
  const dir = Math.random() < 0.5 ? -1 : 1;
  const pop = mode === "burst" ? r(-70, -25) : r(-6, 4);
  const spread = mode === "burst" ? r(25, 85) * dir : r(-20, 20);
  const fall = mode === "burst" ? r(220, 380) : r(420, 640);
  const sway = r(18, 42);
  const spin = r(120, 320) * (Math.random() < 0.5 ? -1 : 1);
  return {
    ...spec,
    id: nextId++,
    x,
    y,
    dur: mode === "burst" ? r(2.8, 4) : r(4.5, 6),
    path: {
      x: [0, spread, spread + sway, spread - sway * 0.8, spread + sway * 0.5],
      y: [0, pop, pop + fall * 0.35, pop + fall * 0.7, pop + fall],
      rotate: [0, spin * 0.3, spin * 0.55, spin * 0.8, spin],
    },
    flutter: `${r(0.9, 1.6).toFixed(2)}s`,
  };
}

export default function LeafBursts() {
  const [leaves, setLeaves] = useState<Flying[]>([]);
  const lastBurst = useRef(0);

  useEffect(() => {
    const off = onLeafRelease(({ x, y, mode, count, leaves: specs }) => {
      const n = Math.min(count ?? specs?.length ?? 5, isLowPower() ? 3 : 7);
      const made = Array.from({ length: n }, (_, i) => {
        const spec = specs?.[i] ?? RANDOM_LEAVES[Math.floor(Math.random() * RANDOM_LEAVES.length)];
        return flight(spec, x, y, mode);
      });
      setLeaves((cur) => [...cur, ...made].slice(-MAX));
    });

    // A click or tap on empty space releases a small puff of leaves.
    const onClick = (e: MouseEvent) => {
      if ((e as MouseEvent & { autumnHandled?: boolean }).autumnHandled) return;
      const t = e.target as Element | null;
      if (!t || t.closest(CONTENT)) return;
      if (window.getSelection()?.toString()) return;
      const now = performance.now();
      if (now - lastBurst.current < 350) return;
      lastBurst.current = now;
      releaseLeaves({ x: e.clientX, y: e.clientY, mode: "burst", count: 5 });
    };
    window.addEventListener("click", onClick);
    return () => {
      off();
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div aria-hidden className="leaf-bursts">
      {leaves.map((l) => (
        <motion.div
          key={l.id}
          className="burst-leaf"
          style={{ left: l.x, top: l.y }}
          initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.6 }}
          animate={{
            x: l.path.x,
            y: l.path.y,
            rotate: l.path.rotate,
            opacity: [0, 1, 1, 0.9, 0],
            scale: [0.6, 1, 1, 1, 0.9],
          }}
          transition={{ duration: l.dur, ease: "easeInOut", times: [0, 0.14, 0.45, 0.75, 1] }}
          onAnimationComplete={() => setLeaves((cur) => cur.filter((c) => c.id !== l.id))}
        >
          <Leaf
            kind={l.kind}
            color={l.color}
            size={l.size}
            className="burst-leaf-flutter"
            style={{ "--flutter": l.flutter } as React.CSSProperties}
          />
        </motion.div>
      ))}
    </div>
  );
}
