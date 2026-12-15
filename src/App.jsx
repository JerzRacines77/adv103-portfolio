import { useEffect, useRef, useState } from "react";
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
      "/images/3.2pagasa/932391739_2247780622433883_5472366235006012155_n.jpg",
    learnings: [
      "Learned how weather information can help communities prepare and make decisions.",
      "Appreciated the role of observation, data, and forecasting in public service.",
      "Saw why accurate, timely communication is essential when sharing important updates.",
      "Reflected on the impact of science and technology on everyday life and safety.",
    ],
  },
];

function PortfolioImage({ src, alt, caption, onOpen, certificate = false }) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <button
      className={`image-frame${certificate ? " image-frame--certificate" : ""}`}
      type="button"
      aria-label={`Open ${caption} image`}
      onClick={() => onOpen({ src, alt, caption })}
      disabled={unavailable}
    >
      {unavailable ? (
        <span className="image-fallback" role="img" aria-label={`${alt} unavailable`}>
          Image unavailable
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setUnavailable(true)}
        />
      )}
    </button>
  );
}

function CompanySection({ entry, onOpenImage }) {
  const images = [
    {
      src: entry.image,
      alt: `${entry.company} educational tour visit`,
      caption: `${entry.company} — Tour Photo`,
    },
    {
      src: entry.additionalImage,
      alt: `${entry.company} educational tour`,
      caption: `${entry.company} — Additional Photo`,
    },
  ];

  if (entry.certificate) {
    images.push({
      src: entry.certificate,
      alt: `${entry.company} educational tour certificate`,
      caption: `${entry.company} — Certificate`,
      certificate: true,
    });
  }

  return (
    <div className="company-section-observer">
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
            <p className="visit-label">Company visit</p>
            <h2 id={`${entry.id}-heading`}>{entry.title}</h2>
          </div>
          <span className="visit-date">{entry.date}</span>
        </header>

        <div className="company-content">
          <section className="company-visual" aria-labelledby={`${entry.id}-photos`}>
            <h3 id={`${entry.id}-photos`}>Tour photos</h3>
            <div className="photo-grid">
              {images.map((image) => (
                <PortfolioImage
                  key={image.caption}
                  {...image}
                  onOpen={onOpenImage}
                />
              ))}
            </div>
          </section>

          <section
            className="reflection-card"
            aria-labelledby={`${entry.id}-learnings`}
          >
            <h3 id={`${entry.id}-learnings`}>Learnings &amp; Reflections</h3>
            <ul>
              {entry.learnings.map((learning) => (
                <li key={learning}>{learning}</li>
              ))}
            </ul>
            {entry.journalExcerpt && (
              <blockquote className="journal-excerpt">
                <h4>From the journal</h4>
                <p>{entry.journalExcerpt}</p>
              </blockquote>
            )}
          </section>
        </div>
      </article>
    </div>
  );
}

function ImageLightbox({ image, onClose, closeButtonRef }) {
  if (!image) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Full image view"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        className="lightbox-close"
        type="button"
        onClick={onClose}
        aria-label="Close image view"
        ref={closeButtonRef}
      >
        ×
      </button>
      <figure className="lightbox-content">
        <img src={image.src} alt={image.alt} />
        <figcaption>{image.caption}</figcaption>
      </figure>
    </div>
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
  const [lightboxImage, setLightboxImage] = useState(null);
  const closeButtonRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  useEffect(() => {
    window.localStorage.setItem("adv103-theme", theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, sectionObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target
            .querySelector(".company-section")
            ?.classList.add("is-visible");
          sectionObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    document
      .querySelectorAll(".company-section-observer")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lightboxImage) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setLightboxImage(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [lightboxImage]);

  const openImage = (image) => {
    previouslyFocusedRef.current = document.activeElement;
    setLightboxImage(image);
  };

  return (
    <div className="portfolio" data-theme={theme}>
      <header className="site-header" id="top">
        <div className="topline">
          <a className="wordmark" href="#top" aria-label="ADV103 portfolio home">
            ADV103
          </a>
          <span className="course-label">Educational tour portfolio</span>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>
        </div>
        <div className="hero">
          <p className="hero-kicker">Learning beyond the classroom</p>
          <h1>ADV103 EDUCATIONAL TOUR PORTFOLIO</h1>
          <p className="hero-subtitle">
            A record of places visited, ideas discovered, and lessons carried forward.
          </p>
        </div>
      </header>

      <main className="page-content">
        <div className="journey-intro">
          <div>
            <p className="section-kicker">The itinerary</p>
            <h2>Explore the journey</h2>
          </div>
          <p>Four stops. New perspectives at every turn.</p>
        </div>

        <nav className="section-nav" aria-label="Company visits">
          {companies.map((entry) => (
            <a
              key={entry.id}
              href={`#${entry.id}`}
              aria-label={`Jump to ${entry.title}`}
            >
              <span>{entry.number}</span>
              <span className="nav-company">{entry.company}</span>
            </a>
          ))}
        </nav>

        <div className="company-list">
          {companies.map((entry) => (
            <CompanySection
              key={entry.id}
              entry={entry}
              onOpenImage={openImage}
            />
          ))}
        </div>
      </main>

      <footer className="site-footer">
        <span>ADV103 · Educational Tour Portfolio</span>
        <a href="#top">Back to top ↑</a>
      </footer>

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
        closeButtonRef={closeButtonRef}
      />
    </div>
  );
}
