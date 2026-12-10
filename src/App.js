import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [statusMsg, setStatusMsg] = useState("");

  useEffect(() => {
    const sections = ["home", "about", "projects", "skills", "contact"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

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
          service_id: "service_2clag0l",
          template_id: "template_t6wl4sn",
          user_id: "8sC3C8clGEfiA0SDU",
          template_params: templateParams,
        }),
      });

      const res2 = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_2clag0l",
          template_id: "template_dgvajw7",
          user_id: "8sC3C8clGEfiA0SDU",
          template_params: templateParams,
        }),
      });

      if (res1.ok) {
        setFormState({ name: "", email: "", message: "" });
        setStatusMsg(
          res2.ok ? "Message & Auto-Reply Sent!" : "Sent! (Auto-Reply blocked)"
        );
      } else {
        const errText = await res1.text();
        setStatusMsg(`Error: ${errText.slice(0, 35)}`);
      }
    } catch (error) {
      setStatusMsg("Network error. Please try again.");
    }

    setTimeout(() => setStatusMsg(""), 5000);
  };

  const projects = [
    {
      title: "Clinic Management System",
      description:
        "End-to-end healthcare application built in Zoho Creator featuring patient master profiles, automated appointment lookups, lab report uploads, doctor daily dashboards, and billing workflows.",
      tech: ["Zoho Creator", "Deluge", "Workflows", "Custom UI"],
      link: "https://github.com/Nehakalwar46",
    },
    {
      title: "Zoho Books Procurement & Accounting Sync",
      description:
        "Automated enterprise procurement workflow integrating Zoho Creator with Zoho Books API for Vendors, Purchase Orders, Purchase Receives, Bills, and Vendor Credits.",
      tech: ["Zoho Creator", "Zoho Books API", "Deluge", "REST APIs"],
      link: "https://github.com/Nehakalwar46",
    },
    {
      title: "FleetMint & Vidhyasetu CRM",
      description:
        "Custom lead management and fleet tracking pipelines with Kanban calling boards, automated status triggers, and role-based dashboards.",
      tech: ["Zoho Creator", "Zoho Projects", "Deluge", "Kanban UI"],
      link: "https://github.com/Nehakalwar46",
    },
    {
      title: "Full-Stack Web & E-Commerce Apps",
      description:
        "Responsive web applications with dynamic shopping carts, payment gateway integration (Razorpay), SMTP notifications, and relational databases.",
      tech: ["React", "Next.js", "PHP", "MySQL", "Supabase"],
      link: "https://github.com/Nehakalwar46",
    },
  ];

  const skills = [
    {
      category: "Zoho Ecosystem",
      items: [
        "Zoho Creator",
        "Deluge Scripting",
        "Zoho Books API",
        "Zoho Projects",
        "Zoho CRM",
        "Workflow Automation",
      ],
    },
    {
      category: "Frontend & Web",
      items: [
        "React.js",
        "Next.js",
        "JavaScript (ES6+)",
        "HTML5 & CSS3",
        "Responsive UI",
      ],
    },
    {
      category: "Backend & Database",
      items: [
        "PHP",
        "MySQL",
        "Supabase",
        "REST API Integration",
        "Razorpay & SMTP",
      ],
    },
    {
      category: "Tools & Deployment",
      items: ["Git & GitHub", "Vercel", "Postman", "VS Code", "Financial Accounting"],
    },
  ];

  return (
    <div className="app">
      {/* Header & Navigation */}
      <header className="header">
        <a href="#home" className="logo">
          <span>n</span>eha.
        </a>
        <nav className="navbar">
          {["home", "about", "projects", "skills", "contact"].map((sec) => (
            <a
              key={sec}
              href={`#${sec}`}
              className={activeSection === sec ? "active" : ""}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-title">Neha Kalwar</h1>
          <h2 className="hero-subtitle">Zoho &amp; Software Developer</h2>
          <p className="hero-description">
            I design and build custom enterprise applications, automated business
            workflows, API integrations, and modern web experiences.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">
              View Projects
            </a>
            <a href="#contact" className="btn secondary-btn">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
        <div className="about-content">
          <p>
            I am a Zoho and Full-Stack Software Developer based in Chandigarh,
            Mohali, specializing in Zoho Creator, Deluge scripting, cross-module
            API integrations, and responsive web development with React and PHP.
          </p>
          <p>
            With a background in accounting and enterprise software engineering,
            I bridge business logic with clean technical architecture—turning
            complex manual operations into streamlined digital systems.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-tags">
                {project.tech.map((t, i) => (
                  <span key={i} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <div className="skill-card" key={index}>
              <h3>{group.category}</h3>
              <div className="skill-items">
                {group.items.map((item, i) => (
                  <span key={i} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2 className="section-title">
          Get In <span>Touch</span>
        </h2>
        <div className="contact-container">
          <div className="contact-info">
            <p>
              Let's connect &amp; collaborate! I am open to discussing custom
              business applications, Zoho solutions, and web development
              opportunities.
            </p>
            <div className="info-item">
              <span className="info-icon">✉</span>
              <span>nehakalwar192@gmail.com</span>
            </div>
            <div className="info-item">
              <span className="info-icon">☎</span>
              <span>+91 9341212821</span>
            </div>
            <div className="info-item">
              <span className="info-icon">📍</span>
              <span>Chandigarh, Mohali, India</span>
            </div>
            <div className="social-links">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href="https://github.com/Nehakalwar46"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                GH
              </a>
              <a href="mailto:nehakalwar192@gmail.com" aria-label="Email">
                @
              </a>
              <a href="#home" aria-label="CV">
                CV
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleFormSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formState.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formState.email}
              onChange={handleInputChange}
              required
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formState.message}
              onChange={handleInputChange}
              required
            ></textarea>
            <button type="submit" className="btn primary-btn submit-btn">
              {statusMsg || "Send Message"}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Neha Kalwar. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;