"use client";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { Leaf, type LeafKind } from "./Leaves";
import { releaseLeaves } from "./autumnFx";

/** A small decorative leaf that drifts down and lands when it scrolls into view,
 *  wiggles on hover, and hops (shaking a few friends loose) when pressed. */
export default function LeafToy({
  kind,
  color,
  size,
  rest = 0,
  delay = 0,
  className = "",
}: {
  kind: LeafKind;
  color: string;
  size: number;
  /** Angle the leaf comes to rest at. */
  rest?: number;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const hop = useAnimationControls();

  const onPress = (e: React.MouseEvent) => {
    (e.nativeEvent as MouseEvent & { autumnHandled?: boolean }).autumnHandled = true;
    if (reduce) return;
    const b = e.currentTarget.getBoundingClientRect();
    releaseLeaves({ x: b.left + b.width / 2, y: b.top + b.height / 2, mode: "burst", count: 4 });
    hop.start({
      y: [0, -16, 0, -5, 0],
      rotate: [0, 40, -10, 6, 0],
      transition: { duration: 0.8, ease: "easeOut" },
    });
  };

  return (
    <motion.span
      aria-hidden
      className={`inline-block ${className}`}
      initial={reduce ? false : { opacity: 0, y: -34, x: -8, rotate: rest - 80 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: rest }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ delay, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span animate={hop} className="leaf-toy" onClick={onPress}>
        <Leaf kind={kind} color={color} size={size} />
      </motion.span>
    </motion.span>
  );
}
