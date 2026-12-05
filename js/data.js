/* ============================================================
   KINANDA4 2.0 — Portfolio data (separated from presentation)

   HONESTY RULES:
   - Only verified facts. Unknown fields are `null`, never invented.
   - No invented skill levels, statistics, projects, dates, or certificates.
   - GitHub-derived data is fetched live separately (see js/github.js);
     nothing here pretends to be live API output.
   ============================================================ */

export const SITE = {
  name: "KINANDA4 2.0",
  owner: "Vino Afril Kinanda",
  brand: "Vino Afril",
  brandMark: ".",
  role: "Full Stack Developer",
  /* role strings used by the typewriter (claims as written on the site) */
  typedRoles: ["Full Stack Developer", "Frontend Engineer", "Problem Solver", "UI/UX Enthusiast"],
  location: "Dumai, Indonesia",
  lang: "id",
  available: true,
  availabilityText: { id: "Tersedia untuk proyek baru", en: "Available for new projects" },
  email: "vinosmk3@gmail.com",
  /* single place to configure the GitHub username (used by FEATURE 3) */
  githubUsername: "vinosmk3-stack",
  githubUrl: "https://github.com/vinosmk3-stack",
  instagramUrl: "https://instagram.com/vinz.zz1404",
  instagramHandle: "@vinz.zz1404",
  analyticsProvider: "cloudflare-web-analytics",
  /* downloadable CV — no fabricated CV; owner must provide a real file.
     If `cvUrl` is null, the UI shows an honest "CV belum tersedia" state. */
  cvUrl: null,
  cvFileName: "Vino-Afril-Kinanda-CV.pdf",
  siteUrl: "https://kinanda4.netlify.app",
};

/* FEATURE 5 — Interactive Skills Map.
   Categories required by KINANDA4 2.0. No invented levels:
   `level` is null unless explicitly configured by the owner. */
export const SKILL_CATEGORIES = [
  { id: "frontend", name: { id: "Frontend Development", en: "Frontend Development" } },
  { id: "backend", name: { id: "Backend Development", en: "Backend Development" } },
  { id: "database", name: { id: "Database", en: "Database" } },
  { id: "languages", name: { id: "Programming Languages", en: "Programming Languages" } },
  { id: "tools", name: { id: "Tools & Platforms", en: "Tools & Platforms" } },
  { id: "security", name: { id: "Security Fundamentals", en: "Security Fundamentals" } },
];

/* `source`: "existing" = already shown on the current site; "kinanda4" = listed
   by the KINANDA4 2.0 brief as allowed IF true; `verified` = independently
   confirmed. We do NOT invent skills or levels. */
