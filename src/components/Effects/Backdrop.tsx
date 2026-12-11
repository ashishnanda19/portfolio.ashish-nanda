import AutumnScene from "@/components/Autumn/AutumnScene";

// Cinematic autumn backdrop: the living scene (light wash that deepens to dusk
// on scroll, interactive branches in the corners), a few drifting motes, a
// vignette and static film grain. Transform/opacity only, so it stays smooth.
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

export default function Backdrop() {
  return (
    <div aria-hidden className="backdrop-layer">
      <AutumnScene />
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
