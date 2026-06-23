import { useState, useEffect, useRef } from "react";
 
// ─── Data ────────────────────────────────────────────────────────────────────
 
const ROLES = [
  "Building modern React apps.",
  "MERN Stack developer.",
  "Android & Web enthusiast.",
  "Seeking internship opportunities.",
];
 
const STATS = [
  { num: "3+", label: "projects built & deployed" },
  { num: "7+", label: "programming languages" },
  { num: "ISE", label: "Information Science & Engineering" },
];
 
const SKILLS = {
  "Languages & Web": [
    { name: "JavaScript", pct: 82 },
    { name: "Python", pct: 78 },
    { name: "Java / Kotlin", pct: 75 },
    { name: "HTML / CSS", pct: 88 },
  ],
  "Frameworks & Tools": [
    { name: "React.js", pct: 80 },
    { name: "Node.js / Express", pct: 72 },
    { name: "MongoDB / SQL", pct: 70 },
    { name: "Git / GitHub", pct: 85 },
  ],
};
 
const PROJECTS = [
  {
    type: "Android App · Feb 2026 – Mar 2026",
    title: "Mobile Fraud App Detection",
    desc: "Android app that analyzes app permissions and behaviors to identify potentially fraudulent applications. Features a permission-based risk scoring system and real-time scanning of installed apps.",
    tags: ["Java", "Kotlin", "Android Studio"],
    link: "https://github.com/Sachin24663",
    linkLabel: "GitHub",
  },
  {
    type: "Full Stack · Jan 2026 – Feb 2026",
    title: "Portfolio Website",
    desc: "Responsive personal portfolio built with HTML, CSS, and JavaScript. Optimized for seamless performance across mobile, tablet, and desktop devices.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/Sachin24663",
    linkLabel: "GitHub",
  },
  {
    type: "MERN Stack · Oct 2025 – Nov 2025",
    title: "Student Management System",
    desc: "CRUD web application for managing student records with modules for registration, course management, attendance tracking, and enrollment. RESTful APIs and MongoDB for data storage.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/Sachin24663",
    linkLabel: "GitHub",
  },
];
 
const CONTACT_LINKS = [
  { icon: "✉", label: "csacharyarattady@gmail.com", href: "mailto:csacharyarattady@gmail.com" },
  { icon: "⌥", label: "github.com/Sachin24663", href: "https://github.com/Sachin24663" },
  { icon: "in", label: "linkedin.com/in/sachin-achari24", href: "https://linkedin.com/in/sachin-achari24" },
];
 
// ─── Hooks ───────────────────────────────────────────────────────────────────
 
function useTypewriter(words, typingSpeed = 68, deletingSpeed = 42, pause = 1600) {
  const [text, setText] = useState("");
  const state = useRef({ wordIndex: 0, charIndex: 0, deleting: false });
 
  useEffect(() => {
    let timeout;
    function tick() {
      const { wordIndex, charIndex, deleting } = state.current;
      const current = words[wordIndex];
      if (!deleting) {
        const next = charIndex + 1;
        setText(current.slice(0, next));
        state.current.charIndex = next;
        if (next === current.length) {
          state.current.deleting = true;
          timeout = setTimeout(tick, pause);
          return;
        }
      } else {
        const next = charIndex - 1;
        setText(current.slice(0, next));
        state.current.charIndex = next;
        if (next === 0) {
          state.current.deleting = false;
          state.current.wordIndex = (wordIndex + 1) % words.length;
        }
      }
      timeout = setTimeout(tick, deleting ? deletingSpeed : typingSpeed);
    }
    timeout = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timeout);
  }, []);
 
  return text;
}
 
function useFadeIn(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}
 
// ─── Sub-components ──────────────────────────────────────────────────────────
 
