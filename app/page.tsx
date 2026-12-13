"use client";

import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";

const basePath = process.env.NODE_ENV === "production" ? "/gfbs3-portfolio-demo" : "";

interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  color: "cyan" | "fuchsia" | "purple" | "yellow";
  href: string;
}

// Customize your projects here — tags automatically power the filter bar!
const PROJECTS: ProjectItem[] = [
  {
    title: "PROJECT_ONE",
    description: "Your first amazing project goes here. Describe what problem it solves and the tech you used to build it.",
    tags: ["REACT", "NEXTJS", "TAILWIND"],
    color: "cyan",
    href: "#",
  },
  {
    title: "PROJECT_TWO",
    description: "Your second project showcase. Tell visitors what makes this project special and what you learned building it.",
    tags: ["JAVASCRIPT", "API", "CSS"],
    color: "fuchsia",
    href: "#",
  },
  {
    title: "PROJECT_THREE",
    description: "Another project to highlight your skills. Share the impact or results of this work.",
    tags: ["TYPESCRIPT", "NODE", "EXPRESS"],
    color: "purple",
    href: "#",
  },
  {
    title: "PROJECT_FOUR",
    description: "Keep building and adding to your portfolio. Each project tells part of your developer story.",
    tags: ["PYTHON", "DJANGO", "POSTGRESQL"],
    color: "yellow",
    href: "#",
  },
];

