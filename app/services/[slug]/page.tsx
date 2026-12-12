import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "../../../components/Icons";
import developerData from "../../../data/developer.json";

export function generateStaticParams() {
  return developerData.services.map((s) => ({
    slug: s.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = developerData.services.find((s) => s.slug === params.slug);
  if (!service) {
    notFound();
  }

  const otherServices = developerData.services.filter((s) => s.slug !== service.slug);
  const relatedProjects = developerData.projects.slice(0, 2);

  return (
    <>
      {/* 01 / BREADCRUMB WRAP */}
      <div className="section breadcrumb-wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <Link href="/services">Services</Link>
          </span>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </span>
        </nav>
      </div>

      {/* 02 / PAGE INTRO */}
      <section className="page-intro section">
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Development &amp; architecture service
        </div>
        <h1>{service.title.toUpperCase()}<span className="title-period">.</span></h1>
        <div className="page-intro-bottom">
          <p>{service.description}</p>
          <Link className="button-link button-dark" href="/contact">
            <span>Enquire about this service</span>
            <ArrowUpRight size={22} />
          </Link>
        </div>
      </section>

      {/* 03 / SERVICE DETAIL GRID */}
      <section className="section service-detail">
        <aside className="service-sidebar">
          <span className="mono" style={{ color: "#a52a18" }}>
            DIRECT COLLABORATION
          </span>
          <h2>Work directly with the engineer.</h2>
          <p>
            No account managers or communication silos. I design the screens,
            model the data, build the APIs, and deploy your product end-to-end.
          </p>
          <div style={{ marginTop: "24px" }}>
            <Link className="text-link" href="/contact">
              Discuss your scope <ArrowUpRight size={18} />
            </Link>
          </div>
        </aside>

        <div className="service-body">
          <div>
            <p className="large-copy">
              A well-architected {service.title.toLowerCase()} connects your business
              directly to users, eliminates manual bottlenecks, and scales cleanly
              as your operations grow.
            </p>
          </div>

          <div>
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              Core deliverables
            </div>
            <h2>WHAT THIS INCLUDES<span className="title-period">.</span></h2>
            <ul className="service-features">
              {service.deliverables?.map((d, i) => (
                <li key={i}>
                  <span className="mono">0{i + 1}</span>
                  <div>
                    <h3>{d}</h3>
                    <p>
                      Engineered cleanly with strict validation, accessible UI patterns,
                      and maintainable code structured for future iterations.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              Execution &amp; handover
            </div>
            <h2>TAILORED ARCHITECTURE<span className="title-period">.</span></h2>
            <p>
              I take your operational requirements and translate them into a focused,
              production-ready system. From component composition and state management
              to serverless APIs and database modeling, every piece is verified on real
              devices through weekly staging builds.
            </p>
            <p>
              You receive complete source repository ownership, structured documentation,
              and a verified production deployment configured on your cloud infrastructure.
            </p>
          </div>

          <div className="service-next">
            <span className="mono">OTHER DEVELOPMENT SERVICES</span>
            <div>
              {otherServices.slice(0, 3).map((other) => (
                <Link key={other.slug} href={`/services/${other.slug}`}>
                  <span>{other.title}</span>
                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 / RELATED WORK */}
      <section className="section related-work">
        <div>
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            Selected case studies
          </div>
          <h2>
            RELATED<br />
            WORK<span className="title-period">.</span>
          </h2>
          <p>
            Explore delivered websites, applications, and internal business systems
            built with tailored interfaces and production backends.
          </p>
          <div style={{ marginTop: "24px" }}>
            <Link className="text-link" href="/work">
              All case studies <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="work-grid">
          {relatedProjects.map((project, idx) => (
            <Link
              key={project.slug}
              className="project-card"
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

      {/* 05 / FAQ SECTION */}
      <section className="section faq-section" id="faq">
        <div>
          <div className="eyebrow">
            <span className="square" aria-hidden="true"></span>
            Common Questions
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
              How do we get started?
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
              Send an overview of what you are looking to build. We schedule an initial
              call to clarify user roles, features, and timeline, after which I prepare
              a fixed-scope milestone proposal.
            </p>
          </details>
          <details>
            <summary>
              Can this connect with our current systems?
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
              Yes. I evaluate your existing databases, APIs, and authentication providers
              before finalizing the architecture to ensure seamless data flow.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
