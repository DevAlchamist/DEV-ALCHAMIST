"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "../../components/Icons";
import developerData from "../../data/developer.json";

export default function ContactPage() {
  const dev = developerData.developer;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Web Application",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section contact-page">
      <div className="contact-intro">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </span>
        </nav>
        <div className="eyebrow">
          <span className="square" aria-hidden="true"></span>
          Start a conversation
        </div>
        <h1>
          LET’S TALK<br />
          ABOUT YOUR<br />
          <span className="accent">PROJECT.</span>
        </h1>
        <p>
          Tell me about your website, web application, or custom software project.
          Share who will use it, the problems to solve, and your target launch window.
          I work directly with founders and teams worldwide.
        </p>

        <div className="contact-methods">
          <a href={`mailto:${dev.email}`}>
            <span className="mono">EMAIL DIRECTLY</span>
            {dev.email}
            <ArrowUpRight size={20} />
          </a>
          <a href={dev.social.linkedin} target="_blank" rel="noreferrer">
            <span className="mono">CONNECT ON LINKEDIN</span>
            {dev.name}
            <ArrowUpRight size={20} />
          </a>
          <a href={dev.social.instagram} target="_blank" rel="noreferrer">
            <span className="mono">INSTAGRAM</span>
            @irl_introvert
            <ArrowUpRight size={20} />
          </a>
        </div>

        <span className="mono contact-market">
          {dev.location.toUpperCase()} / WORLDWIDE
        </span>
      </div>

      <div className="contact-form-wrap">
        {submitted ? (
          <div className="form-success">
            <div className="eyebrow">
              <span className="square" aria-hidden="true"></span>
              BRIEF RECEIVED
            </div>
            <h2>THANK YOU.</h2>
            <p>
              I’ve received your project details and will review your requirements.
              I’ll respond directly to <strong>{formData.email}</strong> within 24 hours.
            </p>
            <button
              type="button"
              className="button-link"
              onClick={() => setSubmitted(false)}
            >
              <span>Send another message</span>
              <ArrowUpRight size={18} />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-heading">
              <span className="mono">YOUR NEXT PROJECT</span>
              <span className="mono">* REQUIRED</span>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Your name *</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="What should I call you?"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Your email *</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Where can I reach you?"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="projectType">Project type <span>(website, web app, software)</span></label>
              <select
                id="projectType"
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              >
                <option value="Web Application">Web Application</option>
                <option value="Custom Website">Website Design &amp; Development</option>
                <option value="Business Software">Custom Business Software</option>
                <option value="Desktop App">Desktop Application</option>
                <option value="Mobile App">Mobile Application</option>
                <option value="E-Commerce">E-Commerce &amp; Ordering System</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="message">Tell me about your project *</label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="What is the goal of the project? What features or systems need to be built? What is your target timeline?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <p className="form-privacy">
              I only use these details to reply regarding your project scope.
            </p>

            <button
              type="submit"
              className="button-link"
              style={{ width: "100%" }}
            >
              <span>Send Project Brief</span>
              <ArrowUpRight size={22} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
