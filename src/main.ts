import './style.css'
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  INTERESTS,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_BARS,
  SKILL_GROUPS,
  SOFT_SKILLS,
  type ProjectItem,
} from './data/portfolio'
import { getProjectArtwork, getSkillIcon, icons } from './utils/icons'

const currentYear = new Date().getFullYear()

function renderNavLinks(isMobile = false): string {
  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ]
  return links
    .map((l) =>
      isMobile
        ? `<a href="${l.href}" class="m-link flex items-center justify-between py-2.5 text-slate-200 hover:text-sky-400 font-medium text-base no-underline border-b border-slate-800/70 transition-colors"><span>${l.label}</span>${icons.arrowRight}</a>`
        : `<a href="${l.href}" class="nav-link">${l.label}</a>`
    )
    .join('')
}

function renderSkillBars(filter: string = 'all'): string {
  const filtered =
    filter === 'all' ? SKILL_BARS : SKILL_BARS.filter((s) => s.category === filter)
  return filtered
    .map(
      (s) => `
      <div class="glass p-4 rounded-xl">
        <div class="flex items-center justify-between text-sm mb-2.5">
          <div class="flex items-center gap-2">
            <span class="font-medium text-slate-100">${s.name}</span>
            <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20">${s.tag}</span>
          </div>
          <span class="font-mono text-xs text-slate-400">${s.level}%</span>
        </div>
        <div class="skill-bar-track">
          <div class="skill-bar-fill" style="--w: ${s.level}%"></div>
        </div>
      </div>`
    )
    .join('')
}

function renderProjects(filter: string = 'all'): string {
  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)
  return filtered
    .map(
      (p) => `
      <article class="glass card-lift overflow-hidden flex flex-col justify-between group" data-project-id="${p.id}">
        <div>
          <div class="relative h-44 bg-gradient-to-br ${p.accentGradient} border-b border-slate-800/80 flex items-center justify-center overflow-hidden px-6">
            <div class="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div class="relative z-10 w-20 h-20 rounded-2xl bg-slate-900/80 border border-slate-700/70 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              ${getProjectArtwork(p.iconType)}
            </div>
            <span class="absolute top-3.5 left-3.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-950/80 text-sky-300 border border-slate-700/70">
              ${p.categoryLabel}
            </span>
            <span class="absolute top-3.5 right-3.5 text-[11px] font-mono text-slate-400 bg-slate-950/70 px-2 py-0.5 rounded-md border border-slate-800">
              ${p.period}
            </span>
          </div>
          <div class="p-6">
            <h3 class="font-display font-bold text-lg text-slate-100 mb-1.5 group-hover:text-sky-300 transition-colors">
              ${p.title}
            </h3>
            <p class="text-xs font-medium text-sky-400/90 mb-3">${p.tagline}</p>
            <p class="text-slate-400 text-sm leading-relaxed mb-5">${p.summary}</p>
            <div class="flex flex-wrap gap-1.5 mb-5">
              ${p.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="px-6 pb-6 pt-3 border-t border-slate-800/70 flex items-center justify-between gap-3">
          <button
            type="button"
            class="project-detail-btn inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 bg-transparent border-0 cursor-pointer p-0 transition-colors"
            data-project="${p.id}"
          >
            ${icons.layers}
            <span>Architecture & Details</span>
          </button>
          <a
            href="${p.githubUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 no-underline transition-colors"
          >
            ${icons.github}
            <span>GitHub</span>
            ${icons.arrowUpRight}
          </a>
        </div>
      </article>`
    )
    .join('')
}

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
<div id="scroll-progress" class="scroll-progress" aria-hidden="true"></div>
<div class="ambient-bg" aria-hidden="true"></div>
<div class="bg-grid" aria-hidden="true"></div>
<canvas id="particles" aria-hidden="true"></canvas>

