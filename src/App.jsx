import React, { useState, useEffect, useRef } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaArrowRight,
  FaCopy,
  FaCheck,
  FaCode,
  FaBriefcase,
  FaGraduationCap,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
  FaTerminal,
  FaLayerGroup,
  FaServer,
  FaDatabase,
  FaMapMarkerAlt,
  FaRocket,
  FaBoxOpen,
  FaArrowUp,
  FaPaperPlane,
  FaSearch,
  FaExternalLinkAlt,
  FaHeart,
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
   DATA DEFINITIONS
   ========================================================================== */
const profile = {
  name: "Anuj Kattel",
  title: "Full Stack Developer & Founder",
  email: "anujkattel62@gmail.com",
  phone: "+977 9825995421",
  location: "Jhapa, Nepal (Open for Remote Worldwide)",
  github: "https://github.com/anujsmit",
  linkedin: "https://linkedin.com/in/anujkattel",
  whatsapp:
    "https://wa.me/9779825995421?text=Hi%20Anuj,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20collaborate!",
  bio: "Full Stack Engineer and startup co-founder passionate about building scalable web platforms, robust microservices, cross-platform mobile apps, and high-performance digital experiences with clean architecture.",
};

const statsData = [
  { value: "4+", label: "Years Experience", detail: "Full stack production engineering", icon: <FaBriefcase /> },
  { value: "20+", label: "Shipped Projects", detail: "Web apps, APIs, mobile & npm tools", icon: <FaCode /> },
  { value: "10k+", label: "Active Users", detail: "Impacted across ServeX & digital tools", icon: <FaRocket /> },
  { value: "100%", label: "Client Satisfaction", detail: "On-time delivery & clean architecture", icon: <FaCheck /> },
];

const projectsData = [
  {
    id: 1,
    title: "ServeX",
    category: "Full Stack & Mobile",
    type: "startup",
    tag: "Commercial Startup",
    role: "Co-founder & Lead Developer",
    image: servexImg,
    description:
      "A complete on-demand marketplace platform connecting customers with vetted local service professionals across Nepal. Architected scalable Node.js microservices, real-time push notifications, payment handling, and the Android application on Google Play.",
    tech: ["React Native", "Node.js", "Express", "MongoDB", "Google Play"],
    liveLink:
      "https://play.google.com/store/apps/details?id=com.laayo.servexapp&hl=en_IN",
    blogLink:
      "https://blog.anujkattel.com.np/how-we-started-servex-our-story-and-vision/",
  },
  {
    id: 2,
    title: "Instagram Media Downloader",
    category: "Web Application",
    type: "web",
    tag: "High Traffic Tool",
    role: "Creator & Developer",
    image: instagramImg,
    description:
      "High-speed media processing web application designed to download Instagram reels, stories, and carousel videos in high resolution with automated URL sanitization and server-side media streaming.",
    tech: ["React", "Node.js", "Express", "Tailwind CSS", "REST API"],
    liveLink: "https://instagram.anujkattel.com.np",
  },
  {
    id: 3,
    title: "Smart Geolocation Explorer",
    category: "Web Application & Tool",
    type: "tools",
    tag: "Interactive Tool",
    role: "Creator & Developer",
    image: locationImg,
    description:
      "Interactive browser-based geolocation and mapping application leveraging HTML5 Geolocation and OpenStreetMap reverse geocoding to resolve exact postal coordinates, regional districts, accuracy radius, and live map view.",
    tech: ["React", "Geolocation API", "OpenStreetMap", "Interactive UI"],
    liveLink: "https://anujkattel.com.np/projects/location",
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
    description:
      "Published npm library for instantaneous public IP detection and reverse IP geolocation lookup. Retrieves country, city, postal code, latitude/longitude, timezone, and network ISP with zero external dependencies.",
    tech: ["Node.js", "JavaScript", "npm", "REST API", "MIT License"],
    liveLink: "https://www.npmjs.com/package/ip-based-location",
    githubLink: "https://github.com/anujsmit/ipbasedlocation",
    installCmd: "npm install ip-based-location",
    version: "1.0.2",
  }
];

