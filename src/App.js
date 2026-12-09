import { useEffect, useRef, useState } from "react";
import profilePhoto from "./assets/profile.jpeg";
import contactp from "./assets/contact.gif";
import resumedownload from "./assets/Resume_Neha_Kalwar.pdf";
const data = {
  name: "Neha kalwar",
  taglines: ["Web Development"],
  email: "nehakalwar192@gmail.com",
  phone: "+977-9824282474",
  location: "Chandigarh, India",
  github: "https://github.com/Nehakalwar46",
  quote: "A curious mind never retires.",
  valueStatement: "Creating scalable solutions focused on real user needs.",
  about:
    "    I am a hardworking and curious individual passionate about web development.I enjoy turning ideas into reality through code and creating simple, attractive, and user-friendly websites. I am constantly learning and improving myself to become a better developer every day.",
  experience: [
    {
      company: "New Popular English Language and Computer Institute",
      role: "Acountant",
      duration: "April 2020 - feb 2023",
      points: [
        " Dedicated and competent Accountant with over two years of experience at a leading educational institute. Proven track record in managingcomplex accounts, implementing efficient financial systems, and maintaining accurate records.",
        "Recognized for strong work ethics, responsibility, and loyalty toward organizational goals. Skilled in teamwork, problem-solving, and maintaining financial discipline in professional environments.",
         ],
    },
   
  ],
  projects: [
    {
      title: "My Portfolio",
      tech: "Reactjs",
      desc: "This is my personal portfolio website where I showcase myskills, projects, and achievements. It is designed usingReact and Tailwind CSS with a clean and modern UI. The website is fully responsive and provides a smooth user experience across different devices.",
      color: "#7c3aed",
    },
    {
      title: "Weather app (API based)",
      tech: "Reactjs",
      desc: "This project is a weather application that fetches real-timeweather data using an API. Users can search for any city andget current temperature, weather conditions, and otherdetails. It is built using JavaScript and API integration, focusing on functionality and user interaction.",
      color: "#2563eb",
    },
    
    
    
    
  ],
  skills: {
    "Programming Languages": [ "SQL", "JavaScript", "Java", "Python", "C","PHP"],
   "Backend & Systems": ["REST APIs"],
    Frontend: ["React.js"],
     Database: [ "MongoDB", "MySQL","PHP"],
    Tools: ["VS Code", "Anaconda", "Jupyter Notebook", "Canva"],
  },
  education: [
    {
      degree: "Bachelor, Bachelor of Information Management(BIT-M)",
      school: "Birgunj Institute Of Management(Graduate College)",
      duration: "2022 - 2026",

    },
    {
      degree: "+2,Management",
      school: "Birgunj Public College(Senior High School)",
      duration: " 2020 - 2022",

    },
  ],
  achievements: ["(first Runner-Up) 2nd 'IT Hunt Quiz Competition 2024' "],
};

const routes = [
  { id: "home", label: "Home", hash: "#/" },
  { id: "experience", label: "Experience", hash: "#/experience" },
  { id: "projects", label: "Projects", hash: "#/projects" },
  { id: "skills", label: "Skills", hash: "#/skills" },
  { id: "education", label: "Education", hash: "#/education" },
];

const socials = [
  { label: "GitHub", href: data.github },
  { label: "Email", href: `mailto:${data.email}` },
];

function SocialLogo({ label }) {
  const common = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true };
  if (label === "GitHub") {
    return (
      <svg {...common}>
        <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.08 1.84 2.82 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.37 1.23-3.21-.12-.31-.53-1.53.12-3.18 0 0 1-.32 3.3 1.22a11.5 11.5 0 0 1 6 0c2.3-1.54 3.3-1.22 3.3-1.22.65 1.65.24 2.87.12 3.18.76.84 1.23 1.9 1.23 3.21 0 4.61-2.81 5.63-5.49 5.93.43.37.81 1.1.81 2.23v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
      </svg>
    );
  }
  
 
  return (
    <svg {...common}>
      <path d="M2 5.5A3.5 3.5 0 0 1 5.5 2h13A3.5 3.5 0 0 1 22 5.5v13a3.5 3.5 0 0 1-3.5 3.5h-13A3.5 3.5 0 0 1 2 18.5v-13Zm3.2 1.3 6.8 5.36 6.8-5.36H5.2Zm13.3 10.7V8.9L12.8 13.4a1.33 1.33 0 0 1-1.6 0L5.5 8.9v8.6c0 .72.58 1.3 1.3 1.3h10.4c.72 0 1.3-.58 1.3-1.3Z" />
    </svg>
  );
}