<div class="content-layer">
  <!-- ===== NAVBAR ===== -->
  <header class="navbar" id="navbar">
    <nav class="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-3.5" aria-label="Primary Navigation">
      <a href="#hero" class="flex items-center gap-2.5 text-slate-100 font-display font-bold text-lg tracking-tight no-underline">
        <span class="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-950 font-extrabold text-sm flex items-center justify-center shadow-md shadow-sky-500/20">PA</span>
        <span>Pavithra<span class="text-sky-400">.</span></span>
      </a>

      <div class="hidden md:flex items-center gap-7">
        ${renderNavLinks(false)}
      </div>

      <div class="hidden md:flex items-center gap-2.5">
        <a
          href="${PROFILE.githubUrl}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          title="GitHub"
          class="w-9 h-9 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-400/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
        >
          ${icons.github}
        </a>
        <a
          href="${PROFILE.linkedinUrl}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          title="LinkedIn"
          class="w-9 h-9 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-sky-400/50 text-slate-300 hover:text-sky-400 flex items-center justify-center transition-colors"
        >
          ${icons.linkedin}
        </a>
        <a href="#contact" class="btn btn-primary !py-2 !px-4 !text-xs">Hire Me</a>
      </div>

      <button
        id="menu-btn"
        type="button"
        class="md:hidden w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 flex items-center justify-center cursor-pointer"
        aria-label="Open navigation menu"
        aria-expanded="false"
        aria-controls="m-panel"
      >
        ${icons.menu}
      </button>
    </nav>
  </header>

  <!-- Mobile Navigation Drawer -->
  <div id="m-overlay" class="mobile-overlay" aria-hidden="true"></div>
  <aside id="m-panel" class="mobile-panel flex flex-col justify-between" aria-label="Mobile Navigation">
    <div>
      <div class="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <span class="font-display font-bold text-lg text-slate-100">Pavithra<span class="text-sky-400">.</span></span>
        <button id="m-close" type="button" class="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 flex items-center justify-center cursor-pointer" aria-label="Close navigation menu">
          ${icons.close}
        </button>
      </div>
      <div class="flex flex-col gap-1">
        ${renderNavLinks(true)}
      </div>
    </div>
    <div class="pt-6 border-t border-slate-800 space-y-3">
      <div class="flex gap-2.5">
        <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline flex-1 !py-2.5 !text-xs">
          ${icons.github} <span>GitHub</span>
        </a>
        <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline flex-1 !py-2.5 !text-xs">
          ${icons.linkedin} <span>LinkedIn</span>
        </a>
      </div>
      <a href="#contact" class="m-link btn btn-primary w-full !py-2.5 !text-xs">Get In Touch</a>
    </div>
  </aside>

  <!-- ===== HERO / HOME ===== -->
  <section id="hero" class="min-h-screen flex items-center px-5 sm:px-8 pt-28 pb-16">
    <div class="max-w-6xl mx-auto w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <!-- Left Intro -->
        <div class="lg:col-span-7 order-2 lg:order-1">
          <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-medium mb-6">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            Open to Software Engineer &amp; Web Developer Roles
          </div>

          <h1 class="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] mb-4">
            Hi, I'm <span class="gradient-text">${PROFILE.name}</span>
          </h1>

          <div class="text-lg sm:text-xl font-medium text-sky-300 mb-5 min-h-[2rem] font-mono">
            <span id="typing-text" class="typing-cursor"></span>
          </div>

          <p class="text-slate-300 text-base sm:text-[1.05rem] leading-relaxed max-w-2xl mb-8">
            ${PROFILE.summary}
          </p>

          <div class="flex flex-wrap items-center gap-3 mb-10">
            <a href="#projects" class="btn btn-primary">
              <span>Explore Projects</span>
              ${icons.arrowRight}
            </a>
            <a href="#contact" class="btn btn-outline">
              ${icons.mail}
              <span>Contact Me</span>
            </a>
            <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
              ${icons.github}
              <span>GitHub</span>
            </a>
            <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
              ${icons.linkedin}
              <span>LinkedIn</span>
            </a>
          </div>

          <!-- Stats Row -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            ${PROFILE.stats
              .map(
                (st) => `
              <div class="glass p-4 rounded-2xl">
                <div class="font-display text-2xl sm:text-3xl font-bold text-sky-400 tabular-nums">
                  <span class="stat-counter" data-target="${st.value}" data-decimals="${st.decimals}">0</span>${st.suffix}
                </div>
                <div class="text-xs text-slate-400 mt-1 font-medium">${st.label}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <!-- Right Visual Card + Headshot -->
        <div class="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div class="glass p-6 sm:p-7 w-full max-w-sm rounded-3xl">
            <div class="flex flex-col items-center text-center">
              <div class="avatar-ring mb-5">
                <img
                  src="${PROFILE.avatarUrl}"
                  alt="Portrait of ${PROFILE.name}"
                  class="w-40 h-40 sm:w-44 sm:h-44 rounded-full object-cover object-top bg-slate-900 block"
                  onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
                />
                <div class="hidden w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-slate-900 items-center justify-center font-display text-4xl font-bold text-sky-400">
                  ${PROFILE.initials}
                </div>
              </div>

              <div class="font-display font-bold text-lg text-slate-100">${PROFILE.name}</div>
              <div class="text-xs font-medium text-sky-400 mt-0.5">Software Engineer · Web Developer</div>
              <div class="text-xs text-slate-400 flex items-center gap-1.5 mt-1.5 mb-5">
                ${icons.mapPin}
                <span>${PROFILE.location}</span>
              </div>
            </div>

            <!-- Developer Snapshot -->
            <div class="rounded-2xl bg-slate-950/80 border border-slate-800/90 p-4 font-mono text-xs space-y-2 text-left">
              <div class="flex items-center gap-1.5 pb-2 border-b border-slate-800/80">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-400/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                <span class="ml-2 text-slate-500 text-[11px]">developer.profile.ts</span>
              </div>
              <div><span class="text-indigo-400">const</span> <span class="text-sky-300">roles</span> = [<span class="text-emerald-300">'Software Engineer'</span>, <span class="text-emerald-300">'Web Developer'</span>];</div>
              <div><span class="text-indigo-400">const</span> <span class="text-sky-300">stack</span> = [<span class="text-emerald-300">'MERN'</span>, <span class="text-emerald-300">'MySQL'</span>, <span class="text-emerald-300">'AI/LLM'</span>];</div>
              <div><span class="text-indigo-400">const</span> <span class="text-sky-300">degree</span> = <span class="text-amber-300">'B.Tech CSE (8.83)'</span>;</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== ABOUT ME ===== -->
  <section id="about" class="py-24 px-5 sm:px-8">
    <div class="max-w-6xl mx-auto">
      <div class="reveal mb-12">
        <div class="section-label">01 // About Me</div>
        <h2 class="section-title">Engineering reliable products from database to UI</h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7 glass p-7 sm:p-8 reveal">
          <h3 class="font-display font-bold text-xl text-slate-100 mb-4">Who I Am</h3>
          <p class="text-slate-300 leading-relaxed mb-4">
            I am a final-year B.Tech Computer Science Engineering student at
            <strong class="text-white">Srinivas University Institute of Engineering &amp; Technology, Mangalore</strong>
            with a <strong class="text-sky-300">CGPA of 8.83</strong> through my 6th semester.
          </p>
          <p class="text-slate-400 leading-relaxed mb-6">
            ${PROFILE.aboutExtended}
          </p>
          <div class="flex flex-wrap gap-2.5 pt-2 border-t border-slate-800/80">
            <span class="tag">${icons.mapPin} ${PROFILE.location}</span>
            <span class="tag">${icons.graduation} B.Tech CSE (2023–2027)</span>
            <span class="tag">${icons.mail} ${PROFILE.email}</span>
          </div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <div class="glass p-6 reveal">
            <div class="text-xs font-mono uppercase tracking-wider text-sky-400 mb-3">Soft Skills</div>
            <div class="flex flex-wrap gap-2">
              ${SOFT_SKILLS.map((skill) => `<span class="tag">${skill}</span>`).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="glass p-5 reveal">
              <div class="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2.5">Languages</div>
              <ul class="space-y-1.5 text-sm text-slate-300 list-none">
                ${LANGUAGES.map((lang) => `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-sky-400"></span>${lang}</li>`).join('')}
              </ul>
            </div>

            <div class="glass p-5 reveal">
              <div class="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2.5">Beyond Code</div>
              <ul class="space-y-1.5 text-sm text-slate-300 list-none">
                ${INTERESTS.map((item) => `<li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>${item}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== SKILLS ===== -->
  <section id="skills" class="py-24 px-5 sm:px-8 bg-slate-950/40 border-y border-slate-900">
    <div class="max-w-6xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 reveal">
        <div>
          <div class="section-label">02 // Technical Skills</div>
          <h2 class="section-title">Technologies &amp; Engineering Stack</h2>
        </div>
        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter core skills">
          <button type="button" class="filter-tab skill-filter active" data-skill-filter="all">All</button>
          <button type="button" class="filter-tab skill-filter" data-skill-filter="frontend">Frontend</button>
          <button type="button" class="filter-tab skill-filter" data-skill-filter="backend">Backend &amp; APIs</button>
          <button type="button" class="filter-tab skill-filter" data-skill-filter="database">Databases</button>
          <button type="button" class="filter-tab skill-filter" data-skill-filter="ai-tools">AI &amp; Tools</button>
        </div>
      </div>

      <!-- Proficiency Bars -->
      <div id="skill-bars-grid" class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 reveal">
        ${renderSkillBars('all')}
      </div>

      <!-- Categorized Tech Matrix -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${SKILL_GROUPS.map(
          (group) => `
          <div class="glass card-lift p-6 reveal">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/25 text-sky-400 flex items-center justify-center">
                ${getSkillIcon(group.icon)}
              </div>
              <div>
                <h3 class="font-display font-bold text-base text-slate-100">${group.title}</h3>
                <p class="text-xs text-slate-400">${group.subtitle}</p>
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${group.items.map((item) => `<span class="tag">${item}</span>`).join('')}
            </div>
          </div>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- ===== EXPERIENCE ===== -->
  <section id="experience" class="py-24 px-5 sm:px-8">
    <div class="max-w-6xl mx-auto">
      <div class="reveal mb-12">
        <div class="section-label">03 // Experience</div>
        <h2 class="section-title">Industry Internships</h2>
        <p class="text-slate-400 mt-2 max-w-xl">Hands-on full stack and web development experience delivering production-ready modules in Agile teams.</p>
      </div>

      <div class="space-y-6 max-w-4xl">
        ${EXPERIENCES.map(
          (exp) => `
          <div class="flex gap-4 sm:gap-6 reveal">
            <div class="hidden sm:flex flex-col items-center pt-2">
              <div class="timeline-dot ${
                exp.accent === 'emerald'
                  ? 'bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.65)]'
                  : 'bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.65)]'
              }"></div>
              <div class="timeline-bar flex-1"></div>
            </div>

            <div class="glass card-lift p-6 sm:p-7 flex-1">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    exp.accent === 'emerald'
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  }">${exp.badge}</span>
                  <span class="text-xs font-mono text-slate-400">${exp.period}</span>
                </div>
                <span class="text-xs text-slate-400 flex items-center gap-1">${icons.mapPin} ${exp.location}</span>
              </div>

              <h3 class="font-display font-bold text-xl text-slate-100">${exp.role}</h3>
              <p class="text-sm font-medium text-sky-400 mb-4">${exp.company}</p>

              <ul class="space-y-2 text-sm text-slate-300 mb-5 list-none">
                ${exp.highlights
                  .map(
                    (bullet) => `
                  <li class="flex items-start gap-2.5">
                    <span class="text-sky-400 mt-1 shrink-0">▹</span>
                    <span>${bullet}</span>
                  </li>`
                  )
                  .join('')}
              </ul>

              <div class="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/70">
                ${exp.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}
              </div>
            </div>
          </div>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- ===== PROJECTS ===== -->
  <section id="projects" class="py-24 px-5 sm:px-8 bg-slate-950/40 border-y border-slate-900">
    <div class="max-w-6xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
        <div>
          <div class="section-label">04 // Featured Projects</div>
          <h2 class="section-title">Things I've Built</h2>
          <p class="text-slate-400 mt-2 max-w-xl">Full-stack MERN, SQL database systems, AI integrations, and responsive React storefronts.</p>
        </div>

        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          <button type="button" class="filter-tab project-filter active" data-project-filter="all">All Projects</button>
          <button type="button" class="filter-tab project-filter" data-project-filter="ai">AI &amp; MERN</button>
          <button type="button" class="filter-tab project-filter" data-project-filter="fullstack">Full Stack &amp; SQL</button>
          <button type="button" class="filter-tab project-filter" data-project-filter="frontend">Frontend</button>
        </div>
      </div>

      <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
        ${renderProjects('all')}
      </div>
    </div>
  </section>

  <!-- ===== EDUCATION & CERTIFICATIONS ===== -->
  <section id="education" class="py-24 px-5 sm:px-8">
    <div class="max-w-6xl mx-auto">
      <div class="reveal mb-12">
        <div class="section-label">05 // Education &amp; Credentials</div>
        <h2 class="section-title">Academic Background &amp; Certifications</h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Education Column -->
        <div class="lg:col-span-7 space-y-4">
          ${EDUCATION.map(
            (edu, idx) => `
            <div class="glass card-lift p-6 reveal">
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div class="flex items-start gap-3.5">
                  <div class="w-10 h-10 rounded-xl ${
                    idx === 0
                      ? 'bg-sky-500/15 text-sky-400 border-sky-500/30'
                      : 'bg-slate-800/90 text-slate-300 border-slate-700'
                  } border flex items-center justify-center shrink-0 mt-0.5">
                    ${icons.graduation}
                  </div>
                  <div>
                    <div class="text-xs font-mono text-sky-400 mb-1">${edu.period} · ${edu.location}</div>
                    <h3 class="font-display font-bold text-lg text-slate-100">${edu.degree}</h3>
                    <p class="text-sm text-slate-300 mt-0.5">${edu.institution}</p>
                    <p class="text-xs text-slate-400 mt-2 leading-relaxed">${edu.details}</p>
                  </div>
                </div>
                <div class="sm:text-right shrink-0 bg-slate-900/80 border border-slate-800 rounded-xl px-4 py-2.5">
                  <div class="font-display font-bold text-xl text-sky-400">${edu.scoreValue}</div>
                  <div class="text-[11px] text-slate-400">${edu.scoreLabel}</div>
                </div>
              </div>
            </div>`
          ).join('')}
        </div>

        <!-- Certifications Column -->
        <div class="lg:col-span-5 glass p-6 sm:p-7 reveal">
          <div class="flex items-center gap-2.5 mb-5">
            <span class="text-sky-400">${icons.award}</span>
            <h3 class="font-display font-bold text-lg text-slate-100">Certifications</h3>
          </div>
          <div class="space-y-3">
            ${CERTIFICATIONS.map(
              (cert) => `
              <div class="p-3.5 rounded-xl bg-slate-900/75 border border-slate-800/90 hover:border-sky-500/35 transition-colors">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <div class="font-semibold text-sm text-slate-100 leading-snug">${cert.title}</div>
                    <div class="text-xs text-slate-400 mt-1">${cert.issuer}</div>
                  </div>
                  <span class="text-[11px] font-mono px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-300 border border-sky-500/20 shrink-0">${cert.date}</span>
                </div>
              </div>`
            ).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== CONTACT ===== -->
  <section id="contact" class="py-24 px-5 sm:px-8 bg-slate-950/40 border-t border-slate-900">
    <div class="max-w-5xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-14 reveal">
        <div class="section-label justify-center">06 // Contact</div>
        <h2 class="section-title mb-3">Let's Connect &amp; Build Together</h2>
        <p class="text-slate-400">
          Open to Software Engineer, Web Developer, Full Stack MERN Developer, and graduate engineering opportunities.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
        <!-- Contact Methods -->
        <div class="md:col-span-5 space-y-3.5 reveal">
          <div class="glass p-4 rounded-2xl flex items-center justify-between gap-3">
            <a href="mailto:${PROFILE.email}" class="flex items-center gap-3.5 no-underline text-slate-100 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center shrink-0">
                ${icons.mail}
              </div>
              <div class="min-w-0">
                <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">Email</div>
                <div class="text-sm font-medium truncate">${PROFILE.email}</div>
              </div>
            </a>
            <button type="button" class="copy-btn w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-400/50 text-slate-300 hover:text-sky-300 flex items-center justify-center shrink-0 cursor-pointer transition-colors" data-copy="${PROFILE.email}" aria-label="Copy email address" title="Copy email">
              ${icons.copy}
            </button>
          </div>

          <div class="glass p-4 rounded-2xl flex items-center justify-between gap-3">
            <a href="tel:${PROFILE.phoneRaw}" class="flex items-center gap-3.5 no-underline text-slate-100 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                ${icons.phone}
              </div>
              <div class="min-w-0">
                <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">Phone</div>
                <div class="text-sm font-medium">${PROFILE.phone}</div>
              </div>
            </a>
            <button type="button" class="copy-btn w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-400/50 text-slate-300 hover:text-emerald-300 flex items-center justify-center shrink-0 cursor-pointer transition-colors" data-copy="${PROFILE.phone}" aria-label="Copy phone number" title="Copy phone">
              ${icons.copy}
            </button>
          </div>

          <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="glass p-4 rounded-2xl flex items-center justify-between gap-3 no-underline text-slate-100 group">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 flex items-center justify-center shrink-0">
                ${icons.github}
              </div>
              <div class="min-w-0">
                <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">GitHub</div>
                <div class="text-sm font-medium truncate group-hover:text-sky-300 transition-colors">${PROFILE.githubHandle}</div>
              </div>
            </div>
            <span class="text-slate-400 group-hover:text-sky-300">${icons.arrowUpRight}</span>
          </a>

          <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="glass p-4 rounded-2xl flex items-center justify-between gap-3 no-underline text-slate-100 group">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 flex items-center justify-center shrink-0">
                ${icons.linkedin}
              </div>
              <div class="min-w-0">
                <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">LinkedIn</div>
                <div class="text-sm font-medium truncate group-hover:text-sky-300 transition-colors">pavithra-acharya</div>
              </div>
            </div>
            <span class="text-slate-400 group-hover:text-sky-300">${icons.arrowUpRight}</span>
          </a>
        </div>

        <!-- Contact Form -->
        <div class="md:col-span-7 glass p-6 sm:p-7 reveal">
          <h3 class="font-display font-bold text-lg text-slate-100 mb-1">Send a Direct Message</h3>
          <p class="text-xs text-slate-400 mb-5">Fill out the form below to open your email client or copy the message directly.</p>
          <form id="contact-form" class="space-y-4" novalidate>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block text-xs font-medium text-slate-300 mb-1.5">Your Name</label>
                <input id="contact-name" type="text" name="name" placeholder="e.g. Ananya Rao" required class="form-input" />
              </div>
              <div>
                <label for="contact-email" class="block text-xs font-medium text-slate-300 mb-1.5">Your Email</label>
                <input id="contact-email" type="email" name="email" placeholder="you@company.com" required class="form-input" />
              </div>
            </div>
            <div>
              <label for="contact-subject" class="block text-xs font-medium text-slate-300 mb-1.5">Subject</label>
              <input id="contact-subject" type="text" name="subject" placeholder="Full Stack Developer Opportunity / Project Inquiry" class="form-input" />
            </div>
            <div>
              <label for="contact-message" class="block text-xs font-medium text-slate-300 mb-1.5">Message</label>
              <textarea id="contact-message" name="message" rows="4" placeholder="Hi Pavithra, I'd love to connect regarding..." required class="form-input resize-y"></textarea>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 pt-1">
              <button type="submit" class="btn btn-primary flex-1">
                ${icons.send}
                <span>Send via Email</span>
              </button>
              <button type="button" id="copy-msg-btn" class="btn btn-outline">
                ${icons.copy}
                <span>Copy Message</span>
              </button>
            </div>
          </form>
          <div id="form-feedback" class="text-sm mt-3 hidden" role="status" aria-live="polite"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== FOOTER ===== -->
  <footer class="py-8 px-5 sm:px-8 border-t border-slate-900 bg-bg">
    <div class="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
      <div class="flex items-center gap-3">
        <a href="#hero" class="text-slate-100 font-display font-bold text-sm no-underline">Pavithra Acharya<span class="text-sky-400">.</span></a>
        <span class="text-slate-600">·</span>
        <span class="text-xs text-slate-400">${PROFILE.location}</span>
      </div>
      <div class="flex items-center gap-5 text-xs text-slate-400">
        <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-sky-300 no-underline text-slate-400 transition-colors">GitHub</a>
        <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-sky-300 no-underline text-slate-400 transition-colors">LinkedIn</a>
        <span>© ${currentYear} Pavithra Acharya</span>
      </div>
    </div>
  </footer>
</div>

<!-- Project Details Modal -->
<div id="project-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <div class="modal-dialog p-6 sm:p-7">
    <div class="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
      <div>
        <span id="modal-category" class="inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 mb-2"></span>
        <h3 id="modal-title" class="font-display font-bold text-2xl text-slate-100"></h3>
        <p id="modal-tagline" class="text-sm text-sky-400 mt-0.5"></p>
      </div>
      <button id="modal-close" type="button" class="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-600 text-slate-300 flex items-center justify-center cursor-pointer shrink-0" aria-label="Close project details">
        ${icons.close}
      </button>
    </div>
    <div class="py-5 space-y-5">
      <p id="modal-summary" class="text-sm text-slate-300 leading-relaxed"></p>
      <div>
        <h4 class="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">Key Highlights &amp; Architecture</h4>
        <ul id="modal-highlights" class="space-y-2 text-sm text-slate-300 list-none"></ul>
      </div>
      <div>
        <h4 class="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">Tech Stack</h4>
        <div id="modal-stack" class="flex flex-wrap gap-1.5"></div>
      </div>
    </div>
    <div class="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
      <button id="modal-done" type="button" class="btn btn-outline !py-2 !px-4 !text-xs">Close</button>
      <a id="modal-github" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary !py-2 !px-4 !text-xs">
        ${icons.github}
        <span>View Repository</span>
        ${icons.arrowUpRight}
      </a>
    </div>
  </div>
</div>

<!-- Back to top & Toast -->
<button id="back-to-top" type="button" class="back-to-top" aria-label="Back to top" title="Back to top">
  ${icons.arrowUp}
</button>
<div id="toast" class="toast" role="status" aria-live="polite"></div>
`

/* ─────────────────────────────────────────────────────────────────
   INTERACTIVE CONTROLLERS
   ───────────────────────────────────────────────────────────────── */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 1. Toast Helper
const toastEl = document.getElementById('toast')!
let toastTimer: number | undefined
function showToast(msg: string) {
  toastEl.textContent = msg
  toastEl.classList.add('show')
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2600)
}

// 2. Copy Buttons (Email & Phone)
document.querySelectorAll<HTMLButtonElement>('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy
    if (!value) return
    try {
      await navigator.clipboard.writeText(value)
      const original = btn.innerHTML
      btn.innerHTML = icons.check
      showToast(`Copied ${value}`)
      window.setTimeout(() => {
        btn.innerHTML = original
      }, 1500)
    } catch {
      showToast('Copy not supported in this browser')
    }
  })
})

// 3. Particle Constellation Canvas
const canvas = document.getElementById('particles') as HTMLCanvasElement | null
if (canvas && !prefersReducedMotion) {
  const ctx = canvas.getContext('2d')
  if (ctx) {
    let width = 0
    let height = 0
    const count = window.innerWidth < 768 ? 26 : 48
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.8 + 0.6,
      a: Math.random() * 0.32 + 0.08,
    }))

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height)
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i]
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1

          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(56, 189, 248, ${p.a})`
          ctx.fill()

          for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j]
            const dx = q.x - p.x
            const dy = q.y - p.y
            const dist = Math.hypot(dx, dy)
            if (dist < 115) {
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(q.x, q.y)
              ctx.strokeStyle = `rgba(56, 189, 248, ${0.055 * (1 - dist / 115)})`
              ctx.lineWidth = 0.6
              ctx.stroke()
            }
          }
        }
      }
      window.requestAnimationFrame(draw)
    }
    window.requestAnimationFrame(draw)
  }
}

// 4. Card Spotlight Hover Effect
function bindSpotlightCards(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.glass').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    })
  })
}
bindSpotlightCards()

// 5. Typewriter Effect
const typingEl = document.getElementById('typing-text')
if (typingEl) {
  if (prefersReducedMotion) {
    typingEl.textContent = PROFILE.typingPhrases[0]
  } else {
    let phraseIdx = 0
    let charIdx = 0
    let deleting = false

    const tick = () => {
      const current = PROFILE.typingPhrases[phraseIdx]
      charIdx = deleting ? charIdx - 1 : charIdx + 1
      typingEl.textContent = current.slice(0, charIdx)

      if (!deleting && charIdx === current.length) {
        window.setTimeout(() => {
          deleting = true
          tick()
        }, 1850)
        return
      }
      if (deleting && charIdx === 0) {
        deleting = false
        phraseIdx = (phraseIdx + 1) % PROFILE.typingPhrases.length
      }
      window.setTimeout(tick, deleting ? 36 : 70)
    }
    tick()
  }
}

// 6. Scroll Reveal & Skill Bar Animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
)
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))

function observeSkillBars() {
  const bars = document.querySelectorAll<HTMLElement>('.skill-bar-fill')
  if (prefersReducedMotion) {
    bars.forEach((b) => b.classList.add('animate'))
    return
  }
  const barObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate')
          barObs.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.25 }
  )
  bars.forEach((b) => barObs.observe(b))
}
observeSkillBars()

// 7. Animated Counters
const counterObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      const el = entry.target as HTMLElement
      const target = parseFloat(el.dataset.target || '0')
      const decimals = parseInt(el.dataset.decimals || '0', 10)

      if (prefersReducedMotion) {
        el.textContent = target.toFixed(decimals)
        counterObs.unobserve(el)
        return
      }

      const duration = 1400
      const start = performance.now()
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = (target * eased).toFixed(decimals)
        if (progress < 1) {
          window.requestAnimationFrame(step)
        } else {
          el.textContent = target.toFixed(decimals)
        }
      }
      window.requestAnimationFrame(step)
      counterObs.unobserve(el)
    })
  },
  { threshold: 0.4 }
)
document.querySelectorAll('.stat-counter').forEach((el) => counterObs.observe(el))

// 8. Skills Filter Tabs
const skillBarsGrid = document.getElementById('skill-bars-grid')!
document.querySelectorAll<HTMLButtonElement>('.skill-filter').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.skill-filter').forEach((t) => t.classList.remove('active'))
    tab.classList.add('active')
    const filter = tab.dataset.skillFilter || 'all'
    skillBarsGrid.innerHTML = renderSkillBars(filter)
    bindSpotlightCards(skillBarsGrid)
    window.requestAnimationFrame(() => {
      skillBarsGrid.querySelectorAll('.skill-bar-fill').forEach((bar) => bar.classList.add('animate'))
    })
  })
})

// 9. Projects Filter Tabs & Project Case Study Modal
const projectsGrid = document.getElementById('projects-grid')!
const modalEl = document.getElementById('project-modal')!
const modalTitle = document.getElementById('modal-title')!
const modalTagline = document.getElementById('modal-tagline')!
const modalCategory = document.getElementById('modal-category')!
const modalSummary = document.getElementById('modal-summary')!
const modalHighlights = document.getElementById('modal-highlights')!
const modalStack = document.getElementById('modal-stack')!
const modalGithub = document.getElementById('modal-github') as HTMLAnchorElement
const modalClose = document.getElementById('modal-close')!
const modalDone = document.getElementById('modal-done')!

function openProjectModal(project: ProjectItem) {
  modalCategory.textContent = `${project.categoryLabel} · ${project.period}`
  modalTitle.textContent = project.title
  modalTagline.textContent = project.tagline
  modalSummary.textContent = project.summary
  modalHighlights.innerHTML = project.architectureHighlights
    .map(
      (h) => `
      <li class="flex items-start gap-2.5">
        <span class="text-sky-400 mt-1 shrink-0">▹</span>
        <span>${h}</span>
      </li>`
    )
    .join('')
  modalStack.innerHTML = project.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')
  modalGithub.href = project.githubUrl
  modalEl.classList.add('open')
  document.body.style.overflow = 'hidden'
}

function closeProjectModal() {
  modalEl.classList.remove('open')
  document.body.style.overflow = ''
}

function bindProjectDetailButtons() {
  projectsGrid.querySelectorAll<HTMLButtonElement>('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.project
      const found = PROJECTS.find((p) => p.id === id)
      if (found) openProjectModal(found)
    })
  })
}
bindProjectDetailButtons()

modalClose.addEventListener('click', closeProjectModal)
modalDone.addEventListener('click', closeProjectModal)
modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) closeProjectModal()
})

document.querySelectorAll<HTMLButtonElement>('.project-filter').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.project-filter').forEach((t) => t.classList.remove('active'))
    tab.classList.add('active')
    const filter = tab.dataset.projectFilter || 'all'
    projectsGrid.innerHTML = renderProjects(filter)
    bindSpotlightCards(projectsGrid)
    bindProjectDetailButtons()
  })
})

// 10. Scroll Progress, Active Nav & Back-to-top
const progressBar = document.getElementById('scroll-progress')!
const backToTopBtn = document.getElementById('back-to-top')!
const sections = document.querySelectorAll<HTMLElement>('section[id]')
const desktopNavLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link')

const handleScroll = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0
  progressBar.style.width = `${pct}%`

  backToTopBtn.classList.toggle('visible', scrollTop > 420)

  let activeId = ''
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 150) {
      activeId = sec.id
    }
  })
  desktopNavLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`)
  })
}

