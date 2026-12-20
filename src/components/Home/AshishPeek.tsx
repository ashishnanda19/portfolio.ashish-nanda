"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import IntroductionImage from "../../../public/images/IntroductionImage.jpeg";

/** The word "Ashish" in the bio. A larger portrait pops out only while the
 *  pointer is over the word and vanishes the instant it leaves (touch: while pressed). */
export default function AshishPeek() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  return (
    <span
      data-peek
      className="relative inline-block cursor-pointer font-bold text-[#d99a1e] dark:text-[#f2c443]"
      onPointerEnter={() => setShow(true)}
      onPointerLeave={() => setShow(false)}
      onPointerCancel={() => setShow(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && setShow(false)}
    >
      Ashish
      <AnimatePresence>
        {show && (
          <motion.span
            aria-hidden
            data-peek-photo
            className="pointer-events-none absolute left-full top-1/2 z-20 ml-4 block h-[132px] w-[132px] -translate-y-1/2 overflow-hidden rounded-2xl border-4 border-background bg-card shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:h-[156px] sm:w-[156px]"
            style={{ transformOrigin: "0% 50%" }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, rotate: -8, x: -10 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 3, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.06 } }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          >
            <Image
              src={IntroductionImage}
              alt=""
              width={156}
              height={156}
              quality={95}
              className="h-full w-full object-cover"
            />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
