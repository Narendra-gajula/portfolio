import { useState, useEffect, useRef } from "react";
import { Github, Linkedin, Mail, Phone, MapPin, Code2, Brain, Database, Globe, ExternalLink, ChevronDown, Cpu, Terminal, Layers, Award, BookOpen, Briefcase, User, Home, Menu, X } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";

const CYAN = "#00D2FF";
const VIOLET = "#7B2FF7";

const skillRadar = [
  { skill: "Python", value: 80 },
  { skill: "JavaScript", value: 75 },
  { skill: "DSA", value: 78 },
  { skill: "ML/AI", value: 70 },
  { skill: "CSS/HTML", value: 85 },
  { skill: "MySQL", value: 65 },
];

const skills = [
  {
    icon: <Code2 size={20} />,
    title: "Programming",
    tags: [
      { label: "Python", color: "cyan" },
      { label: "C", color: "cyan" },
      { label: "JavaScript", color: "cyan" },
      { label: "HTML", color: "neutral" },
      { label: "CSS", color: "neutral" },
      { label: "Data Structures", color: "neutral" },
    ],
  },
  {
    icon: <Layers size={20} />,
    title: "Frameworks & Tools",
    tags: [
      { label: "Bootstrap", color: "violet" },
      { label: "Git / GitHub", color: "violet" },
      { label: "REST APIs", color: "violet" },
      { label: "MySQL", color: "neutral" },
      { label: "VS Code", color: "neutral" },
    ],
  },
  {
    icon: <Brain size={20} />,
    title: "AI / Academic",
    tags: [
      { label: "Machine Learning", color: "cyan" },
      { label: "Generative AI", color: "cyan" },
      { label: "Operating Systems", color: "neutral" },
      { label: "DBMS", color: "neutral" },
      { label: "OOP", color: "neutral" },
      { label: "Computer Networks", color: "neutral" },
    ],
  },
];

const projects = [
  {
    icon: <BookOpen size={22} />,
    title: "Dictionary Application",
    desc: "Full-stack dictionary app with Trie-based prefix search for blazing-fast word retrieval. Real-time meanings and suggestions with a Python backend and responsive frontend.",
    tags: ["Python", "Trie DSA", "JavaScript", "HTML/CSS"],
    link: "#",
    color: "cyan",
  },
  {
    icon: <Terminal size={22} />,
    title: "Calculator For All",
    desc: "Multi-functional web app with a standard calculator, age calculator, and stopwatch in one. Demonstrates advanced DOM manipulation, event handling, and responsive design.",
    tags: ["HTML/CSS", "JavaScript", "DOM API"],
    link: "#",
    color: "violet",
  },
];

const certs = [
  "Generative AI – Tata",
  "Python Development",
  "Data Analyst – Deloitte",
  "Salesforce",
  "AI/ML Virtual Internship",
];

const navItems = [
  { label: "Home", icon: <Home size={14} />, href: "home" },
  { label: "Skills", icon: <Cpu size={14} />, href: "skills" },
  { label: "Projects", icon: <Code2 size={14} />, href: "projects" },
  { label: "Experience", icon: <Briefcase size={14} />, href: "experience" },
  { label: "Education", icon: <BookOpen size={14} />, href: "education" },
  { label: "Contact", icon: <User size={14} />, href: "contact" },
];

