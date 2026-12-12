import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "../../components/Icons";
import developerData from "../../data/developer.json";

export const metadata = {
  title: "Work | Projects by " + developerData.developer.name,
  description: "Explore websites, applications and platforms built by " + developerData.developer.name,
};

export default function WorkPage() {
  const projects = developerData.projects;

  return (
    <>
      <section className="page-intro section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Work</span>
          </span>
        </nav>
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Web applications, tools and production software
        </div>
        <h1>
          WEBSITES &amp;<br />
          <span className="accent">PLATFORMS I’VE BUILT.</span>
        </h1>
        <div className="page-intro-bottom">
          <p>
            Explore the platforms, generative AI applications, and custom software
            I’ve engineered. Each project highlights the technical challenge,
            architectural choices, and measurable outcomes.
          </p>
          <span className="mono">{projects.length} DELIVERED PROJECTS</span>
        </div>
      </section>

      <section className="section work-page">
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
                  <span>{String(idx + 1).padStart(2, "0")} / {project.status}</span>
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
                  <h2>{project.name}</h2>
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
    </>
  );
}
