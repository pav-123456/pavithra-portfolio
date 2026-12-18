import './style.css'

// ── Portfolio HTML ──────────────────────────────────────────────
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<!-- Navigation -->
<nav id="navbar" class="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-4 px-6 md:px-12 bg-cream brutal-border" style="border-top: none; border-left: none; border-right: none;">
  <div class="max-w-6xl mx-auto flex items-center justify-between">
    <a href="#hero" class="brutal-heading text-2xl md:text-3xl text-brutal-black no-underline hover:text-brutal-pink transition-colors">
      PA
    </a>
    <div class="hidden md:flex gap-8 items-center">
      <a href="#about" class="nav-link text-brutal-black no-underline">About</a>
      <a href="#skills" class="nav-link text-brutal-black no-underline">Skills</a>
      <a href="#experience" class="nav-link text-brutal-black no-underline">Experience</a>
      <a href="#projects" class="nav-link text-brutal-black no-underline">Projects</a>
      <a href="#education" class="nav-link text-brutal-black no-underline">Education</a>
      <a href="#contact" class="nav-link text-brutal-black no-underline">Contact</a>
    </div>
    <button id="menu-toggle" class="md:hidden bg-brutal-yellow brutal-border brutal-shadow-sm px-3 py-2 cursor-pointer font-bold text-sm" aria-label="Toggle menu">
      ☰
    </button>
  </div>
</nav>

<!-- Mobile Menu -->
<div id="mobile-menu" class="mobile-menu bg-cream md:hidden">
  <div class="flex flex-col gap-6 mt-8">
    <a href="#about" class="mobile-link brutal-heading text-xl text-brutal-black no-underline hover:text-brutal-pink">About</a>
    <a href="#skills" class="mobile-link brutal-heading text-xl text-brutal-black no-underline hover:text-brutal-pink">Skills</a>
    <a href="#experience" class="mobile-link brutal-heading text-xl text-brutal-black no-underline hover:text-brutal-pink">Experience</a>
    <a href="#projects" class="mobile-link brutal-heading text-xl text-brutal-black no-underline hover:text-brutal-pink">Projects</a>
    <a href="#education" class="mobile-link brutal-heading text-xl text-brutal-black no-underline hover:text-brutal-pink">Education</a>
    <a href="#contact" class="mobile-link brutal-heading text-xl text-brutal-black no-underline hover:text-brutal-pink">Contact</a>
  </div>
</div>

<!-- Hero Section -->
<section id="hero" class="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
  <div class="decorative-dots absolute inset-0 opacity-[0.04]"></div>
  <div class="max-w-4xl mx-auto text-center relative z-10">
    <div class="inline-block bg-brutal-yellow brutal-border brutal-shadow px-6 py-2 mb-6 animate-float">
      <span class="font-bold text-sm uppercase tracking-wider">👋 Computer Science Student | 3rd Year</span>
    </div>
    <h1 class="brutal-heading text-5xl sm:text-6xl md:text-8xl leading-[1.05] mb-6 text-brutal-black">
      Pavithra<br>Acharya
    </h1>
    <p class="text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 text-[#444] font-medium">
      Full-stack developer passionate about building modern web applications with
      <span class="bg-brutal-yellow px-2 py-0.5 brutal-border inline-block" style="border-width: 2px;">React</span>,
      <span class="bg-brutal-pink px-2 py-0.5 brutal-border inline-block text-white" style="border-width: 2px;">Node.js</span>,
      and <span class="bg-brutal-teal px-2 py-0.5 brutal-border inline-block text-white" style="border-width: 2px;">MongoDB</span>
    </p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <a href="#projects" class="bg-brutal-black text-white font-bold py-3 px-8 rounded-none brutal-shadow cursor-pointer no-underline inline-block hover:bg-brutal-pink transition-colors uppercase tracking-wide">
        View My Work →
      </a>
      <a href="#contact" class="bg-white text-brutal-black font-bold py-3 px-8 brutal-border brutal-shadow cursor-pointer no-underline inline-block hover:bg-brutal-yellow transition-colors uppercase tracking-wide">
        Get In Touch
      </a>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- About Section -->
