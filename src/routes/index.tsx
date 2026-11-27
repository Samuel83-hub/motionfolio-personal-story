import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CloudSun,
  Code2,
  Database,
  Download,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  Tags,
  Wallet,
  X,
  Monitor,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import avatarAsset from "@/assets/samuvel-portfolio-avatar.png.asset.json";
import resumeAsset from "@/assets/samuvel-resume.pdf.asset.json";

type Theme = "dark" | "light";
type ProjectVisualKind = "compare" | "expense" | "weather" | "portfolio";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "SQL", "C++", "HTML / CSS", "Java"],
  },
  {
    title: "Frameworks & platforms",
    icon: Layers3,
    skills: ["React", "Node.js", "Firebase", "MongoDB"],
  },
  {
    title: "AI, ML & data",
    icon: BarChart3,
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
  },
  {
    title: "Tools & workflow",
    icon: Database,
    skills: ["Git", "REST APIs", "Power BI", "Excel"],
  },
];

const experiences = [
  {
    role: "Data Analytics Intern",
    company: "Anudip Foundation",
    location: "Bengaluru, India",
    date: "April 2025 — May 2025",
    points: [
      "Explored 5+ business datasets and uncovered trends that reduced stakeholder reporting time by 25%.",
      "Automated Python and Pandas data-cleaning workflows, cutting manual preprocessing effort by 40%.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Printson Smart Engineers",
    location: "Bengaluru, India",
    date: "February 2025 — March 2025",
    points: [
      "Prepared 10+ Excel datasets with Pandas and NumPy, improving data processing efficiency by 30%.",
      "Created 8 interactive dashboards that surfaced cost-saving opportunities estimated at 15% of operating overhead.",
    ],
  },
];

const projects: {
  title: string;
  number: string;
  category: string;
  description: string;
  stack: string[];
  visual: ProjectVisualKind;
  icon: typeof Tags;
}[] = [
  {
    title: "Unified Price Comparison Platform",
    number: "01",
    category: "Product · Full-stack",
    description:
      "A multi-category comparison experience for e-commerce, rides, and food delivery. Five third-party APIs power surge detection and best-deal recommendations.",
    stack: ["React", "Node.js", "Firebase", "REST APIs"],
    visual: "compare",
    icon: Tags,
  },
  {
    title: "Smart Expense Tracker",
    number: "02",
    category: "Product · Finance",
    description:
      "A full-stack budgeting app with live charts, six spending categories, and month-over-month insights, backed by authenticated, persistent storage.",
    stack: ["React", "Node.js", "MongoDB", "Chart.js"],
    visual: "expense",
    icon: Wallet,
  },
  {
    title: "Weather Forecast App",
    number: "03",
    category: "Product · Data",
    description:
      "A responsive weather experience with seven-day and hourly forecasts, using batched API requests to stay within the free-tier limit.",
    stack: ["React", "WeatherAPI"],
    visual: "weather",
    icon: CloudSun,
  },
  {
    title: "Portfolio Website",
    number: "04",
    category: "Web · Performance",
    description:
      "A mobile-first portfolio built for fast browsing, with lazy loading and an optimized front end that achieved a Lighthouse performance score of 95+.",
    stack: ["React", "Tailwind CSS", "Netlify"],
    visual: "portfolio",
    icon: Monitor,
  },
];

const education = [
  {
    school: "St. Francis College, Bengaluru",
    qualification: "Bachelor of Computer Applications",
    period: "2022 — 2025",
    result: "CGPA 8.86 / 10.0",
  },
  {
    school: "St. Francis PU College, Bengaluru",
    qualification: "Pre-University Course · Science",
    period: "2020 — 2022",
    result: "Score 90%",
  },
];

const certifications = [
  "Data Analytics · Anudip Foundation",
  "SQL · Kaliyona",
  "Web Technologies · Udemy",
  "Cyber Security · Great Learning",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samuvel N. — Full-Stack Developer & Data Analytics Portfolio" },
      {
        name: "description",
        content:
          "Explore the work, experience, and skills of Samuvel N., a full-stack developer and data analytics professional based in Bengaluru, India.",
      },
      {
        property: "og:title",
        content: "Samuvel N. — Full-Stack Developer & Data Analytics Portfolio",
      },
      {
        property: "og:description",
        content:
          "Selected full-stack projects, data analytics work, education, and experience by Samuvel N.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [themeReady, setThemeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState("");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("samuvel-portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
    setThemeReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset["theme"] = theme;
    if (themeReady) {
      window.localStorage.setItem("samuvel-portfolio-theme", theme);
    }
  }, [theme, themeReady]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const openContactEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom ${name} (${email})`);

    setContactStatus("Your email app is opening with your message.");
    window.location.href = `mailto:nsamuvel263@gmail.com?subject=${subject}&body=${body}`;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio-page">
      <header className="site-header">
        <div className="portfolio-shell header-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Samuvel N, back to top">
            <span className="brand-mark">SN</span>
            <span className="brand-name">Samuvel N<span className="brand-period">.</span></span>
          </a>

          <nav
            className={`main-nav${menuOpen ? " is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a className="nav-link" href={item.href} key={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <Button
              variant="outline"
              size="icon"
              className="theme-toggle"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-controls="main-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="portfolio-shell hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              FULL-STACK DEVELOPER <span className="eyebrow-divider">/</span> BENGALURU, INDIA
            </p>
            <h1 id="hero-title">
              Hi, I’m <span className="text-accent">Samuvel N.</span>
              <br />
              I build <span className="headline-italic">useful things</span> for the web.
            </h1>
            <p className="hero-description">
              Full-stack development, data analytics, and thoughtful problem-solving—turning
              complex ideas into clean, reliable digital experiences.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg" className="hero-primary-button">
                <a href="#projects">
                  Explore my work <ArrowDownRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="hero-secondary-button">
                <a href={resumeAsset.url} download="Samuvel-N-Resume.pdf">
                  <Download aria-hidden="true" /> Download résumé
                </a>
              </Button>
            </div>
            <div className="hero-meta">
              <div className="hero-socials" aria-label="Contact links">
                <a
                  href="https://www.linkedin.com/in/samuvel-n"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Samuvel on LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin aria-hidden="true" />
                </a>
                <a href="mailto:nsamuvel263@gmail.com" aria-label="Email Samuvel" title="Email">
                  <Mail aria-hidden="true" />
                </a>
                <a href="tel:+919110406527" aria-label="Call Samuvel" title="Phone">
                  <Phone aria-hidden="true" />
                </a>
              </div>
              <span className="hero-meta-note">4 end-to-end projects shipped</span>
            </div>
          </div>

          <div className="hero-art" data-reveal>
            <div className="avatar-orbit avatar-orbit-outer" aria-hidden="true" />
            <div className="avatar-orbit avatar-orbit-inner" aria-hidden="true" />
            <div className="avatar-glow" aria-hidden="true" />
            <div className="avatar-frame">
              <img
                className="avatar-image"
                src={avatarAsset.url}
                alt="Illustrated developer portrait"
                fetchPriority="high"
              />
            </div>
            <div className="orbit-point orbit-point-one" aria-hidden="true" />
            <div className="orbit-point orbit-point-two" aria-hidden="true" />
            <div className="floating-label floating-label-react">
              <span className="floating-label-icon"><Code2 aria-hidden="true" /></span>
              <span><strong>React</strong><small>Interface</small></span>
            </div>
            <div className="floating-label floating-label-data">
              <span className="floating-label-icon mint-icon"><BarChart3 aria-hidden="true" /></span>
              <span><strong>Python</strong><small>Data &amp; insight</small></span>
            </div>
            <div className="portrait-caption">
              <span className="caption-sparkle"><Sparkles aria-hidden="true" /></span>
              <span>Curious by nature.<br /><strong>Built with intention.</strong></span>
            </div>
          </div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to about section">
            <span className="scroll-cue-icon"><ArrowDown aria-hidden="true" /></span>
            <span>Scroll to explore</span>
          </a>
        </section>

        <section className="about-section section-band" id="about" aria-labelledby="about-title">
          <div className="portfolio-shell about-layout">
            <div className="about-copy" data-reveal>
              <SectionHeading index="01" label="A LITTLE ABOUT ME" title="Developer by craft. Analyst by instinct." />
              <p className="section-copy">
                I’m a full-stack developer based in Bengaluru, with hands-on experience building
                web applications, integrating REST APIs, and shaping data into clear decisions.
                I care about clean, maintainable code and the small details that make a product
                feel effortless.
              </p>
              <a className="text-link" href="#experience">
                More about my journey <ArrowRight aria-hidden="true" />
              </a>
            </div>
            <div className="stats-grid" aria-label="Selected career highlights">
              <Stat value="4" suffix="" label="End-to-end projects" />
              <Stat value="25" suffix="%" label="Less reporting time" />
              <Stat value="40" suffix="%" label="Less manual prep" />
              <Stat value="8.86" suffix="" label="BCA CGPA / 10" />
            </div>
          </div>
        </section>

        <section className="skills-section portfolio-shell section-space" id="skills" aria-labelledby="skills-title">
          <SectionHeading
            index="02"
            label="TOOLS I WORK WITH"
            title="A practical, end-to-end toolkit."
            description="From shaping data to shipping interfaces, these are the tools I use to bring ideas to life."
          />
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <article className="skill-group" data-reveal key={group.title}>
                  <div className="skill-group-heading">
                    <span className="skill-icon"><Icon aria-hidden="true" /></span>
                    <span className="skill-index">0{index + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="experience-section section-band" id="experience" aria-labelledby="experience-title">
          <div className="portfolio-shell experience-layout">
            <div className="experience-main">
              <SectionHeading
                index="03"
                label="EXPERIENCE"
                title="Learning by building, improving, and measuring."
                description="Two internships focused on making analytics workflows clearer and more efficient."
              />
              <div className="timeline">
                {experiences.map((experience) => (
                  <article className="timeline-item" data-reveal key={experience.company}>
                    <span className="timeline-marker" aria-hidden="true" />
                    <div className="timeline-heading">
                      <div className="timeline-title-group">
                        <h3>{experience.role}</h3>
                        <p className="timeline-company">{experience.company}</p>
                      </div>
                      <span className="timeline-date">{experience.date}</span>
                    </div>
                    <p className="timeline-location"><MapPin aria-hidden="true" /> {experience.location}</p>
                    <ul className="achievement-list">
                      {experience.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <aside className="education-panel" aria-labelledby="education-title" data-reveal>
              <div className="education-heading">
                <span className="education-icon"><GraduationCap aria-hidden="true" /></span>
                <span className="eyebrow">EDUCATION</span>
              </div>
              <h3 id="education-title" className="education-title">The foundations.</h3>
              <div className="education-list">
                {education.map((item) => (
                  <article className="education-item" key={item.school}>
                    <span className="education-period">{item.period}</span>
                    <h4>{item.qualification}</h4>
                    <p>{item.school}</p>
                    <span className="education-result">{item.result}</span>
                  </article>
                ))}
              </div>
              <div className="certifications">
                <p className="eyebrow">CERTIFICATIONS</p>
                <ul>
                  {certifications.map((certification) => <li key={certification}>{certification}</li>)}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="projects-section portfolio-shell section-space" id="projects" aria-labelledby="projects-title">
          <SectionHeading
            index="04"
            label="SELECTED PROJECTS"
            title="Useful products, thoughtfully put together."
            description="A few end-to-end builds spanning comparison, finance, weather, and the web."
          />
          <div className="projects-grid">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className="project-card" data-reveal key={project.number}>
                  <ProjectIllustration kind={project.visual} />
                  <div className="project-content">
                    <div className="project-meta-row">
                      <span className="project-number">{project.number} / 04</span>
                      <span className="project-category">{project.category}</span>
                    </div>
                    <div className="project-title-row">
                      <span className="project-icon"><Icon aria-hidden="true" /></span>
                      <h3>{project.title}</h3>
                    </div>
                    <p>{project.description}</p>
                    <div className="project-stack">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="contact-section section-band" id="contact" aria-labelledby="contact-title">
          <div className="portfolio-shell contact-layout">
            <div className="contact-copy" data-reveal>
              <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> LET’S CONNECT</p>
              <h2 id="contact-title">Have an idea?<br /><span className="text-accent">Let’s make it useful.</span></h2>
              <p className="section-copy">
                For a project, a role, or a good conversation about technology and data, I’d love to hear from you.
              </p>
              <div className="contact-details">
                <a href="mailto:nsamuvel263@gmail.com" className="contact-detail">
                  <span className="contact-detail-icon"><Mail aria-hidden="true" /></span>
                  <span><small>Email</small><strong>nsamuvel263@gmail.com</strong></span>
                  <ArrowUpRight aria-hidden="true" className="contact-detail-arrow" />
                </a>
                <a href="tel:+919110406527" className="contact-detail">
                  <span className="contact-detail-icon mint-contact-icon"><Phone aria-hidden="true" /></span>
                  <span><small>Phone</small><strong>+91 91104 06527</strong></span>
                  <ArrowUpRight aria-hidden="true" className="contact-detail-arrow" />
                </a>
                <a
                  href="https://www.linkedin.com/in/samuvel-n"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-detail"
                >
                  <span className="contact-detail-icon"><Linkedin aria-hidden="true" /></span>
                  <span><small>LinkedIn</small><strong>linkedin.com/in/samuvel-n</strong></span>
                  <ArrowUpRight aria-hidden="true" className="contact-detail-arrow" />
                </a>
              </div>
            </div>

            <form className="contact-form" data-reveal onSubmit={openContactEmail}>
              <div className="form-heading">
                <span className="form-heading-icon"><BriefcaseBusiness aria-hidden="true" /></span>
                <div>
                  <h3>Send a note</h3>
                  <p>Your email app will open with your message.</p>
                </div>
              </div>
              <label className="form-field">
                <span>Your name</span>
                <input autoComplete="name" name="name" placeholder="Name" required />
              </label>
              <label className="form-field">
                <span>Your email</span>
                <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
              </label>
              <label className="form-field">
                <span>Message</span>
                <textarea name="message" placeholder="What would you like to build?" required rows={4} />
              </label>
              <Button type="submit" size="lg" className="contact-submit">
                Compose email <ArrowUpRight aria-hidden="true" />
              </Button>
              <p className="form-status" aria-live="polite">{contactStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="portfolio-shell footer-inner">
          <a className="brand footer-brand" href="#home" aria-label="Samuvel N, back to top">
            <span className="brand-mark">SN</span>
            <span className="brand-name">Samuvel N<span className="brand-period">.</span></span>
          </a>
          <p>Designed with curiosity. Built with care.</p>
          <span className="footer-copyright">© {new Date().getFullYear()} Samuvel N</span>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading" data-reveal>
      <p className="section-index"><span>{index}</span> / {label}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

function Stat({ value, suffix, label }: { value: string; suffix: string; label: string }) {
  return (
    <article className="stat-item" data-reveal>
      <p className="stat-value">{value}<span>{suffix}</span></p>
      <p className="stat-label">{label}</p>
    </article>
  );
}

function ProjectIllustration({ kind }: { kind: ProjectVisualKind }) {
  return (
    <div className={`project-art project-art--${kind}`} aria-hidden="true">
      <div className="mock-browser">
        <div className="mock-browser-topbar">
          <span className="mock-dots"><i /><i /><i /></span>
          <span className="mock-address" />
          <span className="mock-mini-mark">SN</span>
        </div>
        {kind === "compare" ? (
          <div className="compare-mock">
            <span className="mock-kicker">SMARTER CHOICES</span>
            <span className="mock-heading-line" />
            <span className="mock-heading-line mock-heading-short" />
            <div className="compare-mock-grid">
              <span className="compare-mock-tile"><i /><b /><small /></span>
              <span className="compare-mock-tile featured-tile"><i /><b /><small /></span>
              <span className="compare-mock-tile"><i /><b /><small /></span>
            </div>
          </div>
        ) : null}
        {kind === "expense" ? (
          <div className="expense-mock">
            <div className="expense-mock-heading"><span /><span /></div>
            <div className="expense-chart">
              <i className="bar-one" /><i className="bar-two" /><i className="bar-three" />
              <i className="bar-four" /><i className="bar-five" /><i className="bar-six" />
            </div>
            <div className="expense-mock-legend"><i /><span /><i /><span /><i /><span /></div>
          </div>
        ) : null}
        {kind === "weather" ? (
          <div className="weather-mock">
            <div className="weather-mock-summary"><CloudSun aria-hidden="true" /><span /><b /></div>
            <div className="weather-mock-days">
              <i /><i /><i /><i /><i /><i /><i />
            </div>
          </div>
        ) : null}
        {kind === "portfolio" ? (
          <div className="portfolio-mock">
            <div className="portfolio-mock-copy"><span /><b /><i /><i /><small /></div>
            <div className="portfolio-mock-portrait"><span>SN</span></div>
          </div>
        ) : null}
      </div>
      <span className="project-art-glow" />
    </div>
  );
}