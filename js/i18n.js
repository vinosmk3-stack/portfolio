/* ============================================================
   KINANDA4 2.0 — minimal i18n (Indonesia / English)
   No external library. Default = document lang (id). Honest translations;
   no added claims. Localized static strings live here; data strings
   (localized {id,en}) come from js/data.js.
   ============================================================ */

export const STRINGS = {
  id: {
    nav: { home: "Beranda", about: "Tentang", skills: "Skills", projects: "Projects", github: "GitHub", journey: "Journey", contact: "Kontak", downloadCv: "Download CV", openMenu: "Buka menu", closeMenu: "Tutup menu", mainNav: "Navigasi utama" },
    hero: { eyebrow: "Full Stack Developer · Dumai, Indonesia", available: "Tersedia untuk proyek baru", lead: "Saya membangun pengalaman digital yang cepat, mudah diakses, dan sederhana dipakai, dari ide sampai produksi.", rolePrefix: "Seorang", seeSkills: "Lihat skills", contactMe: "Hubungi aku", contactMeShort: "Hubungi saya", socials: "Tautan sosial" },
    about: { title: "Kenalan dulu.", subtitle: "Sedikit cerita tentang saya, cara kerja, dan hal yang saya suka bangun.", lead: "Saya suka mengubah ide rumit menjadi produk yang sederhana dan menyenangkan digunakan.", body: "Saya bekerja di frontend dan backend, membangun aplikasi web, tools, dan design system. Saya memilih teknologi yang sesuai kebutuhan proyek dan memperhatikan cara orang memakai hasilnya.", location: "Lokasi", status: "Status", focus: "Fokus", focusValue: "Frontend & backend", collab: "Mari bekerja sama", interests: "Minat teknologi" },
    skills: { title: "Technology arsenal.", subtitle: "Teknologi yang saya pakai untuk membangun produk digital.", level: "Level", noLevel: "Level belum dikonfirmasi", needsConfirmation: "Perlu konfirmasi", allCategories: "Semua", search: "Cari skill..." },
    projects: { title: "Project case study.", subtitle: "Project asli. Detail yang belum tersedia ditandai, tidak dikarang.", allCategories: "Semua kategori", allTech: "Semua teknologi", search: "Cari project...", filterCategory: "Kategori", filterTech: "Teknologi", goal: "Tujuan", tech: "Teknologi", features: "Fitur utama", challenges: "Tantangan", solution: "Solusi", results: "Hasil", liveDemo: "Live demo", repository: "Repository", notProvided: "Belum diisi", viewDetails: "Lihat detail", close: "Tutup", noResults: "Tidak ada project yang cocok.", pending: "Perlu konfirmasi" },
    github: { title: "GitHub live activity.", subtitle: "Data publik dari GitHub API, dimuat secara dinamis.", totalRepos: "Total repository publik", recent: "Repository terbaru", language: "Bahasa", stars: "Stars", forks: "Forks", updated: "Diperbarui", openRepo: "Buka repository", loading: "Memuat data GitHub…", error: "Gagal memuat data GitHub.", empty: "Tidak ada repository publik.", retry: "Coba lagi", contributions: "Kontribusi", notAvailable: "Tidak tersedia" },
    assistant: { open: "Buka asisten", close: "Tutup", title: "AI Portfolio Assistant", subtitle: "Tanya seputar profil, skill, project, teknologi, atau kontak.", placeholder: "Tulis pertanyaan…", send: "Kirim", suggested: "Pertanyaan disarankan", typing: "Mengetik…", demoMode: "Mode demo", demoNote: "Asisten ini memakai mode demo (data portofolio, bukan AI sungguhan).", noAnswer: "Maaf, saya tidak punya informasi itu. Coba tanya tentang profil, skill, project, atau kontak.", rateLimited: "Terlalu banyak permintaan. Coba lagi sebentar.", error: "Terjadi kesalahan. Coba lagi." },
    palette: { placeholder: "Ketik perintah atau cari…", noResults: "Tidak ada hasil.", hint: "ESC untuk menutup", navigate: "navigasi", open: "buka" },
    analytics: { title: "Statistik pengunjung", subtitle: "Analytics privasi. Tidak ada data pribadi; IP tidak disimpan permanen.", totalViews: "Total page views", uniqueVisitors: "Unique visitors", today: "Pengunjung hari ini", week: "Pengunjung minggu ini", month: "Pengunjung bulan ini", popularPages: "Popular pages", views: "views", loading: "Memuat…", error: "Gagal memuat analytics.", empty: "Belum ada data.", notActive: "Analytics belum aktif." },
    journey: { title: "Developer journey.", subtitle: "Perjalanan belajar & pengembangan (riwayat asli; tanggal yang tidak diketahui ditandai).", unknownDate: "Tanggal belum dikonfirmasi", verified: "Terverifikasi", needsConfirmation: "Perlu konfirmasi", viewRepo: "Lihat repo" },
    certificates: { title: "Certificate gallery.", subtitle: "Sertifikat (tidak ada data palsu).", empty: "Belum ada sertifikat yang ditambahkan.", verified: "Terverifikasi" },
    contact: { title: "Ayo ngobrol.", subtitle: "Kolaborasi, ide, atau sekadar ngobrol teknologi.", lead: "Punya proyek, ide, atau cuma mau ngobrol seputar teknologi? Inbox saya selalu terbuka.", name: "Nama", email: "Email", subject: "Subjek", message: "Pesan", send: "Kirim pesan", location: "Lokasi", github: "GitHub", instagram: "Instagram", namePh: "Nama kamu", emailPh: "email@kamu.com", subjectPh: "Apa yang mau dibahas?", messagePh: "Tulis pesanmu di sini...", invalid: "Oops! Isi semua kolom dengan benar ya.", success: "Terima kasih! Pesanmu sudah terkirim.", demoSuccess: "Terima kasih! Ini form demo. Pesan belum benar-benar terkirim.", formsSubmitted: "Terima kasih! Pesanmu sedang diproses.", sending: "Mengirim…", error: "Gagal mengirim. Coba lagi atau email langsung.", downloadCv: "Download CV", cvUnavailable: "CV belum tersedia" },
    common: { loading: "Memuat…", error: "Terjadi kesalahan.", empty: "Kosong.", backToTop: "Kembali ke atas", skipToContent: "Lewati ke konten", toggleTheme: "Ganti tema", langToggle: "Bahasa / Language", printableCv: "Cetak / simpan CV", generated: "Dihasilkan dari data terverifikasi." },
    footer: { rights: "Semua klaim mengikuti data yang tersedia.", madeWith: "" },
  },
  en: {
    nav: { home: "Home", about: "About", skills: "Skills", projects: "Projects", github: "GitHub", journey: "Journey", contact: "Contact", downloadCv: "Download CV", openMenu: "Open menu", closeMenu: "Close menu", mainNav: "Main navigation" },
    hero: { eyebrow: "Full Stack Developer · Dumai, Indonesia", available: "Available for new projects", lead: "I build digital experiences that are fast, accessible, and simple to use, from idea to production.", rolePrefix: "A", seeSkills: "See skills", contactMe: "Contact me", contactMeShort: "Contact me", socials: "Social links" },
    about: { title: "Nice to meet you.", subtitle: "A little about me, how I work, and what I like to build.", lead: "I like turning complex ideas into simple, enjoyable products.", body: "I work across frontend and backend, building web apps, tools, and design systems. I choose technology that fits the project and care about how people use the result.", location: "Location", status: "Status", focus: "Focus", focusValue: "Frontend & backend", collab: "Let's work together", interests: "Tech interests" },
    skills: { title: "Technology arsenal.", subtitle: "Technology I use to build digital products.", level: "Level", noLevel: "Level not confirmed", needsConfirmation: "Needs confirmation", allCategories: "All", search: "Search skills..." },
    projects: { title: "Project case study.", subtitle: "Real projects. Unavailable details are marked, not invented.", allCategories: "All categories", allTech: "All technologies", search: "Search projects...", filterCategory: "Category", filterTech: "Technology", goal: "Goal", tech: "Technology", features: "Key features", challenges: "Challenges", solution: "Solution", results: "Results", liveDemo: "Live demo", repository: "Repository", notProvided: "Not provided", viewDetails: "View details", close: "Close", noResults: "No matching projects.", pending: "Needs confirmation" },
    github: { title: "GitHub live activity.", subtitle: "Public data from the GitHub API, loaded dynamically.", totalRepos: "Total public repos", recent: "Recent repositories", language: "Language", stars: "Stars", forks: "Forks", updated: "Updated", openRepo: "Open repository", loading: "Loading GitHub data…", error: "Failed to load GitHub data.", empty: "No public repositories.", retry: "Retry", contributions: "Contributions", notAvailable: "Not available" },
    assistant: { open: "Open assistant", close: "Close", title: "AI Portfolio Assistant", subtitle: "Ask about profile, skills, projects, technology, or contact.", placeholder: "Type a question…", send: "Send", suggested: "Suggested questions", typing: "Typing…", demoMode: "Demo mode", demoNote: "This assistant uses demo mode (portfolio data, not real AI).", noAnswer: "Sorry, I don't have that information. Try asking about profile, skills, projects, or contact.", rateLimited: "Too many requests. Try again shortly.", error: "Something went wrong. Try again." },
    palette: { placeholder: "Type a command or search…", noResults: "No results.", hint: "ESC to close", navigate: "navigate", open: "open" },
    analytics: { title: "Visitor stats", subtitle: "Privacy-first analytics. No personal data; IP not permanently stored.", totalViews: "Total page views", uniqueVisitors: "Unique visitors", today: "Visitors today", week: "Visitors this week", month: "Visitors this month", popularPages: "Popular pages", views: "views", loading: "Loading…", error: "Failed to load analytics.", empty: "No data yet.", notActive: "Analytics not active." },
    journey: { title: "Developer journey.", subtitle: "Learning & development history (real; unknown dates are marked).", unknownDate: "Date not confirmed", verified: "Verified", needsConfirmation: "Needs confirmation", viewRepo: "View repo" },
    certificates: { title: "Certificate gallery.", subtitle: "Certificates (no fake data).", empty: "No certificates added yet.", verified: "Verified" },
    contact: { title: "Let's talk.", subtitle: "Collaboration, ideas, or just talking tech.", lead: "Have a project, idea, or just want to talk tech? My inbox is always open.", name: "Name", email: "Email", subject: "Subject", message: "Message", send: "Send message", location: "Location", github: "GitHub", instagram: "Instagram", namePh: "Your name", emailPh: "you@email.com", subjectPh: "What to discuss?", messagePh: "Write your message...", invalid: "Please fill in all fields correctly.", success: "Thanks! Your message has been sent.", demoSuccess: "Thanks! This is a demo form. Your message wasn't actually sent.", formsSubmitted: "Thanks! Your message is being processed.", sending: "Sending…", error: "Failed to send. Try again or email directly.", downloadCv: "Download CV", cvUnavailable: "CV not available" },
    common: { loading: "Loading…", error: "Something went wrong.", empty: "Empty.", backToTop: "Back to top", skipToContent: "Skip to content", toggleTheme: "Toggle theme", langToggle: "Bahasa / Language", printableCv: "Print / save CV", generated: "Generated from verified data." },
    footer: { rights: "Claims follow available data.", madeWith: "" },
  },
};

let currentLang = "id";

export function getLang() { return currentLang; }

export function t(key) {
  const parts = key.split(".");
  let node = STRINGS[currentLang];
  for (const p of parts) { node = node?.[p]; }
  if (node == null) {
    // fall back to id
    let fb = STRINGS.id;
    for (const p of parts) { fb = fb?.[p]; }
    return fb ?? key;
  }
  return node;
}

/* pick localized value from a data object {id,en} or raw string */
export function localized(value, lang = currentLang) {
  if (value == null) return null;
  if (typeof value === "string") return value;
  return value[lang] ?? value.id ?? value.en ?? null;
}

export function setLang(lang) {
  currentLang = lang === "en" ? "en" : "id";
  document.documentElement.setAttribute("lang", currentLang);
  try { localStorage.setItem("k4-lang", currentLang); } catch {}
  document.dispatchEvent(new CustomEvent("k4:langchange", { detail: { lang: currentLang } }));
}

export function initLang() {
  let saved = null;
  try { saved = localStorage.getItem("k4-lang"); } catch {}
  // Default Indonesian (original identity); user toggles EN. No auto-switch.
  setLang(saved || "id");
}
