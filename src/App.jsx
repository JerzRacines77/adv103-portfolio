import { useEffect, useState } from "react";
import "./App.css";

const companies = [
  {
    id: "1-1-matainc",
    title: "1.1 Matainc",
    number: "1.1",
    company: "Matainc",
    side: "left",
    date: "Add visit date",
    image:
      "/images/1.1matainc/930123102_1690945552499014_5826508924493978738_n.jpg",
    additionalImage:
      "/images/1.1matainc/928785899_1461345786185110_1474909882397505006_n.jpg",
    certificate: "/images/1.1matainc/certificate.jpg",
    learnings: [
      "Observed how a professional workplace organizes its teams and daily responsibilities.",
      "Connected classroom concepts with the tools and processes used in the field.",
      "Noted the importance of communication, collaboration, and attention to detail.",
      "Reflected on skills to continue developing for a future career.",
    ],
  },
  {
    id: "1-2-mariosoft",
    title: "1.2 Mariosoft",
    number: "1.2",
    company: "Mariosoft",
    side: "right",
    date: "Add visit date",
    image:
      "/images/1.2mariosoft/931246137_1155673797051643_4778638892282780959_n.jpg",
    additionalImage:
      "/images/1.2mariosoft/928731017_1501626321810904_356642653419971966_n.jpg",
    certificate: "/images/1.2mariosoft/certificate.jpg",
    learnings: [
      "Saw how technology work can turn ideas and user needs into practical solutions.",
      "Learned why testing and careful problem-solving matter throughout a project.",
      "Recognized the value of clear communication between technical teams and clients.",
      "Identified new areas of software and IT work to explore further.",
    ],
  },
  {
    id: "3-1-rivenit",
    title: "3.1 RivenIT",
    number: "3.1",
    company: "RivenIT",
    side: "left",
    date: "Add visit date",
    image:
      "/images/3.1rivenit/931925620_1066834399758879_7664785368506012969_n.jpg",
    additionalImage:
      "/images/3.1rivenit/931063021_1138001245541203_6929904006605012155_n.jpg",
    certificate: "/images/3.1rivenit/certificate.jpg",
    learnings: [
      "Gained a closer look at how IT services support an organization's needs.",
      "Noticed how reliable systems depend on planning, maintenance, and teamwork.",
      "Connected technical knowledge with the importance of security and responsible practice.",
      "Reflected on how adaptability helps professionals keep pace with changing technology.",
    ],
  },
  {
    id: "3-2-pagasa",
    title: "3.2 PAGASA",
    number: "3.2",
    company: "PAGASA",
    side: "right",
    date: "Add visit date",
    image:
      "/images/3.2pagasa/932588964_1442882544677627_4482490430710436493_n.jpg",
    additionalImage:
      "/images/3.2pagasa/932391739_2247780622433883_5472366235006791484_n.jpg",
    certificate: "/images/3.2pagasa/certificate.jpg",
    learnings: [
      "Learned how weather information can help communities prepare and make decisions.",
      "Appreciated the role of observation, data, and forecasting in public service.",
      "Saw why accurate, timely communication is essential when sharing important updates.",
      "Reflected on the impact of science and technology on everyday life and safety.",
    ],
  },
];

function PortfolioImage({ src, alt, variant = "photo" }) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className={`image-frame image-frame--${variant}`}>
      {unavailable ? (
        <div className="image-fallback" role="img" aria-label={`${alt} unavailable`}>
          <span className="fallback-icon" aria-hidden="true">
            ◇
          </span>
          <span>{variant === "certificate" ? "Add certificate image" : "Image unavailable"}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setUnavailable(true)}
        />
      )}
    </div>
  );
}

