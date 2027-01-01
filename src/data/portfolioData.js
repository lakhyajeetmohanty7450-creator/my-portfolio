// Original SVG data-URI artworks (zero external stock images)
function makeSvgArt({ bg, fg, accent, label, pattern }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" fill="none">
    <rect width="1200" height="800" fill="${bg}"/>
    <g opacity="0.14" stroke="${fg}" stroke-width="1">
      <path d="M0 160H1200M0 320H1200M0 480H1200M0 640H1200"/>
      <path d="M150 0V800M300 0V800M450 0V800M600 0V800M750 0V800M900 0V800M1050 0V800"/>
    </g>
    ${pattern}
    <rect x="64" y="64" width="1072" height="672" rx="8" stroke="${fg}" stroke-opacity="0.18" stroke-width="1.5"/>
    <text x="96" y="128" fill="${fg}" fill-opacity="0.55" font-family="monospace" font-size="22" letter-spacing="3">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const PORTFOLIO_DATA = {
  name: "Lakhyajeet Mohanty",
  roleLabel: "AI/ML &\nFull-Stack",
  identity: "Computer Science Engineering Student | AI/ML Developer | Full-Stack Developer",
  heroBio:
    "I am a Computer Science student interested in Artificial Intelligence, Machine Learning and building useful digital products.",
  aboutStatement:
    "I am currently pursuing B.Tech in Computer Science and Engineering with a focus on Artificial Intelligence and Machine Learning. I enjoy experimenting with technology, solving problems and turning ideas into real-world applications — continuously learning programming, exploring new technologies and building projects to improve my development skills.",
  contact: {
    // Clearly identifiable placeholders until user provides real URLs/email
    email: "placeholder.lakhyajeet@example.com",
    github: "https://github.com/placeholder-lakhyajeet",
    linkedin: "https://linkedin.com/in/placeholder-lakhyajeet",
    twitter: "https://x.com/placeholder-lakhyajeet",
    availabilityNote:
      "Open to AI/ML internships, full-stack engineering roles, and collaborative product builds. Replace placeholder links with your live handles anytime.",
  },
  featuredProjects: [
    {
      id: "kaafila",
      number: "01",
      title: "Kaafila",
      slug: "kaafila",
      category: "Marketplace & Rider Community",
      tags: ["React", "Node.js", "Supabase", "PostgreSQL"],
      summary:
        "A marketplace and rider community platform connecting motorcyclists, gear listings, group rides, and route discovery.",
      overview:
        "Kaafila brings together a curated peer-to-peer riding marketplace and community hub. Built with a relational PostgreSQL schema on Supabase, real-time ride feeds, and responsive React workflows.",
      highlights: [
        "Designed relational PostgreSQL tables and Row-Level Security policies in Supabase for verified rider listings and group ride RSVPs.",
        "Implemented Node.js API endpoints for search filtering, ride route metadata, and community moderation.",
        "Crafted a clean editorial UI in React with fast client-side filtering and mobile-first ergonomics.",
      ],
      previewMetric: "RIDER MARKETPLACE · COMMUNITY HUB",
      image: makeSvgArt({
        bg: "#101419",
        fg: "#F4F3EF",
        accent: "#38BDF8",
        label: "01 // KAAFILA — RIDER PLATFORM",
        pattern: `
          <circle cx="600" cy="410" r="190" stroke="#38BDF8" stroke-width="2" stroke-opacity="0.5"/>
          <circle cx="600" cy="410" r="120" stroke="#F4F3EF" stroke-width="1.5" stroke-dasharray="8 8" stroke-opacity="0.4"/>
          <path d="M240 540 C380 320, 520 480, 660 350 C780 240, 880 390, 980 280" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
          <circle cx="240" cy="540" r="10" fill="#F4F3EF"/>
          <circle cx="660" cy="350" r="10" fill="#38BDF8"/>
          <circle cx="980" cy="280" r="10" fill="#F4F3EF"/>
        `,
      }),
      repoUrl: "https://github.com/placeholder-lakhyajeet/kaafila",
    },
    {
      id: "swiggy-autopilot",
      number: "02",
      title: "Swiggy Autopilot",
      slug: "swiggy-autopilot",
      category: "AI-Powered Scheduled Ordering",
      tags: ["React", "Vite", "Node.js", "Supabase"],
      summary:
        "An AI-powered scheduled food ordering concept that automates recurring meals, dietary preferences, and smart timing.",
      overview:
        "Swiggy Autopilot reimagines daily meal planning as a zero-friction automated workflow. Users configure taste profiles, budgets, and weekly schedules while an intelligent scheduler queues optimal orders.",
      highlights: [
        "Built a fast React + Vite scheduling interface with weekly calendar rules, dietary constraints, and budget guardrails.",
        "Engineered a Node.js scheduling service backed by Supabase for recurring order state and preference memory.",
        "Designed smart fallback recommendations when a preferred restaurant or dish is unavailable.",
      ],
      previewMetric: "AI SCHEDULER · SMART MEAL AUTOMATION",
      image: makeSvgArt({
        bg: "#1B130F",
        fg: "#F9F5F0",
        accent: "#FB923C",
        label: "02 // SWIGGY AUTOPILOT — AI ORDERING",
        pattern: `
          <rect x="260" y="230" width="680" height="340" rx="16" fill="#261B15" stroke="#FB923C" stroke-opacity="0.55" stroke-width="2"/>
          <rect x="300" y="275" width="180" height="24" rx="4" fill="#FB923C" fill-opacity="0.85"/>
          <rect x="300" y="325" width="600" height="56" rx="8" fill="#F9F5F0" fill-opacity="0.06" stroke="#F9F5F0" stroke-opacity="0.16"/>
          <rect x="300" y="400" width="600" height="56" rx="8" fill="#F9F5F0" fill-opacity="0.06" stroke="#F9F5F0" stroke-opacity="0.16"/>
          <rect x="300" y="475" width="420" height="56" rx="8" fill="#FB923C" fill-opacity="0.15" stroke="#FB923C" stroke-opacity="0.5"/>
          <circle cx="845" cy="503" r="24" fill="#FB923C"/>
        `,
      }),
      repoUrl: "https://github.com/placeholder-lakhyajeet/swiggy-autopilot",
    },
    {
      id: "student-study-assistant",
      number: "03",
      title: "Student Study Assistant",
      slug: "student-study-assistant",
      category: "AI Productivity & Learning",
      tags: ["React", "JavaScript", "Python"],
      summary:
        "An intelligent student productivity and learning platform combining AI study summaries, spaced repetition, and topic planning.",
      overview:
        "Designed for engineering students juggling dense coursework, Student Study Assistant pairs a Python AI/ML backend with a responsive React workspace for notes, flashcards, and adaptive study schedules.",
      highlights: [
        "Developed Python text-processing and summarization pipelines to convert lecture notes into structured revision cards.",
        "Built an adaptive study planner in React + JavaScript tracking topic mastery and exam countdowns.",
        "Focused on distraction-free typography and fast keyboard-driven review flows.",
      ],
      previewMetric: "ADAPTIVE LEARNING · PYTHON + REACT",
      image: makeSvgArt({
        bg: "#101916",
        fg: "#F2F5F3",
        accent: "#34D399",
        label: "03 // STUDENT STUDY ASSISTANT",
        pattern: `
          <rect x="220" y="210" width="340" height="380" rx="12" fill="#16241F" stroke="#34D399" stroke-opacity="0.5" stroke-width="2"/>
          <rect x="600" y="210" width="380" height="175" rx="12" fill="#16241F" stroke="#F2F5F3" stroke-opacity="0.2" stroke-width="1.5"/>
          <rect x="600" y="415" width="380" height="175" rx="12" fill="#16241F" stroke="#34D399" stroke-opacity="0.4" stroke-width="1.5"/>
          <path d="M265 290H490M265 340H440M265 390H510M265 440H400" stroke="#F2F5F3" stroke-opacity="0.5" stroke-width="6" stroke-linecap="round"/>
          <path d="M645 520 L710 470 L775 495 L845 445 L920 465" stroke="#34D399" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        `,
      }),
      repoUrl: "https://github.com/placeholder-lakhyajeet/student-study-assistant",
    },
    {
      id: "personal-portfolio",
      number: "04",
      title: "Personal Portfolio",
      slug: "personal-portfolio",
      category: "Creative Development",
      tags: ["React", "GSAP", "JavaScript", "CSS"],
      summary:
        "An interactive creative developer portfolio engineered with architectural 8-column grids, Lenis smooth scroll, and GSAP choreography.",
      overview:
        "A faithful creative-engineering showcase featuring a custom preloader, SplitType typography reveals, dynamic scroll-triggered color themes, pinned horizontal skill showcases, and direction-aware hover interactions.",
      highlights: [
        "Synchronized Lenis smooth scrolling with GSAP ScrollTrigger and a custom floating scrollbar.",
        "Implemented multi-theme CSS custom property transitions across Design/AI and Full-Stack panels.",
        "Built accessible, reduced-motion-aware interactive grid modules including a playable Snake Easter egg and mechanical year odometer.",
      ],
      previewMetric: "GSAP + LENIS · 4-THEME ARCHITECTURE",
      image: makeSvgArt({
        bg: "#151218",
        fg: "#F5F3EF",
        accent: "#C084FC",
        label: "04 // PERSONAL PORTFOLIO — CREATIVE DEV",
        pattern: `
          <rect x="240" y="220" width="180" height="180" stroke="#F5F3EF" stroke-opacity="0.28"/>
          <rect x="420" y="220" width="180" height="180" fill="#C084FC" fill-opacity="0.16" stroke="#C084FC" stroke-opacity="0.6"/>
          <rect x="600" y="220" width="180" height="180" stroke="#F5F3EF" stroke-opacity="0.28"/>
          <rect x="780" y="220" width="180" height="180" stroke="#F5F3EF" stroke-opacity="0.28"/>
          <rect x="240" y="400" width="180" height="180" stroke="#F5F3EF" stroke-opacity="0.28"/>
          <rect x="420" y="400" width="180" height="180" stroke="#F5F3EF" stroke-opacity="0.28"/>
          <rect x="600" y="400" width="180" height="180" fill="#F5F3EF" fill-opacity="0.08" stroke="#F5F3EF" stroke-opacity="0.45"/>
          <rect x="780" y="400" width="180" height="180" stroke="#F5F3EF" stroke-opacity="0.28"/>
          <text x="275" y="495" fill="#F5F3EF" font-family="Georgia, serif" font-style="italic" font-size="76">Lakhyajeet</text>
        `,
      }),
      repoUrl: "https://github.com/placeholder-lakhyajeet/portfolio",
    },
  ],
  moreProjects: [
    {
      title: "ML Model Evaluator",
      tags: ["Python", "Data Science", "Machine Learning"],
      image: makeSvgArt({
        bg: "#131720",
        fg: "#F4F3EF",
        accent: "#60A5FA",
        label: "EXPLORATION // ML EVALUATOR",
        pattern: `<path d="M220 560 L380 420 L520 460 L680 280 L840 330 L980 220" stroke="#60A5FA" stroke-width="5" stroke-linecap="round"/>`,
      }),
    },
    {
      title: "Supabase Auth Starter",
      tags: ["React", "Supabase", "PostgreSQL"],
      image: makeSvgArt({
        bg: "#111B16",
        fg: "#F4F3EF",
        accent: "#34D399",
        label: "EXPLORATION // SUPABASE AUTH",
        pattern: `<rect x="350" y="260" width="500" height="280" rx="14" stroke="#34D399" stroke-width="3"/>`,
      }),
    },
    {
      title: "Java DSA Visualizer",
      tags: ["Java", "Algorithms", "HTML - CSS"],
      image: makeSvgArt({
        bg: "#1D1414",
        fg: "#F4F3EF",
        accent: "#F87171",
        label: "EXPLORATION // JAVA DSA",
        pattern: `<circle cx="600" cy="260" r="45" stroke="#F87171" stroke-width="3"/><circle cx="420" cy="460" r="45" stroke="#F4F3EF" stroke-width="2"/><circle cx="780" cy="460" r="45" stroke="#F4F3EF" stroke-width="2"/><path d="M565 290 L455 430 M635 290 L745 430" stroke="#F87171" stroke-width="2"/>`,
      }),
    },
    {
      title: "AI Prompt Workflow Lab",
      tags: ["AI Development", "Python", "JavaScript"],
      image: makeSvgArt({
        bg: "#18151E",
        fg: "#F4F3EF",
        accent: "#A78BFA",
        label: "EXPLORATION // AI WORKFLOW LAB",
        pattern: `<rect x="260" y="340" width="180" height="120" rx="10" stroke="#A78BFA" stroke-width="2"/><rect x="510" y="340" width="180" height="120" rx="10" stroke="#F4F3EF" stroke-width="2"/><rect x="760" y="340" width="180" height="120" rx="10" stroke="#A78BFA" stroke-width="2"/>`,
      }),
    },
  ],
  skillsPanel1: [
    "Python",
    "Machine Learning",
    "Data Science",
    "AI Development",
    "Java",
    "SQL",
    "Git & GitHub",
  ],
  skillsPanel2: [
    "React",
    "JavaScript",
    "Node.js",
    "HTML",
    "CSS",
    "Supabase",
    "GSAP",
  ],
};