function SkillBar({ name, pct, animate }) {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".35rem" }}>
        <span style={styles.skillName}>{name}</span>
        <span style={styles.skillPct}>{pct}%</span>
      </div>
      <div style={styles.barBg}>
        <div style={{ ...styles.barFill, width: animate ? `${pct}%` : "0%", transition: "width 1.2s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
}
 
function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{ ...styles.projectCard, borderColor: hovered ? "#00d4ff44" : "#1e1e30", transform: hovered ? "translateY(-4px)" : "none" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ ...styles.cardAccent, transform: hovered ? "scaleX(1)" : "scaleX(0)" }} />
      <div style={styles.projType}>{project.type}</div>
      <div style={styles.projTitle}>{project.title}</div>
      <p style={styles.projDesc}>{project.desc}</p>
      <div style={styles.tagRow}>
        {project.tags.map((t) => <span key={t} style={styles.tag}>{t}</span>)}
      </div>
      <a href={project.link} target="_blank" rel="noreferrer" style={{ ...styles.projLink, opacity: hovered ? 1 : 0 }}>
        ↗ {project.linkLabel}
      </a>
    </div>
  );
}
 
function FadeSection({ children, id }) {
  const [ref, visible] = useFadeIn();
  return (
    <section id={id} ref={ref} style={{ ...styles.section, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: "opacity .7s ease, transform .7s ease" }}>
      {children}
    </section>
  );
}
 
// ─── Main Component ───────────────────────────────────────────────────────────
 
