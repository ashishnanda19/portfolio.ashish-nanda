"use client";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const WORDS = [
  "Backend",
  "Distributed Systems",
  "AI Infrastructure",
  "Open Source",
  "Shipping Fast",
  "Breaking Things",
];

/** The word strip leans into the scroll: skew follows scroll velocity,
 *  springs back to upright at rest. Transform only. */
export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 40 });
  // Same style on server and client; reduced motion just keeps it upright.
  const skewX = useTransform(velocity, (v) =>
    reduce ? 0 : Math.max(-7, Math.min(7, (-v / 2500) * 7)),
  );

  return (
    <div className="marquee w-full" aria-hidden>
      <motion.div className="marquee-lean" style={{ skewX }}>
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="marquee-row">
              {row.map((w, i) => (
                <span key={i} className="marquee-item">
                  {w}
                  <span className="marquee-dot">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
