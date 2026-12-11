"use client";
import React from "react";
import VisitorCount from "./VisitorCount";
import LeafToy from "@/components/Autumn/LeafToy";

const Footer = () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const year = now.getFullYear().toString().slice(-2);
  const formattedDate = `${month}/${day}/${year}`;

  return (
    <footer className="relative w-full mt-10">
      {/* A few leaves drift down and come to rest on the line as it scrolls into view. */}
      <div aria-hidden className="resting-leaves left-[12%]">
        <LeafToy kind="maple" color="#b8461f" size={18} rest={-28} />
        <LeafToy kind="birch" color="#e7b33f" size={13} rest={64} delay={0.35} className="-ml-1 translate-y-0.5" />
      </div>
      <div aria-hidden className="resting-leaves right-[18%]">
        <LeafToy kind="oak" color="#9a5b2a" size={15} rest={78} delay={0.2} />
        <LeafToy kind="ginkgo" color="#f2c443" size={14} rest={-14} delay={0.55} className="-ml-1" />
      </div>
      <hr className="border-t border-neutral-700 w-full mb-2" />
      <div className="flex justify-between items-start w-full px-2">
        <div className="jap flex flex-col items-start max-w-xs break-words">
          <VisitorCount />
        </div>
        <div className="jap text-center w-1/3 text-2xl">{formattedDate}</div>
        <div className="text-right text-3xl jap">@ashish19n</div>
      </div>
    </footer>
  );
};

export default Footer;