function routeFromHash(hash) {
  const matched = routes.find((route) => route.hash === (hash || "#/"));
  return matched ? matched.id : "home";
}

function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let formations = [];
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const colors = ["#7c3aed", "#2563eb", "#ec4899", "#6366f1"];
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 3 + 1.5,
      c: colors[Math.floor(Math.random() * colors.length)],
    }));

    const createFormation = (x, y) => {
      const nodes = Array.from({ length: 8 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 8;
        const orbit = 28 + (index % 3) * 18;
        return {
          angle,
          orbit,
          size: index % 3 === 0 ? 4.8 : 3.2,
          color: colors[index % colors.length],
        };
      });
      formations.push({ x, y, born: performance.now(), nodes });
    };

    const handleClick = (event) => {
      const rect = canvas.getBoundingClientRect();
      createFormation(event.clientX - rect.left, event.clientY - rect.top);
    };

    canvas.addEventListener("click", handleClick);

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(100,100,200,${(1 - dist / 120) * 0.3})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      formations = formations.filter((formation) => now - formation.born < 2600);
      formations.forEach((formation) => {
        const age = now - formation.born;
        const life = 1 - age / 2600;
        const pulse = 1 + 0.12 * Math.sin(age * 0.02);
        const points = formation.nodes.map((node, index) => {
          const orbit = node.orbit * pulse;
          const angle = node.angle + age * 0.0025 * (index % 2 === 0 ? 1 : -1);
          return {
            x: formation.x + Math.cos(angle) * orbit,
            y: formation.y + Math.sin(angle) * orbit,
            size: node.size,
            color: node.color,
          };
        });

        points.forEach((point, index) => {
          for (let j = index + 1; j < points.length; j += 1) {
            const dx = point.x - points[j].x;
            const dy = point.y - points[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 95) {
              ctx.beginPath();
              ctx.moveTo(point.x, point.y);
              ctx.lineTo(points[j].x, points[j].y);
              ctx.strokeStyle = `rgba(124,58,237,${life * (1 - dist / 95) * 0.35})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        });

        ctx.beginPath();
        ctx.arc(formation.x, formation.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124,58,237,${life})`;
        ctx.fill();

        points.forEach((point) => {
          ctx.beginPath();
          ctx.arc(point.x, point.y, point.size, 0, Math.PI * 2);
          ctx.fillStyle = point.color;
          ctx.globalAlpha = Math.max(life, 0.2);
          ctx.fill();
          ctx.globalAlpha = 1;
        });
      });

      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("click", handleClick);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}

function Typewriter({ words }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[index];
    const timer = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next.length === word.length) setTimeout(() => setDeleting(true), 1200);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (!next.length) {
          setDeleting(false);
          setIndex((value) => (value + 1) % words.length);
        }
      }
    }, deleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [deleting, index, text, words]);
  return (
    <span style={{ color: "#7c3aed", fontWeight: 700 }}>
      {text}
      <span style={{ animation: "blink 1s step-end infinite", borderRight: "2px solid #7c3aed" }}>&nbsp;</span>
    </span>
  );
}

function SectionTitle({ children, dark }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 48 }}>
      <h2 style={{ fontSize: 36, fontWeight: 800, color: dark ? "#fff" : "#1e1b4b", fontFamily: "'Sora', sans-serif", letterSpacing: -1 }}>
        {children}
      </h2>
      <div style={{ width: 56, height: 4, background: "linear-gradient(90deg,#7c3aed,#2563eb)", borderRadius: 9, margin: "12px auto 0" }} />
    </div>
  );
}

