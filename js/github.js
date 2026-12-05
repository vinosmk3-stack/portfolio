/* ============================================================
   KINANDA4 2.0 — FEATURE 3: GitHub Live Activity
   - Username configured in ONE place (js/data.js SITE.githubUsername;
     a serverless proxy may override via env). No token in frontend.
   - Dynamic data; loading / error / empty states; cache; NO fake data.
   ============================================================ */
import { SITE } from "./data.js";
import { t } from "./i18n.js";

const CACHE_KEY = "k4-github-cache";
const CACHE_TTL = 5 * 60 * 1000; // 5 min

export function getGithubUsername() {
  // single configurable place; runtime override without secrets
  return (window.K4_GITHUB_USERNAME || SITE.githubUsername || "").trim();
}

async function fetchJson(url, { timeout = 8000 } = {}) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" }, signal: ctrl.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } finally { clearTimeout(id); }
}

export function mapRepo(r) {
  return {
    name: r.name || "",
    repoName: r.full_name || "",
    description: r.description || null,
    language: r.language || null,
    stars: typeof r.stargazers_count === "number" ? r.stargazers_count : 0,
    forks: typeof r.forks_count === "number" ? r.forks_count : 0,
    repoUrl: r.html_url || null,
    liveUrl: r.homepage || null,
    updatedAt: r.pushed_at || r.updated_at || null,
    createdAt: r.created_at || null,
    isFork: !!r.fork,
    topics: Array.isArray(r.topics) ? r.topics : [],
  };
}

export async function fetchGithubRepos() {
  const user = getGithubUsername();
  if (!user) return [];

  // cache
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
    if (cached && cached.user === user && Date.now() - cached.ts < CACHE_TTL && Array.isArray(cached.repos)) {
      return cached.repos;
    }
  } catch {}

  // Prefer serverless proxy (no token in frontend); fall back to public API.
  let repos;
  try {
    const proxied = await fetchJson(`/api/github/repos?username=${encodeURIComponent(user)}`);
    repos = Array.isArray(proxied) ? proxied : (proxied.repos || []);
  } catch {
    const raw = await fetchJson(`https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=updated&type=public`);
    repos = (Array.isArray(raw) ? raw : []).map(mapRepo);
  }

  repos = repos.map((r) => ("repoName" in r ? r : mapRepo(r)));
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ user, ts: Date.now(), repos })); } catch {}
  return repos;
}

export async function fetchGithubUser() {
  const user = getGithubUsername();
  if (!user) return null;
  try {
    const proxied = await fetchJson(`/api/github/user?username=${encodeURIComponent(user)}`);
    if (proxied && proxied.login) return proxied;
  } catch {}
  try { return await fetchJson(`https://api.github.com/users/${encodeURIComponent(user)}`); } catch { return null; }
}

export async function initGithub() {
  const list = document.getElementById("githubList");
  const statsEl = document.getElementById("githubStats");
  const factPublicRepos = document.getElementById("factPublicRepos");
  if (!list) return;

  renderLoading(list);
  if (statsEl) statsEl.innerHTML = "";

  try {
    const [user, repos] = await Promise.all([fetchGithubUser(), fetchGithubRepos()]);

    // Feature count in About: real number, no fake
    if (factPublicRepos) { const target = user?.public_repos != null ? user.public_repos : (repos ? repos.length : null); if (target != null) countUp(factPublicRepos, target); else factPublicRepos.textContent = "—"; }

    // Stats
    if (statsEl) {
      statsEl.innerHTML = "";
      const stat = (label, value) => {
        const d = document.createElement("div"); d.className = "gh-stat";
        const v = document.createElement("strong"); v.textContent = value;
        const l = document.createElement("span"); l.textContent = label;
        d.appendChild(v); d.appendChild(l); statsEl.appendChild(d);
      };
      stat(t("github.totalRepos"), String(user?.public_repos ?? repos.length));
      // contributions require a token / GraphQL; never faked
      stat(t("github.contributions"), t("github.notAvailable"));
    }

    // Recent repositories (real fields)
    list.innerHTML = "";
    list.setAttribute("aria-busy", "false");
    if (!repos.length) { renderEmpty(list); return; }

    const head = document.createElement("h3"); head.textContent = t("github.recent"); head.className = "gh-head";
    list.appendChild(head);

    repos.slice(0, 12).forEach((r) => list.appendChild(renderRepo(r)));
  } catch (err) {
    renderError(list, () => initGithub());
    if (factPublicRepos) factPublicRepos.textContent = "—";
  }
}

function renderRepo(r) {
  const card = document.createElement("article"); card.className = "gh-card";
  const title = document.createElement("h4");
  const a = document.createElement("a");
  a.textContent = r.name || r.repoName || "";
  const url = safeUrl(r.repoUrl);
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  title.appendChild(a);
  card.appendChild(title);

  const desc = document.createElement("p"); desc.className = "gh-desc";
  desc.textContent = r.description || "—"; card.appendChild(desc);

  const meta = document.createElement("div"); meta.className = "gh-meta";
  if (r.language) { const l = document.createElement("span"); l.className = "tech-badge"; l.textContent = r.language; meta.appendChild(l); }
  const stars = document.createElement("span"); stars.textContent = `★ ${r.stars ?? 0}`; meta.appendChild(stars);
  const forks = document.createElement("span"); forks.textContent = `⑂ ${r.forks ?? 0}`; meta.appendChild(forks);
  if (r.updatedAt) { const u = document.createElement("span"); u.textContent = `${t("github.updated")}: ${formatDate(r.updatedAt)}`; meta.appendChild(u); }
  card.appendChild(meta);
  return card;
}

function safeUrl(url) { try { const u = new URL(url); return (u.protocol === "https:" || u.protocol === "http:") ? u.href : null; } catch { return null; } }
function formatDate(iso) { try { return new Date(iso).toISOString().slice(0, 10); } catch { return String(iso); } }

function renderLoading(list) { list.innerHTML = `<div class="skeleton"></div><div class="skeleton"></div>`; list.setAttribute("aria-busy", "true"); }
function renderEmpty(list) { list.innerHTML = ""; list.setAttribute("aria-busy", "false"); const p = document.createElement("p"); p.className = "muted"; p.textContent = t("github.empty"); list.appendChild(p); }
function renderError(list, retry) {
  list.innerHTML = ""; list.setAttribute("aria-busy", "false");
  const p = document.createElement("p"); p.className = "form-status error"; p.textContent = t("github.error"); list.appendChild(p);
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn btn-ghost btn-sm"; btn.textContent = t("github.retry"); btn.addEventListener("click", retry); list.appendChild(btn);
  // No fake data on error.
}

/* count-up animation for REAL numeric stats (not fake; reduced-motion safe) */
function countUp(el, target) {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("requestAnimationFrame" in window)) { el.textContent = String(target); return; }
  const duration = 1000; const start = performance.now();
  const tick = (now) => { const p = Math.min((now - start) / duration, 1); const eased = 1 - Math.pow(1 - p, 3); el.textContent = String(Math.round(eased * target)); if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}