export default function Home() {
  const [selectedTag, setSelectedTag] = useState<string>("ALL");

  const allTags = ["ALL", ...Array.from(new Set(PROJECTS.flatMap((project) => project.tags)))];
  const filteredProjects =
    selectedTag === "ALL"
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(selectedTag));

  return (
    <div className="min-h-screen bg-[#050510] text-cyan-50 font-mono selection:bg-fuchsia-500/30 selection:text-fuchsia-200 overflow-x-hidden">
      {/* Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
        <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-fuchsia-900/20 to-transparent opacity-30" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050510]/80 backdrop-blur-md border-b border-cyan-900/30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link 
            href="/" 
            className="text-lg font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 hover:to-cyan-400 transition-all duration-300"
          >
            GITFOLIO
          </Link>
          <div className="flex gap-6 md:gap-8 text-xs font-bold tracking-widest uppercase text-cyan-700/80">
            <Link href="#work" className="hover:text-cyan-400 hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-all">PROJECTS</Link>
            <Link href="#philosophy" className="hover:text-fuchsia-400 hover:drop-shadow-[0_0_5px_rgba(232,121,249,0.8)] transition-all">ABOUT</Link>
            <Link href="#terminal" className="hover:text-cyan-400 hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-all">TERMINAL</Link>
            <Link href="#contact" className="hover:text-yellow-400 hover:drop-shadow-[0_0_5px_rgba(250,204,21,0.8)] transition-all">CONTACT</Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">
        {/* Hero Section */}
        <section className="py-20 md:py-32 space-y-8 relative">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-bold tracking-widest uppercase animate-pulse">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)]" />
              READY TO LAUNCH
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-[1.1] drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              BUILD YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-500 animate-gradient-x">DEVELOPER PORTFOLIO</span> <br />
              IN MINUTES
            </h1>
          </div>
          <p className="text-lg md:text-xl text-cyan-100/70 max-w-2xl leading-relaxed font-light border-l-2 border-fuchsia-500/50 pl-6">
            A beginner-friendly portfolio template that showcases your projects beautifully. Fork it, customize it, deploy it—no design skills required.
          </p>
          <div className="pt-8 flex gap-6">
            <Link 
              href="#work" 
              className="group relative px-8 py-3 bg-cyan-950/30 border border-cyan-500/50 text-cyan-300 font-bold tracking-widest uppercase text-sm overflow-hidden hover:bg-cyan-900/50 transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                GET STARTED <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </Link>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="py-20 space-y-12">
          <div className="flex items-end justify-between border-b border-cyan-900/30 pb-4">
            <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
              {"// YOUR_PROJECTS"}
            </h2>
            <span className="text-xs font-mono text-cyan-700">Showcase what you&apos;ve built with style</span>
          </div>

          {/* Tech Stack Filter Bar */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
            {allTags.map((tag) => {
              const isActive = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 text-[11px] font-bold tracking-widest uppercase border transition-all cursor-pointer ${
                    isActive
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.35)]"
                      : "bg-[#0a0a1a] border-cyan-900/40 text-cyan-700 hover:border-fuchsia-500/50 hover:text-fuchsia-300"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tags={project.tags}
                color={project.color}
                href={project.href}
              />
            ))}
          </div>
        </section>

        {/* Philosophy / Approach */}
        <section id="philosophy" className="py-20 grid md:grid-cols-12 gap-12 border-t border-cyan-900/30">
          <div className="md:col-span-4 space-y-8">
            <h2 className="text-2xl font-bold tracking-widest text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
              {"// ABOUT_ME"}
            </h2>
            
            {/* Profile Image - Replace src with your image in /public */}
            <div className="relative w-full aspect-[4/5] border border-cyan-500/30 rounded-sm overflow-hidden bg-cyan-950/30 group">
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(5,5,16,0.8)_100%)] z-10" />
              {/* Scanline effect */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:100%_4px] z-20 pointer-events-none" />
              
              <Image 
                src={`${basePath}/me.png`}
                alt="Profile"
                fill
                className="object-cover z-0 opacity-60 group-hover:opacity-100 transition-all duration-500 grayscale group-hover:grayscale-0"
              />
            </div>
          </div>
          <div className="md:col-span-8 space-y-8 text-cyan-100/80 leading-relaxed font-light">
            <p>
              Every developer has a unique journey. Share yours here—whether you&apos;re self-taught, a bootcamp grad, or transitioning careers. <strong className="text-fuchsia-400 font-bold">Your story matters.</strong> Talk about what drives you to code and the impact you want to make.
            </p>
            <div className="p-6 bg-cyan-950/20 border border-cyan-500/20 rounded-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-cyan-500" />
              <div className="grid grid-cols-2 gap-8 font-mono text-sm">
                <div>
                  <h3 className="text-cyan-400 mb-4 tracking-widest uppercase text-xs border-b border-cyan-800 pb-2">STACK_TRACE</h3>
                  <ul className="space-y-2 text-cyan-200/70">
                    <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> JavaScript / Python / TypeScript</li>
                    <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> React / Next.js / Node.js</li>
                    <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> Git / GitHub / VS Code</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-cyan-400 mb-4 tracking-widest uppercase text-xs border-b border-cyan-800 pb-2">PROTOCOLS</h3>
                  <ul className="space-y-2 text-cyan-200/70">
                    <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> Always learning</li>
                    <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> Ship &gt; Perfect</li>
                    <li className="flex items-center gap-2"><span className="text-fuchsia-500">›</span> Open source contributor</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Retro Terminal */}
        <section id="terminal" className="py-20 space-y-8 border-t border-cyan-900/30">
          <div className="flex items-end justify-between border-b border-cyan-900/30 pb-4">
            <h2 className="text-2xl font-bold tracking-widest text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]">
              {"// TERMINAL_CLI"}
            </h2>
            <span className="text-xs font-mono text-cyan-700">Interactive cyber-shell — type &quot;help&quot;</span>
          </div>

          <CyberTerminal projects={PROJECTS} />
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 border-t border-cyan-900/30">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
              READY TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">LAUNCH?</span>
            </h2>
            <p className="text-cyan-200/60 text-lg">
              Fork this template on GitHub and make it yours. Update the content, add your projects, and deploy to GitHub Pages in under 30 minutes.
            </p>
            <div className="flex flex-col items-center gap-6">
              <a 
                href="https://github.com/ladykerr/gfbs3-portfolio-demo" 
                className="px-10 py-4 bg-fuchsia-600 text-white font-bold tracking-widest uppercase text-sm hover:bg-fuchsia-500 transition-all hover:shadow-[0_0_30px_rgba(232,121,249,0.6)] hover:scale-105 duration-300 clip-path-polygon"
              >
                FORK ON GITHUB
              </a>
              <div className="flex items-center gap-8 pt-4">
                <SocialLink href="https://github.com" label="GITHUB" />
                <SocialLink href="https://linkedin.com" label="LINKEDIN" />
                <SocialLink href="https://twitter.com" label="TWITTER" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-xs font-mono text-cyan-900/50 border-t border-cyan-900/20">
        <p>Made with ❤️ by <a href="https://gh.io/gfb" target="_blank" rel="noopener noreferrer" className="text-cyan-700 hover:text-cyan-400 hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-all">GitHub for Beginners</a> and <a href="https://gh.io/gfb-copilot" target="_blank" rel="noopener noreferrer" className="text-cyan-700 hover:text-cyan-400 hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-all">GitHub Copilot</a></p>
      </footer>
    </div>
  );
}