<section id="about" class="py-20 md:py-32 px-6 bg-white">
  <div class="max-w-6xl mx-auto">
    <div class="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
      <div class="md:w-1/3 flex justify-center">
        <div class="w-64 h-64 md:w-80 md:h-80 bg-brutal-yellow brutal-border brutal-shadow-lg flex items-center justify-center relative">
          <div class="absolute -top-4 -right-4 w-20 h-20 bg-brutal-pink brutal-border"></div>
          <div class="absolute -bottom-4 -left-4 w-16 h-16 bg-brutal-teal brutal-border"></div>
          <span class="brutal-heading text-8xl md:text-9xl text-brutal-black">PA</span>
        </div>
      </div>
      <div class="md:w-2/3">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-8 h-8 bg-brutal-yellow brutal-border"></div>
          <span class="text-sm font-bold uppercase tracking-widest text-[#666]">About Me</span>
        </div>
        <h2 class="brutal-heading text-4xl md:text-5xl mb-8 text-brutal-black leading-tight">
          Crafting Digital<br>Experiences
        </h2>
        <p class="text-lg leading-relaxed mb-6 text-[#444]">
          I'm a 3rd-year Computer Science Engineering student at <strong>Srinivas University, Mangalore</strong> with a CGPA of <strong>8.85</strong>. I'm deeply passionate about software development and modern web technologies.
        </p>
        <p class="text-lg leading-relaxed mb-8 text-[#444]">
          My journey includes hands-on experience as a <strong>Web Development Intern</strong> at Elevate Labs, where I built responsive interfaces, worked with full-stack development workflows, and delivered production-ready modules. I thrive on turning complex problems into simple, beautiful, and intuitive solutions.
        </p>
        <div class="flex flex-wrap gap-4">
          <div class="skill-tag flex items-center gap-2">
            <span class="w-2 h-2 bg-brutal-green inline-block rounded-full"></span>
            Open to opportunities
          </div>
          <div class="skill-tag flex items-center gap-2">
            📍 Udyavara, Udupi
          </div>
          <div class="skill-tag flex items-center gap-2">
            🎓 B.Tech CSE (3rd Year)
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- Skills Section -->
<section id="skills" class="py-20 md:py-32 px-6">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <div class="flex items-center justify-center gap-3 mb-4">
        <div class="w-8 h-8 bg-brutal-pink brutal-border"></div>
        <span class="text-sm font-bold uppercase tracking-widest text-[#666]">What I Know</span>
      </div>
      <h2 class="brutal-heading text-4xl md:text-6xl mb-6 text-brutal-black">
        Skills &<br>Technologies
      </h2>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Programming Languages -->
      <div class="brutal-card bg-white p-8">
        <div class="w-14 h-14 bg-brutal-yellow brutal-border flex items-center justify-center mb-5">
          <span class="text-2xl"></></span>
        </div>
        <h3 class="brutal-heading text-xl mb-4 text-brutal-black">Languages</h3>
        <div class="flex flex-wrap gap-2">
          <span class="skill-tag">JavaScript</span>
          <span class="skill-tag">Python</span>
          <span class="skill-tag">TypeScript</span>
          <span class="skill-tag">HTML5</span>
          <span class="skill-tag">CSS3</span>
        </div>
      </div>

      <!-- Frontend -->
      <div class="brutal-card bg-white p-8">
        <div class="w-14 h-14 bg-brutal-pink brutal-border flex items-center justify-center mb-5">
          <span class="text-2xl">🎨</span>
        </div>
        <h3 class="brutal-heading text-xl mb-4 text-brutal-black">Frontend</h3>
        <div class="flex flex-wrap gap-2">
          <span class="skill-tag">React.js</span>
          <span class="skill-tag">Tailwind CSS</span>
          <span class="skill-tag">Responsive Design</span>
          <span class="skill-tag">React Hooks</span>
        </div>
      </div>

      <!-- Backend -->
      <div class="brutal-card bg-white p-8">
        <div class="w-14 h-14 bg-brutal-teal brutal-border flex items-center justify-center mb-5">
          <span class="text-2xl">⚡</span>
        </div>
        <h3 class="brutal-heading text-xl mb-4 text-brutal-black">Backend</h3>
        <div class="flex flex-wrap gap-2">
          <span class="skill-tag">Node.js</span>
          <span class="skill-tag">Express.js</span>
          <span class="skill-tag">RESTful APIs</span>
        </div>
      </div>

      <!-- Database -->
      <div class="brutal-card bg-white p-8">
        <div class="w-14 h-14 bg-brutal-green brutal-border flex items-center justify-center mb-5">
          <span class="text-2xl">🗄️</span>
        </div>
        <h3 class="brutal-heading text-xl mb-4 text-brutal-black">Database</h3>
        <div class="flex flex-wrap gap-2">
          <span class="skill-tag">MongoDB</span>
          <span class="skill-tag">Data Modeling</span>
        </div>
      </div>

      <!-- Tools -->
      <div class="brutal-card bg-white p-8">
        <div class="w-14 h-14 bg-brutal-orange brutal-border flex items-center justify-center mb-5">
          <span class="text-2xl">🛠️</span>
        </div>
        <h3 class="brutal-heading text-xl mb-4 text-brutal-black">Tools</h3>
        <div class="flex flex-wrap gap-2">
          <span class="skill-tag">Git</span>
          <span class="skill-tag">GitHub</span>
          <span class="skill-tag">VS Code</span>
        </div>
      </div>

      <!-- Soft Skills & Languages -->
      <div class="brutal-card bg-white p-8">
        <div class="w-14 h-14 bg-brutal-purple brutal-border flex items-center justify-center mb-5">
          <span class="text-2xl">💬</span>
        </div>
        <h3 class="brutal-heading text-xl mb-4 text-brutal-black">Soft Skills & Languages</h3>
        <div class="flex flex-wrap gap-2">
          <span class="skill-tag">Teamwork</span>
          <span class="skill-tag">Problem Solving</span>
          <span class="skill-tag">English</span>
          <span class="skill-tag">Kannada</span>
          <span class="skill-tag">Tulu</span>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- Experience Section -->
