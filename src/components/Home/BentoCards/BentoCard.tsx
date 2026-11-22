"use client";
import { motion } from "motion/react";

interface BentoCardProps {
  children?: React.ReactNode;
  className?: string;
  noBorder?: boolean;
}

/** Child of a staggered parent (see BentoGrid) via shared variant names;
 *  standalone it simply renders visible. */
export const bentoItemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const BentoCard: React.FC<BentoCardProps> = ({
  children,
  className = "",
  noBorder,
}) => {
  return (
    <motion.div
      variants={bentoItemVariants}
      whileHover={noBorder ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`BentoCard${
        noBorder ? " BentoCard--noBorder" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default BentoCard;
