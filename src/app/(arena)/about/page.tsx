"use client";

import Image from "next/image";
import { useThemeMode } from "@/hooks/useThemeMode";
import Reveal from "@/components/Effects/Reveal";
import Cd from "@/components/Miscellaneous/Cd";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EXPERIENCE, EDUCATION, AWARDS, type TimelineItem } from "@/data/about";

const ABOUT_PROJECTS = [
  {
    name: "Diffloom",
    text: "a macOS app for anyone running multiple Claude Code or Codex sessions. It groups related changes across agents, explains why they belong together, and flags risks like leaked secrets, weakened tests and overlapping edits before you review. You can approve, revert a single hunk or send it back to the agent.",
  },
  {
    name: "VidFlow",
    text: "a distributed video transcoding platform that turns one upload into 360p to 1080p outputs. Its GPU path cut transcode time from 27s to 14s. 100+ GitHub stars and 250+ users.",
  },
  {
    name: "OpenSRE",
    text: "a merged open-source contribution where I fixed a resource leak across every storage provider, so connections now close cleanly after each sync.",
  },
  {
    name: "IIT BHU",
    text: "as a research intern, I built an optimization model for MSME supply chains that cut cost by 5.1% and emissions by 33%.",
  },
  {
    name: "SafeTrail",
    text: "a real-time emergency response platform with live location under 200ms, nearby services found in under 50ms, and voice-triggered SOS.",
  },
  {
    name: "HyperRAG-X",
    text: "a hybrid RAG platform where four agents work together, and a separate agent flags contradictions across documents.",
  },
];

function TimelineCard({ item }: { item: TimelineItem }) {
  const image = item.image;
  return (
    <AccordionItem
      value={item.title}
      className="BentoCard !items-start !justify-start !p-4 mb-3"
    >
      <AccordionTrigger className="w-full hover:no-underline [&>svg]:hidden group">
        <div className="flex items-center gap-3 w-full">
          <div className="w-10 h-10 shrink-0 rounded-lg border border-border bg-muted/30 flex items-center justify-center overflow-hidden">
            {image ? (
              <Image
                src={image}
                alt={item.title}
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            ) : (
              "💼"
            )}
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="smalll text-sm font-semibold leading-tight flex items-center gap-2">
              {item.title}
              {item.tag && (
                <span className="smalll text-[9px] px-2 py-0.5 rounded border border-yellow-400/40 text-yellow-400 bg-yellow-400/10 uppercase tracking-wider">
                  {item.tag}
                </span>
              )}
            </div>
            <div className="smalll text-xs text-muted-foreground mt-0.5">
              {item.role}
            </div>
          </div>
          <div className="text-right shrink-0 hidden sm:block">
            <div className="smalll text-xs font-medium">{item.dates}</div>
            <div className="smalll text-[11px] text-muted-foreground">
              {item.location}
            </div>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pl-13 pt-2">
        {item.metrics && item.metrics.length > 0 && (
          <div className="grid grid-cols-4 gap-3 mb-4 pt-2">
            {item.metrics.map((m) => (
              <div key={m.label}>
                <p className="smalll text-sm font-bold">{m.value}</p>
                <p className="smalll text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}
        <ul className="space-y-2 mb-3">
          {item.description.map((pt, i) => (
            <li
              key={i}
              className="flex items-start gap-2 smalll text-[13px] text-muted-foreground leading-relaxed"
            >
              <span className="text-muted-foreground/60 mt-[3px] shrink-0">
                •
              </span>
              {pt}
            </li>
          ))}
        </ul>
        {item.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded border border-border bg-muted/20 smalll text-[10px] text-muted-foreground uppercase tracking-widest"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}

export default function AboutPage() {
  const theme = useThemeMode();

  return (
    <div className="flex flex-col min-h-[70vh] gap-8 px-1">
      <div>
        <h1 className={`jap text-4xl ${theme === "dark" ? "demon-red" : ""}`}>
          About
        </h1>
        <div className="smalll text-sm text-muted-foreground mt-3 max-w-xl leading-relaxed space-y-3">
          <p className="text-base text-foreground font-semibold">
            I build things that ship.
          </p>
          <p>
            I&apos;m a backend and full-stack developer who likes taking an
            idea all the way to something real people use. I work on
            event-driven systems, real-time apps and LLM products, and I
            don&apos;t count something as done until it runs in production.
          </p>
          <p className="text-foreground">What I&apos;ve been building:</p>
          <ul className="space-y-2">
            {ABOUT_PROJECTS.map((p) => (
              <li key={p.name}>
                <strong className="text-foreground">{p.name}</strong>:{" "}
                {p.text}
              </li>
            ))}
          </ul>
          <p>
            I&apos;ve also been a National Semifinalist at Flipkart GRiD 7.0
            and solved 1000+ DSA problems across different platforms.
            Different projects, same habit: pick a real problem, build it end
            to end, and keep going until it works for someone other than me.
          </p>
        </div>
      </div>

      <Reveal className="flex flex-col gap-2">
        <h2 className="smalll text-lg">{"<"} Experience {" />"}</h2>
        <Accordion type="single" collapsible className="w-full">
          {EXPERIENCE.map((item, i) => (
            <TimelineCard key={i} item={item} />
          ))}
        </Accordion>
      </Reveal>

      <Reveal className="flex flex-col gap-2">
        <h2 className="smalll text-lg">{"<"} Education {" />"}</h2>
        <Accordion type="single" collapsible className="w-full">
          {EDUCATION.map((item, i) => (
            <TimelineCard key={i} item={item} />
          ))}
        </Accordion>
      </Reveal>

      <Reveal className="flex flex-col gap-2">
        <h2 className="smalll text-lg">{"<"} Awards {" />"}</h2>
        <div className="BentoCard !items-start !justify-start !p-4">
          <div className="flex flex-col w-full">
            {AWARDS.map((a, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <span className="smalll text-[13px] text-muted-foreground">
                  {a.text}
                </span>
                <span className="smalll text-[9px] px-2 py-0.5 rounded border border-green-500/30 text-green-500/80 bg-green-500/5 shrink-0 ml-3">
                  {a.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Cd />
    </div>
  );
}
