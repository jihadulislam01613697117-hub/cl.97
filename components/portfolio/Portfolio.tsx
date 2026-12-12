
"use client";


function GitHubMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.4-1.22.71-1.5-2.48-.28-5.1-1.24-5.1-5.52 0-1.22.43-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}


import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Code2,
  Mail,
  Menu,
  Phone,
  Send,
  X,
  ExternalLink,
  BriefcaseBusiness,
} from "lucide-react";



const PHONE = "01613697117";
const PHONE_LINK = "tel:+8801613697117";
const EMAIL = "jihadulislam01613697117@gmail.com";
const GITHUB = "https://github.com/jihadulislam01613697117-hub";
const WHATSAPP = "https://wa.me/8801613697117";

const navItems = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"],
  ["Projects", "projects"], ["Contact", "contact"],
];

const skills = ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "WordPress", "MySQL", "Tailwind CSS"];

export default function Portfolio() {

  const [currentYear, setCurrentYear] = useState<number | null>(null);

useEffect(() => {
  <p>© {currentYear ?? "2026"} Jihadul Islam. Built with passion.</p>
}, []);

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    closeMenu();
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#070b18] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070b18]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
          <a href="#home" aria-label="Jihadul Islam home" className="flex items-center gap-3">
            <Image src="/images/logo.webp" alt="Jihadul Islam logo" width={48} height={48} className="h-11 w-11 rounded-full object-cover ring-1 ring-amber-300/70" />
            <span className="text-lg font-extrabold tracking-wide">Jihadul<span className="text-cyan-400">.</span></span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="text-sm font-medium text-slate-300 transition hover:text-cyan-300">{label}</a>
            ))}
          </nav>

          <a href="#contact" className="hidden rounded-full border border-cyan-400/60 px-5 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950 md:inline-flex">
            Let&apos;s Talk
          </a>

          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" className="rounded-lg border border-white/15 p-2 md:hidden">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#0b1225] px-5 py-4 md:hidden">
            {navItems.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full py-3 text-left text-slate-200 hover:text-cyan-300">{label}</button>
            ))}
          </nav>
        )}
      </header>

      <section id="home" className="relative mx-auto grid min-h-screen max-w-7xl scroll-mt-24 items-center gap-12 px-5 pb-20 pt-32 md:grid-cols-[1.05fr_.95fr] md:px-8">
        <div className="absolute -left-40 top-40 h-80 w-80 rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="relative z-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" /> Available for opportunities
          </p>
          <p className="mb-3 text-lg font-semibold text-slate-300">Hello, I&apos;m</p>
          <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Jihadul<br /><span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">Islam</span>
          </h1>
          <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">Web Developer</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
            I enjoy building clean, responsive and user-friendly websites. I turn ideas into digital experiences with modern web technologies.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1">
              View My Work <ArrowRight size={18} />
            </a>
            <a href={PHONE_LINK} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200">
              <Phone size={17} /> Call Me
            </a>
          </div>
          <div className="mt-9 flex items-center gap-4">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/15 p-3 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"><GitHubMark size={20} /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email" className="rounded-full border border-white/15 p-3 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-300"><Mail size={20} /></a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:border-green-400 hover:text-green-300">WhatsApp</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[490px]">
          <div className="absolute inset-5 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/30 to-violet-600/30 blur-3xl" />
          <div className="relative rounded-[2rem] border border-cyan-300/30 bg-gradient-to-br from-blue-500/15 to-violet-500/10 p-3 shadow-2xl shadow-blue-950/60">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#101a32]">
              <Image src="/images/profile.webp" alt="Jihadul Islam - Web Developer" width={1024} height={1536} priority className="h-auto w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-cyan-300/30 bg-[#0a1328]/95 px-5 py-4 text-center shadow-xl backdrop-blur">
              <p className="text-lg font-extrabold">Jihadul Islam</p>
              <p className="text-sm font-semibold text-cyan-300">Web Developer</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-y border-white/5 bg-white/[0.025] px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[.7fr_1.3fr] md:items-center">
          <div>
            <p className="section-kicker">GET TO KNOW ME</p>
            <h2 className="section-title">About <span>Me</span></h2>
          </div>
          <div>
            <p className="text-lg leading-9 text-slate-300">
              I&apos;m Jihadul Islam, a web developer who loves learning and creating for the web. I focus on writing organized code and making websites that work smoothly across desktop, tablet and mobile devices.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="info-tile"><Code2 className="text-cyan-300" /><div><b>Web Development</b><p>Modern responsive websites</p></div></div>
              <div className="info-tile"><BriefcaseBusiness className="text-cyan-300" /><div><b>Continuous Learning</b><p>Always improving my skills</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="section-kicker">WHAT I WORK WITH</p>
          <h2 className="section-title">My <span>Skills</span></h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-400">Technologies and tools I use while learning and building web experiences.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {skills.map((skill, index) => (
              <div key={skill} className="skill-card"><span className="text-sm font-bold text-cyan-300">0{index + 1}</span><h3 className="mt-3 text-lg font-bold">{skill}</h3><p className="mt-1 text-xs text-slate-500">Web technology</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 border-y border-white/5 bg-white/[0.025] px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="section-kicker">MY RECENT WORK</p>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="project-card">
              <div className="project-art"><Code2 size={48} /><span>01 / WEB PROJECT</span></div>
              <div className="p-6"><h3 className="text-xl font-bold">Web Development Projects</h3><p className="mt-3 leading-7 text-slate-400">Explore my repositories and coding projects on GitHub.</p><a href={GITHUB} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-cyan-300 hover:text-cyan-200">View on GitHub <ExternalLink size={16} /></a></div>
            </article>
            <article className="project-card">
              <div className="project-art project-art-alt"><BriefcaseBusiness size={48} /><span>02 / PORTFOLIO</span></div>
              <div className="p-6"><h3 className="text-xl font-bold">Personal Portfolio</h3><p className="mt-3 leading-7 text-slate-400">A responsive personal website to introduce my skills and work.</p><a href="#contact" className="mt-5 inline-flex items-center gap-2 font-semibold text-cyan-300 hover:text-cyan-200">Contact me <ArrowRight size={16} /></a></div>
            </article>
          </div>
          <p className="mt-5 text-sm text-slate-500">More project details can be added when you share your project links.</p>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-5 py-24 md:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 p-7 sm:p-12">
          <div className="text-center">
            <p className="section-kicker">LET&apos;S CONNECT</p>
            <h2 className="section-title">Contact <span>Me</span></h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-400">Have a project or an opportunity in mind? Feel free to contact me.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <a href={PHONE_LINK} className="contact-card"><Phone className="text-cyan-300" /><span className="text-xs text-slate-500">PHONE</span><b>{PHONE}</b></a>
            <a href={`mailto:${EMAIL}`} className="contact-card"><Mail className="text-cyan-300" /><span className="text-xs text-slate-500">EMAIL</span><b className="break-all text-sm">{EMAIL}</b></a>
            <GitHubMark size={17} />
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-green-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-green-400"><Send size={17} /> Message on WhatsApp</a>
            <a href={`mailto:${EMAIL}?subject=Portfolio%20Inquiry`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold hover:border-cyan-300 hover:text-cyan-200"><Mail size={17} /> Send Email</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500">
        <p>© 2026 Jihadul Islam. Built with passion.</p>
        <a href={GITHUB} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 hover:text-cyan-300"><GitHubMark size={15} /> GitHub Profile</a>
      </footer>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top" title="Go to top" className="rounded-full border border-cyan-300/40 bg-[#101a32]/95 p-3 text-cyan-200 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950"><ArrowUp size={20} /></button>
        <button onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" })} aria-label="Scroll to bottom" title="Go to bottom" className="rounded-full border border-cyan-300/40 bg-[#101a32]/95 p-3 text-cyan-200 shadow-lg backdrop-blur transition hover:translate-y-1 hover:bg-cyan-400 hover:text-slate-950"><ArrowDown size={20} /></button>
      </div>
    </main>
  );
}