export default function Portfolio() {
  const role = useTypewriter(ROLES);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsRef = useRef(null);
 
  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillsVisible(true); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
 
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
 
  return (
    <div style={styles.root}>
 
      {/* ── Nav ── */}
      <nav style={styles.nav}>
        <div style={styles.navLogo}>&lt;sachin /&gt;</div>
        <div style={styles.navLinks}>
          {["about", "skills", "projects", "contact"].map((s) => (
            <button key={s} style={styles.navLink} onClick={() => scrollTo(s)}>{s}</button>
          ))}
        </div>
      </nav>
 
      {/* ── Hero ── */}
      <div style={styles.hero}>
        <div style={styles.heroTag}>// react developer & cs student</div>
        <h1 style={styles.heroName}>
          Hi, I'm <span style={{ color: "#00d4ff" }}>Sachin Acharya</span>
        </h1>
        <div style={styles.heroRole}>
          <span>{role}</span>
          <span style={styles.cursor}>|</span>
        </div>
        <p style={styles.heroDesc}>
          Information Science & Engineering student passionate about building web and Android
          applications. Skilled in Python, Java, React, and the MERN stack — actively seeking
          internship and software development opportunities.
        </p>
        <div style={styles.btnRow}>
          <button style={styles.btnPrimary} onClick={() => scrollTo("projects")}>View my work</button>
          <button style={styles.btnGhost} onClick={() => scrollTo("contact")}>Get in touch</button>
        </div>
      </div>
 
      <div style={styles.divider} />
 
      {/* ── About ── */}
      <FadeSection id="about">
        <div style={styles.sectionLabel}>// 01 — about</div>
        <div style={styles.sectionTitle}>Who I am</div>
        <div style={styles.aboutGrid}>
          <div style={styles.aboutText}>
            <p style={{ marginBottom: "1rem" }}>
              I'm a Information Science and Engineering student with hands-on experience in
              Python, Java, DSA, web development, and AI. I enjoy building products that solve
              real problems — from Android fraud detection apps to full-stack web platforms.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              I have experience building web and Android applications using modern technologies
              like React, Node.js, and Kotlin. I'm comfortable working across the stack and
              picking up new tools quickly.
            </p>
            <p>
              Outside of coding, I bring strong soft skills — teamwork, leadership, and
              communication — developed through group projects and collaborative work. I speak
              English, Hindi, and Kannada.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            {STATS.map((s) => (
              <div key={s.label} style={styles.statCard}>
                <div style={styles.statNum}>{s.num}</div>
                <div style={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeSection>
 
      <div style={styles.divider} />
 
      {/* ── Skills ── */}
      <FadeSection id="skills">
        <div style={styles.sectionLabel}>// 02 — skills</div>
        <div style={styles.sectionTitle}>What I work with</div>
        <div ref={skillsRef} style={styles.skillsGrid}>
          {Object.entries(SKILLS).map(([group, items]) => (
            <div key={group}>
              <h3 style={styles.skillGroup}>{group}</h3>
              {items.map((s) => (
                <SkillBar key={s.name} name={s.name} pct={s.pct} animate={skillsVisible} />
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: ".6rem" }}>
          {["C", "SQL", "Android Studio", "Jira", "VS Code", "Git", "MongoDB", "Teamwork", "Leadership"].map(t => (
            <span key={t} style={styles.tag}>{t}</span>
          ))}
        </div>
      </FadeSection>
 
      <div style={styles.divider} />
 
      {/* ── Projects ── */}
      <FadeSection id="projects">
        <div style={styles.sectionLabel}>// 03 — projects</div>
        <div style={styles.sectionTitle}>Things I've built</div>
        <div style={styles.projectsGrid}>
          {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </FadeSection>
 
      <div style={styles.divider} />
 
      {/* ── Contact ── */}
      <FadeSection id="contact">
        <div style={styles.sectionLabel}>// 04 — contact</div>
        <div style={styles.sectionTitle}>Let's connect</div>
        <div style={styles.contactGrid}>
          <div style={styles.aboutText}>
            <p style={{ marginBottom: "1rem" }}>
              I'm actively looking for internship and entry-level software development
              opportunities. If you have a role, a project, or just want to talk tech —
              I'd love to hear from you.
            </p>
            <p>I typically reply within 24 hours.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {CONTACT_LINKS.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer" style={styles.contactItem}>
                <span style={{ color: "#00d4ff", fontWeight: 700, minWidth: "20px" }}>{c.icon}</span>
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </FadeSection>
 
      <footer style={styles.footer}>
        &lt;built with React + caffeine /&gt; · Sachin Acharya © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
 
// ─── Styles ───────────────────────────────────────────────────────────────────
 
const MONO = "'JetBrains Mono', 'Fira Code', monospace";
const SANS = "'Inter', system-ui, sans-serif";
const CYAN = "#00d4ff";
const BG = "#0a0a0f";
const SURFACE = "#0f0f1a";
const SURFACE2 = "#111118";
const BORDER = "#1e1e30";
const TEXT = "#e2e8f0";
const MUTED = "#94a3b8";
const DIM = "#64748b";
const DIMMER = "#475569";
 
const styles = {
  root: { background: BG, color: TEXT, fontFamily: SANS, minHeight: "100vh", overflowX: "hidden" },
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.2rem 3rem", borderBottom: "1px solid #1a1a2e", position: "sticky", top: 0, background: `${BG}dd`, backdropFilter: "blur(8px)", zIndex: 100 },
  navLogo: { fontFamily: MONO, fontSize: "1.1rem", color: CYAN, fontWeight: 700 },
  navLinks: { display: "flex", gap: "2rem" },
  navLink: { background: "none", border: "none", color: MUTED, fontSize: ".875rem", cursor: "pointer", fontFamily: SANS, padding: 0 },
  hero: { minHeight: "88vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 3rem", maxWidth: "860px", margin: "0 auto" },
  heroTag: { fontFamily: MONO, fontSize: ".75rem", color: CYAN, letterSpacing: ".15em", textTransform: "uppercase", marginBottom: "1.5rem" },
  heroName: { fontFamily: MONO, fontSize: "clamp(2.2rem, 6vw, 4rem)", fontWeight: 700, lineHeight: 1.1, color: "#f1f5f9", marginBottom: "1rem" },
  heroRole: { fontFamily: MONO, fontSize: "1.1rem", color: DIM, marginBottom: "2.5rem", display: "flex", alignItems: "center", gap: "2px", minHeight: "1.8rem" },
  cursor: { display: "inline-block", color: CYAN, animation: "blink .9s step-end infinite", fontWeight: 100 },
  heroDesc: { fontSize: "1rem", color: MUTED, lineHeight: 1.8, maxWidth: "540px", marginBottom: "3rem" },
  btnRow: { display: "flex", gap: "1rem", flexWrap: "wrap" },
  btnPrimary: { padding: ".75rem 1.75rem", background: CYAN, color: BG, border: "none", borderRadius: "4px", fontWeight: 700, fontSize: ".875rem", cursor: "pointer", fontFamily: MONO },
  btnGhost: { padding: ".75rem 1.75rem", background: "transparent", color: CYAN, border: `1px solid ${CYAN}33`, borderRadius: "4px", fontWeight: 500, fontSize: ".875rem", cursor: "pointer", fontFamily: MONO },
  divider: { width: "100%", height: "1px", background: `linear-gradient(to right, ${CYAN}22, transparent)` },
  section: { padding: "5rem 3rem", maxWidth: "860px", margin: "0 auto" },
  sectionLabel: { fontFamily: MONO, fontSize: ".7rem", color: CYAN, letterSpacing: ".2em", textTransform: "uppercase", marginBottom: ".75rem" },
  sectionTitle: { fontSize: "1.75rem", fontWeight: 600, color: "#f1f5f9", marginBottom: "2.5rem" },
  aboutGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" },
  aboutText: { fontSize: ".975rem", color: MUTED, lineHeight: 1.9 },
  statCard: { background: SURFACE2, border: `1px solid ${BORDER}`, borderRadius: "6px", padding: "1.25rem 1.5rem" },
  statNum: { fontFamily: MONO, fontSize: "1.75rem", color: CYAN, fontWeight: 700 },
  statLabel: { fontSize: ".8rem", color: DIMMER, marginTop: ".25rem" },
  skillsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" },
  skillGroup: { fontFamily: MONO, fontSize: ".8rem", color: DIMMER, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: "1.25rem", fontWeight: 400 },
  skillName: { fontSize: ".875rem", color: "#cbd5e1" },
  skillPct: { fontFamily: MONO, fontSize: ".75rem", color: CYAN },
  barBg: { height: "3px", background: BORDER, borderRadius: "2px", overflow: "hidden" },
  barFill: { height: "100%", background: CYAN, borderRadius: "2px", width: 0 },
  projectsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" },
  projectCard: { background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: "8px", padding: "1.5rem", position: "relative", overflow: "hidden", transition: "border-color .25s, transform .25s", cursor: "pointer" },
  cardAccent: { position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: CYAN, transformOrigin: "left", transition: "transform .3s" },
  projType: { fontFamily: MONO, fontSize: ".7rem", color: DIMMER, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: ".75rem" },
  projTitle: { fontSize: "1.05rem", fontWeight: 600, color: "#f1f5f9", marginBottom: ".6rem" },
  projDesc: { fontSize: ".875rem", color: DIM, lineHeight: 1.7, marginBottom: "1.25rem" },
  tagRow: { display: "flex", gap: ".5rem", flexWrap: "wrap" },
  tag: { fontFamily: MONO, fontSize: ".7rem", color: `${CYAN}99`, background: `${CYAN}0d`, border: `1px solid ${CYAN}1a`, borderRadius: "3px", padding: ".2rem .5rem" },
  projLink: { display: "inline-flex", alignItems: "center", gap: ".3rem", fontSize: ".8rem", color: CYAN, textDecoration: "none", marginTop: "1rem", transition: "opacity .2s" },
  contactGrid: { display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "3rem", alignItems: "center" },
  contactItem: { display: "flex", alignItems: "center", gap: ".75rem", padding: "1rem 1.25rem", background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: "6px", textDecoration: "none", color: MUTED, fontSize: ".875rem", transition: "border-color .2s, color .2s" },
  footer: { textAlign: "center", padding: "2rem 3rem", fontFamily: MONO, fontSize: ".75rem", color: "#2d3748", borderTop: "1px solid #111118" },
};
 