"use client";
import type { LeafKind } from "./Leaves";

// Tiny event channel: anything (a branch, a footer leaf, a click on empty space)
// can ask the LeafBursts layer to release a few leaves at a screen position.

export type LeafSpec = { kind: LeafKind; color: string; size: number };
export type LeafRelease = {
  x: number;
  y: number;
  /** "burst": pop up and scatter, then flutter down. "drop": let go and flutter down. */
  mode: "burst" | "drop";
  count?: number;
  leaves?: LeafSpec[];
};

const subs = new Set<(r: LeafRelease) => void>();

export function onLeafRelease(fn: (r: LeafRelease) => void) {
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}

export function releaseLeaves(r: LeafRelease) {
  if (!fxAllowed()) return;
  subs.forEach((fn) => fn(r));
}

/** Decorative motion is skipped for reduced-motion visitors. */
export function fxAllowed() {
  return (
    typeof window !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export const isLowPower = () =>
  typeof document !== "undefined" && document.documentElement.dataset.perf === "low";

export const RANDOM_LEAVES: LeafSpec[] = [
  { kind: "maple", color: "#c2410c", size: 20 },
  { kind: "maple", color: "#d9622b", size: 18 },
  { kind: "birch", color: "#e7b33f", size: 16 },
  { kind: "ginkgo", color: "#f2c443", size: 17 },
  { kind: "oak", color: "#b4692c", size: 18 },
  { kind: "maple", color: "#a8321d", size: 16 },
  { kind: "birch", color: "#dc9a2e", size: 15 },
];
