import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "../components/Icons";
import developerData from "../data/developer.json";

export default function HomePage() {
  const dev = developerData.developer;
  const projects = developerData.projects.slice(0, 4);
  const services = developerData.services;
  const insights = developerData.insights;

  return (
    <>
      {/* 01 / HERO SECTION */}
      <section className="hero">
        <div className="hero-top">
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            {dev.status}
          </div>
          <div className="hero-location mono">
            <span>{dev.location.toUpperCase()}</span>
            <span className="tiny-cross" aria-hidden="true">＋</span>
            <span>{dev.coordinates}</span>
          </div>
        </div>

        <div className="hero-main">
          <div className="hero-title-wrap">
            <h1>
              <span className="hero-line">FULL</span>
              <span className="hero-line">STACK</span>
              <span className="hero-line hero-last">
                DEVELOPER<span className="accent">.</span>
              </span>
            </h1>
            <div className="hero-note mono">
              <span>WEBSITES &amp; WEB APPS</span>
              <span>AI &amp; CUSTOM SYSTEMS</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-art-panel" aria-hidden="true"></div>
            <img
              className="hero-portrait"
              src={dev.heroPortrait}
              alt={`${dev.name}, freelance designer and developer`}
            />
            <div className="hero-seal" aria-hidden="true">
              <span>
                DESIGN.<br />
                BUILD.<br />
                DELIVER.
              </span>
              <ArrowUpRight size={24} />
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-description">
            <span className="intro-marker" aria-hidden="true">
              ↳
            </span>
            <p>
              I’m {dev.name}, an independent full-stack developer based in{" "}
              {dev.location}. I design and build modern websites, web applications,
              and custom software systems, managing every detail from intuitive
              interfaces to scalable cloud backends.
            </p>
          </div>
          <div className="hero-actions">
            <Link className="button-link button-dark" href="/work">
              <span>Explore my work</span>
              <ArrowUpRight size={22} />
            </Link>
            <Link className="text-link" href="/contact">
              Discuss your project
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 / MARQUEE STRIP */}
      <section
        className="marquee"
        aria-label="My development approach"
        tabIndex={0}
      >
        <div className="marquee-window" aria-hidden="true">
          <div className="marquee-track" id="approach-marquee">
            <div className="marquee-group">
              <span className="marquee-item">
                Independent developer<span className="marquee-star">✳</span>
              </span>
              <span className="marquee-item">
                Websites &amp; applications<span className="marquee-star">✳</span>
              </span>
              <span className="marquee-item">
                Frontend &amp; backend<span className="marquee-star">✳</span>
              </span>
              <span className="marquee-item">
                India &amp; worldwide<span className="marquee-star">✳</span>
              </span>
            </div>
            <div className="marquee-group">
              <span className="marquee-item">
                Independent developer<span className="marquee-star">✳</span>
              </span>
              <span className="marquee-item">
                Websites &amp; applications<span className="marquee-star">✳</span>
              </span>
              <span className="marquee-item">
                Frontend &amp; backend<span className="marquee-star">✳</span>
              </span>
              <span className="marquee-item">
                India &amp; worldwide<span className="marquee-star">✳</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 03 / SELECTED WORK */}
      <section id="selected-work" className="section selected-work">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              Website and platform projects
            </div>
            <h2>
              SELECTED WORK<span className="title-period">.</span>
            </h2>
          </div>
          <div>
            <p className="section-intro">
              High-concurrency platforms, AI learning tools, creative utilities,
              and custom enterprise management systems.
            </p>
            <Link className="text-link" href="/work">
              View all case studies <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="work-grid">
          {projects.map((project, idx) => (
            <Link
              key={project.slug}
              className={`project-card ${idx === 0 ? "project-featured" : ""}`}
              href={`/work/${project.slug}`}
            >
              <div
                className="project-visual"
                style={
                  {
                    "--project-color": project.color,
                    "--project-ink": project.ink,
                  } as React.CSSProperties
                }
              >
                <div className="project-visual-meta">
                  <span>0{idx + 1} / {project.status}</span>
                  <span>{project.category}</span>
                </div>
                <span className="project-bg-name" aria-hidden="true">
                  {project.name}
                </span>
                <div className="browser-frame">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                  />
                </div>
                <span className="project-view">
                  Read case study <ArrowUpRight size={18} />
                </span>
              </div>
              <div className="project-caption">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.tagline}</p>
                </div>
                <span className="circle-arrow">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 04 / PROBLEM SECTION (What custom development can help you change) */}
      <section className="problem-section section">
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          What custom development can help you change
        </div>
        <div className="problem-head">
          <h2>
            SOFTWARE<br />
            FOR THE WAY<br />
            YOU WORK<span className="title-period">.</span>
          </h2>
          <div>
            <span className="problem-symbol" aria-hidden="true">
              ↳
            </span>
            <p>
              I replace manual operational bottlenecks with purpose-built software
              that unifies your records, teams, and customer interactions.
            </p>
          </div>
        </div>

        <div className="problem-grid">
          <div>
            <span className="mono">01 / PRESENCE</span>
            <p>An outdated website</p>
            <ArrowUpRight size={26} />
            <h3>A responsive site with clear services, product information and enquiry forms</h3>
          </div>
          <div>
            <span className="mono">02 / OPERATIONS</span>
            <p>Repeated spreadsheet updates</p>
            <ArrowUpRight size={26} />
            <h3>Shared customer, product and order records with staff permissions</h3>
          </div>
          <div>
            <span className="mono">03 / PLATFORMS</span>
            <p>Disconnected communication</p>
            <ArrowUpRight size={26} />
            <h3>Centralized portal bringing booking, matchmaking and payments together</h3>
          </div>
          <div>
            <span className="mono">04 / SPEED</span>
            <p>Slow user navigation</p>
            <ArrowUpRight size={26} />
            <h3>Instant client-side routing, optimistic caching and sub-second transitions</h3>
          </div>
        </div>
      </section>

      {/* 05 / SERVICES SECTION */}
      <section className="services-section section" id="services">
        <div className="services-intro">
          <div className="eyebrow light">
            <span className="square" aria-hidden="true"></span>
            Web, cloud and custom software
          </div>
          <h2>
            NOT JUST<br />
            A WEBSITE<span className="title-period">.</span>
          </h2>
          <p>
            I develop customer-facing websites and apps, plus the dashboards,
            databases, and{" "}
            <Link href="/services/custom-business-software">
              business tools
            </Link>{" "}
            used to manage the work behind them.
          </p>
          <Link className="button-link" href="/services">
            <span>Compare development services</span>
            <ArrowUpRight size={22} />
          </Link>
          <span className="services-asterisk" aria-hidden="true">
            ✳
          </span>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
            >
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <ArrowUpRight size={23} />
            </Link>
          ))}
        </div>
      </section>

      {/* 06 / PROCESS SECTION */}
      <section className="section process-section" id="process">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              How I take a project from requirements to release
            </div>
            <h2>
              FROM BRIEF.<br />
              <span className="muted">TO LAUNCH.</span>
            </h2>
          </div>
          <p className="section-intro">
            You work directly with me through requirements, design, development,
            testing, and deployment.
          </p>
        </div>

        <ol className="process-grid">
          <li>
            <span className="process-number">01</span>
            <h3>Discover</h3>
            <p>
              I review your users, current workflow, and required features, then
              define the first release milestone and API connections.
            </p>
          </li>
          <li>
            <span className="process-number">02</span>
            <h3>Design</h3>
            <p>
              I structure screens, information hierarchy, and user journeys,
              ensuring clear interactions across every device.
            </p>
          </li>
          <li>
            <span className="process-number">03</span>
            <h3>Develop</h3>
            <p>
              I build the frontend interface, backend data structures, APIs, and
              integrations, sharing live staging builds for review.
            </p>
          </li>
          <li>
            <span className="process-number">04</span>
            <h3>Test</h3>
            <p>
              I test edge cases, permission gates, load spikes, responsive
              layouts, and Core Web Vitals before staging the release.
            </p>
          </li>
          <li>
            <span className="process-number">05</span>
            <h3>Launch</h3>
            <p>
              I deploy the production build, configure DNS and domain records,
              document the handover, and confirm ongoing maintenance.
            </p>
          </li>
        </ol>
      </section>

      {/* 07 / ABOUT SECTION PREVIEW */}
      <section className="about-section section">
        <div className="about-image">
          <img
            src={dev.aboutPortrait}
            alt={`${dev.name} profile`}
            loading="lazy"
          />
          <span className="about-caption mono">
            {dev.name.toUpperCase()} · {dev.location.toUpperCase()}
          </span>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            Design and development, directly with me
          </div>
          <h2>
            ONE DEVELOPER.<br />
            THE WHOLE<br />
            <span className="accent">PICTURE.</span>
          </h2>
          <p className="about-lead">
            I’m {dev.name}. I work across interface design, frontend
            architecture, and the backend systems that power modern software.
          </p>
          <p>
            That means I can design the pages customers see and develop the
            accounts, database schemas, administration dashboards, and APIs
            behind them.
          </p>
          <p>
            You work directly with the engineer building your product. I turn
            your goals into a defined scope, share regular progress for review,
            and guarantee a smooth handover before launch.
          </p>
          <Link className="text-link" href="/about">
            Meet your developer <ArrowUpRight size={18} />
          </Link>
          <ul className="tag-list tech-strip" aria-label="Development toolkit">
            {dev.skills.slice(0, 6).map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 08 / INSIGHTS SECTION */}
      <section className="section insights-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              Guides for planning development
            </div>
            <h2>
              BEFORE<br />
              THE BUILD.
            </h2>
          </div>
          <Link className="text-link" href="/insights">
            All development guides <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="insights-grid">
          {insights.map((insight) => (
            <Link
              key={insight.slug}
              className="insight-card"
              href={`/insights/${insight.slug}`}
            >
              <div className={`insight-art ${insight.artClass}`} aria-hidden="true">
                <span>{insight.artBanner}</span>
                <ArrowUpRight size={24} />
              </div>
              <div className="insight-category mono">{insight.category}</div>
              <h3>{insight.title}</h3>
              <span className="text-link">
                Read the guide <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 09 / FAQ SECTION */}
      <section className="section faq-section" id="faq">
        <div>
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            Scope, costs and working together
          </div>
          <h2>
            BEFORE<br />
            WE START.
          </h2>
          <Link className="text-link" href="/contact">
            Discuss your requirements <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="faq-list">
          <details>
            <summary>
              How much does a custom website or application cost?
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-plus"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </summary>
            <p>
              Pricing depends on the scope: page count, complex integrations, role-based
              permissions, database schema, and custom design needs. Send your brief
              or current site link to receive a clear proposal with fixed deliverables.
            </p>
          </details>
          <details>
            <summary>
              Do you work on both frontend and backend?
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-plus"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </summary>
            <p>
              Yes. I build the complete application: designing clean responsive UIs,
              writing backend server logic, configuring databases, setting up authentication,
              and deploying production infrastructure.
            </p>
          </details>
          <details>
            <summary>
              What is the typical project timeline?
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-plus"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </summary>
            <p>
              Marketing sites typically take 2–3 weeks, while comprehensive web applications
              and internal business platforms range from 4–8 weeks depending on integration
              depth.
            </p>
          </details>
          <details>
            <summary>
              How does collaboration and handover work?
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-plus"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
            </summary>
            <p>
              You communicate directly with me via Slack, WhatsApp, or email. We review
              interactive staging builds weekly, and upon launch, you receive full repository
              access, deployment guides, and post-launch support.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
