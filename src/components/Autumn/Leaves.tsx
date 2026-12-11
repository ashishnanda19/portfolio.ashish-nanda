"use client";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

// Autumn leaves: one SVG sprite of four leaf shapes, a falling-leaves layer and a
// small <Leaf> for static accents. The falling layer is pure CSS
// (transform/opacity only), so it runs on the compositor. There are fewer leaves on
// phones and low-power devices and none with reduced motion.

export type LeafKind = "maple" | "oak" | "birch" | "ginkgo";

const VEIN = {
  stroke: "#3b1a06",
  strokeOpacity: 0.32,
  fill: "none",
  strokeLinecap: "round" as const,
};
const SHADE = { fill: "#000", fillOpacity: 0.13 };

/** Shapes are drawn in a 100×100 box with the stem at the bottom; colour comes from `color`. */
export function LeafSprite() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <symbol id="leaf-maple" viewBox="0 0 100 100">
          <path
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            d="M50 5 54 15 59 13 57 27 63 34 71 24 75 28 91 25 83 37 87 42 71 50 81 58 77 60 82 70 66 64 58 72 51 75 49 75 42 72 34 64 18 70 23 60 19 58 29 50 13 42 17 37 9 25 25 28 29 24 37 34 43 27 41 13 46 15Z"
          />
          <path
            {...SHADE}
            d="M50 5 46 15 41 13 43 27 37 34 29 24 25 28 9 25 17 37 13 42 29 50 19 58 23 60 18 70 34 64 42 72 49 75 50 75Z"
          />
          <path
            {...VEIN}
            strokeWidth="1.6"
            d="M50 74V12M50 56 86 28M50 56 14 28M50 66 79 66M50 66 21 66"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            d="M50 73Q51 86 47 97"
          />
        </symbol>

        <symbol id="leaf-oak" viewBox="0 0 100 100">
          <path
            fill="currentColor"
            d="M50 6Q62 8 60 18Q72 18 68 30Q80 32 72 44Q84 48 72 58Q80 68 64 70Q60 80 52 82L48 82Q40 80 36 70Q20 68 28 58Q16 48 28 44Q20 32 32 30Q28 18 40 18Q38 8 50 6Z"
          />
          <path
            {...SHADE}
            d="M50 6Q38 8 40 18Q28 18 32 30Q20 32 28 44Q16 48 28 58Q20 68 36 70Q40 80 48 82L50 82Z"
          />
          <path
            {...VEIN}
            strokeWidth="1.5"
            d="M50 81V10M50 24 59 18M50 24 41 18M50 38 66 31M50 38 34 31M50 52 70 46M50 52 30 46M50 65 66 61M50 65 34 61"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            d="M50 81Q50 90 46 97"
          />
        </symbol>

        <symbol id="leaf-birch" viewBox="0 0 100 100">
          <path
            fill="currentColor"
            d="M50 4C73 21 80 52 50 86 21 52 27 21 50 4Z"
          />
          <path {...SHADE} d="M50 4C27 21 21 52 50 86Z" />
          <path
            {...VEIN}
            strokeWidth="1.5"
            d="M50 85V10M50 30 62 21M50 30 38 21M50 46 69 35M50 46 31 35M50 62 68 51M50 62 32 51"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            d="M50 85Q51 92 49 98"
          />
        </symbol>

        <symbol id="leaf-ginkgo" viewBox="0 0 100 100">
          <path
            fill="currentColor"
            d="M50 64C31 58 11 41 13 22 27 12 41 14 48 23L50 30 52 23C59 14 73 12 87 22 89 41 69 58 50 64Z"
          />
          <path
            {...SHADE}
            d="M50 64C31 58 11 41 13 22 27 12 41 14 48 23L50 30Z"
          />
          <path
            {...VEIN}
            strokeWidth="1.1"
            d="M50 63 20 25M50 63 28 19M50 63 38 18M50 63 46 25M50 63 54 25M50 63 62 18M50 63 72 19M50 63 80 25"
          />
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            d="M50 63Q51 80 48 96"
          />
        </symbol>
      </defs>
    </svg>
  );
}

