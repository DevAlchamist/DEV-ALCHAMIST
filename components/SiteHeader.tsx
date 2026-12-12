"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, MenuIcon, CloseIcon, InstagramIcon, LinkedInIcon } from "./Icons";
import developerData from "../data/developer.json";

export default function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const dev = developerData.developer;

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top"></div>
      <header className="site-header">
        <Link className="wordmark" aria-label={`${dev.name} home`} href="/">
          {dev.firstName}
          <span className="brand-star" aria-hidden="true">
            ✳
          </span>
          <br />
          {dev.lastName}
          <span className="wordmark-dot">.</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            href="/work"
            className={pathname.startsWith("/work") ? "active" : ""}
          >
            Work
          </Link>

          <div
            className="services-navigation"
            data-expanded={servicesOpen ? "true" : "false"}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="services-trigger"
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-services"
              onClick={() => setServicesOpen((prev) => !prev)}
              onMouseEnter={() => setServicesOpen(true)}
            >
              Services
              <ChevronDown />
            </button>
            <div
              className="services-menu-shell"
              id="desktop-services"
              aria-hidden={!servicesOpen}
            >
              <div className="services-menu">
                <div className="services-menu-intro">
                  <span className="mono">DEVELOPMENT SERVICES</span>
                  <p>Websites, web apps and custom business software.</p>
                </div>
                <div className="services-menu-links">
                  <Link
                    className="services-overview"
                    href="/services"
                    aria-current={pathname === "/services" ? "page" : undefined}
                    onClick={() => setServicesOpen(false)}
                  >
                    All services
                    <ArrowUpRight size={17} />
                  </Link>
                  {developerData.services.map((service, idx) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}
                      onClick={() => setServicesOpen(false)}
                    >
                      <span className="mono">0{idx + 1}</span>
                      <span>{service.title}</span>
                      <ArrowUpRight size={17} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/about"
            className={pathname === "/about" ? "active" : ""}
          >
            About
          </Link>
          <Link
            href="/insights"
            className={pathname.startsWith("/insights") ? "active" : ""}
          >
            Insights
          </Link>
        </nav>

        <Link
          className={pathname === "/contact" ? "nav-cta active" : "nav-cta"}
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
        >
          Let’s talk <ArrowUpRight size={18} />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <dialog className="mobile-nav" open={mobileMenuOpen} aria-label="Mobile navigation">
          <div className="mobile-nav-top">
            <span className="mono">{dev.name.toUpperCase()} · MENU</span>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMobileMenuOpen(false)}
            >
              <CloseIcon size={24} />
            </button>
          </div>

          <nav className="mobile-nav-links" aria-label="Mobile pages">
            <Link
              href="/work"
              className={pathname.startsWith("/work") ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              <small>01</small>
              Work
              <ArrowUpRight size={28} />
            </Link>

            <div
              className="services-navigation-mobile"
              data-expanded={mobileServicesOpen ? "true" : "false"}
            >
              <button
                className="services-trigger"
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
              >
                <small>02</small>
                Services
                <ChevronDown />
              </button>
              <div className="services-menu-shell">
                <div className="services-menu">
                  <div className="services-menu-links">
                    <Link
                      href="/services"
                      aria-current={pathname === "/services" ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      All services
                      <ArrowUpRight size={17} />
                    </Link>
                    {developerData.services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span>{service.title}</span>
                        <ArrowUpRight size={17} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className={pathname === "/about" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              <small>03</small>
              About
              <ArrowUpRight size={28} />
            </Link>

            <Link
              href="/insights"
              className={pathname.startsWith("/insights") ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              <small>04</small>
              Insights
              <ArrowUpRight size={28} />
            </Link>

            <Link
              href="/contact"
              className={pathname === "/contact" ? "active" : ""}
              onClick={() => setMobileMenuOpen(false)}
            >
              <small>05</small>
              Let’s talk
              <ArrowUpRight size={28} />
            </Link>

            <a
              href={`mailto:${dev.email}`}
              className="mobile-email mono"
              style={{ marginTop: "28px", paddingTop: "20px", fontSize: "13px", color: "#bbb8b0" }}
            >
              {dev.email}
            </a>
            <div style={{ display: "flex", gap: "20px", marginTop: "16px", color: "var(--paper)" }}>
              <a
                href={dev.social.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon size={22} />
              </a>
              <a
                href={dev.social.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon size={22} />
              </a>
            </div>
          </nav>
        </dialog>
      </header>
    </>
  );
}