function Navbar({ currentRoute }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    setMenuOpen(false);
  }, [currentRoute]);
  return (
    <nav
      className="site-nav"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.72)",
        backdropFilter: "blur(14px)",
        boxShadow: scrolled ? "0 6px 24px rgba(124,58,237,.12)" : "0 2px 14px rgba(124,58,237,.08)",
        borderBottom: "1px solid rgba(124,58,237,.10)",
        transition: "all .3s",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        padding: "0 40px",
        height: 64,
      }}
    >
      <a href="#/" className="nav-brand" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 12 }}>
        <img
          src={profilePhoto}
          alt={data.name}
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid #7c3aed",
            boxShadow: "0 4px 14px rgba(124,58,237,.4)",
          }}
        />
        <span style={{ color: "#1e1b4b", fontWeight: 900, fontSize: 18, fontFamily: "'Sora',sans-serif" }}>
          Neha Kalwar
        </span>
      </a>
      <button
        type="button"
        className="nav-toggle"
        onClick={() => setMenuOpen((value) => !value)}
        style={{
          display: "none",
          border: "1px solid rgba(124,58,237,.16)",
          background: "#fff",
          color: "#4338ca",
          borderRadius: 12,
          padding: "9px 12px",
          fontWeight: 700,
          fontFamily: "'Sora',sans-serif",
          cursor: "pointer",
        }}
      >
        Menu
      </button>
      <div className={`nav-links ${menuOpen ? "open" : ""}`} style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "flex-end" }}>
        {routes.map((route) => (
          <a
            key={route.id}
            href={route.hash}
            style={{
              textDecoration: "none",
              fontSize: 14,
              fontWeight: currentRoute === route.id ? 700 : 600,
              color: currentRoute === route.id ? "#fff" : "#374151",
              fontFamily: "'Sora',sans-serif",
              background: currentRoute === route.id ? "linear-gradient(135deg,#7c3aed,#2563eb)" : "rgba(124,58,237,.08)",
              padding: "9px 14px",
              borderRadius: 999,
              transition: "all .2s",
            }}
          >
            {route.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function SocialIconRow() {
  return (
    <div className="social-row" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
      {socials.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          className="social-link"
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "linear-gradient(180deg,#ffffff 0%,#f8fafc 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 22px rgba(15,23,42,.18), inset 0 1px 0 rgba(255,255,255,.9)",
            textDecoration: "none",
            transition: "transform .25s, box-shadow .25s",
            color:
              item.label === "LinkedIn"
                ? "#0a66c2"
                : item.label === "GitHub"
                  ? "#111111"
                  : item.label === "LeetCode"
                    ? "#111111"
                    : item.label === "GeeksforGeeks"
                      ? "#2f8d46"
                      : "#1d4ed8",
            border: "1px solid rgba(15,23,42,.06)",
          }}
        >
          <SocialLogo label={item.label} />
        </a>
      ))}
    </div>
  );
}

function ActionButton({ href, children, secondary, download }) {
  return (
    <a
      href={href}
      download={download}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 160,
        padding: "13px 24px",
        borderRadius: 30,
        textDecoration: "none",
        fontFamily: "'Sora',sans-serif",
        fontWeight: 700,
        fontSize: 14,
        color: secondary ? "#4c1d95" : "#fff",
        background: secondary ? "#fff" : "linear-gradient(135deg,#7c3aed,#2563eb)",
        border: secondary ? "1px solid #ddd6fe" : "1px solid transparent",
        boxShadow: secondary ? "0 4px 14px rgba(0,0,0,.08)" : "0 8px 24px rgba(124,58,237,.25)",
      }}
    >
      {children}
    </a>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f3ff", overflow: "hidden", padding: "112px 24px 48px" }}>
      <ParticleCanvas />
      <div className="hero-content" style={{ position: "relative", zIndex: 2, textAlign: "center", animation: "fadeUp .8s ease both", maxWidth: 860 }}>
        <p style={{ fontSize: 20, fontFamily: "'Sora',sans-serif", color: "#374151", marginBottom: 20 }}>
          Hi, I'm <strong style={{ color: "#1e1b4b" }}>{data.name}</strong>
        </p>
        <div style={{ width: 148, height: 148, borderRadius: "50%", margin: "0 auto 20px", background: "linear-gradient(135deg,#7c3aed 0%,#2563eb 100%)", padding: 4, boxShadow: "0 8px 32px rgba(124,58,237,.35)" }}>
          <img src={profilePhoto} alt={data.name} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", background: "#e0e7ff" }} />
        </div>
        <p style={{ fontSize: 22, fontFamily: "'Sora',sans-serif", color: "#374151", marginBottom: 8 }}>
          I am into <Typewriter words={data.taglines} />
        </p>
        {/* <p style={{ fontSize: 16, color: "#4b5563", maxWidth: 620, margin: "0 auto 10px", lineHeight: 1.7, fontFamily: "'Sora',sans-serif" }}>
          {data.valueStatement}
        </p> */}

        <p style={{ fontSize: 15, color: "#6b7280", maxWidth: 520, margin: "0 auto 28px", lineHeight: 1.7, fontFamily: "'DM Sans',sans-serif" }}>
          {data.about}
        </p>
        <div className="hero-actions" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 24 }}>
          <ActionButton href={resumedownload} download>Download Resume</ActionButton>
          <ActionButton href={`mailto:${data.email}`} secondary>Contact Me</ActionButton>
        </div>
        <SocialIconRow />
      </div>
    </section>
  );
}