function Tag({ label, color }) {
  const styles = {
    cyan: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/30",
    violet: "bg-violet-500/10 text-violet-300 border border-violet-500/30",
    neutral: "bg-white/5 text-slate-400 border border-white/10",
  };
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${styles[color]}`}>
      {label}
    </span>
  );
}

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0 }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} style={{ transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(28px)" }}>
      {children}
    </div>
  );
}

function SectionLabel({ text }) {
  return (
    <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: CYAN }}>
      {text}
    </span>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      {children}
    </h2>
  );
}

function GradientText({ children }) {
  return (
    <span style={{ background: `linear-gradient(135deg, ${CYAN}, ${VIOLET})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
      {children}
    </span>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [typedText, setTypedText] = useState("");
  const roles = ["CS & AI Student", "Web Developer", "ML Enthusiast", "Problem Solver"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = roles[roleIdx];
      if (!deleting) {
        setTypedText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) setTimeout(() => setDeleting(true), 1500);
        else setCharIdx(c => c + 1);
      } else {
        setTypedText(current.slice(0, charIdx - 1));
        if (charIdx === 0) { setDeleting(false); setRoleIdx(r => (r + 1) % roles.length); }
        else setCharIdx(c => c - 1);
      }
    }, deleting ? 50 : 80);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const gridBg = {
    backgroundImage: "linear-gradient(rgba(0,210,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,0.04) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "#080B14", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080B14; }
        ::-webkit-scrollbar-thumb { background: #7B2FF7; border-radius: 2px; }
        .card-hover { transition: border-color 0.25s, transform 0.25s; }
        .card-hover:hover { border-color: rgba(0,210,255,0.4) !important; transform: translateY(-4px); }
        .glow-btn { transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s; }
        .glow-btn:hover { opacity: 0.88; transform: translateY(-2px); box-shadow: 0 0 24px rgba(0,210,255,0.25); }
        .cursor::after { content: '|'; animation: blink 1s step-end infinite; color: #00D2FF; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .pulse-dot { animation: pd 2s infinite; }
        @keyframes pd { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.7)} }
        .skill-tag { transition: border-color 0.2s, background 0.2s; }
        .skill-tag:hover { border-color: rgba(0,210,255,0.5) !important; background: rgba(0,210,255,0.12) !important; }
      `}</style>

      {/* Fixed grid bg */}
      <div className="fixed inset-0 pointer-events-none z-0" style={gridBg} />
      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 pointer-events-none z-0" style={{ width: 700, height: 400, background: "radial-gradient(ellipse at center, rgba(123,47,247,0.12) 0%, transparent 70%)" }} />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4" style={{ background: scrolled ? "rgba(8,11,20,0.9)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "all 0.3s" }}>
        <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "'Space Grotesk',sans-serif", background: `linear-gradient(135deg, ${CYAN}, ${VIOLET})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>NG</span>
        <ul className="hidden md:flex gap-6 list-none">
          {navItems.map(n => (
            <li key={n.href}>
              <button onClick={() => scrollTo(n.href)} className="flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase transition-colors" style={{ color: activeSection === n.href ? CYAN : "#8891B2", background: "none", border: "none", cursor: "pointer" }}>
                {n.icon}{n.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="md:hidden text-slate-400" onClick={() => setMenuOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer" }}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6" style={{ background: "rgba(8,11,20,0.97)", backdropFilter: "blur(20px)" }}>
          {navItems.map(n => (
            <button key={n.href} onClick={() => scrollTo(n.href)} className="flex items-center gap-2 text-base font-semibold" style={{ color: "#F0F4FF", background: "none", border: "none", cursor: "pointer" }}>
              {n.icon}{n.label}
            </button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6" style={{ paddingTop: "7rem", paddingBottom: "4rem", position: "relative", zIndex: 1 }}>
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6" style={{ background: "rgba(0,210,255,0.08)", border: "1px solid rgba(0,210,255,0.25)", color: CYAN }}>
            <span className="pulse-dot w-2 h-2 rounded-full" style={{ background: CYAN, display: "inline-block" }} />
            Available for Internships
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="font-bold leading-tight tracking-tight mb-2" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(3rem,8vw,6rem)" }}>
            <span className="text-white">Gajula </span>
            <GradientText>Narendra</GradientText>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="text-lg md:text-xl font-medium mb-3 cursor" style={{ color: "#8891B2", minHeight: 32 }}>
            {typedText}
          </p>
        </Reveal>

        <Reveal delay={220}>
          <p className="max-w-lg mx-auto text-sm mb-8" style={{ color: "#4A5270", lineHeight: 1.9 }}>
            3rd year B.Tech (CS–AI) student at Pragati Engineering College, building intelligent web apps and ML solutions. Eager to contribute to real-world products.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            <button onClick={() => scrollTo("projects")} className="glow-btn px-6 py-3 rounded-lg font-semibold text-sm text-white" style={{ background: `linear-gradient(135deg, ${CYAN}, ${VIOLET})`, border: "none", cursor: "pointer" }}>
              View Projects →
            </button>
            <button onClick={() => scrollTo("contact")} className="px-6 py-3 rounded-lg font-medium text-sm transition-colors" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "#F0F4FF", cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = CYAN; e.currentTarget.style.color = CYAN; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "#F0F4FF"; }}>
              Get in Touch
            </button>
          </div>
        </Reveal>

        <Reveal delay={340}>
          <div className="flex gap-3 justify-center mb-10">
            {[{ icon: <Github size={16} />, label: "GitHub" }, { icon: <Linkedin size={16} />, label: "LinkedIn" }, { icon: <Mail size={16} />, label: "Email" }].map(s => (
              <button key={s.label} title={s.label} className="flex items-center justify-center w-10 h-10 rounded-lg text-slate-400 transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.1)", background: "transparent", cursor: "pointer" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = CYAN; e.currentTarget.style.color = CYAN; e.currentTarget.style.background = "rgba(0,210,255,0.07)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#8891B2"; e.currentTarget.style.background = "transparent"; }}>
                {s.icon}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Stats row */}
        <Reveal delay={400}>
          <div className="flex rounded-xl overflow-hidden max-w-lg w-full mx-auto" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
            {[["7.78", "CGPA"], ["5+", "Certifications"], ["2+", "Projects"], ["2027", "Graduating"]].map(([val, label], i, arr) => (
              <div key={label} className="flex-1 py-5 text-center" style={{ borderRight: i < arr.length - 1 ? "1px solid #1A2040" : "none" }}>
                <div className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk',sans-serif", background: `linear-gradient(135deg, ${CYAN}, ${VIOLET})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{val}</div>
                <div className="text-xs mt-1 tracking-widest uppercase" style={{ color: "#4A5270" }}>{label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 animate-bounce" style={{ color: "#4A5270" }}><ChevronDown size={20} /></div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Reveal><SectionLabel text="What I Know" /></Reveal>
            <Reveal delay={60}><SectionTitle>Skills & <GradientText>Technologies</GradientText></SectionTitle></Reveal>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {skills.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="card-hover rounded-2xl p-6 h-full" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
                  <div className="flex items-center gap-2 mb-4 text-xs font-semibold tracking-widest uppercase" style={{ color: "#8891B2" }}>
                    <span style={{ color: CYAN }}>{s.icon}</span>{s.title}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map(t => <Tag key={t.label} {...t} />)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="rounded-2xl p-6" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
              <div className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: "#8891B2" }}>Skill Proficiency Radar</div>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={skillRadar}>
                  <PolarGrid stroke="#1A2040" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: "#8891B2", fontSize: 12 }} />
                  <Radar name="Skills" dataKey="value" stroke={CYAN} fill={CYAN} fillOpacity={0.15} strokeWidth={2} />
                  <Tooltip contentStyle={{ background: "#0D1120", border: "1px solid #1A2040", borderRadius: 8, color: "#F0F4FF", fontSize: 12 }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Reveal><SectionLabel text="What I've Built" /></Reveal>
            <Reveal delay={60}><SectionTitle>Featured <GradientText>Projects</GradientText></SectionTitle></Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className="card-hover rounded-2xl p-6 flex flex-col h-full" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: p.color === "cyan" ? "rgba(0,210,255,0.1)" : "rgba(123,47,247,0.12)", border: `1px solid ${p.color === "cyan" ? "rgba(0,210,255,0.25)" : "rgba(123,47,247,0.3)"}`, color: p.color === "cyan" ? CYAN : "#9B59F8" }}>
                    {p.icon}
                  </div>
                  <h3 className="font-bold text-lg text-white mb-2" style={{ fontFamily: "'Space Grotesk',sans-serif" }}>{p.title}</h3>
                  <p className="text-sm mb-4 flex-1" style={{ color: "#8891B2", lineHeight: 1.8 }}>{p.desc}</p>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map(t => <span key={t} className="text-xs px-2.5 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)", color: "#8891B2", border: "1px solid rgba(255,255,255,0.08)" }}>{t}</span>)}
                    </div>
                    <a href={p.link} className="flex items-center gap-1 text-xs font-semibold transition-all" style={{ color: CYAN, textDecoration: "none" }}>
                      Live <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Reveal><SectionLabel text="Work History" /></Reveal>
            <Reveal delay={60}><SectionTitle>Professional <GradientText>Experience</GradientText></SectionTitle></Reveal>
          </div>
          <Reveal delay={100}>
            <div className="relative pl-10">
              {/* Timeline line */}
              <div className="absolute left-4 top-2 bottom-0 w-px" style={{ background: `linear-gradient(to bottom, ${CYAN}, ${VIOLET}, transparent)` }} />
              {/* Dot */}
              <div className="absolute left-2.5 top-3 w-3 h-3 rounded-full" style={{ background: CYAN, boxShadow: `0 0 0 3px rgba(0,210,255,0.2)`, border: "2px solid #080B14" }} />
              <div className="card-hover rounded-2xl p-6" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
                <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                  <h3 className="font-bold text-white" style={{ fontFamily: "'Space Grotesk',sans-serif" }}>AIML Virtual Intern</h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "rgba(0,210,255,0.08)", border: "1px solid rgba(0,210,255,0.2)", color: CYAN }}>Oct – Dec 2024</span>
                </div>
                <p className="text-xs font-semibold mb-4" style={{ color: "#9B59F8" }}>Remote Internship</p>
                <ul className="space-y-1.5">
                  {["Developed and implemented ML models on real-world datasets", "Applied analytical thinking to structured AI/ML projects end-to-end", "Collaborated with peers to complete tasks within defined timelines", "Documented and presented project outcomes effectively"].map(b => (
                    <li key={b} className="text-sm flex gap-2" style={{ color: "#8891B2" }}>
                      <span style={{ color: CYAN, flexShrink: 0 }}>›</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Reveal><SectionLabel text="Academic Background" /></Reveal>
            <Reveal delay={60}><SectionTitle>Education & <GradientText>Certifications</GradientText></SectionTitle></Reveal>
          </div>
          <div className="grid md:grid-cols-2 gap-5 mb-10">
            {[
              { degree: "B.Tech – Computer Science (AI)", school: "Pragati Engineering College, Surampalem", year: "2023 – 2027", score: "CGPA: 7.78 / 10" },
              { degree: "Intermediate – MPC", school: "Narayana Junior College, AP", year: "2021 – 2023", score: "82%" },
            ].map((e, i) => (
              <Reveal key={e.degree} delay={i * 80}>
                <div className="card-hover rounded-2xl p-6" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(123,47,247,0.1)", border: "1px solid rgba(123,47,247,0.25)", color: "#9B59F8" }}>
                    <BookOpen size={18} />
                  </div>
                  <h3 className="font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk',sans-serif" }}>{e.degree}</h3>
                  <p className="text-sm mb-3" style={{ color: "#9B59F8" }}>{e.school}</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#8891B2" }}>{e.year}</span>
                    <span className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: "rgba(0,210,255,0.08)", border: "1px solid rgba(0,210,255,0.2)", color: CYAN }}>{e.score}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <div className="rounded-2xl p-6" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
              <div className="flex items-center gap-2 mb-4">
                <Award size={16} style={{ color: CYAN }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#8891B2" }}>Certifications</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {certs.map(c => (
                  <div key={c} className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#8891B2", cursor: "default" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(123,47,247,0.4)"; e.currentTarget.style.color = "#9B59F8"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#8891B2"; }}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#9B59F8" }} />{c}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 pb-16 relative z-10">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-10">
            <Reveal><SectionLabel text="Let's Talk" /></Reveal>
            <Reveal delay={60}><SectionTitle>Get in <GradientText>Touch</GradientText></SectionTitle></Reveal>
          </div>
          <Reveal delay={100}>
            <div className="rounded-3xl p-8 text-center relative overflow-hidden" style={{ background: "#0D1120", border: "1px solid #1A2040" }}>
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(123,47,247,0.12), transparent 70%)" }} />
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk',sans-serif" }}>Open to Opportunities</h3>
              <p className="text-sm mb-6" style={{ color: "#8891B2" }}>Looking for internships and collaborations in AI, web dev, or full-stack engineering.</p>
              <div className="flex flex-col gap-3 mb-6">
                {[
                  { icon: <Mail size={15} />, text: "narendragajula581@gmail.com" },
                  { icon: <Phone size={15} />, text: "+91 6302137828" },
                  { icon: <MapPin size={15} />, text: "Andhra Pradesh, India" },
                ].map(r => (
                  <div key={r.text} className="flex items-center justify-center gap-2 text-sm" style={{ color: "#8891B2" }}>
                    <span style={{ color: CYAN }}>{r.icon}</span>{r.text}
                  </div>
                ))}
              </div>
              <div className="flex gap-2 justify-center flex-wrap">
                {[{ icon: <Linkedin size={14} />, label: "LinkedIn" }, { icon: <Github size={14} />, label: "GitHub" }, { icon: <Globe size={14} />, label: "LeetCode" }].map(s => (
                  <button key={s.label} className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "#8891B2", cursor: "pointer" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = CYAN; e.currentTarget.style.color = CYAN; e.currentTarget.style.background = "rgba(0,210,255,0.06)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#8891B2"; e.currentTarget.style.background = "transparent"; }}>
                    {s.icon}{s.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-xs" style={{ color: "#4A5270", borderTop: "1px solid #1A2040", position: "relative", zIndex: 1 }}>
        © 2026 Gajula Narendra · Built with React, Tailwind CSS, Lucide & Recharts
      </footer>
    </div>
  );
}
