import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "../../components/Icons";
import developerData from "../../data/developer.json";

export const metadata = {
  title: "Development Services | Websites, Apps & Custom Software | " + developerData.developer.name,
  description: "Websites, web applications, custom business software, desktop tools and mobile apps by " + developerData.developer.name,
};

export default function ServicesPage() {
  const services = developerData.services;

  return (
    <>
      {/* 01 / PAGE INTRO */}
      <section className="page-intro section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Services</span>
          </span>
        </nav>
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Freelance design and software development
        </div>
        <h1>
          WEBSITES.<br />
          <span className="accent">APPS &amp; SOFTWARE.</span>
        </h1>
        <div className="page-intro-bottom">
          <p>
            Work directly with a freelance designer and developer on a custom website,
            web application, business system, desktop tool or mobile app. Choose the
            service that fits your customers’ or team’s needs. I work remotely with
            businesses worldwide.
          </p>
          <Link className="button-link button-dark" href="/contact">
            <span>Tell me what you need</span>
            <ArrowUpRight size={24} />
          </Link>
        </div>
      </section>

      {/* 02 / SERVICES SECTION */}
      <section className="services-section section" id="services">
        <div className="services-intro">
          <div className="eyebrow light">
            <span className="square" aria-hidden="true"></span>
            Web, desktop and mobile development
          </div>
          <h2>
            NOT JUST<br />
            A WEBSITE<span className="title-period">.</span>
          </h2>
          <p>
            I develop customer-facing websites and apps, plus the dashboards, databases
            and{" "}
            <Link href="/services/custom-business-software">
              business tools
            </Link>{" "}
            used to manage the work behind them.
          </p>
          <span className="services-asterisk" aria-hidden="true">
            ✳
          </span>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              data-reveal="true"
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

      {/* 03 / SERVICE PRINCIPLES */}
      <section className="section service-principles">
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Choosing the development approach
        </div>
        <div>
          <h2>
            DEFINE THE JOB.<br />
            THEN THE TECHNOLOGY.
          </h2>
          <p className="large-copy">
            A product catalogue, a customer app and an inventory workflow need
            different interfaces and systems. I help establish the users,
            information and actions before proposing a build.
          </p>
          <p>
            I handle the design and development directly, including frontend code,
            backend connections, data and deployment. The proposal defines the
            deliverables, review stages, estimated schedule and post-launch
            responsibilities so you know what the project includes.
          </p>
          <Link className="text-link" href="/work">
            Explore delivered websites and platforms <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>

      {/* 04 / PROCESS SECTION */}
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
          <li data-reveal="true">
            <span className="process-number">01</span>
            <h3>Discover</h3>
            <p>
              I review your users, current process and required features, then
              define the first release and what it needs to connect with.
            </p>
          </li>
          <li data-reveal="true">
            <span className="process-number">02</span>
            <h3>Design</h3>
            <p>
              I plan the screens and navigation, then design how users complete
              the main tasks on their intended devices.
            </p>
          </li>
          <li data-reveal="true">
            <span className="process-number">03</span>
            <h3>Develop</h3>
            <p>
              I build the interface, data structures, backend rules and
              integrations, sharing working features for review.
            </p>
          </li>
          <li data-reveal="true">
            <span className="process-number">04</span>
            <h3>Test</h3>
            <p>
              I check complete workflows, permissions, error cases, responsive
              layouts and performance before the release.
            </p>
          </li>
          <li data-reveal="true">
            <span className="process-number">05</span>
            <h3>Launch</h3>
            <p>
              I deploy the agreed product, document the handover and confirm
              the maintenance or support arrangements.
            </p>
          </li>
        </ol>
      </section>

      {/* 05 / FAQ SECTION */}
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
            Discuss your requirements <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="faq-list">
          <details>
            <summary>
              How much does a custom website cost?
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
              The price depends on the design, page templates, content management,
              integrations and migration work. A restaurant website and a large
              industrial catalogue are different projects, even if both have a
              similar page count. Send your current URL or a short brief, and I can
              define the deliverables and estimate the work.
            </p>
          </details>

          <details>
            <summary>
              Can you develop both the frontend and backend?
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
              Yes. I work on the interface people use and the database, authentication,
              APIs and application rules behind it. For example, a product-management
              screen needs to display information, check who can edit it and save
              changes through the backend. I develop those parts together.
            </p>
          </details>

          <details>
            <summary>
              Can you build a custom CRM or inventory system?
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
              Yes. I can develop customer and supplier records, product management,
              stock-related workflows, quotations, approvals and reporting. I first
              review how your staff work and which information is shared, then define
              the first version and any connections to existing software.
            </p>
          </details>

          <details>
            <summary>
              Do you develop mobile apps for iOS and Android?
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
              Yes. I develop cross-platform mobile applications, including
              customer-facing products and internal staff tools. Shared code can
              cover interfaces and application logic, while device testing,
              permissions, signing and release preparation are planned for each target
              platform.
            </p>
          </details>

          <details>
            <summary>
              Can you replace an existing WordPress website?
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
              Yes. I assess the current pages, content, forms, integrations and URLs
              before planning a rebuild. The migration can include content transfer
              and permanent redirects to preserve useful addresses. Rebuilds replace
              fragile plugins with custom, fast-loading, secure code.
            </p>
          </details>

          <details>
            <summary>
              Do you work with businesses internationally?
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
              Yes. I work remotely with clients in India, UAE, GCC countries and
              internationally. I use calls, shared requirements and reviewable
              development stages, with communication times and feedback
              responsibilities agreed at the start.
            </p>
          </details>

          <details>
            <summary>
              Can you integrate payments and other business systems?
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
              Yes, when the provider supports the required business and use case. I
              review the API, authentication, data access and error handling before
              confirming the integration. Payment-provider onboarding, service fees and
              merchant approval are separate from the development work.
            </p>
          </details>

          <details>
            <summary>
              How long will development take?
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
              I estimate a schedule after reviewing the features, content, integrations
              and migration requirements. The proposal sets out stages and dependencies
              so you know what I need from you and when you can review the work. A
              focused first release can be planned separately from later additions.
            </p>
          </details>

          <details>
            <summary>
              What support is available after launch?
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
              I agree the handover and support scope in the proposal. That can cover
              maintenance, hosting responsibilities, updates or further development.
              You will know who manages the application and how changes are requested
              after release.
            </p>
          </details>

          <details>
            <summary>
              Can you build a dedicated desktop application?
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
              Yes. I use modern web technologies packaged for installed business
              applications, including interfaces for records, documents and operational
              tasks. The target operating systems, local data requirements,
              installation and update process are established for each project.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
