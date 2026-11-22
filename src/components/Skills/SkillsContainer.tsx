import React from "react";
import { motion } from "motion/react";
const SkillsContainer = ({
  icon,
  name,
  index = 0,
}: {
  icon?: React.ReactNode;
  name?: string;
  index?: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.45, delay: (index % 14) * 0.035, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06, y: -2, transition: { type: "spring", stiffness: 400, damping: 18 } }}
      className="skillsDoubleBorder hover:cursor-pointer"
    >
      <div className="flex justify-center smalll items-center gap-2 rounded-md px-2 text-base py-1 shadow-none">
        <span className="flex items-center justify-center">{icon}</span>
        <span className="flex items-center justify-center pr-0.5">{name}</span>
      </div>
    </motion.div>
  );
};

export default SkillsContainer;
