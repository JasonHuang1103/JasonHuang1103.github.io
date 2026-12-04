import { useEffect, useMemo, useState } from "react";
import { profile } from "./content/profile";
import { publications } from "./content/publications";
import { projectsBlock } from "./content/projects";
import type { Publication } from "./content/types";
import mark from "./assets/mark.png";
import portrait from "./assets/portrait.jpg";

const sections = [
  { id: "home", label: "Home" },
  { id: "publications", label: "Publications" },
  { id: "projects", label: "Projects" }
];

const formatAuthors = (authors: string[], highlight: string) =>
  authors.map((author, index) => {
    const isHighlight = author.replace(/\*$/, "") === highlight;
    const separator = index < authors.length - 1 ? ", " : "";

    return (
      <span key={`${author}-${index}`}>
        {isHighlight ? <strong>{author}</strong> : author}
        {separator}
      </span>
    );
  });

const formatVenue = (pub: Publication) =>
  pub.kind === "Under Review"
    ? `Under review at ${pub.venue}`
    : `${pub.venue}${pub.kind === "Preprint" ? "," : ""} ${pub.year}`;

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.1 }
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const sortedPublications = useMemo(
    () => [...publications].sort((a, b) => b.year - a.year),
    []
  );

  const emailLink = useMemo(
    () => profile.links.find((link) => link.label === "Email"),
    [profile.links]
  );

  const otherLinks = useMemo(
    () => profile.links.filter((link) => link.label !== "Email"),
    [profile.links]
  );

  const emailText =
    emailLink?.href.replace(/^mailto:/, "") ??
    "jasonhuang1103@berkeley.edu";
  const emailDisplay = emailCopied ? "copied" : emailText;

  return (
    <div className="page">
      <nav className="top-nav">
        <div className="nav-inner">
          <a
            className="logo-button"
            href="#home"
            onClick={() => setActiveSection("home")}
            aria-label="Go to home section"
          >
            <img src={mark} alt="Portfolio mark" />
          </a>
          <div className="nav-links">
            {sections.map((section) => (
              <a
                key={section.id}
                className={
                  activeSection === section.id ? "nav-link active" : "nav-link"
                }
                href={`#${section.id}`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className="paper">
        <section className="section hero" id="home">
          <div className="hero-top">
            <div className="hero-text">
              <h1>{profile.name}</h1>
              <p className="hero-tagline">{profile.tagline}</p>
              <p className="hero-affiliation">
                {profile.affiliation}
                {profile.location ? ` · ${profile.location}` : ""}
              </p>
            </div>
            <div className="hero-portrait">
              <img src={portrait} alt="Portrait" />
            </div>
          </div>
          <div className="hero-links">
            {emailLink ? (
              <button
                type="button"
                className={`link-chip email-chip${emailCopied ? " copied" : ""}`}
                style={{ "--email-width": `${emailText.length}ch` } as React.CSSProperties}
                onClick={() => {
                  navigator.clipboard?.writeText(emailText);
                  setEmailCopied(true);
                  window.setTimeout(() => setEmailCopied(false), 500);
                }}
                aria-label={`Copy email address ${emailText}`}
              >
                <span className="email-label">Email</span>
                <span className="email-value" aria-live="polite">
                  {emailDisplay}
                </span>
              </button>
            ) : null}
            {otherLinks.map((link) => (
              <a key={link.label} className="link-chip" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <div className="about">
            <p>{profile.about}</p>
          </div>
        </section>

        <section className="section" id="publications">
          <h2>Publications</h2>
          <ul className="pub-list">
            {sortedPublications.map((pub) => (
              <li key={pub.title} className="pub">
                <h3>{pub.title}</h3>
                <p className="authors">
                  {formatAuthors(pub.authors, "Pohao Huang")}
                  {pub.authors.some((author) => author.endsWith("*"))
                    ? " (*equal contribution)"
                    : ""}
                </p>
                <p className="venue">{formatVenue(pub)}</p>
                {pub.links?.length ? (
                  <div className="link-row">
                    {pub.links.map((link) => (
                      <a key={link.label} href={link.href}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <section className="section" id="projects">
          <h2>{projectsBlock.title}</h2>

          {projectsBlock.sections.map((section) => (
            <div key={section.title} className="legacy-block">
              {section.href ? (
                <a className="legacy-header" href={section.href}>
                  {section.title}
                </a>
              ) : (
                <span className="legacy-header">{section.title}</span>
              )}
              <div className="legacy-links">
                {section.links.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