const terminalTabs = [
  {
    id: "npm",
    label: "ip-based-location",
    cmd: "npx ip-based-location --demo",
    output: `{
  "status": "success",
  "ip": "103.145.74.12",
  "isp": "Nepal Telecom (NTC)",
  "country": "Nepal",
  "countryCode": "NP",
  "region": "Koshi Province",
  "city": "Jhapa",
  "postal": "57200",
  "lat": 26.65,
  "lon": 87.98,
  "timezone": "Asia/Kathmandu",
  "asn": "AS4007",
  "latencyMs": 14
}`
  },
  {
    id: "profile",
    label: "Developer Profile API",
    cmd: "curl -s https://api.anujkattel.com.np/v1/engineer",
    output: `{
  "name": "Anuj Kattel",
  "title": "Full Stack Developer & Founder",
  "status": "Available for High-Impact Projects",
  "location": "Jhapa, Nepal (Open for Remote Worldwide)",
  "primaryStack": ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "TypeScript"],
  "coreCompetencies": [
    "High-throughput RESTful Microservices",
    "Cross-platform Native Mobile Apps",
    "Intuitive, Ultra-Fast Responsive User Interfaces",
    "Production Cloud Infrastructure"
  ],
  "experienceYears": 4,
  "shippedCount": 20,
  "contact": {
    "email": "anujkattel62@gmail.com",
    "phone": "+977 9825995421",
    "whatsapp": "https://wa.me/9779825995421"
  }
}`
  },
  {
    id: "servex",
    label: "ServeX Telemetry",
    cmd: "servex --telemetry --verbose",
    output: `{
  "service": "ServeX On-Demand Marketplace",
  "uptime": "99.98%",
  "deployment": "Google Play Production",
  "verifiedPartners": 240,
  "activeServiceCategories": 18,
  "avgApiResponseMs": 28,
  "pushNotificationRate": "99.4%",
  "leadTech": "Anuj Kattel"
}`
  }
];

const skillCategories = [
  {
    title: "Frontend Engineering",
    icon: <FaLayerGroup />,
    skills: [
      { name: "React", icon: <SiReact />, color: "#61DAFB", level: "Expert" },
      { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff", level: "Advanced" },
      { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", level: "Advanced" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38B2AC", level: "Expert" },
      { name: "Redux", icon: <SiRedux />, color: "#764ABC", level: "Advanced" },
      { name: "REST & WebSockets", icon: <FaCode />, color: "#f97316", level: "Expert" },
    ],
  },
  {
    title: "Backend & Systems",
    icon: <FaServer />,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs />, color: "#339933", level: "Expert" },
      { name: "Express.js", icon: <SiExpress />, color: "#cccccc", level: "Expert" },
      { name: "GraphQL", icon: <SiGraphql />, color: "#E10098", level: "Advanced" },
      { name: "REST APIs", icon: <FaCode />, color: "#f97316", level: "Expert" },
      { name: "Prisma ORM", icon: <SiPrisma />, color: "#2D3748", level: "Advanced" },
    ],
  },
  {
    title: "Databases & Cloud",
    icon: <FaDatabase />,
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169E1", level: "Advanced" },
      { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", level: "Expert" },
      { name: "Supabase", icon: <SiSupabase />, color: "#3ECF8E", level: "Advanced" },
      { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28", level: "Advanced" },
      { name: "Docker", icon: <SiDocker />, color: "#2496ED", level: "Intermediate" },
      { name: "Git & GitHub", icon: <SiGit />, color: "#F05032", level: "Expert" },
    ],
  },
];

