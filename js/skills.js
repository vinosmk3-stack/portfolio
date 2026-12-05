/* KINANDA4 2.0 — FEATURE 5: Interactive Skills Map.
   Categorized, animated, responsive. No invented levels. */
import { SKILLS, SKILL_CATEGORIES } from "./data.js";
import { t, localized } from "./i18n.js";

/* minimal inline SVG icons (decorative; aria-hidden) */
const ICONS = {
  html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3l1.6 18L12 23l6.4-2L20 3H4zm12 5H9l.2 2H16l-.5 6.2L12 17.6l-3.5-1.4-.2-2.4h2l.1 1.2 1.6.6 1.6-.6.2-2H7.5L6.8 5h10.4L16 8z"/></svg>',
  css: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3l1.6 18L12 23l6.4-2L20 3H4zm12 5H9l.2 2h6.6l-.5 6.2L12 17.6l-3.3-1.4-.2-2.4h2l.1 1.2 1.4.6 1.4-.6.3-3.2H7.6L6.8 5h10.4L16 8z"/></svg>',
  javascript: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path fill="#08090D" d="M9 17v-4h1.5v1.2h1V13H13v4H9zm4 0v-1.2h1.4v-1h1.1v1.5c0 1-.5 1.7-1.6 1.7-.4 0-.7-.1-.9-.2v-1z" opacity=".0"/><text x="7" y="16" font-size="8" font-family="monospace" fill="#F7DF1E">JS</text></svg>',
  typescript: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><text x="6" y="16" font-size="8" font-family="monospace" fill="#F7DF1E">TS</text></svg>',
  react: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.2"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(120 12 12)"/></svg>',
  vue: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h4l6 10L18 3h4L12 21 2 3z" fill="currentColor" opacity=".9"/><path d="M6.5 3h3L12 8l2.5-5h3L12 14 6.5 3z" fill="#08090D"/></svg>',
  tailwind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 2 1.4 1 1 2.3 2.1 4.9 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-2-1.4C15.4 7.1 14.1 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 2 1.4 1 1 2.3 2.1 4.9 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-2-1.4C10.4 13.1 9.1 12 7 12z"/></svg>',
  node: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 5v10l-9 5-9-5V7z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  express: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="3" y="16" font-size="9" font-family="monospace" fill="currentColor">EX</text></svg>',
  php: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="6" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="7" y="15" font-size="7" font-family="monospace" fill="currentColor">php</text></svg>',
  laravel: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="3" y="16" font-size="8" font-family="monospace" fill="currentColor">L</text></svg>',
  api: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7L3 12l5 5M16 7l5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  database: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="8" ry="3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  mysql: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="8" ry="3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  git: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="6" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="7" cy="18" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="17" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M7 8.3v7.4M9.3 6h4a3 3 0 0 1 3 3v.7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1 2.9.8.1-.6.3-1 .6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.6-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.6 1 1.5 1 2.6 0 3.8-2.3 4.6-4.6 4.9.3.3.6.9.6 1.8v2.7c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
  vscode: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3l4 2v14l-4 2-9-8.5L4 18l-1-1.5L6 12 3 8.5 4 7l4 3.5L17 3z" fill="currentColor"/></svg>',
  docker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h3v3H3zm4 0h3v3H7zm4 0h3v3h-3zm-4-4h3v3H7zm4 0h3v3h-3zm4 0h3v3h-3zm-4-4h3v3h-3z" fill="currentColor"/></svg>',
  cicd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v6h6M20 20v-6h-6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M20 9A8 8 0 0 0 5.6 6M4 15a8 8 0 0 0 14.4 3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  figma: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="2.4"/><circle cx="15" cy="6" r="2.4"/><circle cx="9" cy="12" r="2.4"/><circle cx="15" cy="12" r="2.4"/><circle cx="9" cy="18" r="2.4"/></svg>',
  security: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};

function iconSvg(name) { return ICONS[name] || '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'; }

export function initSkills() {
  const grid = document.getElementById("skillsGrid");
  const chips = document.getElementById("skillCategories");
  if (!grid) return;

  const state = { category: "" };

  const renderChips = () => {
    if (!chips) return;
    chips.innerHTML = "";
    const mk = (id, label, active) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip" + (active ? " active" : "");
      b.textContent = label; b.setAttribute("aria-pressed", String(!!active));
      b.addEventListener("click", () => { state.category = id; renderChips(); renderGrid(); });
      chips.appendChild(b);
    };
    mk("", t("skills.allCategories"), !state.category);
    SKILL_CATEGORIES.forEach((c) => mk(c.id, localized(c.name), state.category === c.id));
  };

  const renderGrid = () => {
    const items = state.category ? SKILLS.filter((s) => s.category === state.category) : SKILLS;
    grid.innerHTML = "";
    items.forEach((s) => {
      const article = document.createElement("article");
      article.className = "skill-card reveal visible";
      const level = s.level != null ? `<span class="skill-level"></span>` : "";
      const pending = s.needsConfirmation ? `<span class="skill-flag" title="${t("skills.needsConfirmation")}">?</span>` : "";
      article.innerHTML = `
        <span class="skill-card-icon" aria-hidden="true">${iconSvg(s.icon)}</span>
        <h3></h3>
        <p></p>
        <span class="skill-card-cat"></span>
        ${pending}${level}`;
      article.querySelector("h3").textContent = s.name;
      article.querySelector("p").textContent = localized(s.description) || "";
      const catName = SKILL_CATEGORIES.find((c) => c.id === s.category)?.name;
      article.querySelector(".skill-card-cat").textContent = localized(catName) || s.category;
      const lvlEl = article.querySelector(".skill-level"); if (lvlEl) lvlEl.textContent = `${t("skills.level")}: ${s.level}`;
      grid.appendChild(article);
    });
  };

  renderChips();
  renderGrid();
  document.addEventListener("k4:langchange", () => { renderChips(); renderGrid(); });
}
