"use client";

import { useEffect, useRef, useState } from "react";
import BentoCard from "./BentoCard";

interface AppleMusicProps {
  className?: string;
}

// Width Apple's embed is designed for; it is rendered at this width and
// scaled to the tile so the layout is never cropped or zoomed in.
const EMBED_WIDTH = 352;

const AppleMusic: React.FC<AppleMusicProps> = ({ className }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ scale: number; height: number } | null>(
    null,
  );

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      const scale = width / EMBED_WIDTH;
      setSize({ scale, height: height / scale });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <BentoCard noBorder className={`${className} !p-0 overflow-hidden`}>
      <div ref={boxRef} className="absolute inset-0 overflow-hidden">
        {size && (
          <iframe
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: EMBED_WIDTH,
              height: size.height,
              transform: `scale(${size.scale})`,
              transformOrigin: "top left",
              border: "none",
              borderRadius: "20px",
              colorScheme: "normal",
              background: "transparent",
            }}
            src="https://embed.music.apple.com/in/playlist/dikhe-na-koi-disha/pl.u-DdANrpPs0Pa4gJA"
            title="Apple Music playlist"
            allow="autoplay *; encrypted-media *; clipboard-write"
            sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
            loading="lazy"
            allowFullScreen
          />
        )}
      </div>
    </BentoCard>
  );
};

export default AppleMusic;