const timelineData = [
  {
    period: "2024 — Present",
    role: "Co-founder & Lead Developer",
    organization: "ServeX",
    location: "Jhapa, Nepal",
    badge: "Commercial Startup",
    description:
      "Spearheading product engineering and technical architecture for the ServeX multi-service platform. Designed the scalable Node.js microservices, mobile applications for customers and providers, and administrative operations.",
  },
  {
    period: "2021 — Present",
    role: "Full Stack Engineer (Freelance)",
    organization: "Global Remote",
    location: "Remote Worldwide",
    badge: "Contract",
    description:
      "Delivering full-stack web and mobile systems for clients globally. Specializing in high-performance React frontends, robust Node/Express backends, and reliable PostgreSQL/MongoDB schemas.",
  },
  {
    period: "2024 — Present",
    role: "Bachelor of Computer Application (BCA)",
    organization: "Sikkim Manipal Institute of Technology",
    location: "India",
    badge: "Academic Degree",
    description:
      "Pursuing formal higher computer science degree with focus on Data Structures, Database Systems, Software Architecture, and Operating Systems.",
  },
];

/* ==========================================================================
   REUSABLE 2D INTERACTIVE CARD COMPONENT
   ========================================================================== */
function InteractiveCard({ children, className = "", style = {}, onClick }) {
  return (
    <div
      className={`modern-card-2d ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </div>
  );
}


/* ==========================================================================
   MAIN APPLICATION (ONE-PAGE & ONE-FILE MODERN PORTFOLIO)
   ========================================================================== */
export default function App() {
  // Theme state: dark obsidian vs warm light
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

  // Dynamic typewriter for roles
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(130);

  // Filter & Search
  const [activeProjectFilter, setActiveProjectFilter] = useState("all");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedNpm, setCopiedNpm] = useState(false);

  // Contact form
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  // Interactive Developer Terminal State
  const [activeTerminalTab, setActiveTerminalTab] = useState("npm");
  const [copiedTerm, setCopiedTerm] = useState(false);

  const copyTerminalOutput = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTerm(true);
      setTimeout(() => setCopiedTerm(false), 2400);
    } catch (e) {
      console.error(e);
    }
  };

  const currentTerminal =
    terminalTabs.find((t) => t.id === activeTerminalTab) || terminalTabs[0];

  const roles = [
    "Full Stack Developer",
    "Software Engineer",
    "Startup Co-founder",
    "API Architect",
    "Open Source Creator",
  ];

  // Theme synchronization with DOM
  useEffect(() => {
    const themeName = isDark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", themeName);
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", themeName);
  }, [isDark]);

  // Scroll listener for progress and active section spy
  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = (window.scrollY / total) * 100;
      setScrollProgress(progress);

      const sections = ["home", "about", "projects", "skills", "experience", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.substring(0, displayText.length + 1));
          setTypingSpeed(110);
        } else {
          setIsDeleting(true);
          setTypingSpeed(2200);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.substring(0, displayText.length - 1));
          setTypingSpeed(60);
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(120);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex, typingSpeed]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch (e) {
      console.error(e);
    }
  };

  const copyNpmCmd = async (cmd) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedNpm(true);
      setTimeout(() => setCopiedNpm(false), 2400);
    } catch (e) {
      console.error(e);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    const subject = encodeURIComponent(`Project Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setFormSent(true);
    setTimeout(() => {
      setFormState({ name: "", email: "", message: "" });
      setFormSent(false);
    }, 4500);
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredProjects =
    activeProjectFilter === "all"
      ? projectsData
      : projectsData.filter((p) => p.type === activeProjectFilter);

  return (
    <div className="portfolio-app-root">
      {/* 2D MODERN AMBIENT TECH BACKGROUND */}
      <div className="modern-ambient-bg" aria-hidden="true">
        <div className="ambient-glow glow-orange" />
        <div className="ambient-glow glow-cyan" />
        <div className="ambient-glow glow-violet" />
        <div className="ambient-grid-pattern" />
      </div>

      {/* 2. READING PROGRESS BAR */}
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* 3. RESPONSIVE GLASSMORPHIC NAVBAR */}
      <header className="navbar navbar-scrolled">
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
              <img src={profileImg} alt={profile.name} className="navbar-profile-img" />
              <span className="navbar-status-indicator" title="Available for work" />
            </div>
            <div className="navbar-brand-text">
              <span className="navbar-name">{profile.name}</span>
              <span className="navbar-title-small">Full Stack Dev</span>
            </div>
          </a>

          {/* DESKTOP NAV LINKS */}
          <nav className="navbar-links" aria-label="Main Navigation">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "projects", label: "Projects" },
              { id: "skills", label: "Skills" },
              { id: "experience", label: "Timeline" },
              { id: "contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className={`navbar-link ${
                  activeSection === link.id ? "navbar-link-active" : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? "Light Mode" : "Dark Mode"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="navbar-cta-btn"
            >
              <span>Let's Talk</span>
              <FaPaperPlane className="navbar-cta-icon" />
            </button>

            <button
              type="button"
              className="navbar-menu-button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        <div
          className={`mobile-overlay ${menuOpen ? "mobile-overlay-open" : ""}`}
          onClick={() => setMenuOpen(false)}
        />
        <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
          <div className="mobile-menu-header">
            <div className="navbar-profile-wrapper">
              <img src={profileImg} alt={profile.name} className="navbar-profile-img" />
              <span className="navbar-status-indicator" />
            </div>
            <div>
              <h3 className="mobile-menu-name">{profile.name}</h3>
              <p className="mobile-menu-role">Available for hire</p>
            </div>
            <button
              className="mobile-close-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close"
            >
              <FaTimes />
            </button>
          </div>

          <div className="mobile-nav-links">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "projects", label: "Projects" },
              { id: "skills", label: "Skills" },
              { id: "experience", label: "Timeline" },
              { id: "contact", label: "Contact" },
            ].map((link) => (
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
                <FaArrowRight className="mobile-link-arrow" />
              </a>
            ))}
          </div>

          <div className="mobile-menu-footer">
            <button
              type="button"
              className="mobile-cta-btn"
              onClick={() => scrollTo("contact")}
            >
              Get In Touch &rarr;
            </button>
          </div>
        </div>
      </header>

      {/* 4. MAIN SINGLE-PAGE CONTENT */}
      <main className="single-page-content-wrapper">
        {/* ========================================================
            HERO SECTION
            ======================================================== */}
        <section id="home" className="portfolio-hero-section">
          <div className="portfolio-hero-grid">
            {/* LEFT CONTENT */}
            <div className="portfolio-hero-left">
              <div className="hero-badge-pill">
                <span className="pulse-radar-dot" />
                <span>Available for Full-time Roles &amp; Contracts</span>
              </div>

              <h1 className="hero-main-title">
                Hi, I'm <span className="text-gradient-orange">{profile.name}</span>
              </h1>

              <div className="hero-typewriter-box">
                <span className="typewriter-prefix">&gt; </span>
                <span className="typewriter-text">{displayText || "\u00A0"}</span>
                <span className="typewriter-cursor">|</span>
              </div>

              <p className="hero-summary-bio">{profile.bio}</p>

              {/* ACTION BUTTONS */}
              <div className="hero-action-buttons">
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="hero-btn primary-btn-2d"
                >
                  <span>Explore Work</span>
                  <FaArrowRight />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="hero-btn secondary-btn-2d"
                >
                  <FaEnvelope />
                  <span>Get In Touch</span>
                </button>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="hero-btn ghost-btn-2d"
                  title="Copy email"
                >
                  {copiedEmail ? (
                    <>
                      <FaCheck className="copy-check-green" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <FaCopy />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href="https://anujkattel.com.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-btn outline-btn-2d"
                  title="View Curriculum Vitae"
                >
                  <span>View CV</span>
                  <FaExternalLinkAlt size={11} />
                </a>
              </div>

              {/* SOCIAL BUTTONS */}
              <div className="hero-social-row">
                <span className="hero-social-label">Connect:</span>
                <div className="hero-social-links">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill-2d"
                  >
                    <FaGithub />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill-2d"
                  >
                    <FaLinkedin />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill-2d whatsapp-pill"
                  >
                    <FaWhatsapp />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT: MODERN 2D HERO SHOWCASE CARD */}
            <div className="portfolio-hero-right">
              <div className="hero-showcase-2d-card">
                <div className="showcase-card-header">
                  <div className="showcase-avatar-wrapper">
                    <img src={profileImg} alt={profile.name} className="showcase-avatar-img" />
                    <span className="showcase-online-dot" title="Available for hire" />
                  </div>
                  <div className="showcase-header-text">
                    <div className="showcase-name-row">
                      <h3 className="showcase-name">{profile.name}</h3>
                      <span className="showcase-verified-badge" title="Verified Founder & Engineer">✓</span>
                    </div>
                    <p className="showcase-title">{profile.title}</p>
                    <p className="showcase-location">
                      <FaMapMarkerAlt /> {profile.location}
                    </p>
                  </div>
                </div>

                <div className="showcase-stats-row">
                  <div className="showcase-stat-item">
                    <span className="stat-num">4+</span>
                    <span className="stat-lbl">Years Exp</span>
                  </div>
                  <div className="showcase-stat-divider" />
                  <div className="showcase-stat-item">
                    <span className="stat-num">20+</span>
                    <span className="stat-lbl">Projects</span>
                  </div>
                  <div className="showcase-stat-divider" />
                  <div className="showcase-stat-item">
                    <span className="stat-num">10k+</span>
                    <span className="stat-lbl">Users</span>
                  </div>
                </div>

                <div className="showcase-tech-container">
                  <span className="showcase-tech-label">Core Tech Stack</span>
                  <div className="showcase-tech-tags">
                    <span className="showcase-tech-badge">React</span>
                    <span className="showcase-tech-badge">Node.js</span>
                    <span className="showcase-tech-badge">TypeScript</span>
                    <span className="showcase-tech-badge">Express</span>
                    <span className="showcase-tech-badge">MongoDB</span>
                    <span className="showcase-tech-badge">PostgreSQL</span>
                  </div>
                </div>

                <div className="showcase-action-footer">
                  <button
                    type="button"
                    onClick={() => scrollTo("contact")}
                    className="showcase-contact-btn"
                  >
                    <span>Collaborate with Anuj</span>
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            METRICS STRIP (Modern Glass Cards)
            ======================================================== */}
        <section className="metrics-strip-section">
          <div className="metrics-grid">
            {statsData.map((stat, i) => (
              <InteractiveCard key={i} className="metric-glass-card">
                <div className="metric-card-content">
                  <div className="metric-icon-box">{stat.icon}</div>
                  <div className="metric-value-text">{stat.value}</div>
                  <div className="metric-label-title">{stat.label}</div>
                  <div className="metric-detail-desc">{stat.detail}</div>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* ========================================================
            ABOUT & PHILOSOPHY SECTION
            ======================================================== */}
        <section id="about" className="section-container">
          <div className="section-heading-center">
            <span className="section-badge-pill">01 — About Me</span>
            <h2 className="section-main-title">
              Engineering with <span className="text-gradient-orange">Purpose.</span>
            </h2>
            <p className="section-sub-desc">
              I believe in clean architecture, user-first execution, and building digital
              products that withstand real-world production demands.
            </p>
          </div>

          <div className="values-grid-2d">
            {[
              {
                num: "01",
                title: "Clean Code & Architecture",
                desc: "Modular, well-documented, testable codebases built to scale gracefully without accumulating debt.",
              },
              {
                num: "02",
                title: "User-Centered Execution",
                desc: "Speed, intuitive interface interactions, and accessible designs that solve authentic user pain points.",
              },
              {
                num: "03",
                title: "Modern UI & Performance",
                desc: "Crafting lightning-fast, accessible, and intuitive digital interfaces with clean architecture and reactive state management.",
              },
              {
                num: "04",
                title: "Continuous Learning",
                desc: "Pursuing BCA at Sikkim Manipal Institute of Technology, continually exploring distributed systems and cloud paradigms.",
              },
            ].map((v, i) => (
              <InteractiveCard key={i} className="value-card-2d">
                <div className="value-card-num">{v.num}</div>
                <h3 className="value-card-title">{v.title}</h3>
                <p className="value-card-desc">{v.desc}</p>
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* ========================================================
            INTERACTIVE DEVELOPER TERMINAL / CLI PLAYGROUND
            ======================================================== */}
        <section className="section-container">
          <div className="section-heading-center">
            <span className="section-badge-pill">01.5 — Live Engineering Console</span>
            <h2 className="section-main-title">
              Interactive <span className="text-gradient-orange">Developer Console</span>
            </h2>
            <p className="section-sub-desc">
              Test real API endpoints, query npm telemetry, or inspect production architecture in real time.
            </p>
          </div>

          <InteractiveCard className="terminal-window-card">
            <div className="terminal-window-bar">
              <div className="terminal-traffic-lights">
                <span className="traffic-dot close-dot" />
                <span className="traffic-dot minimize-dot" />
                <span className="traffic-dot expand-dot" />
              </div>

              <div className="terminal-tabs-row">
                {terminalTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`terminal-tab-pill ${
                      activeTerminalTab === tab.id ? "active-tab" : ""
                    }`}
                    onClick={() => setActiveTerminalTab(tab.id)}
                  >
                    <FaTerminal size={11} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="terminal-copy-action-btn"
                onClick={() => copyTerminalOutput(currentTerminal.output)}
                title="Copy Output"
              >
                {copiedTerm ? <FaCheck className="copy-check-green" /> : <FaCopy />}
                <span>{copiedTerm ? "Copied" : "Copy Output"}</span>
              </button>
            </div>

            <div className="terminal-window-viewport">
              <div className="terminal-cmd-line">
                <span className="terminal-prompt-user">anuj@workstation</span>
                <span className="terminal-prompt-symbol">:~$</span>
                <span className="terminal-cmd-text">{currentTerminal.cmd}</span>
              </div>

              <pre className="terminal-output-code">
                <code>{currentTerminal.output}</code>
              </pre>

              <div className="terminal-footer-meta">
                <span className="terminal-meta-tag">Status: 200 OK</span>
                <span className="terminal-meta-tag">Runtime: Node.js 22 LTS</span>
                <span className="terminal-meta-tag">Latency: 14ms</span>
                <span className="terminal-meta-tag">Protocol: HTTPS/3</span>
              </div>
            </div>
          </InteractiveCard>
        </section>

        {/* ========================================================
            FEATURED PROJECTS
            ======================================================== */}
        <section id="projects" className="section-container soft-backdrop">
          <div className="section-heading-center">
            <span className="section-badge-pill">02 — Selected Works</span>
            <h2 className="section-main-title">
              Featured Projects &amp; <span className="text-gradient-orange">Creations</span>
            </h2>
            <p className="section-sub-desc">
              Commercial startups, high-throughput web tools, and open-source packages.
            </p>

            {/* FILTER PILLS */}
            <div className="project-filter-bar">
              {[
                { id: "all", label: "All Projects" },
                { id: "startup", label: "Commercial Startup" },
                { id: "web", label: "Web Applications" },
                { id: "oss", label: "Open Source NPM" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  className={`filter-pill-btn ${
                    activeProjectFilter === pill.id ? "active-filter-pill" : ""
                  }`}
                  onClick={() => setActiveProjectFilter(pill.id)}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="featured-projects-grid">
            {filteredProjects.map((project) => (
              <InteractiveCard key={project.id} className="project-card-2d">
                {project.isNpm ? (
                  /* NPM CARD */
                  <div className="npm-project-card-inner">
                    <div className="terminal-header">
                      <div className="terminal-dots">
                        <span className="dot red" />
                        <span className="dot yellow" />
                        <span className="dot green" />
                      </div>
                      <span className="terminal-title">npm package &bull; v{project.version}</span>
                    </div>

                    <div className="terminal-body">
                      <div className="terminal-prompt-row">
                        <span className="terminal-dollar">$</span>
                        <code className="terminal-code">{project.installCmd}</code>
                        <button
                          onClick={() => copyNpmCmd(project.installCmd)}
                          className="terminal-copy-btn"
                        >
                          {copiedNpm ? <FaCheck /> : <FaCopy />}
                          <span>{copiedNpm ? "Copied" : "Copy"}</span>
                        </button>
                      </div>

                      <div className="project-content-pad">
                        <div className="project-category-row">
                          <span className="project-tag-pill">{project.tag}</span>
                          <span className="project-category-name">{project.category}</span>
                        </div>

                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-desc">{project.description}</p>

                        <div className="project-tech-tags">
                          {project.tech.map((t, idx) => (
                            <span key={idx} className="tech-badge-mini">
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
                            <span>View on npm</span>
                            <FaExternalLinkAlt size={12} />
                          </a>
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-btn-secondary"
                          >
                            <FaGithub />
                            <span>Source Code</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* VISUAL CARD */
                  <div className="visual-project-inner">
                    <div className="project-cover-wrapper">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="project-cover-img"
                        />
                      ) : (
                        <div className="project-cover-tech-showcase">
                          <div className="tech-showcase-badge-box">
                            <span className="tech-showcase-server-icon">⚡</span>
                            <span className="tech-showcase-label">Distributed Socket Cluster</span>
                            <span className="tech-showcase-sub">99.98% SLA &bull; Redis Pub/Sub &bull; 240+ Partners</span>
                          </div>
                        </div>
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
                        {project.tech.map((t, idx) => (
                          <span key={idx} className="tech-badge-mini">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="project-action-row">
                        <a
                          href={project.liveLink}
                          target={project.liveLink.startsWith("#") ? "_self" : "_blank"}
                          rel="noopener noreferrer"
                          className="project-btn-primary"
                        >
                          <span>Live Product</span>
                          <FaExternalLinkAlt size={12} />
                        </a>

                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-btn-secondary"
                          >
                            <FaGithub />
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
                  </div>
                )}
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* ========================================================
            SKILLS & ARSENAL
            ======================================================== */}
        <section id="skills" className="section-container">
          <div className="section-heading-center">
            <span className="section-badge-pill">03 — Technical Arsenal</span>
            <h2 className="section-main-title">
              Technologies &amp; <span className="text-gradient-orange">Skillset</span>
            </h2>
            <p className="section-sub-desc">
              My production-tested stack for architecting web, mobile, and distributed systems.
            </p>
          </div>

          <div className="skills-category-grid">
            {skillCategories.map((cat, i) => (
              <InteractiveCard key={i} className="skill-cat-card">
                <div className="skill-cat-header">
                  <div className="skill-cat-icon">{cat.icon}</div>
                  <h3 className="skill-cat-title">{cat.title}</h3>
                </div>

                <div className="skill-items-list">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="skill-item-row">
                      <div className="skill-item-left">
                        <span className="skill-tech-icon" style={{ color: skill.color }}>
                          {skill.icon}
                        </span>
                        <span className="skill-tech-name">{skill.name}</span>
                      </div>
                      <span className="skill-level-tag">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* ========================================================
            CAREER TIMELINE & EDUCATION
            ======================================================== */}
        <section id="experience" className="section-container soft-backdrop">
          <div className="section-heading-center">
            <span className="section-badge-pill">04 — Milestones</span>
            <h2 className="section-main-title">
              Career <span className="text-gradient-orange">Journey</span>
            </h2>
            <p className="section-sub-desc">
              Professional leadership, startup ventures, and ongoing academic growth.
            </p>
          </div>

          <div className="timeline-container-2d">
            {timelineData.map((item, idx) => (
              <InteractiveCard key={idx} className="timeline-item-card">
                <div className="timeline-header-row">
                  <div className="timeline-period-badge">{item.period}</div>
                  <span className="timeline-tag-pill">{item.badge}</span>
                </div>

                <h3 className="timeline-role-title">{item.role}</h3>

                <div className="timeline-meta-row">
                  <span className="timeline-org">
                    <FaBriefcase className="timeline-icon" />
                    {item.organization}
                  </span>
                  <span className="timeline-loc">
                    <FaMapMarkerAlt className="timeline-icon" />
                    {item.location}
                  </span>
                </div>

                <p className="timeline-desc-text">{item.description}</p>
              </InteractiveCard>
            ))}
          </div>
        </section>

        {/* ========================================================
            CONTACT & HIRE ME SECTION
            ======================================================== */}
        <section id="contact" className="section-container">
          <div className="contact-section-inner">
            <div className="contact-grid-2d">
              {/* LEFT CHANNELS */}
              <div className="contact-info-col">
                <span className="section-badge-pill">05 — Get In Touch</span>
                <h2 className="contact-title">
                  Let's Build Something <span className="text-gradient-orange">Extraordinary.</span>
                </h2>
                <p className="contact-desc">
                  Have an innovative project, commercial startup, or engineering role you'd
                  like to discuss? Drop a message or connect directly.
                </p>

                <div className="contact-cards-list">
                  <div className="contact-quick-card">
                    <div className="quick-card-icon">
                      <FaEnvelope />
                    </div>
                    <div className="quick-card-text">
                      <span className="quick-card-label">Direct Email</span>
                      <a href={`mailto:${profile.email}`} className="quick-card-value">
                        {profile.email}
                      </a>
                    </div>
                    <button onClick={copyEmail} className="quick-card-copy-btn" title="Copy">
                      {copiedEmail ? <FaCheck /> : <FaCopy />}
                    </button>
                  </div>

                  <div className="contact-quick-card">
                    <div className="quick-card-icon whatsapp-color">
                      <FaWhatsapp />
                    </div>
                    <div className="quick-card-text">
                      <span className="quick-card-label">WhatsApp Direct</span>
                      <a
                        href={profile.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="quick-card-value"
                      >
                        +977 9825995421
                      </a>
                    </div>
                    <a
                      href={profile.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="quick-card-action-link"
                    >
                      <FaArrowRight />
                    </a>
                  </div>

                  <div className="contact-quick-card">
                    <div className="quick-card-icon">
                      <FaMapMarkerAlt />
                    </div>
                    <div className="quick-card-text">
                      <span className="quick-card-label">Location</span>
                      <span className="quick-card-value">{profile.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: INTERACTIVE FORM */}
              <div className="contact-form-col">
                <InteractiveCard className="contact-form-card">
                  <h3 className="form-card-title">Send a Direct Message</h3>
                  <p className="form-card-subtitle">I typically reply within 24 hours.</p>

                  {formSent ? (
                    <div className="form-success-message">
                      <FaCheck className="success-icon" />
                      <h4>Message Dispatched!</h4>
                      <p>Your mail client has been opened. Looking forward to speaking!</p>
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
                        <FaPaperPlane className="submit-icon" />
                      </button>
                    </form>
                  )}
                </InteractiveCard>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. FOOTER */}
      <footer className="footer-container">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="footer-logo-mark">&lt;AK /&gt;</span>
                <span className="footer-logo-text">{profile.name}</span>
              </div>
              <p className="footer-tagline">
                Full Stack Developer &bull; Startup Co-founder &bull; Web &amp; Mobile Architect.
              </p>
              <div className="footer-status-badge">
                <span className="footer-pulse-dot" />
                <span>Available for high-impact projects</span>
              </div>
            </div>

            <div className="footer-links-grid">
              <div className="footer-col">
                <h4 className="footer-col-title">Navigation</h4>
                <ul className="footer-nav-list">
                  <li>
                    <a href="#home" onClick={() => scrollTo("home")}>
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#about" onClick={() => scrollTo("about")}>
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#projects" onClick={() => scrollTo("projects")}>
                      Projects
                    </a>
                  </li>
                  <li>
                    <a href="#skills" onClick={() => scrollTo("skills")}>
                      Skills
                    </a>
                  </li>
                  <li>
                    <a href="#contact" onClick={() => scrollTo("contact")}>
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-col-title">Highlights</h4>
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
                </ul>
              </div>

              <div className="footer-col">
                <h4 className="footer-col-title">Social</h4>
                <div className="footer-socials">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp />
                  </a>
                </div>
                <p className="footer-contact-direct">{profile.email}</p>
              </div>
            </div>
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <p className="footer-credits">
              Built with <FaHeart className="footer-heart-icon" /> in{" "}
              <strong>React &amp; Modern CSS</strong>
            </p>
            <button
              onClick={() => scrollTo("home")}
              className="footer-back-to-top"
              aria-label="Back to top"
            >
              <span>Top</span>
              <FaArrowUp />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