function ProjectCard({ title, description, tags, color, href }: { title: string, description: string, tags: string[], color: "cyan" | "fuchsia" | "purple" | "yellow", href: string }) {
  // Valid color options for the card styling
  const validColors = ["cyan", "fuchsia", "purple", "yellow"] as const;
  
  // Runtime validation: default to "cyan" if an invalid color is provided
  const safeColor = validColors.includes(color) ? color : "cyan";

  const colorClasses = {
    cyan: "group-hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]",
    fuchsia: "group-hover:border-fuchsia-500/50 group-hover:shadow-[0_0_20px_rgba(232,121,249,0.2)]",
    purple: "group-hover:border-purple-500/50 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
    yellow: "group-hover:border-yellow-500/50 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]",
  };

  const textColors = {
    cyan: "group-hover:text-cyan-400",
    fuchsia: "group-hover:text-fuchsia-400",
    purple: "group-hover:text-purple-400",
    yellow: "group-hover:text-yellow-400",
  };

  return (
    <Link href={href} className={`group block space-y-4 p-6 bg-[#0a0a1a] border border-cyan-900/30 transition-all duration-300 ${colorClasses[safeColor]}`}>
      <div className="flex justify-between items-start">
        <h3 className={`text-xl font-bold text-white tracking-wider transition-colors ${textColors[safeColor]}`}>
          {title}
        </h3>
        <ArrowUpRightIcon className={`w-5 h-5 text-cyan-700 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 ${textColors[safeColor]}`} />
      </div>
      <p className="text-sm text-cyan-100/60 leading-relaxed font-light border-l border-cyan-900/50 pl-4">
        {description}
      </p>
      <div className="flex gap-2 pt-2">
        {tags.map(tag => (
          <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-cyan-700 bg-cyan-950/30 px-2 py-1 border border-cyan-900/30 group-hover:border-cyan-500/30 group-hover:text-cyan-300 transition-colors">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

function SocialLink({ href, label }: { href: string, label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-xs font-bold tracking-widest text-cyan-700 hover:text-cyan-400 hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-all"
    >
      {label}
    </a>
  );
}

// Simple Icons
function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

interface TerminalLine {
  id: number;
  type: "input" | "output" | "accent" | "error";
  text: string;
}

const QUICK_COMMANDS = ["help", "whoami", "projects", "skills", "contact", "secret", "clear"] as const;

/**
 * Interactive 1985-style cyberpunk terminal widget for exploring portfolio info.
 */
function CyberTerminal({ projects }: { projects: ProjectItem[] }) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { id: 1, type: "accent", text: "GITFOLIO OS v1.985 — NEURAL SHELL INITIALIZED" },
    { id: 2, type: "output", text: 'Type "help" or click a quick command below to explore.' },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(3);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((item) => ({ ...item, id: nextId.current++ })),
    ]);
  };

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    const response: Omit<TerminalLine, "id">[] = [
      { type: "input", text: `guest@gitfolio:~$ ${trimmed}` },
    ];

    switch (cmd) {
      case "help":
        response.push(
          { type: "accent", text: "AVAILABLE COMMANDS:" },
          { type: "output", text: "  whoami    - Developer profile & mission" },
          { type: "output", text: "  projects  - List featured portfolio projects" },
          { type: "output", text: "  skills    - Display core tech stack" },
          { type: "output", text: "  contact   - Show social & GitHub links" },
          { type: "output", text: "  secret    - Unlock retro 1985 transmission" },
          { type: "output", text: "  clear     - Clear terminal screen" }
        );
        break;
      case "whoami":
        response.push(
          { type: "accent", text: "USER: DEVELOPER_01 // STATUS: READY TO LAUNCH" },
          { type: "output", text: "Building cool software, learning every day, and shipping open source." }
        );
        break;
      case "projects":
        response.push({ type: "accent", text: `FEATURED PROJECTS (${projects.length}):` });
        projects.forEach((project) => {
          response.push({
            type: "output",
            text: `  > ${project.title} [${project.tags.join(", ")}]`,
          });
        });
        break;
      case "skills":
        response.push(
          { type: "accent", text: "STACK_TRACE:" },
          { type: "output", text: "  Languages : JavaScript, TypeScript, Python" },
          { type: "output", text: "  Frontend  : React, Next.js, Tailwind CSS" },
          { type: "output", text: "  Backend   : Node.js, Express, Django, PostgreSQL" },
          { type: "output", text: "  Tools     : Git, GitHub, VS Code" }
        );
        break;
      case "contact":
        response.push(
          { type: "accent", text: "COMM_CHANNELS:" },
          { type: "output", text: "  GitHub   : https://github.com" },
          { type: "output", text: "  LinkedIn : https://linkedin.com" },
          { type: "output", text: "  Twitter  : https://twitter.com" }
        );
        break;
      case "secret":
        response.push(
          { type: "accent", text: ">>> TRANSMISSION INTERCEPTED [1985.12.13] <<<" },
          { type: "output", text: "  \"Ship > Perfect. Stay curious, fork boldly, and keep building.\"" }
        );
        break;
      default:
        response.push({
          type: "error",
          text: `Command not found: "${trimmed}". Type "help" for available commands.`,
        });
    }

    appendLines(response);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  return (
    <div className="bg-[#0a0a1a] border border-cyan-500/30 rounded-sm overflow-hidden shadow-[0_0_25px_rgba(34,211,238,0.12)]">
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-cyan-950/40 border-b border-cyan-900/50">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/80" />
          <span className="ml-2 text-[11px] font-bold tracking-widest text-cyan-400 uppercase">
            guest@gitfolio:~/portfolio
          </span>
        </div>
        <span className="text-[10px] tracking-widest text-cyan-700 uppercase">CRT-85</span>
      </div>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap gap-2 px-4 py-2.5 bg-[#070714] border-b border-cyan-900/30">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase border border-cyan-900/50 bg-cyan-950/20 text-cyan-400 hover:border-fuchsia-500/60 hover:text-fuchsia-300 hover:shadow-[0_0_10px_rgba(232,121,249,0.25)] transition-all cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Output Area */}
      <div
        ref={outputRef}
        className="h-64 overflow-y-auto p-4 space-y-1.5 text-xs md:text-sm font-mono leading-relaxed"
      >
        {lines.map((line) => {
          const lineClass =
            line.type === "input"
              ? "text-fuchsia-400 font-bold"
              : line.type === "accent"
              ? "text-yellow-400"
              : line.type === "error"
              ? "text-fuchsia-300"
              : "text-cyan-100/80";

          return (
            <div key={line.id} className={`${lineClass} whitespace-pre-wrap break-words`}>
              {line.text}
            </div>
          );
        })}
      </div>

      {/* Command Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-3 bg-[#050510] border-t border-cyan-900/40"
      >
        <span className="text-xs md:text-sm font-bold text-fuchsia-400 shrink-0">
          guest@gitfolio:~$
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command (e.g. help)..."
          aria-label="Terminal command input"
          className="w-full bg-transparent text-xs md:text-sm text-cyan-200 placeholder:text-cyan-800 focus:outline-none"
        />
      </form>
    </div>
  );
}
