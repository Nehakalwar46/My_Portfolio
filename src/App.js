import { useEffect, useRef, useState } from "react";
import "./App.css";
import profilePhoto from "./assets/profile.jpeg";
import contactp from "./assets/contact.gif";
import resumedownload from "./assets/My_Resume.pdf";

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
  phone: "+91 9341212821",
  location: "Chandigarh, Mohali, India",
  github: "https://github.com/Nehakalwar46",
  linkedin: "https://www.linkedin.com/in/neha-kalwar/",
  quote: "Building smarter solutions for your business — a curious mind never retires.",
  about:
    "Passionate Software Developer with hands-on experience in building scalable custom applications within the Zoho ecosystem (Zoho Creator, Deluge, Books/CRM integrations). Focused on automating complex business workflows, designing efficient database architectures, and developing clean web solutions. Always eager to solve real-world problems and collaborate on impactful engineering projects.",
  aboutMe:
    "My journey into software engineering is backed by a unique edge: over two years of hands-on experience managing complex financial systems as an Accountant before transitioning full-time into web and enterprise development. Today, I specialize in architecting custom ERPs, relational database schemas, and Deluge automations across Zoho Creator, CRM, and Books—alongside building responsive React and PHP/MySQL web applications. Understanding both the business numbers and the code lets me build systems that genuinely solve operational bottlenecks.",
  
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
      role: "Web Development Intern",
      duration: "Jan 2025 - Jun 2025",
      location: "Himachal Pradesh, India",
      points: [
        "Developed and maintained responsive web applications, implementing user-friendly interfaces and efficient functionality while gaining hands-on experience in modern web development and debugging.",
      ],
    },
    {
      company: "New Popular English Language and Computer Institute",
      role: "Accountant",
      duration: "April 2020 - Feb 2023",
      location: "Linkroad-Birgunj",
      points: [
        "Dedicated and competent Accountant with over two years of experience at a leading educational institute. Proven track record in managing complex accounts, implementing efficient financial systems, and maintaining accurate records.",
      ],
    },
  ],
  projects: [
    {
      title: "Clinic Management System",
      tech: ["Zoho Creator", "Deluge", "Database Schema Design"],
      desc: "Architected a multi-module clinic ERP with a 360-degree Patient EMR Detail View linking appointments, consultations, lab diagnostics, and billing via relational lookups, powered by automated Deluge clinical workflows.",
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
    "Programming Languages": ["Python", "Java", "JavaScript", "C", "PHP", "Deluge"],
    "Zoho & Tools": [
      "Zoho Creator",
      "Zoho CRM",
      "Zoho Books",
      "VS Code",
      "Anaconda",
      "Jupyter Notebook",
      "Canva",
    ],
    "Frontend & Backend": ["React.js", "REST APIs", "HTML5 & CSS3", "Workflow Automation"],
    Databases: ["MongoDB", "MySQL", "Database Schema Design"],
  },
  education: [
    {
      degree: "Bachelor of Information Management (BIT-M)",
      school: "Birgunj Institute of Management",
      duration: "2021 - 2026",
    },
    {
      degree: "+2, Management",
      school: "Birgunj Public College",
      duration: "2019 - 2021",
    },
  ],
  achievements: ["1st Runner-Up — 2nd 'IT Hunt Quiz Competition 2024'"],
};

const orbitSkills = [
  { id: "zoho", label: "Zoho Creator & CRM", color: "#ff3b3b" },
  { id: "react", label: "React.js", color: "#61dafb" },
  { id: "js", label: "JavaScript", color: "#f7df1e" },
  { id: "python", label: "Python", color: "#3776ab" },
  { id: "java", label: "Java", color: "#f89820" },
  { id: "php", label: "PHP", color: "#777bb4" },
  { id: "db", label: "SQL & Databases", color: "#10b981" },
];

