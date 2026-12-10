"use client";
import { motion, stagger, useAnimate } from "motion/react";
import { useIntroDone } from "@/hooks/useIntroDone";
import { useThemeMode } from "@/hooks/useThemeMode";
import Image from "next/image";
import IntroductionImage from "../../../public/images/IntroductionImage.jpeg";
import { useEffect, useState, type ReactNode } from "react";
import RoleRotator from "./RoleRotator";
import InkName from "./InkName";
import ResumeButton from "./ResumeButton";
import { DrawCircleText } from "../Miscellaneous/DrawCircleText";

export default function Introduction({ name }: { name: string }) {
  const theme = useThemeMode();
  const introDone = useIntroDone();
  const [showGlow, setShowGlow] = useState(false);

  // A segment is plain text, a bold lead-in ({ b }), or a ready-made node.
  type Segment = string | { b: string } | ReactNode;
  const introduction: { list?: boolean; segs: Segment[] }[] = [
    {
      segs: [
        "I",
        "build",
        "things",
        "that",
        <DrawCircleText key="ship" text="ship." />,
      ],
    },
    {
      segs: [
        "I'm a backend and full-stack developer who likes taking an idea all the way to something real people use. I work on event-driven systems, real-time apps and LLM products, and I don't count something as done until it runs in production.",
      ],
    },
    { segs: ["What I've been building:"] },
    {
      list: true,
      segs: [
        { b: "Diffloom:" },
        "a macOS app for anyone running multiple Claude Code or Codex sessions. It groups related changes across agents, explains why they belong together, and flags risks like leaked secrets, weakened tests and overlapping edits before you review. You can approve, revert a single hunk or send it back to the agent.",
      ],
    },
    {
      list: true,
      segs: [
        { b: "VidFlow:" },
        "a distributed video transcoding platform that turns one upload into 360p to 1080p outputs. Its GPU path cut transcode time from 27s to 14s. 100+ GitHub stars and 250+ users.",
      ],
    },
    {
      list: true,
      segs: [
        { b: "OpenSRE:" },
        "a merged open-source contribution where I fixed a resource leak across every storage provider, so connections now close cleanly after each sync.",
      ],
    },
    {
      list: true,
      segs: [
        { b: "IIT BHU:" },
        "as a research intern, I built an optimization model for MSME supply chains that cut cost by 5.1% and emissions by 33%.",
      ],
    },
    {
      list: true,
      segs: [
        { b: "SafeTrail:" },
        "a real-time emergency response platform with live location under 200ms, nearby services found in under 50ms, and voice-triggered SOS.",
      ],
    },
    {
      list: true,
      segs: [
        { b: "HyperRAG-X:" },
        "a hybrid RAG platform where four agents work together, and a separate agent flags contradictions across documents.",
      ],
    },
    {
      segs: [
        "I've also been a National Semifinalist at Flipkart GRiD 7.0 and solved 1000+ DSA problems across different platforms. Different projects, same habit: pick a real problem, build it end to end, and keep going until it works for someone other than me.",
      ],
    },
  ];
  const [scope, animate] = useAnimate();
  function introAnimation() {
    animate(
      "span",
      { opacity: 1, y: 0 },
      { duration: 0.3, ease: "easeInOut", delay: stagger(0.02) },
    );
  }

  useEffect(() => {
    if (introDone) introAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [introDone]);

  useEffect(() => {
    if (theme === "dark") {
      setShowGlow(true);
      const timeout = setTimeout(() => setShowGlow(false), 600);
      return () => clearTimeout(timeout);
    }
  }, [theme]);
  return (
    <motion.div
      className="w-full px-10 flex flex-col space-y-5"
      initial={{ opacity: 0, scale: 1.05, y: 20 }}
      animate={introDone ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Introduction */}
      <motion.div className="flex items-center justify-between pt-2 max-[425px]:flex-col max-[425px]:items-center max-[425px]:gap-4">
        {/* Left: Heading and Name/Handle */}
        <div className="flex flex-col gap-1 max-[425px]:order-2 w-full max-[425px]:items-center">
          <motion.h1 className="text-sm smalll mb-1">
            Hey It&apos;s me
          </motion.h1>
          <div className="flex items-center gap-3 max-[425px]:justify-center max-[425px]:w-full">
            <InkName
              name={name}
              className={`jap text-4xl ${theme === "dark" ? "demon-red" : ""}`}
            />
            <div className="flex items-center">
              <motion.h1 className="text jap text-3xl mr-1">/</motion.h1>
              <motion.h1 className="text smalll text-sm mt-3">
                @ashish
                <span className={` ${theme === "dark" ? "demon-red" : ""}`}>
                  19n
                </span>
              </motion.h1>
            </div>
          </div>
          <RoleRotator />
          <div className="flex items-center gap-2 mt-1">
            <ResumeButton />
            <motion.a
              href="https://x.com/ashish19n"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.12 } }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <motion.span
                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-[10px] smalll px-2 py-0.5 rounded-md whitespace-nowrap pointer-events-none"
                variants={{
                  hover: { opacity: 1, y: 0 },
                }}
                initial={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                X
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-[3px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black dark:border-t-white" />
              </motion.span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 50 50"
                className="rounded-[4px]"
              >
                <rect width="50" height="50" rx="9" fill="#000" stroke="#3f3f46" strokeWidth="1.5" />
                <path fill="#fff" transform="translate(9 9) scale(0.64)" d="M 5.9199219 6 L 20.582031 27.375 L 6.2304688 44 L 9.4101562 44 L 21.986328 29.421875 L 31.986328 44 L 44 44 L 28.681641 21.669922 L 42.199219 6 L 39.029297 6 L 27.275391 19.617188 L 17.933594 6 L 5.9199219 6 z M 9.7167969 8 L 16.880859 8 L 40.203125 42 L 33.039062 42 L 9.7167969 8 z" />
              </svg>
            </motion.a>
            <motion.a
              href="https://github.com/ashishnanda19"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.12 } }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <motion.span
                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-[10px] smalll px-2 py-0.5 rounded-md whitespace-nowrap pointer-events-none"
                variants={{
                  hover: { opacity: 1, y: 0 },
                }}
                initial={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                Github
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-[3px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black dark:border-t-white" />
              </motion.span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 98 96"
                className="fill-current"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
                />
              </svg>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/ashishnanda19/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.12 } }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <motion.span
                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-[10px] smalll px-2 py-0.5 rounded-md whitespace-nowrap pointer-events-none"
                variants={{
                  hover: { opacity: 1, y: 0 },
                }}
                initial={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                LinkedIn
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-[3px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black dark:border-t-white" />
              </motion.span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                className="rounded-[4px]"
              >
                <rect width="24" height="24" rx="3.5" fill="#0A66C2" />
                <circle cx="6.9" cy="6.5" r="1.9" fill="#fff" />
                <rect x="5.2" y="9.6" width="3.4" height="9.2" fill="#fff" />
                <path fill="#fff" d="M10.6 9.6h3.2v1.3c.5-.9 1.6-1.5 3-1.5 2.8 0 3.4 1.8 3.4 4.2v5h-3.4v-4.4c0-1-.1-2-1.3-2s-1.5.9-1.5 2v4.4h-3.4z" />
              </svg>
            </motion.a>
            <motion.a
              href="https://www.kredopay.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.12 } }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <motion.span
                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-[10px] smalll px-2 py-0.5 rounded-md whitespace-nowrap pointer-events-none"
                variants={{
                  hover: { opacity: 1, y: 0 },
                }}
                initial={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                Kredo
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-[3px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black dark:border-t-white" />
              </motion.span>
              <Image
                src="/images/logos/kredo.png"
                alt="Kredo"
                width={16}
                height={16}
                className="w-4 h-4 rounded-[4px] object-cover"
              />
            </motion.a>
            <motion.a
              href="https://www.diffloom.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.12 } }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <motion.span
                className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black dark:bg-white text-white dark:text-black text-[10px] smalll px-2 py-0.5 rounded-md whitespace-nowrap pointer-events-none"
                variants={{
                  hover: { opacity: 1, y: 0 },
                }}
                initial={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                DiffLoom
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-[3px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black dark:border-t-white" />
              </motion.span>
              <Image
                src="/images/logos/diffloom.svg"
                alt="DiffLoom"
                width={16}
                height={16}
                className="w-4 h-4 rounded-[4px] object-cover"
              />
            </motion.a>
          </div>
        </div>
        {/* Right: Image */}
        <div className="flex items-center max-[425px]:order-1 max-[425px]:mb-2">
          <div className="avatar-wrap">
          <div className={`ProfileDoubleBorder${showGlow ? " red-glow" : ""}`}>
            <Image
              src={IntroductionImage}
              alt="Japanese Name Logo"
              width={110}
              height={110}
              className="rounded-[0.55rem] object-cover w-[107px] h-[107px] block"
            />
          </div>
          </div>
        </div>
      </motion.div>

      {/* testimonial */}
      <div
        ref={scope}
        className="flex flex-col gap-y-2 smalll text-[19px] w-full max-w-full leading-relaxed"
      >
        {introduction.map((line, lineIdx) => (
          <div
            key={`line-${lineIdx}`}
            className={`flex flex-wrap gap-x-2 gap-y-1 w-full ${
              line.list ? "text-[16px] pl-4 max-[425px]:pl-2" : ""
            }`}
          >
            {line.segs.map((item, itemIdx) => {
              const bold =
                typeof item === "object" && item !== null && "b" in item
                  ? (item as { b: string }).b
                  : null;
              const text = bold ?? (typeof item === "string" ? item : null);
              if (text === null) {
                return (
                  <motion.span
                    style={{ opacity: 0, y: 10 }}
                    key={`w-${lineIdx}-${itemIdx}`}
                  >
                    {item as ReactNode}
                  </motion.span>
                );
              }
              return text
                .split(/\s+/)
                .filter((word) => word.length > 0)
                .map((word, wordIdx) => (
                  <motion.span
                    style={{ opacity: 0, y: 10 }}
                    className={bold ? "font-bold" : undefined}
                    key={`w-${lineIdx}-${itemIdx}-${wordIdx}`}
                  >
                    {word}
                  </motion.span>
                ));
            })}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
