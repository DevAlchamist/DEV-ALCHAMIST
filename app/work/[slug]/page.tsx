import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "../../../components/Icons";
import developerData from "../../../data/developer.json";

export function generateStaticParams() {
  return developerData.projects.map((p) => ({
    slug: p.slug,
  }));
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const projectIndex = developerData.projects.findIndex((p) => p.slug === params.slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = developerData.projects[projectIndex] as (typeof developerData.projects)[number] & {
    location?: string;
    role?: string;
  };
  const nextProject =
    developerData.projects[(projectIndex + 1) % developerData.projects.length];

  return (
    <>
      {/* 00 / CASE TOP */}
      <section className="section case-top">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <Link href="/work">Work</Link>
          </span>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.name}</span>
          </span>
        </nav>
        <div className="case-heading">
          <div>
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              {project.category} · {project.location || "Worldwide"}
            </div>
            <h1>
              {project.name}
              <span className="title-period">.</span>
            </h1>
          </div>
          {project.url && (
            <a
              className="text-link"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              View the project website
              <ArrowUpRight size={20} />
            </a>
          )}
        </div>
        <p className="case-headline">{project.tagline || project.description}</p>
      </section>

      {/* FULL-WIDTH HERO IMAGE SHOWCASE */}
      <div
        className="case-cover"
        style={{
          "--project-color": project.color || "#ded1bb",
        } as React.CSSProperties}
      >
        <img
          src={project.image}
          alt={`${project.name} primary screen`}
          width={1250}
          height={712}
          fetchPriority="high"
        />
      </div>

      {/* FACTS BAND */}
      <div className="section case-facts-band">
        <dl className="project-facts">
          <div>
            <dt>Project</dt>
            <dd>{project.title || project.name}</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>{project.role || "Full-Stack Development & Architecture"}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year || "2026"}</dd>
          </div>
          <div>
            <dt>Business</dt>
            <dd>{project.category} · {project.location || project.status}</dd>
          </div>
        </dl>
      </div>

      {/* 01 / CONTEXT & NARRATIVE */}
      <section className="section case-narrative">
        <div className="case-chapter">
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            01 / Context &amp; approach
          </div>
        </div>
        <div>
          <p className="large-copy case-introduction">
            {project.description}
          </p>
          <div className="case-story-columns">
            <article>
              <h2>The challenge &amp; requirements</h2>
              <p>{project.challenge}</p>
            </article>
            <article>
              <h2>System design &amp; solutions</h2>
              <p>{project.solution}</p>
            </article>
          </div>
        </div>
      </section>

      {/* 02 / INSIDE THE BUILD */}
      <section className="section case-build">
        <div className="case-build-heading">
          <div className="eyebrow light">
            <span className="square" aria-hidden="true"></span>
            02 / Inside the build
          </div>
          <h2>
            WHAT I<br />
            DESIGNED<br />
            &amp; BUILT.
          </h2>
          <ul
            className="tag-list tag-list-dark case-stack"
            aria-label="Project technologies and disciplines"
          >
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="case-build-content">
          <ul className="case-features">
            {project.features?.map((f, i) => (
              <li key={i}>
                <span className="mono">
                  0{i + 1} · {f.title}
                </span>
                <span>{f.desc}</span>
              </li>
            ))}
          </ul>

          <div className="case-build-decisions">
            <article>
              <h3>High performance &amp; sub-second loads</h3>
              <p>
                Eliminated hydration layout shifts, lazy-loaded off-screen modules,
                and structured API response formats for rapid client caching.
              </p>
            </article>
            <article>
              <h3>Predictable component architecture</h3>
              <p>
                Decoupled design tokens, validated data shapes at the network edge,
                and guaranteed strict TypeScript typing from state store to template.
              </p>
            </article>
          </div>

          {/* SECONDARY SCREENSHOT SHOWCASE (Repeated project image placeholder so user can easily spot and swap) */}
          <figure className="case-detail-image" style={{ marginTop: "48px" }}>
            <img
              src={project.image}
              width={1250}
              height={712}
              alt={`${project.name} secondary interface screen`}
              style={{
                width: "100%",
                height: "auto",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: "0 16px 48px rgba(0,0,0,0.25)",
              }}
              loading="lazy"
            />
            <figcaption style={{ marginTop: "12px", color: "#b8b6ae", fontSize: "14px" }}>
              Core workflow interface and administrative management views for {project.name}.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 03 / DELIVERED RESULT */}
      <section className="section case-outcome">
        <div>
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            03 / The delivered result
          </div>
          <h2>
            THE FINISHED<br />
            PRODUCT.
          </h2>
        </div>
        <div>
          <p className="large-copy">
            The finished application was successfully engineered and deployed, delivering
            smooth client onboarding, responsive performance on any screen size, and verified
            reliability under production loads.
          </p>
          <nav className="case-connections" aria-label="Related development services">
            <Link href="/services">
              Website &amp; web application development <ArrowUpRight size={18} />
            </Link>
            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer">
                Launch live site: {project.name} <ArrowUpRight size={18} />
              </a>
            )}
          </nav>
          <div style={{ marginTop: "32px" }}>
            <Link className="button-link" href="/contact">
              <span>Discuss a similar project</span>
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* NEXT CASE STUDY */}
      <section className="section next-project case-next">
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Next case study
        </div>
        <Link href={`/work/${nextProject.slug}`}>
          <img
            src={nextProject.image}
            width={720}
            height={410}
            loading="lazy"
            alt={`${nextProject.name} website preview`}
          />
          <div>
            <span className="mono">{nextProject.category}</span>
            <h2>{nextProject.name}</h2>
          </div>
          <ArrowUpRight size={24} />
        </Link>
      </section>
    </>
  );
}
