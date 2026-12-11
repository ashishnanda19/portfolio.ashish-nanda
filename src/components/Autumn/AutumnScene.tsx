"use client";
import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import type { LeafKind } from "./Leaves";
import { fxAllowed, releaseLeaves } from "./autumnFx";

// The living part of the autumn backdrop:
// - a golden-hour light wash that deepens toward dusk as you scroll down;
// - two leafy branches in the corners that breathe in a light breeze, swing a
//   little with scroll speed and drift with scroll position;
// - their leaves rustle when the cursor passes close, and a click on a branch
//   knocks a couple loose: they flutter down in front of the page and regrow.
// Everything is transform/opacity, behind the content, and off with reduced motion.

type BoughLeaf = { at: [number, number]; size: number; rot: number; kind: LeafKind; color: string };

const BOUGH: BoughLeaf[] = [
  { at: [250, 8], size: 64, rot: -70, kind: "maple", color: "#c2410c" },
  { at: [292, 32], size: 40, rot: 200, kind: "birch", color: "#e7b33f" },
  { at: [352, 40], size: 46, rot: 150, kind: "ginkgo", color: "#f2c443" },
  { at: [150, 132], size: 58, rot: -100, kind: "oak", color: "#b4692c" },
  { at: [176, 118], size: 44, rot: 160, kind: "maple", color: "#d9622b" },
  { at: [232, 104], size: 38, rot: 20, kind: "birch", color: "#dc9a2e" },
  { at: [210, 246], size: 70, rot: 185, kind: "maple", color: "#a8321d" },
  { at: [205, 212], size: 44, rot: 140, kind: "oak", color: "#9a5b2a" },
  { at: [150, 236], size: 50, rot: 210, kind: "birch", color: "#e9a93a" },
];

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

function BoughSvg() {
  return (
    <svg viewBox="0 0 420 320" fill="none" overflow="visible">
      <g stroke="#6b3f1f" strokeLinecap="round">
        <path strokeWidth="4" d="M440-12C380 30 320 50 260 92 215 124 180 170 150 236" />
        <path strokeWidth="2.2" d="M318 58C300 32 280 16 250 8M226 118C200 112 176 116 150 132M196 160C210 190 214 214 210 246M352 40 360 22" />
      </g>
      {BOUGH.map(({ at: [x, y], size, rot, kind, color }, i) => {
        const origin = `${x}px ${y}px`;
        return (
          <g
            key={i}
            className="bough-leaf-slot"
            data-leaf={i}
            style={{ transformOrigin: origin }}
          >
            <g
              className="bough-leaf"
              style={
                {
                  transformOrigin: origin,
                  "--d": `${(2.6 + (i % 4) * 0.55).toFixed(2)}s`,
                  "--delay": `${(-i * 0.7).toFixed(1)}s`,
                } as React.CSSProperties
              }
            >
              <g transform={`rotate(${rot} ${x} ${y})`} style={{ color }}>
                <use href={`#leaf-${kind}`} x={x - size / 2} y={y - size * 0.97} width={size} height={size} />
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

function Bough({
  side,
  rotate,
  y,
  boughRef,
}: {
  side: "top" | "bottom";
  rotate: MotionValue<number>;
  y: MotionValue<number>;
  boughRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <motion.div
      ref={boughRef}
      className={`autumn-bough autumn-bough--${side}`}
      style={{ rotate, y }}
    >
      <div className="bough-breeze">
        <BoughSvg />
      </div>
    </motion.div>
  );
}

export default function AutumnScene() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 110, damping: 18, mass: 0.6 });

  // Scroll speed swings the branches; scroll position drifts them (parallax).
  const swingTop = useTransform(velocity, (v) => (reduce ? 0 : clamp(v / 700, -5, 5)));
  const swingBottom = useTransform(velocity, (v) => (reduce ? 0 : clamp(-v / 800, -4, 4)));
  const driftTop = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -36]);
  const driftBottom = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -12]);
  // The light warms from golden hour toward dusk as you read down the page.
  const dusk = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fxAllowed()) return;
    const boughs = [topRef, bottomRef];
    const rustleTimers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
    let frame = 0;
    let px = -1;
    let py = -1;

    const near = (el: HTMLElement, x: number, y: number, pad: number) => {
      const b = el.getBoundingClientRect();
      // Only the outer half of the box holds leaves; keep the hit area tight to them.
      return x > b.left - pad && x < b.right + pad && y > b.top - pad && y < b.bottom + pad;
    };

    const rustle = (el: HTMLElement) => {
      el.dataset.rustle = "true";
      clearTimeout(rustleTimers.get(el));
      rustleTimers.set(
        el,
        setTimeout(() => {
          el.dataset.rustle = "false";
        }, 900),
      );
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        for (const ref of boughs) if (ref.current && near(ref.current, px, py, 24)) rustle(ref.current);
      });
    };

    // A click on a branch knocks a couple of leaves loose; they regrow later.
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (t?.closest("a, button, input, textarea, select, label, [role='button']")) return;
      for (const ref of boughs) {
        const el = ref.current;
        if (!el || !near(el, e.clientX, e.clientY, 0)) continue;
        // Only a click right on (or next to) a leaf counts, not anywhere in the box.
        const slots = [...el.querySelectorAll<SVGGElement>(".bough-leaf-slot:not([data-gone='true'])")]
          .filter((s) => dist(s, e) < Math.max(36, s.getBoundingClientRect().width * 0.7))
          .sort((a, b) => dist(a, e) - dist(b, e));
        if (!slots.length) continue;
        const picked = slots.slice(0, 2);
        const specs = picked.map((s) => {
          const leaf = BOUGH[Number(s.dataset.leaf)];
          const box = s.getBoundingClientRect();
          s.dataset.gone = "true";
          setTimeout(() => {
            s.dataset.gone = "false";
          }, 7000 + Math.random() * 3000);
          return { leaf, x: box.left + box.width / 2, y: box.top + box.height / 2, size: box.width };
        });
        for (const s of specs) {
          releaseLeaves({
            x: s.x,
            y: s.y,
            mode: "drop",
            leaves: [{ kind: s.leaf.kind, color: s.leaf.color, size: clamp(Math.round(s.size * 0.8), 16, 34) }],
          });
        }
        rustle(el);
        (e as MouseEvent & { autumnHandled?: boolean }).autumnHandled = true;
        return;
      }
    };
    const dist = (s: Element, e: MouseEvent) => {
      const b = s.getBoundingClientRect();
      return Math.hypot(b.left + b.width / 2 - e.clientX, b.top + b.height / 2 - e.clientY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    // Capture phase, so it runs before the empty-space burst and can claim the click.
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick, true);
      cancelAnimationFrame(frame);
      rustleTimers.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <>
      <div className="autumn-wash" />
      <motion.div className="autumn-wash autumn-wash--dusk" style={{ opacity: dusk }} />
      <Bough side="top" rotate={swingTop} y={driftTop} boughRef={topRef} />
      <Bough side="bottom" rotate={swingBottom} y={driftBottom} boughRef={bottomRef} />
    </>
  );
}
