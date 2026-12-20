const WORDS = [
  "Backend",
  "Distributed Systems",
  "AI Infrastructure",
  "Open Source",
  "Shipping Fast",
  "Breaking Things",
];

/** Plain CSS word strip: one transform animation, no scroll listeners. */
export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="marquee w-full" aria-hidden>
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
    </div>
  );
}