<section id="experience" class="py-20 md:py-32 px-6 bg-white">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <div class="flex items-center justify-center gap-3 mb-4">
        <div class="w-8 h-8 bg-brutal-teal brutal-border"></div>
        <span class="text-sm font-bold uppercase tracking-widest text-[#666]">Work</span>
      </div>
      <h2 class="brutal-heading text-4xl md:text-6xl mb-6 text-brutal-black">
        Professional<br>Experience
      </h2>
    </div>

    <div class="max-w-3xl mx-auto">
      <div class="brutal-card bg-white p-8 md:p-10 relative">
        <div class="absolute -top-4 -right-4 bg-brutal-yellow brutal-border brutal-shadow-sm px-4 py-2 font-bold text-sm">
          Internship
        </div>
        <div class="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <div class="bg-brutal-pink text-white brutal-border px-4 py-2 font-bold text-center md:text-left md:w-fit">
            Elevate Labs
          </div>
          <div class="h-1 w-8 bg-brutal-yellow hidden md:block"></div>
          <span class="text-[#666] font-semibold">Web Development Intern</span>
        </div>
        <ul class="space-y-4 text-[#444]">
          <li class="flex items-start gap-3">
            <span class="text-brutal-teal text-xl mt-0.5">✦</span>
            <span>Developed responsive web interfaces using <strong>HTML, CSS, and JavaScript</strong></span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-brutal-teal text-xl mt-0.5">✦</span>
            <span>Assisted in building dynamic components using <strong>modern frontend frameworks</strong></span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-brutal-teal text-xl mt-0.5">✦</span>
            <span>Worked with <strong>backend APIs</strong> and improved application performance</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-brutal-teal text-xl mt-0.5">✦</span>
            <span>Collaborated with a team to deliver assigned modules on time</span>
          </li>
          <li class="flex items-start gap-3">
            <span class="text-brutal-teal text-xl mt-0.5">✦</span>
            <span>Gained practical exposure to <strong>full-stack development workflows</strong></span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- Projects Section -->
