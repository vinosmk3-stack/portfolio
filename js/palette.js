/* KINANDA4 2.0 — FEATURE 6: Command Palette
 * Ctrl+K / Cmd+K open; ESC close; live search; keyboard nav; Enter open.
 * No harmful actions; only navigation + safe actions.
 */
import { t } from "./i18n.js";
import { SITE } from "./data.js";
import { toggleTheme } from "./theme.js";

let items = [];
let filtered = [];
let activeIndex = 0;
let isOpen = false;
let lastFocused = null;

function buildItems() {
  const nav = (label, href) => ({ label, href, kind: "nav" });
  const action = (label, run) => ({ label, run, kind: "action" });
  const lang = document.documentElement.lang || "id";
  const L = (key) => t(key);

  return [
    nav(L("nav.home"), "#home"),
    nav(L("nav.about"), "#about"),
    nav(L("nav.skills"), "#skills"),
    nav(L("nav.projects"), "#projects"),
    nav(L("nav.github"), "#github"),
    nav(L("nav.journey"), "#journey"),
    nav(L("nav.contact"), "#contact"),
    // Download CV
    { label: L("nav.downloadCv"), kind: "cv", run: () => document.dispatchEvent(new CustomEvent("k4:download-cv")) },
    // extras
    action(L("common.toggleTheme"), () => toggleTheme()),
    nav("Certificate gallery", "#certificates"),
    nav(L("analytics.title"), "#analytics"),
  ];
}

export function initPalette() {
  const palette = document.getElementById("palette");
  const input = document.getElementById("paletteInput");
  const list = document.getElementById("paletteList");
  if (!palette || !input || !list) return;

  items = buildItems();
  filtered = items;

  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === "k") { e.preventDefault(); toggle(); }
    else if (e.key === "Escape" && isOpen) { e.preventDefault(); close(); }
  });

  palette.querySelectorAll("[data-palette-close]").forEach((el) => el.addEventListener("click", close));

  input.addEventListener("input", () => { filtered = filter(items, input.value); activeIndex = 0; render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); activeIndex = (activeIndex + 1) % Math.max(filtered.length, 1); render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); activeIndex = (activeIndex - 1 + filtered.length) % Math.max(filtered.length, 1); render(); }
    else if (e.key === "Enter") { e.preventDefault(); openItem(filtered[activeIndex]); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") { trapFocus(e); }
  });

  document.addEventListener("k4:langchange", () => { items = buildItems(); filtered = filter(items, input.value); render(); });

  render();

  function toggle() { isOpen ? close() : open(); }

  function open() {
    isOpen = true;
    lastFocused = document.activeElement;
    palette.hidden = false;
    document.body.classList.add("palette-open");
    input.value = ""; filtered = items; activeIndex = 0; render();
    requestAnimationFrame(() => input.focus());
  }

  function close() {
    isOpen = false;
    palette.hidden = true;
    document.body.classList.remove("palette-open");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function openItem(item) {
    if (!item) return;
    close();
    if (item.kind === "nav" && item.href) {
      const target = document.querySelector(item.href);
      if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      else location.hash = item.href;
    } else if (typeof item.run === "function") { item.run(); }
  }

  function render() {
    list.innerHTML = "";
    if (!filtered.length) {
      const li = document.createElement("li"); li.className = "palette-empty"; li.textContent = t("palette.noResults"); list.appendChild(li); return;
    }
    filtered.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = "palette-item" + (i === activeIndex ? " active" : "");
      li.setAttribute("role", "option"); li.setAttribute("aria-selected", String(i === activeIndex));
      li.tabIndex = -1;
      const span = document.createElement("span"); span.textContent = item.label; li.appendChild(span);
      li.addEventListener("mousemove", () => { activeIndex = i; render(); });
      li.addEventListener("click", () => openItem(item));
      list.appendChild(li);
    });
  }

  function trapFocus(e) {
    const focusables = [input, ...list.querySelectorAll(".palette-item")];
    if (!focusables.length) return;
    const first = focusables[0]; const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
}

function filter(list, q) {
  const query = (q || "").trim().toLowerCase();
  if (!query) return list;
  return list.filter((i) => i.label.toLowerCase().includes(query));
}
function prefersReducedMotion() { return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches; }