window.addEventListener('scroll', handleScroll, { passive: true })
handleScroll()

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
})

// 11. Accessible Mobile Drawer
const menuBtn = document.getElementById('menu-btn')!
const closeMenuBtn = document.getElementById('m-close')!
const mobilePanel = document.getElementById('m-panel')!
const mobileOverlay = document.getElementById('m-overlay')!
let isMenuOpen = false

function setMenuState(open: boolean) {
  isMenuOpen = open
  mobilePanel.classList.toggle('open', open)
  mobileOverlay.classList.toggle('open', open)
  menuBtn.setAttribute('aria-expanded', String(open))
  document.body.style.overflow = open ? 'hidden' : ''
}

menuBtn.addEventListener('click', () => setMenuState(!isMenuOpen))
closeMenuBtn.addEventListener('click', () => setMenuState(false))
mobileOverlay.addEventListener('click', () => setMenuState(false))
document.querySelectorAll('.m-link').forEach((link) => {
  link.addEventListener('click', () => setMenuState(false))
})

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modalEl.classList.contains('open')) closeProjectModal()
    if (isMenuOpen) setMenuState(false)
  }
})

// 12. Smooth Anchor Navigation
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href')
    if (!href || href === '#') return
    const target = document.querySelector(href)
    if (target) {
      e.preventDefault()
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  })
})