function SkillOrbitIcon({ id, color }) {
  const props = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none" };
  switch (id) {
    case "react":
      return (
        <svg {...props} stroke={color} strokeWidth="1.7">
          <circle cx="12" cy="12" r="2.2" fill={color} />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "js":
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill={color} />
          <text
            x="6.5"
            y="17.5"
            fill="#070707"
            fontSize="10.5"
            fontWeight="900"
            fontFamily="Sora, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "python":
      return (
        <svg {...props} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c-3.5 0-4 1.5-4 3.5V9h6v1.5H6.5C4.5 10.5 3 11.8 3 14.5S4.5 18 6.5 18H8v-2.2c0-1.8 1.5-3.3 3.3-3.3h4.2c1.5 0 2.5-1 2.5-2.5V6.5C18 4.5 16.5 3 12 3z" />
          <circle cx="10" cy="6" r="0.9" fill={color} />
          <path d="M12 21c3.5 0 4-1.5 4-3.5V15h-6v-1.5h7.5c2 0 3.5-1.3 3.5-4S19.5 6 17.5 6H16v2.2c0 1.8-1.5 3.3-3.3 3.3H8.5c-1.5 0-2.5 1-2.5 2.5v3.5C6 19.5 7.5 21 12 21z" />
          <circle cx="14" cy="18" r="0.9" fill={color} />
        </svg>
      );
    case "java":
      return (
        <svg {...props} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 13h11v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-3z" />
          <path d="M16 14h2a2 2 0 0 1 0 4h-2" />
          <path d="M8 9c0-1.5 2-2 2-3.5M12 9c0-1.5 2-2 2-3.5" />
        </svg>
      );
    case "php":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill={color} />
          <text
            x="4.6"
            y="14.5"
            fill="#ffffff"
            fontSize="7.5"
            fontWeight="900"
            fontFamily="Sora, sans-serif"
          >
            php
          </text>
        </svg>
      );
    case "db":
      return (
        <svg {...props} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    default:
      return (
        <svg {...props} stroke="#ff002b" strokeWidth="1.7" strokeLinejoin="round">
          <rect x="3" y="4" width="7" height="7" rx="1.5" fill="rgba(255,0,43,0.22)" />
          <rect x="14" y="4" width="7" height="7" rx="1.5" fill="rgba(255,0,43,0.22)" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" fill="rgba(255,0,43,0.22)" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" fill="rgba(255,0,43,0.22)" />
        </svg>
      );
  }
}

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
  const [statusMsg, setStatusMsg] = useState("");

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

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("Sending...");

    const templateParams = {
      name: formState.name,
      email: formState.email,
      to_email: formState.email,
      title: `Portfolio Message from ${formState.name}`,
      message: formState.message,
    };

    try {
      const res1 = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_irp5c5r",
          template_id: "YOUR_CONTACT_TEMPLATE_ID",
          user_id: "Yw39P1uj1uUSB2oTZ",
          template_params: templateParams,
        }),
      });

      const res2 = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_irp5c5r",
          template_id: "YOUR_AUTOREPLY_TEMPLATE_ID",
          user_id: "Yw39P1uj1uUSB2oTZ",
          template_params: templateParams,
        }),
      });

      if (res1.ok) {
        setFormState({ name: "", email: "", message: "" });
        setStatusMsg(res2.ok ? "Message & Auto-Reply Sent!" : "Sent! (Auto-Reply blocked)");
      } else {
        const errText = await res1.text();
        setStatusMsg(`Error: ${errText.slice(0, 35)}`);
      }
    } catch (error) {
      setStatusMsg("Network error. Please try again.");
    }

    setTimeout(() => setStatusMsg(""), 5000);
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
              <a href={resumedownload} download="Main_Resume.pdf" className="btn-crimson-solid">
                Download Resume
              </a>
              <a href={data.linkedin} target="_blank" rel="noreferrer" className="btn-crimson-outline">
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="avatar-orbit-stage">
            <div className="orbit-ring">
              {orbitSkills.map((skill, idx) => {
                const angle = (idx / orbitSkills.length) * 2 * Math.PI;
                const radius = 152;
                const x = Math.cos(angle) * radius + 150;
                const y = Math.sin(angle) * radius + 150;
                return (
                  <div
                    key={skill.id}
                    className="orbit-node"
                    title={skill.label}
                    style={{ left: `${x}px`, top: `${y}px` }}
                  >
                    <SkillOrbitIcon id={skill.id} color={skill.color} />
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
              {data.aboutMe}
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
                  Zoho Creator, Deluge, Zoho CRM, Zoho Books, React.js, Python, Java, JavaScript, PHP, MySQL &amp; MongoDB.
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
              <a href={resumedownload} download="Main_Resume.pdf" className="contact-circle-btn" aria-label="Resume">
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
              name="name"
              placeholder="Your Name"
              className="danger-input"
              required
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="danger-input"
              required
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            />
            <textarea
              rows="5"
              name="message"
              placeholder="Your Message"
              className="danger-input"
              required
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            />
            <button type="submit" className="btn-crimson-solid">
              {statusMsg || "Send Message"}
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