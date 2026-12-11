"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Leaf } from "@/components/Autumn/Leaves";
import { releaseLeaves } from "@/components/Autumn/autumnFx";

/** Film "chapter card": oversized outlined numeral drifting behind the title,
 *  letters masked up on scroll-in, and a line drawing across. */
export default function SectionHeading({
  href,
  children,
  index,
}: {
  href: string;
  children: string;
  index?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const numX = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <motion.div
      ref={ref}
      className="relative mb-6 pt-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {index && (
        <motion.span
          aria-hidden
          className="chapter-numeral jap"
          style={{ x: numX }}
        >
          {index}
        </motion.span>
      )}
      <div className="relative">
        <motion.p
          className="smalll mb-1 text-[10px] uppercase tracking-[0.4em] text-red-600"
          variants={{
            hidden: { opacity: 0, x: -12 },
            show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
          }}
        >
          Chapter {index}
        </motion.p>
        <div className="flex items-center gap-4">
          <Link href={href} className="group relative block">
            <span className="sr-only">{children}</span>
            <span aria-hidden className="jap flex text-5xl">
              {children.split("").map((ch, i) => (
                <span key={i} className="inline-block overflow-hidden py-[0.12em]">
                  <motion.span
                    className="inline-block transition-colors duration-300 group-hover:text-red-500"
                    variants={{
                      hidden: { y: "115%" },
                      show: {
                        y: 0,
                        transition: {
                          delay: 0.1 + i * 0.06,
                          duration: 0.75,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </span>
          </Link>
          <motion.div
            className="section-title-line origin-left"
            variants={{
              hidden: { scaleX: 0 },
              show: {
                scaleX: 1,
                transition: { delay: 0.4, duration: 1, ease: [0.76, 0, 0.24, 1] },
              },
            }}
          />
          {/* A leaf drifts down and settles at the end of the line. */}
          <motion.span
            aria-hidden
            className="-ml-3 inline-block shrink-0"
            variants={{
              hidden: { opacity: 0, y: -26, x: -10, rotate: -70 },
              show: {
                opacity: 1,
                y: 0,
                x: 0,
                rotate: 18,
                transition: { delay: 1.1, duration: 1.4, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {/* Wiggles on hover; a press shakes a few more leaves loose. */}
            <span
              className="leaf-toy"
              onClick={(e) => {
                const b = e.currentTarget.getBoundingClientRect();
                releaseLeaves({ x: b.left + b.width / 2, y: b.top + b.height / 2, mode: "burst", count: 4 });
              }}
            >
              <Leaf kind={index === "02" ? "ginkgo" : "maple"} color={index === "02" ? "#e8b52f" : "#c2410c"} size={20} />
            </span>
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