// 13. Contact Form & Copy Fallback
const contactForm = document.getElementById('contact-form') as HTMLFormElement
const formFeedback = document.getElementById('form-feedback')!
const copyMsgBtn = document.getElementById('copy-msg-btn')!

function getFormValues() {
  const data = new FormData(contactForm)
  const name = String(data.get('name') || '').trim()
  const email = String(data.get('email') || '').trim()
  const subject = String(data.get('subject') || '').trim() || `Portfolio Inquiry from ${name}`
  const message = String(data.get('message') || '').trim()
  return { name, email, subject, message }
}

function showFormStatus(msg: string, isError = false) {
  formFeedback.textContent = msg
  formFeedback.className = `text-sm mt-3 ${isError ? 'text-rose-400' : 'text-emerald-400'}`
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const { name, email, subject, message } = getFormValues()
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  if (!name || !emailValid || !message) {
    showFormStatus('Please enter your name, a valid email address, and a message.', true)
    return
  }

  const body = `From: ${name} (${email})\n\n${message}`
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.location.href = mailtoUrl
  showFormStatus('Opening your email client. You can also click "Copy Message" if needed.')
  showToast('Email draft ready!')
})

copyMsgBtn.addEventListener('click', async () => {
  const { name, email, subject, message } = getFormValues()
  if (!name && !message) {
    showFormStatus('Please enter your message first before copying.', true)
    return
  }
  const formatted = `To: ${PROFILE.email}\nSubject: ${subject}\nFrom: ${name || 'Visitor'} (${email || 'no-email'})\n\n${message}`
  try {
    await navigator.clipboard.writeText(formatted)
    showFormStatus('Formatted message copied to clipboard!')
    showToast('Message copied to clipboard')
  } catch {
    showFormStatus('Unable to copy automatically — please copy your text manually.', true)
  }
})