<section id="projects" class="py-20 md:py-32 px-6">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <div class="flex items-center justify-center gap-3 mb-4">
        <div class="w-8 h-8 bg-brutal-orange brutal-border"></div>
        <span class="text-sm font-bold uppercase tracking-widest text-[#666]">Portfolio</span>
      </div>
      <h2 class="brutal-heading text-4xl md:text-6xl mb-6 text-brutal-black">
        Featured<br>Projects
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Project 1: AI Chatbot -->
      <div class="brutal-card bg-white overflow-hidden">
        <div class="project-img h-48 flex items-center justify-center">
          <span class="text-5xl">🤖</span>
        </div>
        <div class="p-8">
          <h3 class="brutal-heading text-2xl mb-3 text-brutal-black">Online AI Chatbot</h3>
          <p class="text-[#444] mb-5 leading-relaxed">
            Full-stack AI chatbot built with React, Node.js, Express, and MongoDB. Features real-time interaction powered by OpenAI API, responsive Tailwind CSS UI, and secure message handling with chat history storage.
          </p>
          <div class="flex flex-wrap gap-2 mb-6">
            <span class="skill-tag text-xs">React</span>
            <span class="skill-tag text-xs">Node.js</span>
            <span class="skill-tag text-xs">Express</span>
            <span class="skill-tag text-xs">MongoDB</span>
            <span class="skill-tag text-xs">OpenAI API</span>
            <span class="skill-tag text-xs">Tailwind CSS</span>
            <span class="skill-tag text-xs">RESTful APIs</span>
          </div>
          <div class="flex gap-3">
            <div class="bg-brutal-green text-white px-3 py-1 brutal-border font-bold text-sm">Full-Stack</div>
          </div>
        </div>
      </div>

      <!-- Project 2: E-Commerce -->
      <div class="brutal-card bg-white overflow-hidden">
        <div class="project-img h-48 flex items-center justify-center">
          <span class="text-5xl">🛒</span>
        </div>
        <div class="p-8">
          <h3 class="brutal-heading text-2xl mb-3 text-brutal-black">E-Commerce Web App</h3>
          <p class="text-[#444] mb-5 leading-relaxed">
            Frontend e-commerce application built with React and Tailwind CSS. Features include product listing, search & filtering, shopping cart UI, reusable components built with React Hooks, and fully responsive design.
          </p>
          <div class="flex flex-wrap gap-2 mb-6">
            <span class="skill-tag text-xs">React</span>
            <span class="skill-tag text-xs">Tailwind CSS</span>
            <span class="skill-tag text-xs">React Hooks</span>
            <span class="skill-tag text-xs">Responsive Design</span>
            <span class="skill-tag text-xs">State Management</span>
          </div>
          <div class="flex gap-3">
            <div class="bg-brutal-blue text-white px-3 py-1 brutal-border font-bold text-sm">Frontend</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- Education Section -->
