"use client";
import React from "react";
import Link from "next/link";
import VisitorCount from "./VisitorCount";
import { SITE } from "@/data/site";

const LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Skills", href: "/skills" },
  { name: "Arena", href: "/arena" },
  { name: "Blog", href: "/blog" },
  { name: "Resume", href: SITE.resumeUrl, external: true },
];

const icon = "h-[18px] w-[18px] fill-none stroke-current";

const SOCIALS = [
  {
    name: "X",
    href: SITE.socials.x,
    svg: (
      <svg viewBox="0 0 50 50" className="h-[18px] w-[18px] fill-current">
        <path d="M 5.9199219 6 L 20.582031 27.375 L 6.2304688 44 L 9.4101562 44 L 21.986328 29.421875 L 31.986328 44 L 44 44 L 28.681641 21.669922 L 42.199219 6 L 39.029297 6 L 27.275391 19.617188 L 17.933594 6 L 5.9199219 6 z M 9.7167969 8 L 16.880859 8 L 40.203125 42 L 33.039062 42 L 9.7167969 8 z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: SITE.socials.github,
    svg: (
      <svg viewBox="0 0 98 96" className="h-[18px] w-[18px] fill-current">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: SITE.socials.linkedin,
    svg: (
      <svg viewBox="0 0 24 24" className={icon} strokeWidth={1.6}>
        <rect x="3" y="3" width="18" height="18" rx="3.5" />
        <path d="M8 10.5v6M8 7.6v.1M11.5 16.5v-6m0 3c0-1.7 1.2-2.7 2.5-2.7s2 1 2 2.7v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "LeetCode",
    href: SITE.socials.leetcode,
    svg: (
      <svg viewBox="0 0 24 24" className={icon} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.5 5.5 8.2 12.8a2.4 2.4 0 0 0 0 3.4l2.6 2.6a2.4 2.4 0 0 0 3.4 0L16 17" />
        <path d="M9.5 11.5 14 7M11 14h8" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: `mailto:${SITE.email}`,
    svg: (
      <svg viewBox="0 0 24 24" className={icon} strokeWidth={1.6} strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 8 8 6 8-6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const Footer = () => {
  const now = new Date();
  const formattedDate = `${now.getMonth() + 1}/${now.getDate()}/${now
    .getFullYear()
    .toString()
    .slice(-2)}`;

  return (
    <footer className="relative mt-16 w-full">
      {/* Call to action */}
      <div className="flex flex-col items-center px-2 pb-10 text-center">
        <p className="smalll text-xs uppercase tracking-[0.35em] text-muted-foreground">
          Have a project in mind?
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="group mt-3 inline-flex items-baseline gap-3 text-foreground"
          aria-label="Email Ashish"
        >
          <span className="jap text-6xl leading-none sm:text-7xl">
            Let&apos;s <em className="font-serif italic text-[#b45309] dark:text-[#f2c443]">talk</em>
          </span>
          <span
            aria-hidden
            className="text-3xl text-[#9a5b2a] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 dark:text-[#e7b33f]"
          >
            ↗
          </span>
        </a>
        <p className="smalll mt-5 max-w-md text-lg leading-snug text-muted-foreground">
          Building things for the web, shipping them for real, and figuring things out along the way.
        </p>
      </div>

      <hr className="mb-8 w-full border-t border-border" />

      {/* Links */}
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-7 gap-y-3">
        {LINKS.map((l) =>
          l.external ? (
            <a
              key={l.name}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="smalll text-lg text-muted-foreground transition-colors hover:text-[#b45309] dark:hover:text-[#f2c443]"
            >
              {l.name}
            </a>
          ) : (
            <Link
              key={l.name}
              href={l.href}
              className="smalll text-lg text-muted-foreground transition-colors hover:text-[#b45309] dark:hover:text-[#f2c443]"
            >
              {l.name}
            </Link>
          ),
        )}
      </nav>

      {/* Socials */}
      <div className="mt-7 flex items-center justify-center gap-3">
        {SOCIALS.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={s.name}
            title={s.name}
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all hover:-translate-y-0.5 hover:bg-card hover:text-[#b45309] dark:hover:text-[#f2c443]"
          >
            {s.svg}
          </a>
        ))}
        <span aria-hidden className="mx-1 h-5 w-px bg-border" />
        <a
          href={`mailto:${SITE.email}`}
          className="smalll rounded-full border border-[#8a5a1f] bg-gradient-to-b from-[#e7b33f] to-[#c98a2b] px-4 py-1.5 text-sm text-[#2e2219] shadow-[0_3px_10px_rgba(201,138,43,0.35)] transition-transform hover:-translate-y-0.5"
        >
          Say hello
        </a>
      </div>

      {/* Fine print */}
      <div className="mt-10 flex w-full items-start justify-between px-2">
        <div className="jap flex max-w-xs flex-col items-start break-words">
          <VisitorCount />
        </div>
        <div className="jap w-1/3 text-center text-2xl">{formattedDate}</div>
        <div className="jap text-right text-3xl">@ashish19n</div>
      </div>
    </footer>
  );
};

export default Footer;
