"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  Award,
  Bot,
  Braces,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Code2,
  Command,
  Database,
  Download,
  ExternalLink,
  Filter,
  Github,
  GraduationCap,
  Heart,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Network,
  Search,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Terminal,
  Trophy,
  X,
  Zap
} from "lucide-react";
import {
  backendSystems,
  certificates,
  codingStats,
  contactLinks,
  education,
  experiences,
  hireHighlights,
  journey,
  profile,
  projects,
  skills
} from "@/lib/portfolio-data";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" }
];

const footerTech = [
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "React.js",
  "Next.js",
  "JavaScript",
  "Python",
  "REST APIs"
];

const footerStats = [
  "💻 115+ LeetCode Problems Solved",
  "🚀 3 Major Full-Stack Projects",
  "🏆 Multiple AICTE Internships",
  "🌟 GSSoC Contributor"
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
};

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div {...fadeUp} className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] text-electric dark:text-cyanline">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </motion.div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const shouldDark = stored ? stored === "dark" : true;
    setDark(shouldDark);
    document.documentElement.classList.toggle("dark", shouldDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/80 text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/10 dark:text-white"
      aria-label="Toggle dark mode"
      title="Toggle theme"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 24 });
  return (
    <motion.div
      className="fixed left-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-cyanline via-electric to-pink-500"
      style={{ scaleX }}
    />
  );
}

