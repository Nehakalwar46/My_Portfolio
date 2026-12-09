import { useEffect, useRef, useState } from "react";
import "./App.css";
import profilePhoto from "./assets/profile.jpeg";
import contactp from "./assets/contact.gif";
import resumedownload from "./assets/Resume_Neha_Kalwar.pdf";

const data = {
  brandPrefix: "n",
  brandRest: "eha.",
  name: "Neha Kalwar",
  taglines: [
    "Zoho Developer",
    "Software Developer",
    "Custom Business Applications",
    "Full-Stack Web Development",
  ],
  email: "nehakalwar192@gmail.com",
  phone: "+977-9824282474",
  location: "Chandigarh, Mohali, India",
  github: "https://github.com/Nehakalwar46",
  linkedin: "https://www.linkedin.com/in/neha-kalwar/",
  quote: "Building smarter solutions for your business — a curious mind never retires.",
  about:
    "Passionate Software Developer with hands-on experience in building scalable custom applications within the Zoho ecosystem (Zoho Creator, Deluge, Books/CRM integrations). Focused on automating complex business workflows, designing efficient database architectures, and developing clean web solutions. Always eager to solve real-world problems and collaborate on impactful engineering projects.",
  experience: [
    {
      company: "SAVANTX TECHNOLOGIES PRIVATE LIMITED",
      role: "Zoho Developer · Full-time",
      duration: "Jul 2025 - Present",
      location: "Chandigarh, Mohali · On-site",
      points: [
        "Developing enterprise applications and business workflows using Zoho Creator and Deluge scripting.",
        "Building automated API integrations and data synchronization across modules.",
        "Designing custom forms, UI templates, and managing database schema logic.",
      ],
    },
    {
      company: "Bytelog Solutions",
      role: "Web Development Intern · Full-time",
      duration: "Jan 2025 - Jun 2025",
      location: "Himachal Pradesh, India · Remote",
      points: [
        "Developed and maintained responsive web applications and user-friendly interfaces.",
        "Debugged frontend and backend functionality across web modules.",
      ],
    },
    {
      company: "New Popular English Language and Computer Institute",
      role: "Accountant",
      duration: "April 2020 - Feb 2023",
      location: "Birgunj, Nepal",
      points: [
        "Managed complex institutional accounts, implemented efficient financial systems, and maintained accurate records.",
        "Recognized for financial discipline, teamwork, and problem-solving in professional environments.",
      ],
    },
  ],
  projects: [
    {
      title: "Custom Zoho Enterprise Workflows",
      tech: ["Zoho Creator", "Deluge", "REST APIs", "Zoho CRM", "Zoho Books"],
      desc: "Automated business workflows and API integrations syncing modules, forms, UI templates, and database schemas for enterprise operations.",
      codeUrl: "https://www.linkedin.com/in/neha-kalwar/",
    },
    {
      title: "My Portfolio",
      tech: ["React.js", "CSS3", "Animations"],
      desc: "Personal dark-crimson portfolio website showcasing skills, projects, and experience with interactive particle physics and responsive design.",
      codeUrl: "https://github.com/Nehakalwar46",
    },
    {
      title: "Weather App (API Based)",
      tech: ["React.js", "REST API", "JavaScript"],
      desc: "Real-time weather application that fetches live meteorological data using an API. Search any city for temperature, conditions, and forecasts.",
      codeUrl: "https://github.com/Nehakalwar46",
    },
  ],
  skills: {
    "Zoho & Automation": [
      "Zoho Creator Low-Code Platform",
      "Deluge",
      "Zoho",
      "Customer Relationship Management (CRM)",
      "Workflow Automation",
    ],
    "Web & APIs": [
      "Web Development",
      "React.js",
      "JavaScript",
      "REST APIs",
      "HTML5 & CSS3",
    ],
    "Programming & Databases": [
      "Database Management System (DBMS)",
      "SQL",
      "Python",
      "Java",
      "PHP",
      "C",
      "MySQL",
      "MongoDB",
    ],
    "Tools & Platforms": ["VS Code", "Git & GitHub", "Anaconda", "Jupyter Notebook", "Canva"],
  },
  education: [
    {
      degree: "Bachelor in Information Management, Information Technology",
      school: "Birgunj Public College, Nepal",
      duration: "Mar 2022 – Feb 2026",
    },
    {
      degree: "+2, Management",
      school: "Birgunj Public College (Senior High School)",
      duration: "2020 - 2022",
    },
  ],
  achievements: ["1st Runner-Up — 2nd 'IT Hunt Quiz Competition 2024'"],
};

const orbitBadges = ["ZOHO", "DELUGE", "REACT", "JS", "API", "DBMS", "CRM"];

function CrimsonDangerCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let shockwaves = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      r: Math.random() * 2.2 + 1,
      alpha: Math.random() * 0.6 + 0.3,
    }));

    const triggerShockwave = (e) => {
      const rect = canvas.getBoundingClientRect();
      shockwaves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 4,
        alpha: 0.9,
      });
    };

    window.addEventListener("click", triggerShockwave);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 0, 43, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#ff002b";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 0, 43, ${(1 - dist / 130) * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      shockwaves = shockwaves.filter((s) => s.alpha > 0.02);
      shockwaves.forEach((s) => {
        s.radius += 4.5;
        s.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 0, 43, ${s.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", triggerShockwave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

function Typewriter({ words }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const timer = setTimeout(
      () => {
        if (!deleting) {
          const next = word.slice(0, text.length + 1);
          setText(next);
          if (next.length === word.length) setTimeout(() => setDeleting(true), 1300);
        } else {
          const next = word.slice(0, text.length - 1);
          setText(next);
          if (!next.length) {
            setDeleting(false);
            setIndex((v) => (v + 1) % words.length);
          }
        }
      },
      deleting ? 45 : 95
    );
    return () => clearTimeout(timer);
  }, [deleting, index, text, words]);

  return (
    <span>
      {text}
      <span
        style={{
          animation: "blinkCursor 0.9s step-end infinite",
          borderRight: "3px solid #ff002b",
          marginLeft: 2,
        }}
      >
        &nbsp;
      </span>
    </span>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = ["home", "about", "projects", "skills", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveNav(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3000);
  };

  return (
    <div>
      {/* TOP GLOWING NAVBAR */}
      <nav className={`danger-nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="brand-logo">
          <span>{data.brandPrefix}</span>
          {data.brandRest}
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-pill-container ${menuOpen ? "open" : ""}`}>
          {[
            { id: "home", label: "Home" },
            { id: "about", label: "About" },
            { id: "projects", label: "Projects" },
            { id: "skills", label: "Skills" },
            { id: "contact", label: "Contact" },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => {
                setActiveNav(item.id);
                setMenuOpen(false);
              }}
              className={`nav-pill-link ${activeNav === item.id ? "active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-socials">
          <a href={data.github} target="_blank" rel="noreferrer" className="nav-social-icon" aria-label="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.08 1.84 2.82 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.37 1.23-3.21-.12-.31-.53-1.53.12-3.18 0 0 1-.32 3.3 1.22a11.5 11.5 0 0 1 6 0c2.3-1.54 3.3-1.22 3.3-1.22.65 1.65.24 2.87.12 3.18.76.84 1.23 1.9 1.23 3.21 0 4.61-2.81 5.63-5.49 5.93.43.37.81 1.1.81 2.23v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
            </svg>
          </a>
          <a href={data.linkedin} target="_blank" rel="noreferrer" className="nav-social-icon" aria-label="LinkedIn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
          <a href={`mailto:${data.email}`} className="nav-social-icon" aria-label="Email">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 5.5A3.5 3.5 0 0 1 5.5 2h13A3.5 3.5 0 0 1 22 5.5v13a3.5 3.5 0 0 1-3.5 3.5h-13A3.5 3.5 0 0 1 2 18.5v-13Zm3.2 1.3 6.8 5.36 6.8-5.36H5.2Zm13.3 10.7V8.9L12.8 13.4a1.33 1.33 0 0 1-1.6 0L5.5 8.9v8.6c0 .72.58 1.3 1.3 1.3h10.4c.72 0 1.3-.58 1.3-1.3Z" />
            </svg>
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero-wrapper">
        <CrimsonDangerCanvas />
        <div className="hero-grid">
          <div>
            <h1 className="hero-title">Hi, I&apos;m {data.name}</h1>
            <div className="hero-role">
              <Typewriter words={data.taglines} />
            </div>
            <p className="hero-desc">{data.about}</p>
            <div className="hero-btn-group">
              <a href={resumedownload} download className="btn-crimson-solid">
                Download Resume
              </a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="btn-crimson-outline">
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="avatar-orbit-stage">
            <div className="orbit-ring">
              {orbitBadges.map((badge, idx) => {
                const angle = (idx / orbitBadges.length) * 2 * Math.PI;
                const radius = 152;
                const x = Math.cos(angle) * radius + 150;
                const y = Math.sin(angle) * radius + 150;
                return (
                  <div
                    key={badge}
                    className="orbit-node"
                    style={{ left: `${x}px`, top: `${y}px` }}
                  >
                    {badge}
                  </div>
                );
              })}
            </div>
            <div className="avatar-core">
              <img src={profilePhoto} alt={data.name} />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT ME */}
      <section id="about" className="danger-section">
        <div className="section-heading-wrap">
          <h2 className="section-heading">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-photo-frame">
            <img src={profilePhoto} alt={data.name} />
          </div>

          <div>
            <p style={{ color: "#d1d5db", fontSize: 15.5, lineHeight: 1.8, marginBottom: 14 }}>
              Hi! I&apos;m <strong style={{ color: "#fff" }}>{data.name}</strong>, a Zoho Developer &amp; Software Developer based in{" "}
              <span style={{ color: "#ff002b", fontWeight: 600 }}>{data.location}</span>.
            </p>
            <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.8 }}>
              {data.about}
            </p>

            <div className="about-mini-cards">
              <div className="danger-mini-box">
                <h4>Experience</h4>
                {data.experience.map((exp) => (
                  <div key={exp.company} style={{ marginBottom: 10 }}>
                    <p style={{ color: "#fff", fontWeight: 600 }}>{exp.duration}</p>
                    <p style={{ color: "#fca5a5", fontWeight: 600 }}>{exp.role}</p>
                    <p style={{ fontSize: 11.5 }}>{exp.company}</p>
                  </div>
                ))}
              </div>

              <div className="danger-mini-box">
                <h4>Education</h4>
                {data.education.map((edu) => (
                  <div key={edu.degree} style={{ marginBottom: 10 }}>
                    <p style={{ color: "#fff", fontWeight: 600 }}>{edu.duration}</p>
                    <p>{edu.degree}</p>
                    <p style={{ fontSize: 11.5, color: "#9ca3af" }}>{edu.school}</p>
                  </div>
                ))}
              </div>

              <div className="danger-mini-box">
                <h4>Core Stack &amp; Honors</h4>
                <p style={{ marginBottom: 10 }}>
                  Zoho Creator, Deluge, CRM, Workflow Automation, REST APIs, DBMS, React.js &amp; JavaScript.
                </p>
                <p style={{ color: "#fca5a5", fontWeight: 600 }}>{data.achievements[0]}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="danger-section">
        <div className="section-heading-wrap">
          <h2 className="section-heading">Projects</h2>
        </div>

        <div className="projects-grid">
          {data.projects.map((project, idx) => (
            <div key={project.title} className="danger-project-card">
              <div className="project-banner">
                <span
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 11,
                    letterSpacing: 2,
                    color: "#ff002b",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    marginBottom: 6,
                  }}
                >
                  PROJECT 0{idx + 1}
                </span>
                <h3
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#fff",
                    textAlign: "center",
                    zIndex: 1,
                  }}
                >
                  {project.title}
                </h3>
              </div>

              <div className="project-body">
                <h4
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: 10,
                  }}
                >
                  {project.title}
                </h4>
                <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.7, flex: 1 }}>
                  {project.desc}
                </p>

                <div className="tech-pill-row">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-pill">
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 12 }}>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-crimson-solid"
                    style={{ padding: "9px 18px", fontSize: 12.5 }}
                  >
                    Live / Preview
                  </a>
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-crimson-outline"
                    style={{ padding: "9px 18px", fontSize: 12.5 }}
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="danger-section">
        <div className="section-heading-wrap">
          <h2 className="section-heading">Technical Arsenal</h2>
        </div>

        <div className="skills-grid">
          {Object.entries(data.skills).map(([category, items]) => (
            <div key={category} className="skill-box">
              <h4
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontSize: 14,
                  color: "#ff002b",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                  marginBottom: 14,
                }}
              >
                {category}
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map((skill) => (
                  <span key={skill} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GET IN TOUCH SECTION */}
      <section id="contact" className="danger-section">
        <div className="section-heading-wrap">
          <h2 className="section-heading">Get In Touch</h2>
        </div>

        <div className="contact-grid">
          <div>
            <p style={{ color: "#d1d5db", fontSize: 15.5, lineHeight: 1.75, marginBottom: 28 }}>
              Let&apos;s connect &amp; collaborate! I am open to discussing custom business applications, Zoho solutions, and web development opportunities.
            </p>

            <div className="contact-info-item">
              <div className="contact-icon-badge">✉</div>
              <span>{data.email}</span>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-badge">☎</div>
              <span>{data.phone}</span>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-badge">📍</div>
              <span>{data.location}</span>
            </div>

            <div style={{ display: "flex", gap: 14, marginTop: 26 }}>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="contact-circle-btn" aria-label="LinkedIn">
                in
              </a>
              <a href={data.github} target="_blank" rel="noreferrer" className="contact-circle-btn" aria-label="GitHub">
                GH
              </a>
              <a href={`mailto:${data.email}`} className="contact-circle-btn" aria-label="Email">
                @
              </a>
              <a href={resumedownload} download className="contact-circle-btn" aria-label="Resume">
                CV
              </a>
            </div>

            <div
              style={{
                marginTop: 28,
                width: 190,
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid rgba(255,0,43,0.35)",
                boxShadow: "0 0 20px rgba(255,0,43,0.2)",
              }}
            >
              <img src={contactp} alt="Contact animation" style={{ width: "100%", display: "block" }} />
            </div>
          </div>

          <form className="danger-form-card" onSubmit={handleFormSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              className="danger-input"
              required
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email"
              className="danger-input"
              required
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="danger-input"
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            />
            <button type="submit" className="btn-crimson-solid">
              {sentNotice ? "Opening Mail Client..." : "Send Message"}
            </button>
          </form>
        </div>

        <footer
          style={{
            marginTop: 80,
            paddingTop: 28,
            borderTop: "1px solid rgba(255, 0, 43, 0.18)",
            textAlign: "center",
            color: "#6b7280",
            fontSize: 13,
          }}
        >
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </footer>
      </section>
    </div>
  );
}