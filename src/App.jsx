import React, { useState, useEffect } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaArrowRight,
  FaCopy,
  FaCheck,
  FaCode,
  FaBriefcase,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
  FaLayerGroup,
  FaServer,
  FaDatabase,
  FaMapMarkerAlt,
  FaArrowUp,
  FaPaperPlane,
  FaExternalLinkAlt,
  FaHeart,
  FaBoxOpen,
} from "react-icons/fa";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiSupabase,
  SiDocker,
  SiTailwindcss,
  SiExpress,
  SiGit,
  SiFirebase,
  SiGraphql,
  SiPrisma,
  SiRedux,
} from "react-icons/si";

import profileImg from "./assets/profile.png";
import servexImg from "./assets/servex.png";
import instagramImg from "./assets/instagram.png";
import locationImg from "./assets/locationfetch.png";
import "./App.css";

/* ==========================================================================
   PORTFOLIO DATA
   ========================================================================== */
const PROFILE = {
  name: "Anuj Kattel",
  shortRole: "Full Stack Developer",
  title: "Full Stack Developer & Co-founder",
  email: "anujkattel62@gmail.com",
  phone: "+977 9825995421",
  location: "Jhapa, Nepal • Remote Worldwide",
  github: "https://github.com/anujsmit",
  linkedin: "https://linkedin.com/in/anujkattel",
  whatsapp:
    "https://wa.me/9779825995421?text=Hi%20Anuj,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20collaborate!",
  bio: "Full Stack Engineer and startup co-founder building scalable web platforms, Node.js microservices, and cross-platform mobile apps with clean, maintainable architecture.",
};

const ROLES = [
  "Full Stack Developer",
  "Software Engineer",
  "Startup Co-founder",
  "Backend & API Architect",
  "Open Source Author",
];

const PRINCIPLES = [
  {
    num: "01",
    title: "Clean Architecture",
    desc: "Modular, readable, and well-tested codebases engineered to scale smoothly without technical debt.",
  },
  {
    num: "02",
    title: "User-First Execution",
    desc: "Fast load times, clear interfaces, and thoughtful interactions designed around real user needs.",
  },
  {
    num: "03",
    title: "Performance & Craft",
    desc: "Responsive web and mobile products built with semantic HTML, accessible UI, and lean bundles.",
  },
  {
    num: "04",
    title: "Continuous Growth",
    desc: "Pursuing a BCA degree while exploring distributed systems, cloud infrastructure, and modern tooling.",
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "ServeX",
    category: "Full Stack & Mobile",
    type: "startup",
    tag: "Commercial Startup",
    role: "Co-founder & Lead Developer",
    image: servexImg,
    imageAlt: "ServeX on-demand local services mobile app and marketplace interface",
    description:
      "On-demand marketplace connecting customers with vetted service professionals across Nepal. Architected Node.js microservices, real-time notifications, payment flows, and the Android app on Google Play.",
    tech: ["React Native", "Node.js", "Express", "MongoDB", "Google Play"],
    liveLink:
      "https://play.google.com/store/apps/details?id=com.laayo.servexapp&hl=en_IN",
    liveLabel: "Play Store",
    blogLink:
      "https://blog.anujkattel.com.np/how-we-started-servex-our-story-and-vision/",
  },
  {
    id: 2,
    title: "Instagram Media Downloader",
    category: "Web Application",
    type: "web",
    tag: "Web Tool",
    role: "Creator & Developer",
    image: instagramImg,
    imageAlt: "Instagram Media Downloader web application interface screenshot",
    description:
      "Fast media processing web app to download Instagram reels, stories, and carousel videos in high resolution with URL validation and server-side media streaming.",
    tech: ["React", "Node.js", "Express", "Tailwind CSS", "REST API"],
    liveLink: "https://instagram.anujkattel.com.np",
    liveLabel: "Live App",
  },
  {
    id: 3,
    title: "Smart Geolocation Explorer",
    category: "Web Application",
    type: "web",
    tag: "Mapping Tool",
    role: "Creator & Developer",
    image: locationImg,
    imageAlt: "Smart Geolocation Explorer interactive map and coordinates lookup preview",
    description:
      "Browser-based geolocation and mapping utility using HTML5 Geolocation and OpenStreetMap reverse geocoding to resolve postal coordinates, regional districts, accuracy radius, and live maps.",
    tech: ["React", "Geolocation API", "OpenStreetMap", "Responsive UI"],
    liveLink: "https://anujkattel.com.np/projects/location",
    liveLabel: "Live Tool",
  },
  {
    id: 4,
    title: "ip-based-location",
    category: "Open Source NPM Package",
    type: "oss",
    tag: "NPM Package",
    role: "Author & Maintainer",
    image: null,
    isNpm: true,
    installCmd: "npm install ip-based-location",
    version: "1.0.2",
    description:
      "Zero-dependency npm package for fast public IP detection and reverse IP geolocation lookup returning country, city, postal code, coordinates, timezone, and ISP details.",
    tech: ["Node.js", "JavaScript", "npm", "REST API", "MIT License"],
    liveLink: "https://www.npmjs.com/package/ip-based-location",
    liveLabel: "View on npm",
    githubLink: "https://github.com/anujsmit/ipbasedlocation",
  },
];