<section id="education" class="py-20 md:py-32 px-6 bg-white">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <div class="flex items-center justify-center gap-3 mb-4">
        <div class="w-8 h-8 bg-brutal-purple brutal-border"></div>
        <span class="text-sm font-bold uppercase tracking-widest text-[#666]">Learning</span>
      </div>
      <h2 class="brutal-heading text-4xl md:text-6xl mb-6 text-brutal-black">
        Education
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
      <!-- B.Tech -->
      <div class="brutal-card bg-white p-8 text-center relative">
        <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-brutal-yellow brutal-border px-4 py-1 font-bold text-sm">
          Current
        </div>
        <div class="w-16 h-16 bg-brutal-yellow brutal-border flex items-center justify-center mx-auto mb-5 mt-2">
          <span class="text-2xl">🎓</span>
        </div>
        <h3 class="brutal-heading text-lg mb-2 text-brutal-black">B.Tech in CSE</h3>
        <p class="text-[#444] text-sm mb-1 font-semibold">Srinivas University, Mangalore</p>
        <div class="mt-3 bg-brutal-teal text-white px-3 py-1 brutal-border inline-block font-bold">
          CGPA: 8.85
        </div>
      </div>

      <!-- PU -->
      <div class="brutal-card bg-white p-8 text-center">
        <div class="w-16 h-16 bg-brutal-pink brutal-border flex items-center justify-center mx-auto mb-5">
          <span class="text-2xl">📚</span>
        </div>
        <h3 class="brutal-heading text-lg mb-2 text-brutal-black">Pre-University (PU)</h3>
        <p class="text-[#444] text-sm mb-1 font-semibold">St. Cecily's PU College, Udupi</p>
        <p class="text-[#666] text-sm">2022</p>
        <div class="mt-3 bg-brutal-pink text-white px-3 py-1 brutal-border inline-block font-bold">
          81%
        </div>
      </div>

      <!-- SSLC -->
      <div class="brutal-card bg-white p-8 text-center">
        <div class="w-16 h-16 bg-brutal-blue brutal-border flex items-center justify-center mx-auto mb-5">
          <span class="text-2xl">🏫</span>
        </div>
        <h3 class="brutal-heading text-lg mb-2 text-brutal-black">SSLC</h3>
        <p class="text-[#444] text-sm mb-1 font-semibold">Govt PU College for Girls, Udupi</p>
        <p class="text-[#666] text-sm">2020</p>
        <div class="mt-3 bg-brutal-blue text-white px-3 py-1 brutal-border inline-block font-bold">
          77.1%
        </div>
      </div>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- Certifications Section -->
<section id="certifications" class="py-20 md:py-32 px-6">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-16">
      <div class="flex items-center justify-center gap-3 mb-4">
        <div class="w-8 h-8 bg-brutal-green brutal-border"></div>
        <span class="text-sm font-bold uppercase tracking-widest text-[#666]">Credentials</span>
      </div>
      <h2 class="brutal-heading text-4xl md:text-6xl mb-6 text-brutal-black">
        Certifications
      </h2>
    </div>

    <div class="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto">
      <div class="brutal-card bg-white p-8 text-center w-64 hover:bg-brutal-yellow transition-colors">
        <div class="text-4xl mb-4">📜</div>
        <h3 class="brutal-heading text-lg text-brutal-black">Web Development<br>Certification</h3>
      </div>
      <div class="brutal-card bg-white p-8 text-center w-64">
        <div class="text-4xl mb-4">⚡</div>
        <h3 class="brutal-heading text-lg text-brutal-black">JavaScript<br>Certification</h3>
      </div>
      <div class="brutal-card bg-white p-8 text-center w-64">
        <div class="text-4xl mb-4">🐍</div>
        <h3 class="brutal-heading text-lg text-brutal-black">Python<br>Certification</h3>
      </div>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- Contact Section -->