function CompanySection({ entry, index }) {
  return (
    <article
      className={`company-section company-section--${entry.side}`}
      id={entry.id}
      aria-labelledby={`${entry.id}-heading`}
    >
      <header className="company-heading">
        <span className="section-number" aria-label={`Visit ${entry.number}`}>
          {entry.number}
        </span>
        <div>
          <p className="eyebrow">Company visit {String(index + 1).padStart(2, "0")}</p>
          <h2 id={`${entry.id}-heading`}>{entry.company}</h2>
        </div>
        <span className="visit-date">{entry.date}</span>
      </header>

      <div className="company-content">
        <div className="company-visual">
          <div className="photo-grid">
            <PortfolioImage
              src={entry.image}
              alt={`${entry.company} educational tour visit`}
            />
            {entry.additionalImage && (
              <PortfolioImage
                src={entry.additionalImage}
                alt={`${entry.company} tour photo`}
              />
            )}
          </div>
          <div className="certificate-card">
            <div className="certificate-heading">
              <span className="certificate-mark" aria-hidden="true">
                ✳
              </span>
              <div>
                <p className="eyebrow">Tour record</p>
                <h3>Certificate</h3>
              </div>
            </div>
            <PortfolioImage
              src={entry.certificate}
              alt={`${entry.company} educational tour certificate`}
              variant="certificate"
            />
          </div>
        </div>

        <section className="reflection-card" aria-labelledby={`${entry.id}-learnings`}>
          <p className="eyebrow">Field notes · {entry.number}</p>
          <h3 id={`${entry.id}-learnings`}>Learnings &amp; Reflections</h3>
          <ul>
            {entry.learnings.map((learning) => (
              <li key={learning}>{learning}</li>
            ))}
          </ul>
          {entry.journalExcerpt && (
            <blockquote className="journal-excerpt">
              <span className="eyebrow">From the journal</span>
              <p>{entry.journalExcerpt}</p>
            </blockquote>
          )}
        </section>
      </div>
    </article>
  );
}

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem("adv103-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState(companies[0].id);

  useEffect(() => {
    window.localStorage.setItem("adv103-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = companies
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.1, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const activeEntry = companies.find(({ id }) => id === activeSection) ?? companies[0];

  return (
    <div className="portfolio" data-theme={theme}>
      <header className="site-header">
        <div className="topline">
          <a className="wordmark" href="#top" aria-label="ADV103 portfolio home">
            ADV<span>103</span>
          </a>
          <span className="course-label">Educational tour · field journal</span>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span className="theme-icon" aria-hidden="true">
              {theme === "dark" ? "☼" : "◐"}
            </span>
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>
        </div>
        <div className="hero" id="top">
          <p className="eyebrow hero-kicker">Learning beyond the classroom</p>
          <h1>ADV103 EDUCATIONAL TOUR PORTFOLIO</h1>
          <p className="hero-subtitle">
            A record of places visited, ideas discovered, and lessons carried forward.
          </p>
          <span className="hero-rule" aria-hidden="true" />
          <div className="hero-meta" aria-label="Portfolio contents">
            <span>Four company visits</span>
            <span aria-hidden="true">·</span>
            <span>One learning journey</span>
          </div>
        </div>
      </header>

      <main className="page-content">
        <div className="journey-intro">
          <div>
            <p className="eyebrow">The itinerary</p>
            <h2>Explore the journey</h2>
          </div>
          <p>
            Four stops. New perspectives at every turn. Select a number to jump to
            a visit.
          </p>
        </div>

        <nav className="section-nav" aria-label="Company visit sections">
          {companies.map((entry) => (
            <a
              key={entry.id}
              href={`#${entry.id}`}
              className={activeSection === entry.id ? "is-active" : ""}
              aria-current={activeSection === entry.id ? "location" : undefined}
              aria-label={`Jump to visit ${entry.number}, ${entry.company}`}
            >
              <span>{entry.number}</span>
              <span className="nav-company">{entry.company}</span>
            </a>
          ))}
        </nav>

        <div className="active-status" aria-live="polite">
          <span className="status-dot" aria-hidden="true" />
          Currently exploring: <strong>{activeEntry.title}</strong>
        </div>

        <div className="company-list">
          {companies.map((entry, index) => (
            <CompanySection key={entry.id} entry={entry} index={index} />
          ))}
        </div>
      </main>

      <footer className="site-footer">
        <span>ADV103 · Educational Tour Portfolio</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
