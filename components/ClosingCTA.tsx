"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "./Icons";
import developerData from "../data/developer.json";

export default function ClosingCTA() {
  const pathname = usePathname();
  const dev = developerData.developer;

  // On the contact page, the closing CTA is omitted
  if (pathname === "/contact" || pathname === "/contact/") {
    return null;
  }

  return (
    <section className="closing-cta" aria-labelledby="closing-title">
      <div className="closing-top">
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          A website, application or business system?
        </div>
        <span className="mono">UAE / GCC / WORLDWIDE</span>
      </div>
      <Link className="closing-link" href="/contact">
        <h2 id="closing-title">
          <span>HAVE A PROJECT?</span>
          <br />
          LET’S BUILD IT.
        </h2>
        <span className="closing-arrow">
          <ArrowUpRight size={48} />
        </span>
      </Link>
      <div className="closing-bottom">
        <p>
          Tell me who will use it, what it should do and which systems it needs to connect with.
          I’ll help define the development scope.
        </p>
        <a href={`mailto:${dev.email}`}>
          {dev.email} <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
