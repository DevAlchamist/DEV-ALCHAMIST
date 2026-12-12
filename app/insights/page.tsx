import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "../../components/Icons";
import developerData from "../../data/developer.json";

export const metadata = {
  title: "Insights | Guides by " + developerData.developer.name,
  description: "Practical engineering, planning, and web architecture guides for modern businesses.",
};

export default function InsightsPage() {
  const insights = developerData.insights;

  return (
    <>
      <section className="page-intro section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Insights</span>
          </span>
        </nav>
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Guides for planning development
        </div>
        <h1>
          BEFORE<br />
          <span className="accent">THE BUILD.</span>
        </h1>
        <div className="page-intro-bottom">
          <p>
            Observations, architecture decisions, and planning playbooks drawn from
            real client builds, performance profiling, and production web engineering.
          </p>
          <span className="mono">{insights.length} PLANNING GUIDES</span>
        </div>
      </section>

      <section className="section insights-listing">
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
              <h2>{insight.title}</h2>
              <p style={{ color: "var(--gray)", fontSize: "15px", lineHeight: 1.65, margin: "12px 0 0" }}>
                {insight.summary}
              </p>
              <span className="text-link">
                Read the guide <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
