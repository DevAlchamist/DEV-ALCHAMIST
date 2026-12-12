import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "./Icons";
import ClosingCTA from "./ClosingCTA";
import developerData from "../data/developer.json";

export default function SiteFooter() {
  const dev = developerData.developer;

  return (
    <>
      <ClosingCTA />
      <footer className="site-footer">
        <div className="footer-top">
          <Link className="footer-brand" href="/#top">
            {dev.name.toUpperCase()}
            <span>✳</span>
          </Link>
          <p>
            Websites, applications and custom business software.
            <br />
            Freelance design and engineering for teams and founders worldwide.
          </p>

          <div className="footer-links">
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/insights">Insights</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <a href={dev.social.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={18} />
            </a>
            <a href={dev.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={18} />
            </a>
            <a href={dev.social.instagram} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={18} />
            </a>
            <a href={`mailto:${dev.email}`}>
              Email <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {dev.name}</span>
          <div>
            <span className="mono" style={{ color: "var(--gray)", fontSize: "12px" }}>
              {dev.location}
            </span>
          </div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
