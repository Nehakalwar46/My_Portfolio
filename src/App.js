import { useEffect, useRef, useState } from "react";
import "./App.css";
import profilePhoto from "./assets/profile.jpeg";
import contactp from "./assets/contact.gif";
import resumedownload from "./assets/Resume_Neha_Kalwar.pdf";

const data = {
  brandPrefix: "n",
  brandRest: "eha.",
  name: "Neha Kalwar",
  taglines: ["Web Development", "Frontend Engineering", "Full-Stack Systems"],
  email: "nehakalwar192@gmail.com",
  phone: "+977-9824282474",
  location: "Chandigarh, India",
  github: "https://github.com/Nehakalwar46",
  quote: "A curious mind never retires.",
  about:
    "I am a hardworking and curious individual passionate about web development. I enjoy turning ideas into reality through code and creating simple, attractive, and user-friendly websites. I am constantly learning and improving myself to become a better developer every day.",
  experience: [
    {
      company: "New Popular English Language and Computer Institute",
      role: "Accountant",
      duration: "April 2020 - Feb 2023",
      points: [
        "Dedicated and competent Accountant with over two years of experience at a leading educational institute. Proven track record in managing complex accounts, implementing efficient financial systems, and maintaining accurate records.",
        "Recognized for strong work ethics, responsibility, and loyalty toward organizational goals. Skilled in teamwork, problem-solving, and maintaining financial discipline in professional environments.",
      ],
    },
  ],
  projects: [
    {
      title: "My Portfolio",
      tech: ["React.js", "CSS3", "Animations"],
      desc: "Personal dark-neon portfolio website showcasing skills, projects, and achievements with interactive particle physics and responsive design.",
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
    "Programming Languages": ["SQL", "JavaScript", "Java", "Python", "C", "PHP"],
    "Frontend & UI": ["React.js", "HTML5", "CSS3", "Responsive Design"],
    "Backend & Database": ["REST APIs", "MongoDB", "MySQL"],
    "Tools & Platforms": ["VS Code", "Anaconda", "Jupyter Notebook", "Canva"],
  },
  education: [
    {
      degree: "Bachelor of Information Management (BIT-M)",
      school: "Birgunj Institute Of Management (Graduate College)",
      duration: "2022 - 2026",
    },
    {
      degree: "+2, Management",
      school: "Birgunj Public College (Senior High School)",
      duration: "2020 - 2022",
    },
  ],
  achievements: ["1st Runner-Up — 2nd 'IT Hunt Quiz Competition 2024'"],
};

const orbitBadges = ["REACT", "JS", "PY", "JAVA", "SQL", "PHP", "API"];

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
              <a href="#contact" className="btn-crimson-outline">
                Contact Me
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
              Hi! I&apos;m <strong style={{ color: "#fff" }}>{data.name}</strong>, a passionate and curious Web Developer based in{" "}
              <span style={{ color: "#ff002b", fontWeight: 600 }}>{data.location}</span>.
            </p>
            <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.8 }}>
              {data.about} My philosophy: <em style={{ color: "#fca5a5" }}>&ldquo;{data.quote}&rdquo;</em>
            </p>

            <div className="about-mini-cards">
              <div className="danger-mini-box">
                <h4>Education</h4>
                {data.education.map((edu) => (
                  <div key={edu.degree} style={{ marginBottom: 8 }}>
                    <p style={{ color: "#fff", fontWeight: 600 }}>{edu.duration}</p>
                    <p>{edu.degree}</p>
                    <p style={{ fontSize: 11.5, color: "#9ca3af" }}>{edu.school}</p>
                  </div>
                ))}
              </div>

              <div className="danger-mini-box">
                <h4>Experience</h4>
                {data.experience.map((exp) => (
                  <div key={exp.company}>
                    <p style={{ color: "#fff", fontWeight: 600 }}>{exp.duration}</p>
                    <p style={{ color: "#fca5a5", fontWeight: 600 }}>{exp.role}</p>
                    <p style={{ fontSize: 12, marginTop: 4 }}>{exp.company}</p>
                  </div>
                ))}
              </div>

              <div className="danger-mini-box">
                <h4>Core Stack &amp; Honors</h4>
                <p style={{ marginBottom: 8 }}>
                  React.js, JavaScript, Python, Java, PHP, SQL, MongoDB &amp; MySQL.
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
                    href={project.codeUrl}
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
              Let&apos;s collaborate! I am always open to discussing exciting web development projects and new opportunities.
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