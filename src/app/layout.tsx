import "./globals.css";
import type { Metadata } from "next";

import { neu, lombok, cath, jap, instrument } from "@/lib/font";

import { ThemeProvider } from "@/providers/ThemeProvider";
import ApolloClientProvider from "@/providers/ApolloClientProvider";
import Backdrop from "@/components/Effects/Backdrop";
import PerfMode from "@/components/Effects/PerfMode";
import ScrollProgress from "@/components/Effects/ScrollProgress";
import CardSpotlight from "@/components/Effects/CardSpotlight";
import SideScroller from "@/components/Miscellaneous/SideScroller";
import FallingLeaves, { LeafSprite } from "@/components/Autumn/Leaves";
import AutumnMusicBoot from "@/components/Autumn/AutumnMusicBoot";
import LeafBursts from "@/components/Autumn/LeafBursts";

export const metadata: Metadata = {
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  title: "Ashish Nanda — Software Engineer",
  description:
    "Ashish Nanda — Software engineer building scalable systems. CS @ Manipal University Jaipur '27, Founder @ Kredo, ML Analyst @ Shipd (YC W24), ex-Research Intern @ IIT (BHU).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${neu.variable} ${lombok.variable} ${cath.variable} ${jap.variable} ${instrument.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ApolloClientProvider>
            <Backdrop />
            <PerfMode />
            <ScrollProgress />
            <CardSpotlight />
            <SideScroller />
            <LeafSprite />
            <FallingLeaves />
            <LeafBursts />
            <AutumnMusicBoot />
            {children}
          </ApolloClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