const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    icon: <FaLayerGroup />,
    skills: [
      { name: "React", icon: <SiReact />, color: "#0ea5e9", level: "Expert" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "currentColor", level: "Advanced" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", level: "Advanced" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#14b8a6", level: "Expert" },
      { name: "Redux", icon: <SiRedux />, color: "#764ABC", level: "Advanced" },
      { name: "REST & WebSockets", icon: <FaCode />, color: "#f97316", level: "Expert" },
    ],
  },
  {
    title: "Backend & APIs",
    icon: <FaServer />,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs />, color: "#22c55e", level: "Expert" },
      { name: "Express.js", icon: <SiExpress />, color: "currentColor", level: "Expert" },
      { name: "GraphQL", icon: <SiGraphql />, color: "#E10098", level: "Advanced" },
      { name: "REST APIs", icon: <FaCode />, color: "#f97316", level: "Expert" },
      { name: "Prisma ORM", icon: <SiPrisma />, color: "currentColor", level: "Advanced" },
    ],
  },
  {
    title: "Databases & Cloud",
    icon: <FaDatabase />,
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#3b82f6", level: "Advanced" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#22c55e", level: "Expert" },
      { name: "Supabase", icon: <SiSupabase />, color: "#10b981", level: "Advanced" },
      { name: "Firebase", icon: <SiFirebase />, color: "#eab308", level: "Advanced" },
      { name: "Docker", icon: <SiDocker />, color: "#0284c7", level: "Intermediate" },
      { name: "Git & GitHub", icon: <SiGit />, color: "#f05032", level: "Expert" },
    ],
  },
];

