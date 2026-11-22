"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ROLES = [
  "Backend engineer",
  "Distributed systems nerd",
  "AI infra builder",
  "Founder @ Kredo",
  "Open source contributor",
];

export default function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % ROLES.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-2 smalll text-sm">
      <span className="text-muted-foreground">▸</span>
      <div className="relative h-5 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={i}
            className="block shimmer-text"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {ROLES[i]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