function HomeLinks() {
  return (
    <section style={{ padding: "72px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <SectionTitle>Explore Sections</SectionTitle>
        <div className="home-links-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))", gap: 20 }}>
          {routes.filter((route) => route.id !== "home").map((route) => (
            <a key={route.id} href={route.hash} className="home-link-card" style={{ textDecoration: "none", background: "#faf5ff", borderRadius: 18, padding: "24px 22px", border: "1px solid #ede9fe", boxShadow: "0 4px 24px rgba(124,58,237,.06)", color: "#1e1b4b" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", textTransform: "uppercase", letterSpacing: 1 }}>Separate Page</div>
              <h3 style={{ margin: "12px 0 8px", fontFamily: "'Sora',sans-serif" }}>{route.label}</h3>
              <p style={{ margin: 0, color: "#6b7280", lineHeight: 1.7 }}>Open the {route.label.toLowerCase()} section on its own page.</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperiencePage() {
  return (
    <section style={{ padding: "120px 0 96px", background: "#fff", minHeight: "100vh" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>
        <SectionTitle>Experience</SectionTitle>
        <div className="experience-list" style={{ position: "relative" }}>
          <div className="experience-line" style={{ position: "absolute", left: 19, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg,#7c3aed,#2563eb)" }} />
          {data.experience.map((exp, i) => (
            <div key={exp.company} className="experience-item" style={{ display: "flex", gap: 32, marginBottom: 48 }}>
              <div className="experience-marker-wrap" style={{ flexShrink: 0, marginTop: 4 }}>
                <div className="experience-marker" style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#2563eb)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16, fontWeight: 700, boxShadow: "0 4px 12px rgba(124,58,237,.3)" }}>
                  {i + 1}
                </div>
              </div>
              <div style={{ flex: 1, background: "#faf5ff", borderRadius: 16, padding: "24px 28px", border: "1px solid #ede9fe", boxShadow: "0 4px 24px rgba(124,58,237,.06)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#1e1b4b", fontFamily: "'Sora',sans-serif" }}>{exp.company}</h3>
                    <p style={{ margin: "4px 0 0", fontSize: 14, color: "#7c3aed", fontWeight: 600 }}>{exp.role}</p>
                  </div>
                  <span style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)", color: "#fff", padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                    {exp.duration}
                  </span>
                </div>
                <ul style={{ margin: "12px 0 0", paddingLeft: 20 }}>
                  {exp.points.map((pt) => (
                    <li key={pt} style={{ fontSize: 14, color: "#4b5563", lineHeight: 1.7, marginBottom: 6, fontFamily: "'DM Sans',sans-serif" }}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsPage() {
  return (
    <section style={{ padding: "120px 0 96px", background: "#f5f3ff", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <SectionTitle>Projects</SectionTitle>
        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: 24 }}>
          {data.projects.map((project) => (
            <div key={project.title} className="project-card" style={{ background: "#fff", borderRadius: 18, padding: "26px 24px", border: `1px solid ${project.color}22`, boxShadow: `0 4px 24px ${project.color}12`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: project.color }} />
              <h3 style={{ margin: "8px 0 10px", fontSize: 18, fontWeight: 700, color: "#1e1b4b", fontFamily: "'Sora',sans-serif", lineHeight: 1.3 }}>{project.title}</h3>
              <p style={{ margin: "0 0 14px", fontSize: 13, color: "#7c3aed", fontWeight: 600, lineHeight: 1.5 }}>{project.tech}</p>
              <p style={{ margin: 0, fontSize: 14, color: "#4b5563", lineHeight: 1.7, fontFamily: "'DM Sans',sans-serif" }}>{project.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsPage() {
  const catColors = ["#7c3aed", "#2563eb", "#059669", "#d97706", "#db2777", "#0891b2", "#7c3aed", "#2563eb", "#059669"];
  return (
    <section style={{ padding: "120px 0 96px", background: "#fff", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px" }}>
        <SectionTitle>Skills</SectionTitle>
        <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))", gap: 24 }}>
          {Object.entries(data.skills).map(([cat, items], i) => (
            <div key={cat} className="skill-card" style={{ background: "#faf5ff", borderRadius: 16, padding: "22px 20px", border: "1px solid #ede9fe", boxShadow: "0 2px 16px rgba(124,58,237,.05)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: catColors[i % catColors.length], flexShrink: 0 }} />
                <h4 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#1e1b4b", fontFamily: "'Sora',sans-serif", textTransform: "uppercase", letterSpacing: 0.5 }}>{cat}</h4>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map((item) => (
                  <span key={item} style={{ padding: "5px 12px", borderRadius: 20, background: `${catColors[i % catColors.length]}14`, color: catColors[i % catColors.length], fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans',sans-serif", border: `1px solid ${catColors[i % catColors.length]}30` }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* <div style={{ marginTop: 48 }}>
          <h3 style={{ textAlign: "center", fontFamily: "'Sora',sans-serif", fontSize: 20, fontWeight: 700, color: "#1e1b4b", marginBottom: 24 }}>Achievements</h3>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            {data.achievements.map((item) => (
              <div key={item} style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)", color: "#fff", padding: "14px 24px", borderRadius: 12, fontSize: 15, fontWeight: 600, fontFamily: "'Sora',sans-serif", boxShadow: "0 6px 20px rgba(124,58,237,.3)" }}>
                {item}
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}

function EducationPage() {
  return (
    <section style={{ padding: "120px 0 96px", background: "#f5f3ff", minHeight: "100vh" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 24px" }}>
        <SectionTitle>Education</SectionTitle>
        <div className="education-list" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {data.education.map((item) => (
            <div key={item.degree} className="education-card" style={{ background: "#fff", borderRadius: 18, padding: "28px 32px", border: "1px solid #ede9fe", boxShadow: "0 4px 20px rgba(124,58,237,.07)", display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>

              <div style={{ flex: 1 }}>
                <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 700, color: "#1e1b4b", fontFamily: "'Sora',sans-serif" }}>{item.degree}</h3>
                <p style={{ margin: "0 0 6px", fontSize: 15, color: "#6b7280", fontFamily: "'DM Sans',sans-serif" }}>{item.school}</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <span style={{ background: "#ede9fe", color: "#7c3aed", padding: "3px 12px", borderRadius: 12, fontSize: 13, fontWeight: 600 }}>{item.duration}</span>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactHome() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { }
  };
  return (
    <section style={{ background: "#1a1a2e", padding: "96px 0 60px", color: "#fff" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>"</div>
          <p style={{ fontSize: 17, color: "#a5b4fc", fontStyle: "italic", fontFamily: "'DM Sans',sans-serif", maxWidth: 520, margin: "0 auto" }}>{data.quote}</p>
        </div>
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div className="contact-visual">
            <div className="contact-media" style={{ width: "100%", aspectRatio: "4/3", borderRadius: 20, background: "linear-gradient(135deg,#2d1b6e,#1e3a5f)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #7c3aed44", overflow: "hidden" }}>
              <img src={contactp} alt={data.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    background: "linear-gradient(180deg,#ffffff 0%,#f8fafc 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,.08)",
                    boxShadow: "0 10px 22px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.9)",
                    color:
                      item.label === "LinkedIn"
                        ? "#0a66c2"
                        : item.label === "GitHub"
                          ? "#111111"
                          : item.label === "LeetCode"
                            ? "#111111"
                            : item.label === "GeeksforGeeks"
                              ? "#2f8d46"
                              : "#1d4ed8",
                  }}
                >
                  <SocialLogo label={item.label} />
                </a>
              ))}
            </div>
          </div>
          <div className="contact-content">
            <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 24, fontFamily: "'Sora',sans-serif", borderBottom: "3px solid #7c3aed", display: "inline-block", paddingBottom: 6 }}>
              Contact
            </h2>
            <p style={{ margin: "0 0 14px", fontSize: 16, color: "#cbd5e1", lineHeight: 1.7 }}>
              Let’s collaborate on building practical systems and solving real-world problems.  </p>
            <p style={{ margin: "0 0 14px", fontSize: 16, color: "#e5e7eb" }}>Email: {data.email}</p>
            <p style={{ margin: "0 0 14px", fontSize: 16, color: "#e5e7eb" }}>Phone: {data.phone}</p>
            <p style={{ margin: "0 0 24px", fontSize: 16, color: "#e5e7eb" }}>Location: {data.location}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={`mailto:${data.email}`} style={{ display: "inline-block", background: "linear-gradient(135deg,#7c3aed,#2563eb)", color: "#fff", textDecoration: "none", borderRadius: 30, padding: "13px 28px", fontSize: 16, fontWeight: 700, fontFamily: "'Sora',sans-serif", boxShadow: "0 6px 20px rgba(124,58,237,.4)" }}>
                Email Me
              </a>
              <button type="button" onClick={copyEmail} style={{ border: "1px solid #7c3aed66", background: "#ffffff12", color: "#fff", borderRadius: 30, padding: "13px 24px", fontSize: 16, fontWeight: 700, fontFamily: "'Sora',sans-serif", cursor: "pointer" }}>
                {copied ? "Copied" : "Copy Email"}
              </button>
            </div>
          </div>
        </div>
        {/* <p style={{ textAlign: "center", marginTop: 60, fontSize: 13, color: "#6b7280" }}>
          ©   {data.name} · {new Date().getFullYear()}
        </p> */}
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <HomeLinks />
      <ContactHome />
    </>
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(routeFromHash(window.location.hash));
  useEffect(() => {
    if (!window.location.hash) window.history.replaceState(null, "", "#/");
    const onHash = () => {
      setCurrentRoute(routeFromHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  let page = <HomePage />;
  if (currentRoute === "experience") page = <ExperiencePage />;
  if (currentRoute === "projects") page = <ProjectsPage />;
  if (currentRoute === "skills") page = <SkillsPage />;
  if (currentRoute === "education") page = <EducationPage />;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:none; } }
        @keyframes blink { 50% { opacity:0; } }
        a:hover, button:hover { transform: translateY(-2px); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f5f3ff; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(#7c3aed, #2563eb); border-radius: 3px; }
        @media (max-width: 900px) {
          .nav-toggle { display: inline-flex !important; }
          .nav-links { display: none !important; }
          .nav-links.open { display: flex !important; width: 100%; justify-content: flex-start !important; padding: 10px 0 14px; gap: 10px !important; }
          .site-nav {
            padding: 0 18px !important;
            height: auto !important;
          }
          .nav-brand {
            min-height: 72px;
          }
          .hero-section { padding: 122px 18px 42px !important; }
          .hero-content { max-width: 100% !important; }
          .hero-actions { width: 100%; }
          .hero-actions a { flex: 1 1 220px; }
          .social-link { width: 58px !important; height: 58px !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 30px !important; }
          .contact-content { text-align: center; }
          .contact-visual { order: 2; }
          .contact-content { order: 1; }
        }
        @media (max-width: 768px) {
          .hero-section { min-height: auto !important; }
          .social-row { gap: 12px !important; }
          .social-link { width: 54px !important; height: 54px !important; }
          .home-links-grid,
          .projects-grid,
          .skills-grid { grid-template-columns: 1fr !important; }
          .home-link-card,
          .project-card,
          .skill-card,
          .education-card { padding: 20px 18px !important; }
          .experience-line { display: none; }
          .experience-item { flex-direction: column !important; gap: 14px !important; margin-bottom: 28px !important; }
          .experience-marker-wrap { margin-top: 0 !important; }
          .experience-marker { width: 36px !important; height: 36px !important; font-size: 14px !important; }
          .contact-media { max-width: 420px; margin: 0 auto; }
        }
        @media (max-width: 520px) {
          .site-nav { padding: 0 14px !important; }
          .nav-brand span { font-size: 16px !important; }
          .hero-content p { max-width: 100% !important; }
          .hero-actions a { width: 100%; }
          .contact-content a,
          .contact-content button { width: 100%; justify-content: center; }
        }
      `}</style>
      <Navbar currentRoute={currentRoute} />
      {page}
    </>
  );
}
