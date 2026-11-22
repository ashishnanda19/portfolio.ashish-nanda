"use client";
import { motion } from "motion/react";
import { useIntroDone } from "@/hooks/useIntroDone";
import { useMobileView } from "@/hooks/useMobileView";

import DevVsDsa from "./BentoCards/DevVsDsa";
import Socials from "./BentoCards/Socials";
import Vibe from "./BentoCards/Vibe";
import Skills from "./BentoCards/Skills";
import Nasa from "./BentoCards/Nasa";
import AppleMusic from "./BentoCards/AppleMusic";
import Quotes from "./BentoCards/Quotes";
import WorkBento from "./BentoCards/WorkBento";

const BentoGrid: React.FC = () => {
  const isMobile = useMobileView();
  const introDone = useIntroDone();

  return (
    <div className="w-full max-w-5xl mx-auto p-4 ">
      <motion.div
        initial="hidden"
        animate={introDone ? "show" : "hidden"}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
        className={
          isMobile
            ? "grid grid-cols-[1.8fr_1fr] grid-flow-row-dense gap-1.5 auto-rows-[150px]"
            : "grid grid-cols-4 grid-flow-row-dense gap-1.5 auto-rows-[100px] md:auto-rows-[130px]"
        }
      >
        <DevVsDsa
          className={
            isMobile ? " col-span-1 row-span-2" : "col-span-4 row-span-2"
          }
        />

        <Socials
          className={
            isMobile ? " col-span-1 row-span-2 " : "col-span-1 row-span-2"
          }
        />
        <WorkBento
          className={
            isMobile ? " col-span-2 row-span-2" : "col-span-2 row-span-2"
          }
        />
        <Skills
          className={
            isMobile ? "col-span-2 row-span-1" : "col-span-1 row-span-3"
          }
        />
        <Vibe
          className={
            isMobile
              ? "col-span-2 row-span-2 w-full  "
              : "col-span-2 row-span-2 w-full  "
          }
        />
        <AppleMusic
          className={
            isMobile ? "col-span-2 row-span-1" : "col-span-1 row-span-2"
          }
        />
        <Nasa
          className={
            isMobile ? "col-span-2 row-span-2" : "col-span-1 row-span-2"
          }
        />
        <Quotes
          className={
            isMobile ? "col-span-2 row-span-1" : "col-span-3 row-span-1"
          }
        />
      </motion.div>
    </div>
  );
};

export default BentoGrid;