<section id="contact" class="py-20 md:py-32 px-6 bg-white relative">
  <div class="decorative-dots absolute inset-0 opacity-[0.04]"></div>
  <div class="max-w-4xl mx-auto text-center relative z-10">
    <div class="flex items-center justify-center gap-3 mb-4">
      <div class="w-8 h-8 bg-brutal-pink brutal-border"></div>
      <span class="text-sm font-bold uppercase tracking-widest text-[#666]">Let's Talk</span>
    </div>
    <h2 class="brutal-heading text-4xl md:text-6xl mb-8 text-brutal-black">
      Get In Touch
    </h2>
    <p class="text-lg md:text-xl text-[#444] max-w-xl mx-auto mb-12 leading-relaxed">
      I'm currently open to new opportunities. Whether you have a project in mind, a question, or just want to say hi — I'll get back to you!
    </p>

    <div class="flex flex-col sm:flex-row gap-6 justify-center items-stretch">
      <a href="mailto:acharyapavithra24@gmail.com" class="brutal-card bg-brutal-yellow p-6 no-underline text-brutal-black flex items-center gap-4 min-w-[260px]">
        <span class="text-3xl">✉️</span>
        <div class="text-left">
          <div class="font-bold text-sm uppercase tracking-wide">Email</div>
          <div class="text-sm mt-1">acharyapavithra24@gmail.com</div>
        </div>
      </a>
      <a href="tel:8197042478" class="brutal-card bg-white p-6 no-underline text-brutal-black flex items-center gap-4 min-w-[260px]">
        <span class="text-3xl">📞</span>
        <div class="text-left">
          <div class="font-bold text-sm uppercase tracking-wide">Phone</div>
          <div class="text-sm mt-1">8197042478</div>
        </div>
      </a>
    </div>

    <div class="flex gap-4 justify-center mt-10">
      <a href="https://pav-123456.github.io/" target="_blank" class="skill-tag no-underline text-brutal-black flex items-center gap-2">
        🔗 GitHub
      </a>
      <a href="https://www.linkedin.com/in/pavithra-acharya-1bb6b0329" target="_blank" class="skill-tag no-underline text-brutal-black flex items-center gap-2">
        💼 LinkedIn
      </a>
    </div>
  </div>
</section>

<div class="section-divider"></div>

<!-- Footer -->
<footer class="py-10 px-6 bg-brutal-black text-white">
  <div class="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
    <div class="brutal-heading text-2xl">Pavithra Acharya</div>
    <div class="text-sm text-[#aaa]">
      © ${new Date().getFullYear()} — Built from scratch with 💛
    </div>
  </div>
</footer>
`

// ── TypeScript Interactivity ────────────────────────────────────

// Scroll reveal animation
function setupScrollReveal(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  )

  document.querySelectorAll('.brutal-card, section > div > div:first-child, .skill-tag').forEach(el => {
    el.classList.add('reveal')
    observer.observe(el)
  })
}

// Sticky nav shadow on scroll
function setupNavScroll(): void {
  const nav = document.getElementById('navbar')!
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      nav.style.borderBottomWidth = '4px'
    } else {
      nav.style.borderBottomWidth = '3px'
    }
  })
}

// Active nav link based on scroll position
function setupActiveNavLink(): void {
  const sections = document.querySelectorAll('section[id]')
  const navLinks = document.querySelectorAll('.nav-link')

  window.addEventListener('scroll', () => {
    let current = ''
    sections.forEach(section => {
      const sectionTop = (section as HTMLElement).offsetTop - 120
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id') || ''
      }
    })

    navLinks.forEach(link => {
      link.classList.remove('active')
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active')
      }
    })
  })
}

// Mobile menu toggle
function setupMobileMenu(): void {
  const menuToggle = document.getElementById('menu-toggle')!
  const mobileMenu = document.getElementById('mobile-menu')!
  const mobileLinks = document.querySelectorAll('.mobile-link')
  let isOpen = false

  menuToggle.addEventListener('click', () => {
    isOpen = !isOpen
    mobileMenu.classList.toggle('open', isOpen)
    menuToggle.textContent = isOpen ? '✕' : '☰'
  })

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false
      mobileMenu.classList.remove('open')
      menuToggle.textContent = '☰'
    })
  })
}

// Smooth scroll for all anchor links (nav & mobile)
function setupSmoothScroll(): void {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault()
      const targetId = anchor.getAttribute('href')!.slice(1)
      const target = document.getElementById(targetId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  })
}

// Initialize everything
setupScrollReveal()
setupNavScroll()
setupActiveNavLink()
setupMobileMenu()
setupSmoothScroll()