export function Leaf({
  kind,
  color,
  size = 16,
  className = "",
  style,
}: {
  kind: LeafKind;
  color: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ color, ...style }}
    >
      <use href={`#leaf-${kind}`} />
    </svg>
  );
}

// Deterministic "random" so server and client markup match.
const rand = (i: number, n: number) => {
  const x = Math.sin((i + 1) * 12.9898 * n + n * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const KINDS: LeafKind[] = ["maple", "birch", "oak", "maple", "ginkgo", "birch"];
const PALETTE: Record<LeafKind, string[]> = {
  maple: ["#c2410c", "#a8321d", "#d9622b", "#b8461f", "#e07b39"],
  oak: ["#9a5b2a", "#b4692c", "#c9842f", "#8a4b22"],
  birch: ["#e7b33f", "#f0c24f", "#dc9a2e", "#e9a93a"],
  ginkgo: ["#f2c443", "#e8b52f", "#f5cf5c"],
};

const LEAVES = Array.from({ length: 22 }, (_, i) => {
  const depth = rand(i, 7); // 0 = far away, 1 = close to the glass
  const kind = KINDS[Math.floor(rand(i, 1) * KINDS.length)];
  const colors = PALETTE[kind];
  const fall = 27 - depth * 11 + rand(i, 3) * 5; // far leaves fall slower
  return {
    kind,
    color: colors[Math.floor(rand(i, 2) * colors.length)],
    left: `${Math.round(rand(i, 4) * 96)}%`,
    size: Math.round(15 + depth * 22),
    opacity: (0.5 + depth * 0.42).toFixed(2),
    fall: `${fall.toFixed(1)}s`,
    delay: `${(-rand(i, 5) * fall).toFixed(1)}s`,
    drift: `${Math.round(-60 + rand(i, 6) * 200)}px`, // a light breeze, mostly to the right
    sway: `${Math.round(24 + rand(i, 8) * 56)}px`,
    swayDur: `${(2.6 + rand(i, 9) * 2.6).toFixed(1)}s`,
    tilt: `${Math.round(14 + rand(i, 10) * 26)}deg`,
    motion: rand(i, 11) > 0.45 ? "tumble" : "flutter",
    spinDur: `${(3 + rand(i, 12) * 5).toFixed(1)}s`,
    ax: (rand(i, 13) * 1.6 - 0.8).toFixed(2),
  };
});

export default function FallingLeaves() {
  // Scrolling sends a soft gust through the leaves: they lift and drift with the
  // scroll, then settle back when it stops. One transform on the whole layer.
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), {
    stiffness: 70,
    damping: 16,
    mass: 0.8,
  });
  const clampv = (n: number, lim: number) => Math.max(-lim, Math.min(lim, n));
  const x = useTransform(v, (n) => (reduce ? 0 : clampv(n * 0.02, 34)));
  const y = useTransform(v, (n) => (reduce ? 0 : clampv(-n * 0.025, 40)));
  const rotate = useTransform(v, (n) => (reduce ? 0 : clampv(n * 0.0012, 2)));

  return (
    <div aria-hidden className="leaves-layer">
      <motion.div className="leaves-wind" style={{ x, y, rotate }}>
        {LEAVES.map((l, i) => (
          <div
            key={i}
            className="leaf"
            data-motion={l.motion}
            style={
              {
                left: l.left,
                width: l.size,
                height: l.size,
                opacity: l.opacity,
                "--fall": l.fall,
                "--delay": l.delay,
                "--drift": l.drift,
              } as React.CSSProperties
            }
          >
            <div
              className="leaf-sway"
              style={
                {
                  "--sway": l.sway,
                  "--sway-dur": l.swayDur,
                  "--tilt": l.tilt,
                } as React.CSSProperties
              }
            >
              <Leaf
                kind={l.kind}
                color={l.color}
                size={l.size}
                className="leaf-spin"
                style={
                  {
                    "--spin-dur": l.spinDur,
                    "--ax": l.ax,
                  } as React.CSSProperties
                }
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
