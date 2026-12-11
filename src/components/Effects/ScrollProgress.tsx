"use client";
import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[120] h-[2px] origin-left"
      style={{
        scaleX,
        // Autumn canopy: maple red into ember orange into gold.
        background: "linear-gradient(90deg, #a8321d, #d9622b 55%, #e7b33f)",
      }}
    />
  );
}
