import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "../../components/Icons";
import developerData from "../../data/developer.json";

export const metadata = {
  title: "About | " + developerData.developer.name,
  description: "About " + developerData.developer.name + ", Full-Stack Developer based in New Delhi.",
};

export default function AboutPage() {
  const dev = developerData.developer;
  const experiences = developerData.experiences;

  return (
    <>
      {/* 01 / PAGE INTRO */}
      <section className="page-intro section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </span>
        </nav>
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Independent developer / {dev.location} &amp; worldwide
        </div>
        <h1>
          {dev.name.toUpperCase()}.<br />
          <span className="accent">FULL-STACK DEVELOPER.</span>
        </h1>
        <div className="page-intro-bottom">
          <p>
            {dev.bio} I design interfaces and engineer full-stack platforms,
            APIs, and custom business software. You collaborate directly with me
            from requirements through deployment.
          </p>
          <Link className="button-link button-dark" href="/contact">
            <span>Work with me</span>
            <ArrowUpRight size={22} />
          </Link>
        </div>
      </section>

      {/* 02 / EDITORIAL STORY SECTION */}
      <section className="about-section section">
        <div className="about-image">
          <img src={dev.aboutPortrait} alt={dev.name} />
          <span className="about-caption mono">
            {dev.name.toUpperCase()} · {dev.location.toUpperCase()}
          </span>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            The person you will work with
          </div>
          <h2>
            ONE DEVELOPER.<br />
            THE WHOLE<br />
            <span className="accent">PICTURE.</span>
          </h2>
          <p className="about-lead">
            I’m {dev.name}. I work across interface design, frontend development,
            and the backend systems that power modern software.
          </p>
          <p>
            My work covers high-concurrency platforms, mental wellness ecosystems,
            AI-powered conversational engines, and administrative school management tools.
          </p>
          <p>
            You deal with me directly from the initial brief through design, development,
            and launch. No account managers or communication silos—just rapid iterations,
            regular review staging links, and production-ready code.
          </p>

          <ul className="tag-list tech-strip" aria-label="Development toolkit">
            {dev.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 / PRINCIPLES SECTION */}
      <section className="section principles">
        <div>
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            Working together
          </div>
          <h2>
            HOW I WORK<br />
            WITH CLIENTS<span className="title-period">.</span>
          </h2>
          <p className="section-intro" style={{ marginTop: "20px" }}>
            Simple rules that keep projects on schedule, within budget, and transparent.
          </p>
        </div>

        <div>
          <article>
            <span className="mono" style={{ color: "var(--orange)" }}>01 / DIRECT ACCESS</span>
            <h2>You speak directly with the engineer building your product.</h2>
            <p>
              Questions get answered immediately without multi-tier agency lag or
              translating technical constraints through intermediaries.
            </p>
          </article>
          <article>
            <span className="mono" style={{ color: "var(--orange)" }}>02 / DEFINED SCOPE</span>
            <h2>Deliverables, APIs, and schedules agreed upfront.</h2>
            <p>
              Every milestone, review stage, and integration dependency is defined in
              writing before build begins so there are no surprises.
            </p>
          </article>
          <article>
            <span className="mono" style={{ color: "var(--orange)" }}>03 / WORKING PROGRESS</span>
            <h2>Live staging builds instead of waiting weeks in the dark.</h2>
            <p>
              You test working interfaces and workflows directly on your own devices
              as features are completed, giving feedback while changes are fast.
            </p>
          </article>
          <article>
            <span className="mono" style={{ color: "var(--orange)" }}>04 / COMPLETE HANDOVER</span>
            <h2>Full repository ownership and clean documentation.</h2>
            <p>
              You receive full source code ownership, environment documentation, and
              automated deployment pipelines so your team stays in control.
            </p>
          </article>
        </div>
      </section>

      {/* 04 / EXPERIENCE HISTORY */}
      <section className="section tools-section">
        <div className="eyebrow light">
          <span className="square" aria-hidden="true"></span>
          Work History &amp; Roles
        </div>
        <h2>
          EXPERIENCE<span className="title-period">.</span>
        </h2>
        <p className="large-copy">
          Previous engineering roles across startups, product agencies, and enterprise teams.
        </p>

        <div style={{ marginTop: "48px", display: "flex", flexDirection: "column", gap: "28px" }}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="about-experience-row"
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                gap: "28px",
                borderTop: "1px solid rgba(255, 255, 255, 0.18)",
                paddingTop: "26px",
              }}
            >
              <div className="mono" style={{ color: "#aaa9a3", fontSize: "12px" }}>
                {exp.dates}
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                  {exp.logo && (
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      style={{ width: "22px", height: "22px", objectFit: "contain" }}
                    />
                  )}
                  <h3 style={{ fontSize: "21px", margin: 0, color: "var(--paper)" }}>
                    {exp.role} · <span style={{ color: "var(--orange)" }}>{exp.company}</span>
                  </h3>
                </div>
                <p style={{ color: "#b8b6ae", fontSize: "15px", lineHeight: 1.7, maxWidth: "none" }}>
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 / PROCESS */}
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
            testing and deployment.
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
    </>
  );
}
