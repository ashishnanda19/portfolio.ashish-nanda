import { type LeafKind } from "@/components/Autumn/Leaves";

// Cinematic autumn backdrop: a golden-hour light wash, two leafy branches
// reaching in from the corners (kept off the text column), a few drifting
// motes/embers, a vignette and static film grain. Nothing here animates except
// the motes (transform/opacity only), so it stays smooth.
const rand = (i: number, n: number) => {
  const x = Math.sin((i + 1) * 12.9898 * n) * 43758.5453;
  return x - Math.floor(x);
};

const MOTES = Array.from({ length: 14 }, (_, i) => ({
  left: `${Math.round(rand(i, 1) * 100)}%`,
  size: 1 + Math.round(rand(i, 2)),
  dur: 40 + Math.round(rand(i, 3) * 30),
  delay: -Math.round(rand(i, 4) * 60),
  dx: `${Math.round((rand(i, 5) - 0.5) * 80)}px`,
}));

// Leaves hanging off the branch: [x, y] is where the stem meets the twig.
const BOUGH: { at: [number, number]; size: number; rot: number; kind: LeafKind; color: string }[] = [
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

function Bough({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 420 320" fill="none">
      <g stroke="#6b3f1f" strokeLinecap="round">
        <path strokeWidth="4" d="M440-12C380 30 320 50 260 92 215 124 180 170 150 236" />
        <path strokeWidth="2.2" d="M318 58C300 32 280 16 250 8M226 118C200 112 176 116 150 132M196 160C210 190 214 214 210 246M352 40 360 22" />
      </g>
      {BOUGH.map(({ at: [x, y], size, rot, kind, color }, i) => (
        <g key={i} transform={`rotate(${rot} ${x} ${y})`} style={{ color }}>
          <use href={`#leaf-${kind}`} x={x - size / 2} y={y - size * 0.97} width={size} height={size} />
        </g>
      ))}
    </svg>
  );
}

export default function Backdrop() {
  return (
    <div aria-hidden className="backdrop-layer">
      <div className="autumn-wash" />
      <Bough className="autumn-bough autumn-bough--top" />
      <Bough className="autumn-bough autumn-bough--bottom" />
      {MOTES.map((m, i) => (
        <span
          key={`m${i}`}
          className="mote"
          style={
            {
              left: m.left,
              width: m.size,
              height: m.size,
              animationDuration: `${m.dur}s`,
              animationDelay: `${m.delay}s`,
              "--dx": m.dx,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="backdrop-vignette" />
      <div className="backdrop-grain" />
    </div>
  );
}
