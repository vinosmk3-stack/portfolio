/* KINANDA4 2.0 — dark/light theme. Dark default; respect system; persist. */
const KEY = "k4-theme";

export function getTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

export function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem(KEY, next); } catch {}
  document.dispatchEvent(new CustomEvent("k4:themechange", { detail: { theme: next } }));
  return next;
}

export function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  const systemLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
  const theme = saved || (systemLight ? "light" : "dark");
  applyTheme(theme);

  // react to system changes only if user hasn't chosen manually
  window.matchMedia?.("(prefers-color-scheme: light)").addEventListener?.("change", (e) => {
    let manual = null;
    try { manual = localStorage.getItem(KEY); } catch {}
    if (!manual) applyTheme(e.matches ? "light" : "dark");
  });
}

export function toggleTheme() {
  return applyTheme(getTheme() === "light" ? "dark" : "light");
}
