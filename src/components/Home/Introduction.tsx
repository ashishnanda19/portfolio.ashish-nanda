"use client";
import { motion } from "motion/react";
import { useThemeMode } from "@/hooks/useThemeMode";
import Image from "next/image";
import IntroductionImage from "../../../public/images/IntroductionImage.jpeg";
import { type ReactNode } from "react";
import RoleRotator from "./RoleRotator";
import InkName from "./InkName";
import { SITE } from "@/data/site";
import AshishPeek from "./AshishPeek";
import ResumeButton from "./ResumeButton";

export default function Introduction({ name }: { name: string }) {
  const theme = useThemeMode();

  // A segment is plain text, a bold lead-in ({ b }), or a ready-made node.
  type Segment = string | { b: string; href?: string } | ReactNode;
  const introduction: { list?: boolean; heading?: boolean; segs: Segment[] }[] = [
    { segs: ["Hey there! I'm", <AshishPeek key="peek" />, ":)"] },
    {
      segs: [
        "Final-year Computer Science undergraduate at Manipal. I build scalable backends, real-time systems and LLM-powered products, and ship them to real users.",
      ],
    },
    { heading: true, segs: ["What I've Built"] },
    { list: true, segs: [{ b: "changehop:", href: "https://www.changehop.com/" }, "connects your coding agents. They hand the work to each other, run your tests and fix what fails."] },
    { list: true, segs: [{ b: "Diffloom:", href: "https://www.diffloom.co.in/" }, "a macOS app that groups and risk-flags changes from Claude Code and Codex sessions into one review."] },
    { list: true, segs: [{ b: "Boardlight:", href: "https://getboardlight.vercel.app/" }, "a macOS app for teachers that turns recorded classes into notes and short reels."] },
    { list: true, segs: [{ b: "VidFlow:", href: "https://vidflow-transcoder.vercel.app/" }, "distributed video transcoding platform on AWS with a GPU path, 250+ users and 100+ stars."] },
    { list: true, segs: [{ b: "SafeTrail:", href: "https://safetrail-app.vercel.app/" }, "real-time emergency response platform with live location and voice-triggered SOS."] },
    { list: true, segs: [{ b: "HyperRAG-X:", href: "https://github.com/ashishnanda19/HyperRAG-X" }, "hybrid RAG platform with a multi-agent LangGraph pipeline."] },
    { list: true, segs: [{ b: "Prism:", href: "https://github.com/ashishnanda19/Prism" }, "multi-threaded deep packet inspection engine in C++ that identifies apps from TLS SNI and blocks traffic by rules."] },
    { list: true, segs: [{ b: "VectorForge:", href: "https://github.com/ashishnanda19/VectorForge" }, "vector database built from scratch in C++ with HNSW and a RAG pipeline."] },
    { heading: true, segs: ["Open Source Contribution"] },
    {
      list: true,
      segs: [
        { b: "OpenSRE:", href: "https://www.opensre.com/" },
        "AI SRE agent for incident investigation. Fixed a socket leak where storage backends (S3, GCS, Azure, Vercel, Neon) never closed their network connections.",
      ],
    },
  ];
  return (
    <div className="w-full px-10 flex flex-col space-y-5">
      {/* Profile header: animated banner, avatar overlapping its edge, status pill */}
      <div className="relative -mx-4 sm:-mx-6">
        <div className="profile-banner relative h-[150px] overflow-hidden rounded-2xl border border-border sm:h-[210px]">
          {/* The original GIF, untouched and with no colour overlay, so it stays as sharp as the source allows */}
          <Image
            src="/images/header/banner.gif"
            alt=""
            fill
            unoptimized
            priority
            sizes="(max-width: 768px) 100vw, 740px"
            className="object-cover object-[60%_40%]"
          />
        </div>
        <div className="relative -mt-12 flex items-end justify-between px-4 sm:px-6">
          <div className="avatar-wrap">
            <div className="h-[96px] w-[96px] overflow-hidden rounded-full border-4 border-background bg-card shadow-[0_4px_14px_rgba(0,0,0,0.28)] ring-1 ring-border sm:h-[112px] sm:w-[112px]">
              <Image
                src={IntroductionImage}
                alt="Ashish Nanda"
                width={112}
                height={112}
                quality={95}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <motion.div className="flex items-center justify-between pt-0">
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
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#8a5a1f] bg-gradient-to-b from-[#c98a2b] to-[#9a5b2a] px-3 py-1.5 text-sm smalll text-[#fffaf1] shadow-[0_3px_10px_rgba(154,91,42,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Get in touch <span aria-hidden>→</span>
            </a>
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
                <rect width="50" height="50" rx="9" className="fill-[#000] dark:fill-[#fff]" />
                <path className="fill-[#fff] dark:fill-[#000]" transform="translate(7 7) scale(0.72)" d="M 5.9199219 6 L 20.582031 27.375 L 6.2304688 44 L 9.4101562 44 L 21.986328 29.421875 L 31.986328 44 L 44 44 L 28.681641 21.669922 L 42.199219 6 L 39.029297 6 L 27.275391 19.617188 L 17.933594 6 L 5.9199219 6 z M 9.7167969 8 L 16.880859 8 L 40.203125 42 L 33.039062 42 L 9.7167969 8 z" />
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
              href="https://www.changehop.com/"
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
                changehop
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-[3px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black dark:border-t-white" />
              </motion.span>
              <Image
                src="/images/logos/changehop.svg"
                alt="changehop"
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
      </motion.div>

      {/* testimonial */}
      <div className="flex flex-col gap-y-2 smalll text-[19px] w-full max-w-full leading-relaxed">
        {introduction.map((line, lineIdx) => (
          <motion.div
            key={`line-${lineIdx}`}
            className={`w-full ${
              line.list ? "text-[16px] pl-4 max-[425px]:pl-2" : ""
            } ${
              line.heading ? "mt-3 text-[22px] font-bold" : ""
            }`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
              delay: Math.min(lineIdx * 0.03, 0.2),
            }}
          >
            {line.segs.map((item, itemIdx) => {
              if (typeof item === "object" && item !== null && "b" in item) {
                const { b, href } = item as { b: string; href?: string };
                if (!href) {
                  return (
                    <span key={itemIdx} className="font-bold">
                      {b}{" "}
                    </span>
                  );
                }
                const name = b.replace(/:$/, "");
                return (
                  <span key={itemIdx} className="font-bold">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="proj-link"
                      aria-label={`${name} (opens in a new tab)`}
                    >
                      {name}
                    </a>
                    {b.endsWith(":") ? ":" : ""}{" "}
                  </span>
                );
              }
              return (
                <span key={itemIdx}>
                  {item as ReactNode}{" "}
                </span>
              );
            })}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
