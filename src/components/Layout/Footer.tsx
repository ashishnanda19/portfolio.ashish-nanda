"use client";
import React from "react";
import VisitorCount from "./VisitorCount";
import { Leaf } from "@/components/Autumn/Leaves";

const Footer = () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const year = now.getFullYear().toString().slice(-2);
  const formattedDate = `${month}/${day}/${year}`;

  return (
    <footer className="relative w-full mt-10">
      {/* A few leaves that have come to rest on the line. */}
      <div aria-hidden className="resting-leaves left-[12%]">
        <Leaf kind="maple" color="#b8461f" size={18} style={{ transform: "rotate(-28deg)" }} />
        <Leaf kind="birch" color="#e7b33f" size={13} style={{ transform: "rotate(64deg) translate(-3px, 2px)" }} />
      </div>
      <div aria-hidden className="resting-leaves right-[18%]">
        <Leaf kind="oak" color="#9a5b2a" size={15} style={{ transform: "rotate(78deg)" }} />
        <Leaf kind="ginkgo" color="#f2c443" size={14} style={{ transform: "rotate(-14deg) translate(-4px, 1px)" }} />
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
