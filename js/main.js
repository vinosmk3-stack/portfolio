/* ============================================================
   KINANDA4 2.0 — orchestrator
   Modular ES modules; no secrets; reduced-motion aware; honest data.
   ============================================================ */
import { SITE, CERTIFICATES } from "./data.js";
import { initTheme, toggleTheme } from "./theme.js";
import { initLang, setLang, getLang, t } from "./i18n.js";
import { initTerminal } from "./terminal.js";
import { initSkills } from "./skills.js";
import { initProjects } from "./projects.js";
import { initGithub } from "./github.js";
import { initJourney } from "./journey.js";
import { initPalette } from "./palette.js";
import { initAssistant } from "./assistant.js";
import { initAnalytics } from "./analytics.js";
import { initContact } from "./contact.js";
import { initCv } from "./cv.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- i18n apply ---------- */
function applyI18n(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n"));
    if (typeof val === "string") el.textContent = val;
  });
  root.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))));
  root.querySelectorAll("[data-i18n-ph]").forEach((el) => el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))));
  // lang toggle label
  const langLabel = document.querySelector("#langToggle [data-lang-label]");
  if (langLabel) langLabel.textContent = getLang() === "en" ? "EN" : "ID";
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Header, scroll progress, back to top ---------- */
const header = document.getElementById("header");
const progress = document.getElementById("scrollProgress");
const toTop = document.getElementById("toTop");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

let ticking = false;
function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle("is-scrolled", y > 12);
  if (toTop) toTop.classList.toggle("visible", y > 600);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

  let current = "home";
  sections.forEach((section) => { if (y >= section.offsetTop - 140) current = section.id; });
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  ticking = false;
}
function scheduleScroll() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
window.addEventListener("scroll", scheduleScroll, { passive: true });
window.addEventListener("resize", scheduleScroll);
onScroll();

toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
function setMenu(open) {
  if (!menuToggle || !nav) return;
  menuToggle.classList.toggle("open", open);
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? t("nav.closeMenu") : t("nav.openMenu"));
  document.body.classList.toggle("menu-open", open);
}
menuToggle?.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && nav?.classList.contains("open")) { setMenu(false); menuToggle?.focus(); } });
window.addEventListener("resize", () => { if (window.innerWidth > 900 && nav?.classList.contains("open")) setMenu(false); });

/* ---------- Theme ---------- */
initTheme();
document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

/* ---------- Language ---------- */
initLang();
document.getElementById("langToggle")?.addEventListener("click", () => setLang(getLang() === "en" ? "id" : "en"));
applyI18n();
document.addEventListener("k4:langchange", () => { applyI18n(); setMenu(nav?.classList.contains("open")); });

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach((el) => revealObserver.observe(el));
} else { revealEls.forEach((el) => el.classList.add("visible")); }

/* ---------- Typewriter ---------- */
const typeEl = document.getElementById("typeText");
const roles = SITE.typedRoles;
if (typeEl) {
  if (prefersReducedMotion) { typeEl.textContent = roles[0]; }
  else {
    let roleIndex = 0, charIndex = 0, deleting = false;
    const typeLoop = () => {
      const word = roles[roleIndex];
      if (!deleting) { charIndex++; typeEl.textContent = word.slice(0, charIndex); if (charIndex === word.length) { deleting = true; setTimeout(typeLoop, 1700); return; } setTimeout(typeLoop, 75); }
      else { charIndex--; typeEl.textContent = word.slice(0, charIndex); if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeLoop, 350); return; } setTimeout(typeLoop, 35); }
    };
    typeLoop();
  }
}

/* ---------- Certificate gallery (honest empty) ---------- */
function initCertificates() {
  const grid = document.getElementById("certGrid");
  if (!grid) return;
  grid.innerHTML = "";
  if (!CERTIFICATES.length) { const p = document.createElement("p"); p.className = "muted"; p.textContent = t("certificates.empty"); grid.appendChild(p); return; }
  CERTIFICATES.forEach((c) => { /* render verified certs only */ });
}

/* ---------- FEATURES ---------- */
initTerminal();                                   // FEATURE 1
initSkills();                                     // FEATURE 5
initProjects();                                   // FEATURE 2
initGithub();                                     // FEATURE 3
initJourney();                                    // FEATURE 8
initPalette();                                    // FEATURE 6
initAssistant();                                  // FEATURE 4
initAnalytics();                                  // FEATURE 7
initContact();
initCv();                                         // Download CV
initCertificates();                               // Certificate gallery
