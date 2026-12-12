import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "../../../components/Icons";
import developerData from "../../../data/developer.json";

export function generateStaticParams() {
  return developerData.insights.map((i) => ({
    slug: i.slug,
  }));
}

export default function InsightDetailPage({ params }: { params: { slug: string } }) {
  const insightIndex = developerData.insights.findIndex((i) => i.slug === params.slug);
  if (insightIndex === -1) {
    notFound();
  }

  const insight = developerData.insights[insightIndex];
  const nextInsight =
    developerData.insights[(insightIndex + 1) % developerData.insights.length];
  const dev = developerData.developer;

  return (
    <article className="article-page">
      {/* ARTICLE HEADER */}
      <div className="section article-header">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <Link href="/insights">Insights</Link>
          </span>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{insight.title}</span>
          </span>
        </nav>
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          {insight.category}
        </div>
        <h1>{insight.title}</h1>
        <p className="large-copy">{insight.summary}</p>

        <div className="article-byline">
          <img
            src={dev.heroPortrait}
            width={40}
            height={40}
            alt={dev.name}
          />
          <div>
            <Link rel="author" href="/about">
              <span>Written by {dev.name}</span>
            </Link>
            <time dateTime="2026-11-26">{insight.date || "November 2026"}</time>
          </div>
          <span className="mono">{insight.readTime || "5 MIN READ"}</span>
        </div>
      </div>

      {/* ARTICLE LAYOUT (TOC + BODY) */}
      <div className="section article-layout">
        <nav className="article-toc" aria-label="Article contents">
          <span className="mono">IN THIS ARTICLE</span>
          {insight.sections?.map((sec, i) => (
            <a key={i} href={`#section-${i + 1}`}>
              {sec.heading}
            </a>
          ))}
        </nav>

        <div className="article-body">
          <div
            className={`insight-art ${insight.artClass}`}
            style={{ marginBottom: "45px" }}
            aria-hidden="true"
          >
            <span>{insight.artBanner}</span>
          </div>

          {insight.sections?.map((sec, i) => (
            <section key={i} id={`section-${i + 1}`}>
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </section>
          ))}

          {/* ARTICLE CTA CALLOUT */}
          <div className="article-cta">
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              Have questions about your project scope?
            </div>
            <h3>Let’s review your requirements and architecture.</h3>
            <p>
              Reach out directly for practical technical guidance on stack selection,
              timeline planning, or code architecture.
            </p>
            <Link className="button-link" href="/contact">
              <span>Discuss your build</span>
              <ArrowUpRight size={20} />
            </Link>
            <Link className="text-link" href="/services">
              Explore development services <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* NEXT GUIDE */}
          <div style={{ marginTop: "60px", borderTop: "1px solid var(--line)", paddingTop: "36px" }}>
            <span className="mono" style={{ color: "var(--gray)", fontSize: "12px" }}>
              NEXT GUIDE
            </span>
            <Link
              href={`/insights/${nextInsight.slug}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "24px",
                marginTop: "12px",
              }}
            >
              <h2 style={{ fontSize: "clamp(24px, 3vw, 40px)", margin: 0 }}>{nextInsight.title}</h2>
              <ArrowUpRight size={28} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
