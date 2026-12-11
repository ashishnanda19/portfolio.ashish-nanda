"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import MobileDock from "./MobileDock";
import JapaneseNameLogo from "../Logo/JapaneseNameLogo";
import MusicToggle from "../Autumn/MusicToggle";
import MailFilledIcon from "@/components/ui/mail-filled-icon";
import { SITE } from "@/data/site";
import { useMobileView } from "@/hooks/useMobileView";
import { useThemeMode } from "@/hooks/useThemeMode";

const navItems = [
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Blog",
    href: "/blog",
  },
  {
    name: "Work",
    href: "/work",
  },
  {
    name: "Arena",
    href: "/arena",
  },
  {
    name: "Skills",
    href: "/skills",
  },
  // {
  //   name: "Certificates",
  //   href: "/certificates",
  // },
];

const Navbar = () => {
  const path = usePathname();
  const isMobile = useMobileView();
  const theme = useThemeMode();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  // The ink underline sits under the hovered link, else under the current page.
  const inkOn = hovered ?? navItems.find((n) => path?.startsWith(n.href))?.href ?? null;

  return (
    <nav className="flex justify-between items-center py-4 px-4 min-md:px-50 w-full transition-colors bg-transparent text-foreground">
      <div className="flex items-center hover:cursor-pointer  ">
        <Link href="/" aria-label="Ashish Nanda, home" className="cursor-pointer select-none rounded-md">
          <JapaneseNameLogo
            size={120}
            color={theme === "dark" ? "#ff0000" : "black"}
            glowOnHover
          />
        </Link>
      </div>
      <div className=" flex items-center gap-4 justify-center">
        {isMobile ? (
          <>
            {/* On phones, mail and music live in the header so nothing floats over content. */}
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Email Ashish"
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-foreground"
            >
              <MailFilledIcon size={22} />
            </a>
            <MusicToggle
              className={`h-11 w-11 ${theme === "dark" ? "text-[#ff0000]" : "text-foreground"}`}
            />
            <MobileDock />
          </>
        ) : (
          <>
            <nav
              className="hidden gap-1 px-1 py-5 md:flex items-center"
              onMouseLeave={() => setHovered(null)}
            >
              {navItems.map(({ name, href }) => (
                <div key={name + href} className="flex items-center">
                  <Link
                    className={`relative w-fit overflow-hidden rounded-full px-3 py-2 opacity-90 transition-all ${
                      path === href ? "" : "hover:opacity-100"
                    }`}
                    href={href}
                    aria-current={path === href ? "page" : undefined}
                    onMouseEnter={() => setHovered(href)}
                    onFocus={() => setHovered(href)}
                    onBlur={() => setHovered(null)}
                  >
                    <span
                      className={`relative z-10 ${
                        name === "Arena"
                          ? `jap text-4xl ${
                              theme === "dark" ? "demon-red" : "demon-red"
                            }`
                          : "smalll text-xl tracking-wide"
                      }`}
                    >
                      {name}
                    </span>
                    {inkOn === href && (
                      <motion.svg
                        layoutId="nav-ink"
                        aria-hidden
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                        fill="none"
                        className="pointer-events-none absolute inset-x-2 bottom-0.5 h-2"
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                      >
                        <path
                          d="M2 6 C 25 2, 50 2, 70 5 S 92 8, 98 4"
                          stroke="#ff0000"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      </motion.svg>
                    )}
                  </Link>
                </div>
              ))}
            </nav>
            <div className="flex items-center">
              <MusicToggle
                className={`h-14 w-12 ${theme === "dark" ? "text-[#ff0000]" : "text-foreground"}`}
              />
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