export const SKILLS = [
  // Frontend
  { id: "html5", name: "HTML5", category: "frontend", icon: "html", description: { id: "Markup semantik & struktur konten.", en: "Semantic markup & content structure." }, level: null, source: "existing", verified: true },
  { id: "css3", name: "CSS3", category: "frontend", icon: "css", description: { id: "Styling responsif & layout modern.", en: "Responsive styling & modern layout." }, level: null, source: "existing", verified: true },
  { id: "tailwind", name: "Tailwind CSS", category: "frontend", icon: "tailwind", description: { id: "Styling utility-first yang cepat.", en: "Fast utility-first styling." }, level: null, source: "existing", verified: true },
  { id: "react", name: "React", category: "frontend", icon: "react", description: { id: "Antarmuka berbasis komponen.", en: "Component-based interfaces." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  { id: "vue", name: "Vue", category: "frontend", icon: "vue", description: { id: "Framework progresif untuk UI.", en: "Progressive UI framework." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  // Backend
  { id: "node", name: "Node.js", category: "backend", icon: "node", description: { id: "JavaScript runtime untuk backend.", en: "JavaScript runtime for backend." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  { id: "express", name: "Express", category: "backend", icon: "express", description: { id: "Routing & API berbasis Node.", en: "Node-based routing & API." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  { id: "php", name: "PHP", category: "backend", icon: "php", description: { id: "Bahasa server-side.", en: "Server-side language." }, level: null, source: "kinanda4", verified: false, needsConfirmation: true },
  { id: "laravel", name: "Laravel", category: "backend", icon: "laravel", description: { id: "Framework PHP.", en: "PHP framework." }, level: null, source: "kinanda4", verified: false, needsConfirmation: true },
  { id: "restapi", name: "REST API", category: "backend", icon: "api", description: { id: "Komunikasi data antar layanan.", en: "Data communication between services." }, level: null, source: "existing", verified: true },
  // Database
  { id: "mysql", name: "MySQL", category: "database", icon: "mysql", description: { id: "Database relasional.", en: "Relational database." }, level: null, source: "kinanda4", verified: false, needsConfirmation: true },
  { id: "sqlnosql", name: "SQL / NoSQL", category: "database", icon: "database", description: { id: "Penyimpanan & query data.", en: "Data storage & querying." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  // Programming languages
  { id: "javascript", name: "JavaScript", category: "languages", icon: "javascript", description: { id: "Bahasa utama web.", en: "Primary web language." }, level: null, source: "existing", verified: true },
  { id: "typescript", name: "TypeScript", category: "languages", icon: "typescript", description: { id: "JavaScript dengan tipe yang jelas.", en: "JavaScript with clear types." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  { id: "python", name: "Python", category: "languages", icon: "python", description: { id: "Scripting, otomasi, dan backend.", en: "Scripting, automation, backend." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  // Tools & platforms
  { id: "git", name: "Git", category: "tools", icon: "git", description: { id: "Version control & riwayat kode.", en: "Version control & code history." }, level: null, source: "existing", verified: true },
  { id: "github", name: "GitHub", category: "tools", icon: "github", description: { id: "Kolaborasi kode & portfolio repo.", en: "Code collaboration & portfolio repo." }, level: null, source: "existing", verified: true },
  { id: "vscode", name: "VS Code", category: "tools", icon: "vscode", description: { id: "Editor kode.", en: "Code editor." }, level: null, source: "kinanda4", verified: false, needsConfirmation: true },
  { id: "docker", name: "Docker", category: "tools", icon: "docker", description: { id: "Kontainerisasi lingkungan aplikasi.", en: "Application environment containers." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  { id: "cicd", name: "CI/CD", category: "tools", icon: "cicd", description: { id: "Otomasi build & deploy.", en: "Automated build & deploy." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  { id: "figma", name: "Figma / UI/UX", category: "tools", icon: "figma", description: { id: "Desain antarmuka & prototyping.", en: "Interface design & prototyping." }, level: null, source: "existing", verified: false, needsConfirmation: true },
  // Security fundamentals
  { id: "websec", name: "Web Security Fundamentals", category: "security", icon: "security", description: { id: "Dasar keamanan web (XSS, validasi, escaping).", en: "Web security basics (XSS, validation, escaping)." }, level: null, source: "kinanda4", verified: false, needsConfirmation: true },
];

/* FEATURE 2 — Project Case Study.
   Real projects only. Unknown case-study fields are null and rendered as
   "belum diisi"; never fabricated. GitHub repos can be merged live. */
export const PROJECTS = [
  {
    id: "kinanda4-portfolio",
    name: "KINANDA4 · Portfolio",
    slug: "portfolio",
    thumbnail: null,                 /* no separate screenshot; use repo OG image when live */
    description: { id: "Website portfolio developer pribadi.", en: "Personal developer portfolio website." },
    goal: { id: "Menampilkan profil, skill, dan kontak secara modern, cepat, dan aksesibel.", en: "Present profile, skills, and contact in a modern, fast, accessible way." },
    technologies: ["HTML5", "CSS3", "JavaScript"],
    category: "web",
    features: ["Interactive terminal", "Scroll reveal", "Responsive navbar", "Contact form", "Skills grid", "Dark UI"],
    challenges: null,                /* honest: not separately documented */
    solution: null,
    results: null,                   /* no fabricated results */
    liveUrl: "https://kinanda4.netlify.app",
    repoUrl: "https://github.com/vinosmk3-stack/portfolio",
    repoName: "vinosmk3-stack/portfolio",
    source: "existing",
    verified: true,
  },
  {
    id: "web-smk",
    name: "web-smk",
    slug: "web-smk",
    thumbnail: null,
    description: { id: "Repository web SMK (isi belum dikonfirmasi).", en: "School web repository (contents not confirmed)." },
    goal: null,
    technologies: [],                /* GitHub reports no language; empty repo */
    category: "web",
    features: [],
    challenges: null,
    solution: null,
    results: null,
    liveUrl: null,
    repoUrl: "https://github.com/vinosmk3-stack/web-smk",
    repoName: "vinosmk3-stack/web-smk",
    source: "github",
    verified: false,                 /* repo exists (public) but is empty; details not confirmed */
  },
  {
    id: "web-smk-fix",
    name: "web_smk_fix",
    slug: "web_smk_fix",
    thumbnail: null,
    description: { id: "Repository web SMK (versi perbaikan; detail belum dikonfirmasi).", en: "School web repository (fixed version; details not confirmed)." },
    goal: null,
    technologies: ["HTML"],          /* GitHub reports language HTML */
    category: "web",
    features: [],
    challenges: null,
    solution: null,
    results: null,
    liveUrl: null,
    repoUrl: "https://github.com/vinosmk3-stack/web_smk_fix",
    repoName: "vinosmk3-stack/web_smk_fix",
    source: "github",
    verified: false,
  },
];

export const PROJECT_CATEGORIES = ["web"]; /* extend when verified */

/* FEATURE 8 — Developer Journey.
   Real history only; NO invented dates. `date` null = unknown; render honestly.
   Required sections are present; milestone dates sourced from GitHub when real. */
export const JOURNEY = [
  { id: "start", section: "awal-belajar", title: { id: "Awal belajar programming", en: "Started learning programming" }, date: null, description: { id: "Memulai perjalanan belajar pemrograman.", en: "Started the programming journey." }, badges: [], verified: false, note: { id: "Tanggal belum dikonfirmasi.", en: "Date not confirmed." } },
  { id: "html-css", section: "html-css", title: { id: "Mempelajari HTML dan CSS", en: "Learned HTML and CSS" }, date: null, description: { id: "Dasar markup & styling web.", en: "Web markup & styling basics." }, badges: ["HTML", "CSS"], verified: false, note: { id: "Tanggal belum dikonfirmasi.", en: "Date not confirmed." } },
  { id: "javascript", section: "javascript", title: { id: "Mempelajari JavaScript", en: "Learned JavaScript" }, date: null, description: { id: "Logika interaktif di browser.", en: "Interactive browser logic." }, badges: ["JavaScript"], verified: false, note: { id: "Tanggal belum dikonfirmasi.", en: "Date not confirmed." } },
  { id: "php-laravel", section: "php-laravel", title: { id: "Mempelajari PHP dan Laravel", en: "Learned PHP and Laravel" }, date: null, description: { id: "Pengembangan backend (perlu konfirmasi).", en: "Backend development (needs confirmation)." }, badges: ["PHP", "Laravel"], verified: false, note: { id: "Perlu konfirmasi; tanggal belum dikonfirmasi.", en: "Needs confirmation; date not confirmed." } },
  { id: "database", section: "database", title: { id: "Mempelajari database", en: "Learned databases" }, date: null, description: { id: "MySQL / NoSQL (perlu konfirmasi).", en: "MySQL / NoSQL (needs confirmation)." }, badges: ["MySQL"], verified: false, note: { id: "Perlu konfirmasi; tanggal belum dikonfirmasi.", en: "Needs confirmation; date not confirmed." } },
  { id: "git-github", section: "git-github", title: { id: "Mengenal Git dan GitHub", en: "Learned Git and GitHub" }, date: null, description: { id: "Version control & kolaborasi.", en: "Version control & collaboration." }, badges: ["Git", "GitHub"], verified: true, note: { id: "Akun GitHub tercatat sejak 2026-08-06 (dari GitHub API).", en: "GitHub account since 2026-08-06 (from GitHub API)." }, realDate: "2026-08-06" },
  { id: "web-smk", section: "project", title: { id: "Mengembangkan project", en: "Developed projects" }, date: null, description: { id: "Repo web SMK (publik).", en: "School web repos (public)." }, badges: ["HTML"], verified: true, note: { id: "Repo publik dibuat 2026-08-06/2026-08-07.", en: "Public repos created 2026-08-06/2026-08-07." }, realDate: "2026-08-06", repoUrl: "https://github.com/vinosmk3-stack/web-smk" },
  { id: "kinanda4", section: "project", title: { id: "KINANDA4 portfolio", en: "KINANDA4 portfolio" }, date: null, description: { id: "Portfolio pribadi + KINANDA4 2.0.", en: "Personal portfolio + KINANDA4 2.0." }, badges: ["HTML", "CSS", "JavaScript"], verified: true, note: { id: "Repo dibuat 2026-09-25.", en: "Repo created 2026-09-25." }, realDate: "2026-09-25", repoUrl: "https://github.com/vinosmk3-stack/portfolio" },
  { id: "security", section: "security", title: { id: "Mempelajari web security fundamentals", en: "Learned web security fundamentals" }, date: null, description: { id: "Dasar XSS, validasi, escaping.", en: "XSS basics, validation, escaping." }, badges: ["Security"], verified: false, note: { id: "Perlu konfirmasi; tanggal belum dikonfirmasi.", en: "Needs confirmation; date not confirmed." } },
  { id: "next", section: "target", title: { id: "Target pengembangan selanjutnya", en: "Next development targets" }, date: null, description: { id: "KINANDA4 2.0 + fitur lanjutan.", en: "KINANDA4 2.0 + advanced features." }, badges: ["KINANDA4 2.0"], verified: true, note: { id: "Target dari instruksi.", en: "Target from the brief." } },
];

/* Certificate gallery — NO fabricated certificates. Empty until owner adds real ones. */
export const CERTIFICATES = []; /* { title, issuer, date, image, url, verified } */

/* Truthful "quick facts" replacing unverified numeric stats (no fake statistics). */
export const FACTS = [
  { label: { id: "Lokasi", en: "Location" }, value: "Dumai, Indonesia" },
  { label: { id: "Fokus", en: "Focus" }, value: { id: "Frontend & backend", en: "Frontend & backend" } },
  { label: { id: "Repo publik GitHub", en: "Public GitHub repos" }, value: null, source: "github", hint: { id: "dimuat dari GitHub API", en: "loaded from GitHub API" } },
  { label: { id: "Status", en: "Status" }, value: { id: "Tersedia untuk proyek baru", en: "Available for new projects" } },
];
