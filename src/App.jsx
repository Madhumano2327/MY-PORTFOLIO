
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, User, Code2, FolderGit2, Trophy, Award,
  Mail, Phone, Download, ArrowUpRight, GraduationCap,
  ExternalLink, Menu, X, Briefcase, MapPin
} from "lucide-react";
import "./App.css";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "contact", label: "Contact", icon: Mail }
];

const skillGroups = [
  { title: "Frontend Development", skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"] },
  { title: "Programming", skills: ["Java", "Python Basics"] },
  { title: "Database", skills: ["MySQL", "SQLite"] },
  { title: "Emerging Technologies", skills: ["Generative AI", "Agentic AI"] },
  { title: "Tools", skills: ["Git", "GitHub", "VS Code"] }
];

const projects = [
  {
    number: "01",
    name: "CareerMate AI",
    category: "AI / CAREER DEVELOPMENT",
    description: "An AI-powered career guidance platform featuring resume analysis, interview preparation, career roadmaps and student-alumni interaction.",
    tech: ["Python", "Flask", "AI", "SQLite"],
    link: "https://github.com/Madhumano2327/CAREERMATE-AI-PROJECT"
  },
  {
    number: "02",
    name: "Smart Blood Donor Finder",
    category: "WEB DEVELOPMENT",
    description: "A web application designed to connect blood donors with people in need, making donor discovery easier.",
    tech: ["Python", "Flask", "SQLite"],
    link: "https://github.com/Madhumano2327/Smart-Blood-Donor-Finder"
  },
  {
    number: "03",
    name: "LearnQuest AI",
    category: "EDUCATION TECHNOLOGY",
    description: "An interactive learning management platform designed to provide an engaging digital learning experience.",
    tech: ["Python", "Flask", "Bootstrap"],
    link: "https://github.com/Madhumano2327/LearnQuest-AI"
  }
];

const achievements = [
  { year: "2024", title: "Department Hackathon – 3rd Prize", detail: "Recognized for an AR/VR project." },
  { year: "2023", title: "Train Hackathon – 3rd Prize", detail: "Awarded third place in a hackathon." }
];

const certifications = [
  { title: "Software Testing", issuer: "NPTEL" },
  { title: "Introduction to Machine Learning", issuer: "NPTEL" },
  { title: "Generative AI & Agentic AI", issuer: "3-Month Course" },
  { title: "Japanese Language Proficiency Test – N5", issuer: "JLPT · 2024" }
];

function App() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (id) => {
    setActive(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const content = () => {
    switch (active) {
      case "about":
        return (
          <>
            <SectionHeading number="01" title="About Me" subtitle="A little introduction." />
            <section className="panel about-panel">
              <span className="eyebrow">WHO I AM</span>
              <h2>Passionate about building meaningful digital experiences.</h2>
              <p>
                I am a Computer Science Engineering student at Kongunadu College
                of Engineering and Technology, graduating in 2027. I enjoy
                developing web applications, exploring emerging technologies
                and solving real-world problems through technology.
              </p>
              <p>
                My interests include software development, Generative AI and
                building practical applications that create value.
              </p>
              <div className="info-grid">
                <Info label="Degree" value="B.E. Computer Science" />
                <Info label="Institution" value="Kongunadu College of Engineering and Technology" />
                <Info label="Graduation" value="2027" />
                <Info label="Career Interest" value="Software Development" />
              </div>
            </section>
          </>
        );

      case "skills":
        return (
          <>
            <SectionHeading number="02" title="Skills & Expertise" subtitle="Technologies and tools I work with." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <section className="panel skill-card" key={group.title}>
                  <span className="eyebrow">0{index + 1} / SKILLS</span>
                  <h3>{group.title}</h3>
                  <div className="tags">
                    {group.skills.map(skill => <span key={skill}>{skill}</span>)}
                  </div>
                </section>
              ))}
            </div>
          </>
        );

      case "projects":
        return (
          <>
            <SectionHeading number="03" title="Selected Projects" subtitle="A selection of my development work." />
            <div className="projects-list">
              {projects.map(project => (
                <article className="panel project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <span className="eyebrow">{project.category}</span>
                  </div>
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tech.map(item => <span key={item}>{item}</span>)}
                  </div>
                  {project.link && (
                    <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
                      View Project <ArrowUpRight size={16} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </>
        );

      case "achievements":
        return (
          <>
            <SectionHeading number="04" title="Achievements" subtitle="Milestones from my academic journey." />
            <div className="panel timeline">
              {achievements.map(item => (
                <div className="timeline-item" key={item.year}>
                  <span className="timeline-year">{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        );

      case "certifications":
        return (
          <>
            <SectionHeading number="05" title="Certifications" subtitle="Continuous learning and professional development." />
            <div className="cert-grid">
              {certifications.map((item, index) => (
                <article className="panel cert-card" key={item.title}>
                  <span className="eyebrow">CERTIFICATION 0{index + 1}</span>
                  <div className="cert-icon"><Award size={22} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.issuer}</p>
                </article>
              ))}
            </div>
          </>
        );

      case "contact":
        return (
          <>
            <SectionHeading
              number="06"
              title="Contact Details"
              subtitle="Contact information and professional profiles."
            />

            <section className="contact-grid">
              <a className="panel contact-card" href="tel:+918248707019">
                <span className="contact-icon"><Phone size={22} /></span>
                <span className="contact-label">PHONE NUMBER</span>
                <strong>+91 8248707019</strong>
                <span className="contact-action">Call Now <ArrowUpRight size={15} /></span>
              </a>

              <a
                className="panel contact-card"
                href="https://wa.me/918248707019"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon"><Phone size={22} /></span>
                <span className="contact-label">WHATSAPP</span>
                <strong>+91 8248707019</strong>
                <span className="contact-action">Chat on WhatsApp <ArrowUpRight size={15} /></span>
              </a>

              <a className="panel contact-card" href="mailto:senthilmadhu06@gmail.com">
                <span className="contact-icon"><Mail size={22} /></span>
                <span className="contact-label">EMAIL ADDRESS</span>
                <strong>senthilmadhu06@gmail.com</strong>
                <span className="contact-action">Send Email <ArrowUpRight size={15} /></span>
              </a>

              <a
                className="panel contact-card"
                href="https://linkedin.com/in/madhunisha-s"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon"><ExternalLink size={22} /></span>
                <span className="contact-label">LINKEDIN</span>
                <strong>Madhu Nisha</strong>
                <span className="contact-action">View Profile <ArrowUpRight size={15} /></span>
              </a>

              <a
                className="panel contact-card"
                href="https://github.com/Madhumano2327"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon"><ExternalLink size={22} /></span>
                <span className="contact-label">GITHUB</span>
                <strong>Madhumano2327</strong>
                <span className="contact-action">View Repositories <ArrowUpRight size={15} /></span>
              </a>

              <div className="panel contact-card location-card">
                <span className="contact-icon"><MapPin size={22} /></span>
                <span className="contact-label">LOCATION</span>
                <strong>Tamil Nadu, India</strong>
                <span className="contact-action">India</span>
              </div>
            </section>
          </>
        );

      default:
        return (
          <>
            <section className="hero">
              <div className="hero-copy">
                <span className="eyebrow">COMPUTER SCIENCE ENGINEERING · 2027</span>
                <h1>Madhu <span>Nisha.</span></h1>
                <h2>Aspiring Software Developer</h2>
                <p>
                  I build practical digital solutions through technology,
                  creativity and continuous learning. Interested in software
                  development and emerging AI technologies.
                </p>
                <div className="hero-actions">
                  <button className="primary-btn" onClick={() => navigate("projects")}>
                    Explore Projects <ArrowUpRight size={17} />
                  </button>
                  <a className="secondary-btn" href="/resume.pdf" download="Madhu_Nisha_Resume.pdf">
                    <Download size={17} /> Download Resume
                  </a>
                </div>
              </div>
              <div className="hero-photo-wrap">
                <img src="/profile.jpg" alt="Madhu Nisha" className="hero-photo" />
                <span className="photo-caption">COMPUTER SCIENCE ENGINEER</span>
              </div>
            </section>

            <div className="home-stats">
              <div className="panel stat-card">
                <GraduationCap />
                <span className="eyebrow">EDUCATION</span>
                <h3>B.E. CSE</h3>
                <p>Class of 2027</p>
              </div>
              <div className="panel stat-card">
                <Briefcase />
                <span className="eyebrow">FOCUS</span>
                <h3>Development</h3>
                <p>Software & AI</p>
              </div>
              <div className="panel stat-card">
                <Trophy />
                <span className="eyebrow">RECOGNITION</span>
                <h3>Hackathons</h3>
                <p>3rd Prize · 2023 & 2024</p>
              </div>
            </div>

            <section className="home-about">
              <div>
                <span className="eyebrow">A QUICK INTRODUCTION</span>
                <h2>Curiosity drives<br />my learning.</h2>
              </div>
              <div>
                <p>
                  I am passionate about creating useful applications and
                  exploring how technology can solve everyday challenges.
                  I believe in learning by building and improving with every
                  project.
                </p>
                <button className="text-link" onClick={() => navigate("about")}>
                  More About Me <ArrowUpRight size={16} />
                </button>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <button className="brand" onClick={() => navigate("home")}>MN<span>.</span></button>

        <div className="profile-block">
          <img src="/profile.jpg" alt="Madhu Nisha" />
          <h2>Madhu Nisha</h2>
          <p>Software Developer Aspirant</p>
          <span className="profile-status"><i /> Open to Opportunities</span>
        </div>

        <span className="nav-heading">NAVIGATION</span>
        <nav className="side-nav">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item ${active === id ? "active" : ""}`}
              onClick={() => navigate(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span>© 2026 Madhu Nisha</span>
          <span>Personal Portfolio</span>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <span className="breadcrumb">PORTFOLIO <span>/</span> {active.toUpperCase()}</span>
          <span className="topbar-status"><i /> AVAILABLE FOR OPPORTUNITIES</span>
        </header>

        <div className="page-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              {content()}
            </motion.div>
          </AnimatePresence>

          <footer className="page-footer">
            <span>© 2026 Madhu Nisha</span>
            <span>Designed with clarity and purpose.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{number} / PORTFOLIO</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="info-item">
      <span className="eyebrow">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default App;