const TIMELINE = [
  {
    period: "2024 — Present",
    role: "Co-founder & Lead Developer",
    organization: "ServeX",
    location: "Jhapa, Nepal",
    badge: "Startup",
    description:
      "Leading engineering and product architecture for ServeX, designing Node.js microservices, customer and provider mobile apps, and real-time operational workflows.",
  },
  {
    period: "2021 — Present",
    role: "Full Stack Engineer (Freelance)",
    organization: "Global Remote",
    location: "Remote Worldwide",
    badge: "Contract",
    description:
      "Building responsive React web applications, Node/Express APIs, and PostgreSQL/MongoDB data layers for international startups and product teams.",
  },
  {
    period: "2024 — Present",
    role: "Bachelor of Computer Application (BCA)",
    organization: "Sikkim Manipal Institute of Technology",
    location: "India",
    badge: "Education",
    description:
      "Pursuing undergraduate computer science studies focused on Data Structures, Database Systems, Software Architecture, and Operating Systems.",
  },
];

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return true;
    }
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  // Subtle typewriter effect for hero role
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Interactive UI states
  const [projectFilter, setProjectFilter] = useState("all");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedNpm, setCopiedNpm] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  // Sync theme with document root
  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.classList.toggle("light", !isDark);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Scroll progress & active nav spy
  useEffect(() => {
    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));

      const scrollPos = window.scrollY + 180;
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Role typewriter
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let delay = isDeleting ? 55 : 95;

    if (!isDeleting && displayText.length === currentRole.length) {
      delay = 2000;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const copyText = async (text, setter) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 2200);
    } catch (err) {
      console.error("Clipboard copy failed:", err);
    }
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    const subject = encodeURIComponent(`Project Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setFormSent(true);
    setTimeout(() => {
      setFormState({ name: "", email: "", message: "" });
      setFormSent(false);
    }, 4500);
  };

  const filteredProjects =
    projectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === projectFilter);

  return (
    <div className="portfolio-app-root">
      {/* Skip Link for Accessibility & SEO */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Clean Ambient Background */}
      <div className="modern-ambient-bg" aria-hidden="true">
        <div className="ambient-glow ambient-glow-1" />
        <div className="ambient-glow ambient-glow-2" />
        <div className="ambient-grid-pattern" />
      </div>

      {/* Scroll Progress Indicator */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Sticky Glassmorphic Header */}
      <header className="navbar">
        <div className="navbar-container">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("home");
            }}
            className="navbar-brand"
          >
            <div className="navbar-profile-wrapper">
              <img
                src={profileImg}
                alt={PROFILE.name}
                width="38"
                height="38"
                className="navbar-profile-img"
              />
              <span className="navbar-status-indicator" aria-hidden="true" />
            </div>
            <div className="navbar-brand-text">
              <span className="navbar-name">{PROFILE.name}</span>
              <span className="navbar-title-small">{PROFILE.shortRole}</span>
            </div>
          </a>

          <nav className="navbar-links" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                aria-current={activeSection === link.id ? "page" : undefined}
                className={`navbar-link ${
                  activeSection === link.id ? "navbar-link-active" : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="navbar-cta-btn"
            >
              <span>Let's Talk</span>
              <FaPaperPlane aria-hidden="true" />
            </a>

            <button
              type="button"
              className="navbar-menu-button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`mobile-overlay ${menuOpen ? "mobile-overlay-open" : ""}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <div className="mobile-menu-header">
            <div className="navbar-profile-wrapper">
              <img
                src={profileImg}
                alt=""
                width="38"
                height="38"
                className="navbar-profile-img"
              />
              <span className="navbar-status-indicator" aria-hidden="true" />
            </div>
            <div>
              <p className="mobile-menu-name">{PROFILE.name}</p>
              <p className="mobile-menu-role">Available for hire</p>
            </div>
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <FaTimes />
            </button>
          </div>

          <nav className="mobile-nav-links" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className={`mobile-link ${
                  activeSection === link.id ? "mobile-link-active" : ""
                }`}
              >
                <span>{link.label}</span>
                <FaArrowRight aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <button
              type="button"
              className="mobile-cta-btn"
              onClick={() => scrollTo("contact")}
            >
              Get In Touch
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="single-page-content-wrapper">
        {/* ========================================================
            HERO SECTION
            ======================================================== */}
        <section id="home" className="portfolio-hero-section" aria-labelledby="hero-heading">
          <div className="portfolio-hero-grid">
            <div className="portfolio-hero-left">
              <div className="hero-badge-pill">
                <span className="pulse-radar-dot" aria-hidden="true" />
                <span>Available for Full-Time Roles &amp; Projects</span>
              </div>

              <h1 id="hero-heading" className="hero-main-title">
                Hi, I'm <span className="text-gradient-orange">{PROFILE.name}</span>
              </h1>

              <div className="hero-typewriter-box" aria-live="polite">
                <span className="typewriter-prefix" aria-hidden="true">&gt;</span>
                <span className="typewriter-text">{displayText || "\u00A0"}</span>
                <span className="typewriter-cursor" aria-hidden="true">|</span>
              </div>

              <p className="hero-summary-bio">{PROFILE.bio}</p>

              <div className="hero-action-buttons">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("projects");
                  }}
                  className="hero-btn primary-btn-2d"
                >
                  <span>View Projects</span>
                  <FaArrowRight aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("contact");
                  }}
                  className="hero-btn secondary-btn-2d"
                >
                  <FaEnvelope aria-hidden="true" />
                  <span>Contact Me</span>
                </a>

                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, setCopiedEmail)}
                  className="hero-btn ghost-btn-2d"
                >
                  {copiedEmail ? (
                    <>
                      <FaCheck className="copy-check-green" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <FaCopy aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="hero-social-row">
                <span className="hero-social-label">Connect:</span>
                <div className="hero-social-links">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill-2d"
                  >
                    <FaGithub aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill-2d"
                  >
                    <FaLinkedin aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill-2d whatsapp-pill"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Profile Summary Card */}
            <aside className="portfolio-hero-right" aria-label="Developer profile summary">
              <div className="hero-showcase-2d-card">
                <div className="showcase-card-header">
                  <div className="showcase-avatar-wrapper">
                    <img
                      src={profileImg}
                      alt={`${PROFILE.name}, ${PROFILE.title}`}
                      width="68"
                      height="68"
                      fetchPriority="high"
                      className="showcase-avatar-img"
                    />
                    <span className="showcase-online-dot" title="Available for hire" />
                  </div>
                  <div className="showcase-header-text">
                    <div className="showcase-name-row">
                      <p className="showcase-name">{PROFILE.name}</p>
                      <span
                        className="showcase-verified-badge"
                        title="Verified Founder &amp; Engineer"
                        aria-label="Verified"
                      >
                        ✓
                      </span>
                    </div>
                    <p className="showcase-title">{PROFILE.title}</p>
                    <p className="showcase-location">
                      <FaMapMarkerAlt aria-hidden="true" />
                      <span>{PROFILE.location}</span>
                    </p>
                  </div>
                </div>

                <div className="showcase-stats-row">
                  <div className="showcase-stat-item">
                    <span className="stat-num">4+</span>
                    <span className="stat-lbl">Years Exp</span>
                  </div>
                  <div className="showcase-stat-divider" aria-hidden="true" />
                  <div className="showcase-stat-item">
                    <span className="stat-num">20+</span>
                    <span className="stat-lbl">Shipped</span>
                  </div>
                  <div className="showcase-stat-divider" aria-hidden="true" />
                  <div className="showcase-stat-item">
                    <span className="stat-num">10k+</span>
                    <span className="stat-lbl">Users</span>
                  </div>
                </div>

                <div className="showcase-tech-container">
                  <span className="showcase-tech-label">Core Stack</span>
                  <div className="showcase-tech-tags">
                    {["React", "Node.js", "TypeScript", "Express", "MongoDB", "PostgreSQL"].map(
                      (tech) => (
                        <span key={tech} className="showcase-tech-badge">
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="showcase-contact-btn"
                >
                  <span>Start a Conversation</span>
                  <FaArrowRight aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </section>

        {/* ========================================================
            ABOUT SECTION
            ======================================================== */}
        <section id="about" className="section-container" aria-labelledby="about-heading">
          <div className="section-heading-center">
            <span className="section-badge-pill">01 — About</span>
            <h2 id="about-heading" className="section-main-title">
              Engineering with <span className="text-gradient-orange">Purpose.</span>
            </h2>
            <p className="section-sub-desc">
              Focused on clean architecture, reliable backend systems, and fast user interfaces
              built for real-world production scale.
            </p>
          </div>

          <div className="values-grid-2d">
            {PRINCIPLES.map((item) => (
              <div key={item.num} className="value-card-2d modern-card-2d">
                <div className="value-card-num">{item.num}</div>
                <h3 className="value-card-title">{item.title}</h3>
                <p className="value-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            FEATURED PROJECTS SECTION
            ======================================================== */}
        <section
          id="projects"
          className="section-container soft-backdrop"
          aria-labelledby="projects-heading"
        >
          <div className="section-heading-center">
            <span className="section-badge-pill">02 — Portfolio</span>
            <h2 id="projects-heading" className="section-main-title">
              Featured <span className="text-gradient-orange">Projects</span>
            </h2>
            <p className="section-sub-desc">
              Commercial startups, web applications, and open-source tools built from scratch.
            </p>

            <div className="project-filter-bar" role="group" aria-label="Filter projects">
              {[
                { id: "all", label: "All Projects" },
                { id: "startup", label: "Startup" },
                { id: "web", label: "Web Apps" },
                { id: "oss", label: "Open Source" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  aria-pressed={projectFilter === pill.id}
                  className={`filter-pill-btn ${
                    projectFilter === pill.id ? "active-filter-pill" : ""
                  }`}
                  onClick={() => setProjectFilter(pill.id)}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="featured-projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card-2d modern-card-2d">
                <div className="project-cover-wrapper">
                  {project.isNpm ? (
                    <div className="npm-showcase-banner">
                      <div className="npm-banner-top">
                        <div className="terminal-dots" aria-hidden="true">
                          <span className="dot red" />
                          <span className="dot yellow" />
                          <span className="dot green" />
                        </div>
                        <span className="npm-version-pill">
                          <FaBoxOpen aria-hidden="true" />
                          <span>npm v{project.version}</span>
                        </span>
                      </div>

                      <div className="npm-banner-center">
                        <div className="terminal-prompt-row">
                          <span className="terminal-dollar" aria-hidden="true">$</span>
                          <code className="terminal-code">{project.installCmd}</code>
                          <button
                            type="button"
                            onClick={() => copyText(project.installCmd, setCopiedNpm)}
                            className="terminal-copy-btn"
                            aria-label="Copy npm install command"
                          >
                            {copiedNpm ? <FaCheck /> : <FaCopy />}
                            <span>{copiedNpm ? "Copied" : "Copy"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width="1280"
                      height="720"
                      loading="lazy"
                      decoding="async"
                      className="project-cover-img"
                    />
                  )}
                  <div className="project-cover-overlay">
                    <span className="cover-tag">{project.tag}</span>
                  </div>
                </div>

                <div className="project-body-content">
                  <div className="project-meta-top">
                    <span className="project-category-name">{project.category}</span>
                    <span className="project-role-badge">{project.role}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech-tags">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-badge-mini">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-action-row">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn-primary"
                    >
                      <span>{project.liveLabel}</span>
                      <FaExternalLinkAlt size={11} aria-hidden="true" />
                    </a>

                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn-secondary"
                      >
                        <FaGithub aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    )}

                    {project.blogLink && (
                      <a
                        href={project.blogLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn-secondary"
                      >
                        <span>Story &amp; Vision</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ========================================================
            SKILLS SECTION
            ======================================================== */}
        <section id="skills" className="section-container" aria-labelledby="skills-heading">
          <div className="section-heading-center">
            <span className="section-badge-pill">03 — Tech Stack</span>
            <h2 id="skills-heading" className="section-main-title">
              Skills &amp; <span className="text-gradient-orange">Technologies</span>
            </h2>
            <p className="section-sub-desc">
              Production-tested tools I use to architect web, mobile, and backend systems.
            </p>
          </div>

          <div className="skills-category-grid">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="skill-cat-card modern-card-2d">
                <div className="skill-cat-header">
                  <div className="skill-cat-icon" aria-hidden="true">
                    {cat.icon}
                  </div>
                  <h3 className="skill-cat-title">{cat.title}</h3>
                </div>

                <ul className="skill-items-list">
                  {cat.skills.map((skill) => (
                    <li key={skill.name} className="skill-item-row">
                      <div className="skill-item-left">
                        <span
                          className="skill-tech-icon"
                          style={{ color: skill.color }}
                          aria-hidden="true"
                        >
                          {skill.icon}
                        </span>
                        <span className="skill-tech-name">{skill.name}</span>
                      </div>
                      <span className="skill-level-tag">{skill.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            EXPERIENCE & EDUCATION SECTION
            ======================================================== */}
        <section
          id="experience"
          className="section-container soft-backdrop"
          aria-labelledby="experience-heading"
        >
          <div className="section-heading-center">
            <span className="section-badge-pill">04 — Milestones</span>
            <h2 id="experience-heading" className="section-main-title">
              Experience &amp; <span className="text-gradient-orange">Education</span>
            </h2>
            <p className="section-sub-desc">
              Startup leadership, remote engineering, and academic background.
            </p>
          </div>

          <div className="timeline-container-2d">
            {TIMELINE.map((item) => (
              <article key={item.role} className="timeline-item-card modern-card-2d">
                <div className="timeline-header-row">
                  <span className="timeline-period-badge">{item.period}</span>
                  <span className="timeline-tag-pill">{item.badge}</span>
                </div>

                <h3 className="timeline-role-title">{item.role}</h3>

                <div className="timeline-meta-row">
                  <span className="timeline-org">
                    <FaBriefcase className="timeline-icon" aria-hidden="true" />
                    <span>{item.organization}</span>
                  </span>
                  <span className="timeline-loc">
                    <FaMapMarkerAlt className="timeline-icon" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>

                <p className="timeline-desc-text">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ========================================================
            CONTACT SECTION
            ======================================================== */}
        <section id="contact" className="section-container" aria-labelledby="contact-heading">
          <div className="contact-section-inner">
            <div className="contact-grid-2d">
              <div className="contact-info-col">
                <span className="section-badge-pill">05 — Contact</span>
                <h2 id="contact-heading" className="contact-title">
                  Let's Build Something{" "}
                  <span className="text-gradient-orange">Great.</span>
                </h2>
                <p className="contact-desc">
                  Have a product idea, startup collaboration, or engineering role in mind?
                  Reach out directly or send a message using the form.
                </p>

                <address className="contact-cards-list">
                  <div className="contact-quick-card">
                    <div className="quick-card-icon" aria-hidden="true">
                      <FaEnvelope />
                    </div>
                    <div className="quick-card-text">
                      <span className="quick-card-label">Email</span>
                      <a href={`mailto:${PROFILE.email}`} className="quick-card-value">
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(PROFILE.email, setCopiedEmail)}
                      className="quick-card-copy-btn"
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {copiedEmail ? <FaCheck className="copy-check-green" /> : <FaCopy />}
                    </button>
                  </div>

                  <div className="contact-quick-card">
                    <div className="quick-card-icon whatsapp-color" aria-hidden="true">
                      <FaWhatsapp />
                    </div>
                    <div className="quick-card-text">
                      <span className="quick-card-label">WhatsApp</span>
                      <a
                        href={PROFILE.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="quick-card-value"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                    <a
                      href={PROFILE.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quick-card-action-link"
                      aria-label="Message on WhatsApp"
                    >
                      <FaArrowRight />
                    </a>
                  </div>

                  <div className="contact-quick-card">
                    <div className="quick-card-icon" aria-hidden="true">
                      <FaMapMarkerAlt />
                    </div>
                    <div className="quick-card-text">
                      <span className="quick-card-label">Location</span>
                      <span className="quick-card-value">{PROFILE.location}</span>
                    </div>
                  </div>
                </address>
              </div>

              <div className="contact-form-col">
                <div className="contact-form-card modern-card-2d">
                  <h3 className="form-card-title">Send a Message</h3>
                  <p className="form-card-subtitle">I typically reply within 24 hours.</p>

                  {formSent ? (
                    <div className="form-success-message" role="status">
                      <FaCheck className="success-icon" aria-hidden="true" />
                      <h4>Message Ready</h4>
                      <p>Your email client has been opened. Looking forward to connecting!</p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="contact-form">
                      <div className="form-group">
                        <label htmlFor="user-name" className="form-label">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="user-name"
                          name="name"
                          autoComplete="name"
                          required
                          placeholder="e.g. Alex Morgan"
                          className="form-input"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="user-email" className="form-label">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="user-email"
                          name="email"
                          autoComplete="email"
                          required
                          placeholder="alex@example.com"
                          className="form-input"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="user-message" className="form-label">
                          Project Details
                        </label>
                        <textarea
                          id="user-message"
                          name="message"
                          rows="4"
                          required
                          placeholder="Tell me about your project, timeline, and goals..."
                          className="form-textarea"
                          value={formState.message}
                          onChange={(e) =>
                            setFormState({ ...formState, message: e.target.value })
                          }
                        />
                      </div>

                      <button type="submit" className="form-submit-btn">
                        <span>Send Message</span>
                        <FaPaperPlane aria-hidden="true" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer-container">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="footer-logo-mark">&lt;AK /&gt;</span>
                <span className="footer-logo-text">{PROFILE.name}</span>
              </div>
              <p className="footer-tagline">
                Full Stack Developer &bull; Startup Co-founder &bull; Web &amp; Mobile Engineer.
              </p>
              <div className="footer-status-badge">
                <span className="footer-pulse-dot" aria-hidden="true" />
                <span>Available for new opportunities</span>
              </div>
            </div>

            <div className="footer-links-grid">
              <div className="footer-col">
                <h3 className="footer-col-title">Navigation</h3>
                <ul className="footer-nav-list">
                  {NAV_LINKS.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(link.id);
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-col">
                <h3 className="footer-col-title">Highlights</h3>
                <ul className="footer-nav-list">
                  <li>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.laayo.servexapp&hl=en_IN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ServeX on Play Store
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.npmjs.com/package/ip-based-location"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ip-based-location (npm)
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://blog.anujkattel.com.np/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tech Blog
                    </a>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h3 className="footer-col-title">Connect</h3>
                <div className="footer-socials">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href={PROFILE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp />
                  </a>
                </div>
                <p className="footer-contact-direct">{PROFILE.email}</p>
              </div>
            </div>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </p>
            <p className="footer-credits">
              Built with <FaHeart className="footer-heart-icon" aria-hidden="true" /> in React
            </p>
            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="footer-back-to-top"
              aria-label="Back to top"
            >
              <span>Top</span>
              <FaArrowUp aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
