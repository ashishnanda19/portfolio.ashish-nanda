"use client";
import { motion, useReducedMotion } from "motion/react";
import { useIntroDone } from "@/hooks/useIntroDone";

const INK = [0.65, 0, 0.35, 1] as const;

/** The hero signature: the name is written on left to right like ink,
 *  then a hand-drawn red stroke is drawn under it. Plays once, when the
 *  title sequence hands over. Clip-path + SVG stroke only. */
export default function InkName({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const done = useIntroDone();
  const reduce = useReducedMotion();

  return (
    <span className="relative inline-block">
      <motion.h1
        className={className}
        initial={{ clipPath: "inset(-10% 100% -10% 0)" }}
        animate={done ? { clipPath: "inset(-10% 0% -10% 0)" } : undefined}
        transition={reduce ? { duration: 0 } : { duration: 0.9, delay: 0.35, ease: INK }}
      >
        {name}
      </motion.h1>
      <svg
        aria-hidden
        viewBox="0 0 120 12"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full"
      >
        <motion.path
          d="M2 8 C 22 3, 46 3, 66 6 S 104 10, 118 4"
          stroke="#ff0000"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={done ? { pathLength: 1, opacity: 0.9 } : undefined}
          transition={reduce ? { duration: 0 } : { duration: 0.6, delay: 1.1, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}