function CommandPalette({
  open,
  setOpen
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const actions = [
    ...navItems.map((item) => ({ label: `Go to ${item.label}`, href: item.href })),
    { label: "Download resume", href: profile.resumePdf },
    { label: "Open GitHub", href: profile.github },
    { label: "Open LinkedIn", href: profile.linkedin },
    { label: "Open LeetCode", href: profile.leetcode }
  ];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-slate-950/60 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="glass mx-auto mt-20 max-w-xl overflow-hidden rounded-lg shadow-glow"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200/70 px-4 py-3 dark:border-white/10">
          <Search size={18} className="text-electric" />
          <span className="text-sm text-slate-500 dark:text-slate-300">
            Command menu for recruiters and reviewers
          </span>
          <button className="ml-auto" onClick={() => setOpen(false)} aria-label="Close command palette">
            <X size={18} />
          </button>
        </div>
        <div className="p-2">
          {actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              target={action.href.startsWith("http") ? "_blank" : undefined}
              rel={action.href.startsWith("http") ? "noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-md px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
            >
              {action.label}
              <ChevronRight size={16} />
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-lg px-4 py-3 shadow-soft">
          <a href="#home" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              KS
            </span>
            <span className="hidden text-slate-950 dark:text-white sm:block">Kashifa Shah</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden h-10 items-center gap-2 rounded-full border border-slate-300/70 bg-white/80 px-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 sm:inline-flex"
              title="Open command palette"
            >
              <Command size={16} />
              Ctrl K
            </button>
            <ThemeToggle />
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/80 md:hidden dark:border-white/10 dark:bg-white/10"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open menu"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="glass mx-auto mt-2 max-w-6xl rounded-lg p-2 md:hidden">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block rounded-md px-4 py-3 text-sm font-medium">
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
    </>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass rounded-lg p-4">
      <p className="text-2xl font-bold text-slate-950 dark:text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{label}</p>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32">
      <div className="absolute inset-0 -z-10 bg-grid-light bg-[size:28px_28px] dark:bg-grid-dark" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,.24),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,.22),transparent_28%),linear-gradient(180deg,transparent,rgba(255,255,255,.7))] dark:bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,.17),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,.18),transparent_28%),linear-gradient(180deg,transparent,#07111f)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 lg:grid-cols-[1.12fr_.88fr]">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyanline/30 bg-cyanline/10 px-4 py-2 text-sm font-medium text-slate-700 dark:text-cyan-100">
            <Sparkles size={16} />
            Backend-first portfolio for Node.js roles
          </div>
          <h1 className="text-5xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold gradient-text">{profile.role}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={profile.resumePdf} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-5 py-3 font-semibold text-white shadow-glow transition hover:-translate-y-1 dark:bg-white dark:text-slate-950">
              <Download size={18} /> Download Resume
            </a>
            <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 font-semibold text-slate-800 transition hover:-translate-y-1 hover:bg-white dark:border-white/15 dark:text-white dark:hover:bg-white/10">
              <Layers3 size={18} /> View Projects
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-cyanline/40 px-5 py-3 font-semibold text-slate-800 transition hover:-translate-y-1 hover:bg-cyanline/10 dark:text-white">
              <Mail size={18} /> Contact Me
            </a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 26 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="glass rounded-lg p-5 shadow-glow">
          <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-4 dark:border-white/10">
            <Terminal size={18} className="text-cyanline" />
            <span className="font-mono text-sm text-slate-600 dark:text-slate-300">backend-profile.json</span>
          </div>
          <pre className="overflow-hidden whitespace-pre-wrap font-mono text-sm leading-7 text-slate-700 dark:text-slate-200">
{`{
  "availableFor": "Backend / Node.js internships",
  "location": "Indore, Madhya Pradesh",
  "focus": ["REST APIs", "JWT Auth", "Database Integration"],
  "databases": ["MongoDB", "PostgreSQL", "MySQL"],
  "projects": ["AI Recipe Generator", "Women Empowerment Platform", "Grocery Delivery App"],
  "leetcode": "115+ solved"
}`}
          </pre>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-md bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-1 dark:bg-white dark:text-slate-950">
              GitHub
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer" className="rounded-md bg-electric px-4 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-1">
              LeetCode
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutJourney() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="My Journey"
          title="From CSE foundations to backend systems that recruiters can inspect"
          description="A focused story of APIs, database design, authentication, internships, DSA practice, and open-source contribution."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
          <motion.div {...fadeUp} className="glass rounded-lg p-6">
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">About Kashifa</h3>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              I am a Computer Science Engineering student at Medicaps University, Indore, with a CGPA of 8.71. I specialize in backend development using Node.js, Express.js, REST APIs, JWT authentication, MongoDB, PostgreSQL, and MySQL. I have built full-stack projects including AI Recipe Generator, Women Empowerment Platform, and Grocery Delivery App. I have solved 115+ LeetCode problems and contributed to open source through GSSoC.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {hireHighlights.map((item) => (
                <div key={item.title} className="rounded-lg border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                  <CheckCircle2 className="mb-3 text-cyanline" size={22} />
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.copy}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="space-y-4">
            {journey.map((step, index) => (
              <div key={step.title} className="glass rounded-lg p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-950 font-mono text-sm font-bold text-white dark:bg-white dark:text-slate-950">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-electric dark:text-cyanline">{step.period}</p>
                    <h4 className="mt-1 font-bold">{step.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{step.copy}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-pad bg-slate-50 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Skill Matrix"
          title="Backend depth with enough frontend to ship complete products"
          description="Animated cards grouped by recruiter-friendly categories, from language foundations to API and database implementation."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <motion.div
              key={group.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.04 }}
              className="glass group rounded-lg p-5 transition hover:-translate-y-2 hover:shadow-glow"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-md bg-electric/15 p-2 text-electric dark:text-cyanline">
                  <group.icon size={22} />
                </span>
                <h3 className="text-lg font-bold">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BackendSystems() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Why Hire Me?"
          title="Backend systems I can build, explain, and improve"
          description="Not just framework familiarity: these are the practical backend workflows Kashifa has practiced through projects and internships."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {backendSystems.map((system) => (
            <motion.div key={system.title} {...fadeUp} className="glass rounded-lg p-5 transition hover:-translate-y-2">
              <system.icon className="mb-4 text-electric dark:text-cyanline" size={26} />
              <h3 className="font-bold">{system.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{system.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArchitectureVisual({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-950/35">
      <div className="grid grid-cols-1 gap-3 text-center text-xs font-semibold sm:grid-cols-5">
        {project.architecture.map((node, index) => (
          <div key={node} className="flex items-center gap-3 sm:contents">
            <div className="rounded-md border border-cyanline/30 bg-cyanline/10 px-3 py-3 text-slate-800 dark:text-cyan-50">
              {node}
            </div>
            {index < project.architecture.length - 1 && (
              <ArrowRight className="hidden self-center justify-self-center text-electric sm:block" size={18} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const filters = ["All", "MERN", "PERN", "AI", "PostgreSQL"];
  const [active, setActive] = useState("All");
  const visibleProjects = useMemo(
    () => projects.filter((project) => active === "All" || project.tags.includes(active)),
    [active]
  );

  return (
    <section id="projects" className="section-pad bg-slate-50 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Project Case Studies"
          title="Product-style backend projects with architecture and interview depth"
          description="Each card shows the problem, solution, API workflow, database decisions, and the kind of questions Kashifa can answer in an interview."
        />
        <div className="mb-7 flex flex-wrap items-center justify-center gap-2">
          <Filter size={18} className="text-electric" />
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === filter
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "border border-slate-200 bg-white/70 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid gap-6">
          {visibleProjects.map((project, index) => (
            <motion.article key={project.title} {...fadeUp} className="glass overflow-hidden rounded-lg shadow-soft">
              <div className="grid gap-0 lg:grid-cols-[.92fr_1.08fr]">
                <div className="bg-slate-950 p-6 text-white dark:bg-black/30">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">{project.period}</span>
                    <span className="rounded-full bg-cyanline/15 px-3 py-1 text-xs font-semibold text-cyan-100">{project.stack}</span>
                  </div>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-1">
                      <Github size={16} /> GitHub
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-1">
                      <ExternalLink size={16} /> Demo
                    </a>
                  </div>
                </div>
                <div className="space-y-5 p-6">
                  <ArchitectureVisual project={project} />
                  <div className="grid gap-4 md:grid-cols-2">
                    <ProjectBlock title="Problem" items={[project.problem]} />
                    <ProjectBlock title="Solution" items={[project.solution]} />
                    <ProjectBlock title="Features" items={project.features} />
                    <ProjectBlock title="Tech Stack" items={project.techStack} />
                    <ProjectBlock title="Backend Highlights" items={project.backendHighlights} />
                    <ProjectBlock title="Challenges Faced" items={project.challenges} />
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                    <h4 className="mb-3 font-bold">Database Design & Interview Talking Points</h4>
                    <div className="grid gap-2 md:grid-cols-2">
                      {[...project.databaseDesign, ...project.interviewQuestions].map((point) => (
                        <p key={point} className="text-sm text-slate-600 dark:text-slate-300">
                          <span className="text-electric dark:text-cyanline">•</span> {point}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
      <h4 className="mb-3 font-bold">{title}</h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            <CheckCircle2 className="mt-1 shrink-0 text-cyanline" size={15} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Internship Timeline"
          title="Applied AI, cloud, and analytics experience"
          description="Timeline cards focused on measurable outcomes and transferable backend thinking: data pipelines, model deployment, and insight generation."
        />
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyanline via-electric to-transparent md:left-1/2" />
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              {...fadeUp}
              className={`relative mb-8 pl-12 md:w-1/2 md:pl-0 ${index % 2 === 0 ? "md:pr-8" : "md:ml-auto md:pl-8"}`}
            >
              <span className={`absolute left-0 top-5 h-9 w-9 rounded-full border-4 border-white bg-electric dark:border-ink md:left-auto ${index % 2 === 0 ? "md:right-[-18px]" : "md:left-[-18px]"}`} />
              <div className="glass rounded-lg p-5">
                <p className="text-sm font-semibold text-electric dark:text-cyanline">{experience.period}</p>
                <h3 className="mt-1 text-xl font-bold">{experience.role}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{experience.company}</p>
                <ul className="mt-4 space-y-3">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      <Zap className="mt-1 shrink-0 text-cyanline" size={15} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationCoding() {
  return (
    <section className="section-pad bg-slate-50 dark:bg-white/[0.025]">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div {...fadeUp} className="glass rounded-lg p-6">
          <GraduationCap className="mb-4 text-electric dark:text-cyanline" size={30} />
          <p className="font-mono text-sm uppercase tracking-[0.18em] text-electric dark:text-cyanline">Education</p>
          <h2 className="mt-3 text-2xl font-bold">{education.degree}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{education.school}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Metric value={education.period} label="Academic timeline" />
            <Metric value={education.cgpa} label="Current CGPA" />
          </div>
        </motion.div>
        <motion.div {...fadeUp} className="glass rounded-lg p-6">
          <Trophy className="mb-4 text-electric dark:text-cyanline" size={30} />
          <p className="font-mono text-sm uppercase tracking-[0.18em] text-electric dark:text-cyanline">DSA Progress</p>
          <h2 className="mt-3 text-2xl font-bold">Consistent problem solving with backend fundamentals</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {codingStats.map((stat) => (
              <Metric key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "72%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="h-full rounded-full bg-gradient-to-r from-cyanline via-electric to-pink-500"
            />
          </div>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            115+ LeetCode problems solved, strong DSA and problem-solving skills, and open-source contribution through GirlScript Summer of Code.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Certificates() {
  return (
    <section id="certifications" className="section-pad">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Certifications"
          title="Credential signals across AI, cloud, Azure, and visualization"
          description="A compact view of certificates that support backend, AI integration, and analytics-oriented project work."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((certificate) => (
            <motion.div key={certificate} {...fadeUp} className="glass rounded-lg p-5 transition hover:-translate-y-2">
              <Award className="mb-4 text-electric dark:text-cyanline" />
              <h3 className="font-bold">{certificate}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HireMeCTA() {
  return (
    <section className="section-pad bg-slate-950 text-white dark:bg-black">
      <motion.div {...fadeUp} className="mx-auto max-w-5xl px-4 text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-cyanline">
          Hire Me
        </p>
        <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
          Let's Build Something Amazing Together
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
          Available for Backend Developer, Node.js Developer, MERN Developer, and Software Engineer internship opportunities where clean APIs, secure auth, and database thinking matter.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`mailto:${profile.email}?subject=Hiring%20Opportunity%20for%20Kashifa%20Shah`} className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-1">
            <BriefcaseBusiness size={18} /> Hire Me
          </a>
          <a href={profile.resumePdf} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 px-5 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10">
            <Download size={18} /> Download Resume
          </a>
          <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-cyanline/40 px-5 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-cyanline/10">
            <Mail size={18} /> Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function AskChatbot() {
  const answers: Record<string, string> = {
    projects:
      "Kashifa has built AI Recipe Generator, Women Empowerment & Self-Defense Platform, and Grocery Delivery App with REST APIs, authentication, database integration, and responsive product UIs.",
    skills:
      "Her backend stack includes Node.js, Express.js, REST APIs, JWT authentication, authorization, CRUD operations, MongoDB, PostgreSQL, MySQL, Postman, Git, and GitHub.",
    internship:
      "She completed AICTE internships with Edunet Foundation and Vodafone Idea Foundation, working on AI garbage classification, IBM Granite travel assistant work, and large dataset analysis.",
    dsa:
      "She has solved 115+ LeetCode problems and focuses on DSA, OOPs, DBMS, and problem-solving for software engineering interviews.",
    contact:
      "You can contact Kashifa at kashifa.shah24@gmail.com or via LinkedIn, GitHub, and LeetCode from the contact section."
  };
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi, I am AI Ask Kashifa. Ask about projects, skills, internships, DSA, or contact." }
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const lower = input.toLowerCase();
    const key = Object.keys(answers).find((item) => lower.includes(item));
    setMessages((current) => [
      ...current,
      { from: "user", text: input },
      { from: "bot", text: key ? answers[key] : "Kashifa is a backend-focused CSE student from Indore specializing in Node.js, Express.js, APIs, authentication, databases, DSA, and deployable full-stack projects." }
    ]);
    setInput("");
  };

  return (
    <section className="section-pad bg-slate-50 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="AI Ask Kashifa"
          title="A tiny portfolio chatbot for recruiter questions"
          description="Fast answers from the resume data, designed to make scanning Kashifa's fit more interactive."
        />
        <motion.div {...fadeUp} className="glass mx-auto max-w-3xl rounded-lg p-4">
          <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-4 dark:border-white/10">
            <Bot className="text-electric dark:text-cyanline" />
            <div>
              <h3 className="font-bold">Ask about Kashifa</h3>
              <p className="text-sm text-slate-500 dark:text-slate-300">Try: “What backend skills does she have?”</p>
            </div>
          </div>
          <div className="no-scrollbar max-h-80 space-y-3 overflow-y-auto pr-1">
            {messages.map((message, index) => (
              <div key={`${message.from}-${index}`} className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[82%] rounded-lg px-4 py-3 text-sm leading-6 ${message.from === "user" ? "bg-electric text-white" : "bg-white text-slate-700 dark:bg-white/10 dark:text-slate-200"}`}>
                  {message.text}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && send()}
              className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-electric/30 transition focus:ring-4 dark:border-white/10 dark:bg-slate-950"
              placeholder="Ask about projects, internships, skills..."
            />
            <button onClick={send} className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-slate-950 text-white dark:bg-white dark:text-slate-950" aria-label="Send message">
              <Send size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
    submittedAt: Date.now().toString()
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();

      if (result.fallback === "mailto") {
        const mailto = new URL(`mailto:${profile.email}`);
        mailto.searchParams.set("subject", `New Portfolio Contact - ${form.subject}`);
        mailto.searchParams.set(
          "body",
          `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}\n\nSent from Kashifa Shah Portfolio Website`
        );
        window.location.href = mailto.toString();
        setStatus("success");
        setFeedback("Email draft opened. Please send it from your email app.");
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "Unable to send message right now.");
      }

      setStatus("success");
      setFeedback("Message sent successfully. Kashifa will receive it by email.");
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        company: "",
        submittedAt: Date.now().toString()
      });
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to send message right now.");
    }
  };

  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[.9fr_1.1fr]">
        <motion.div {...fadeUp}>
          <p className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-electric dark:text-cyanline">Let's Work Together</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">Ready for backend internships and software engineering roles.</h2>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
            Kashifa brings backend execution, project ownership, DSA practice, and a recruiter-friendly portfolio that makes her work easy to evaluate.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {contactLinks.map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white/70 px-4 py-3 font-semibold transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/10">
                <link.icon size={18} /> {link.label}
              </a>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <MapPin size={18} /> {profile.location}
          </p>
        </motion.div>
        <motion.form {...fadeUp} onSubmit={submitContact} className="glass rounded-lg p-6">
          <h3 className="text-xl font-bold">Email Contact Form</h3>
          <div className="mt-5 grid gap-4">
            <input name="company" value={form.company} onChange={(event) => updateField("company", event.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <input name="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} minLength={2} maxLength={80} className="rounded-md border border-slate-200 bg-white px-4 py-3 outline-none ring-electric/30 transition focus:ring-4 dark:border-white/10 dark:bg-slate-950" placeholder="Your name" required />
            <input name="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} type="email" maxLength={120} className="rounded-md border border-slate-200 bg-white px-4 py-3 outline-none ring-electric/30 transition focus:ring-4 dark:border-white/10 dark:bg-slate-950" placeholder="Your email" required />
            <input name="subject" value={form.subject} onChange={(event) => updateField("subject", event.target.value)} minLength={3} maxLength={120} className="rounded-md border border-slate-200 bg-white px-4 py-3 outline-none ring-electric/30 transition focus:ring-4 dark:border-white/10 dark:bg-slate-950" placeholder="Subject" required />
            <textarea name="message" value={form.message} onChange={(event) => updateField("message", event.target.value)} minLength={10} maxLength={1500} rows={5} className="rounded-md border border-slate-200 bg-white px-4 py-3 outline-none ring-electric/30 transition focus:ring-4 dark:border-white/10 dark:bg-slate-950" placeholder="Tell Kashifa about the role or opportunity" required />
            {feedback && (
              <p className={`rounded-md px-4 py-3 text-sm ${status === "success" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-red-500/10 text-red-700 dark:text-red-300"}`}>
                {feedback}
              </p>
            )}
            <button disabled={status === "loading"} className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-5 py-3 font-semibold text-white shadow-glow transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950">
              <Mail size={18} /> {status === "loading" ? "Sending..." : "Send Email"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function PremiumFooter() {
  const [logoClicks, setLogoClicks] = useState(0);
  const [showEgg, setShowEgg] = useState(false);

  const handleLogoClick = () => {
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next >= 5) {
      setShowEgg(true);
      setLogoClicks(0);
      window.setTimeout(() => setShowEgg(false), 3200);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-[#050b14] dark:text-slate-300">
      <div className="pointer-events-none absolute inset-0 bg-grid-light bg-[size:32px_32px] opacity-40 dark:bg-grid-dark dark:opacity-25" />
      <div className="pointer-events-none absolute left-10 top-16 h-1.5 w-1.5 animate-pulseGlow rounded-full bg-cyanline" />
      <div className="pointer-events-none absolute right-24 top-32 h-1 w-1 rounded-full bg-electric" />
      <div className="pointer-events-none absolute bottom-24 left-1/3 h-1 w-1 rounded-full bg-pink-400" />

      <div className="relative mx-auto max-w-6xl px-4 py-14">
        <motion.div
          {...fadeUp}
          className="glass relative overflow-hidden rounded-lg p-[1px] shadow-glow"
        >
          <div className="animated-gradient-border absolute inset-0 bg-gradient-to-r from-cyanline via-electric to-pink-500 opacity-70" />
          <div className="relative rounded-lg bg-white/85 p-6 dark:bg-slate-950/90 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-electric dark:text-cyanline">
                  Resume CTA
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                  Interested in working together?
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
                  Explore Kashifa's backend projects, download the latest resume, or start a conversation about internship and software engineering opportunities.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href={profile.resumePdf} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-5 py-3 font-semibold text-white transition hover:-translate-y-1 hover:shadow-glow dark:bg-white dark:text-slate-950">
                  <Download size={18} /> Download Resume
                </a>
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 font-semibold text-slate-800 transition hover:-translate-y-1 hover:bg-white dark:border-white/15 dark:text-white dark:hover:bg-white/10">
                  <Mail size={18} /> Contact Me
                </a>
                <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-md border border-cyanline/40 px-5 py-3 font-semibold text-slate-800 transition hover:-translate-y-1 hover:bg-cyanline/10 dark:text-white">
                  <Layers3 size={18} /> View Projects
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white/65 py-3 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex w-max animate-marquee gap-2 px-3">
            {[...footerTech, ...footerTech].map((tech, index) => (
              <span key={`${tech}-${index}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {footerStats.map((stat) => (
            <div key={stat} className="glass rounded-lg p-4 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-glow">
              {stat}
            </div>
          ))}
        </motion.div>

        <motion.div {...fadeUp} className="mt-8 grid gap-8 rounded-lg border border-slate-200 bg-white/60 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.045] md:grid-cols-[1.25fr_.75fr_1fr]">
          <div>
            <button
              type="button"
              onClick={handleLogoClick}
              className="group inline-flex items-center gap-3 text-left"
              aria-label="Kashifa Shah footer logo"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-slate-950 font-bold text-white transition group-hover:-translate-y-1 group-hover:shadow-glow dark:bg-white dark:text-slate-950">
                KS
              </span>
              <span>
                <span className="block text-xl font-black text-slate-950 dark:text-white">Kashifa Shah</span>
                <span className="block text-sm text-slate-500 dark:text-slate-400">Backend Developer Portfolio</span>
              </span>
            </button>
            <p className="mt-4 font-semibold text-slate-900 dark:text-slate-100">
              Backend Developer | Node.js Developer | MERN Stack Developer
            </p>
            <p className="mt-3 max-w-md leading-7 text-slate-600 dark:text-slate-300">
              Building scalable backend systems, APIs, and full-stack applications that solve real-world problems.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,.8)]" />
              Available for Internships & Software Engineering Opportunities
            </div>
            {showEgg && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-md border border-cyanline/30 bg-cyanline/10 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-cyan-100"
              >
                Thanks for exploring my portfolio! 🚀
              </motion.p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-950 dark:text-white">Quick Links</h3>
            <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-1">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:translate-x-1 hover:text-electric dark:text-slate-300 dark:hover:text-cyanline">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-950 dark:text-white">Connect With Me</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {contactLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="floating-social inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-2 hover:border-cyanline hover:text-electric hover:shadow-glow dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-cyanline"
                  style={{ animationDelay: `${index * 120}ms` }}
                  title={link.label}
                  aria-label={link.label}
                >
                  <link.icon size={19} />
                </a>
              ))}
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <p className="flex items-center gap-2">
                <MapPin size={17} className="text-electric dark:text-cyanline" />
                Indore, Madhya Pradesh, India
              </p>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition hover:text-electric dark:hover:text-cyanline">
                <Mail size={17} className="text-electric dark:text-cyanline" />
                {profile.email}
              </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400 md:flex-row">
          <p>© 2026 Kashifa Shah. All Rights Reserved.</p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart size={15} className="fill-pink-500 text-pink-500" /> using React, Next.js, Tailwind CSS, and modern web technologies.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--fg)]">
      <ScrollProgress />
      <Header />
      <Hero />
      <AboutJourney />
      <Skills />
      <BackendSystems />
      <Projects />
      <Experience />
      <EducationCoding />
      <Certificates />
      <AskChatbot />
      <HireMeCTA />
      <Contact />
      <PremiumFooter />
    </main>
  );
}
