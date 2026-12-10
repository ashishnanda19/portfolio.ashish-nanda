"use client";
import React from "react";
import { motion } from "motion/react";

export const DrawCircleText = ({ text }: { text: string }) => {
  return (
    <span className="relative smalll mx-2.5">
      {text}
      <svg
        aria-hidden
        viewBox="-4 -3 304 80"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute -inset-x-2.5 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+1.25rem)] overflow-visible"
      >
        <motion.path
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            ease: "easeInOut",
          }}
          d="M142.293 1C106.854 6.8908 6.08202 7.17705 1.23654 43.3756C-2.10604 68.3466 29.5633 73.2652 122.688 71.7518C215.814 70.2384 316.298 70.689 275.761 38.0785C230.14 1.37835 97.0503 24.4575 52.9384 1"
          stroke="#d40000"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
};
