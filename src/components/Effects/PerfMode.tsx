"use client";
import { useEffect } from "react";

/** Flags weak / data-saving devices so decorative effects can be switched off in CSS. */
export default function PerfMode() {
  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    const low =
      (nav.hardwareConcurrency && nav.hardwareConcurrency <= 4) ||
      (nav.deviceMemory && nav.deviceMemory <= 4) ||
      nav.connection?.saveData === true;
    if (low) document.documentElement.dataset.perf = "low";
  }, []);
  return null;
}
