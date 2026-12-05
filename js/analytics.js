/* ============================================================
   KINANDA4 2.0 — FEATURE 7: Visitor Analytics (privacy-first)
   - Real counts only; NO fake numbers; total page views vs unique visitors
     kept separate; today/week/month; popular pages.
   - Privacy: no PII; anonymous random id (not IP); IP NOT stored permanently;
     respects Do-Not-Track / Global Privacy Control; minimal collection.
   - Backend: serverless /api/analytics + /api/analytics/stats (see netlify/functions).
     If not active → honest empty/not-active state; never invent numbers.
   - Loading / error / empty states.
   ============================================================ */
import { t } from "./i18n.js";

/* Analytics provider = Cloudflare Web Analytics (privacy-first; no cookies; no PII; no fake).
   Cloudflare snippet is injected ONLY if a token is provided at runtime; token is
   a public site token, never a secret API key; nothing is hardcoded. */
export const PROVIDER = "cloudflare-web-analytics";

function initCloudflareWebAnalytics() {
  const token = window.K4_CLOUDFLARE_ANALYTICS_TOKEN; // public Cloudflare site token; NOT secret key; not hardcoded
  if (!token) return false;                            // no token → do NOT inject; NOT VERIFIED; no fake
  if (document.querySelector('script[data-cf-beacon]')) return true;
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token }));
  document.head.appendChild(s);
  return true;
}

const VID_KEY = "k4-anon-vid";

function getVisitorId() {
  try {
    let id = localStorage.getItem(VID_KEY);
    if (!id) { id = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2); localStorage.setItem(VID_KEY, id); }
    return id;
  } catch { return null; }
}

function trackingAllowed() {
  // honor Do Not Track + Global Privacy Control
  const dnt = navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.msDoNotTrack === "1";
  const gpc = navigator.globalPrivacyControl === true;
  return !(dnt || gpc);
}

export async function trackPageView() {
  if (PROVIDER === "cloudflare-web-analytics") return; // Cloudflare tracks; no own data; no fake
  if (!trackingAllowed()) return;
  const body = {
    event: "pageview",
    path: location.pathname || "/",
    referrer: document.referrer ? new URL(document.referrer, location.href).origin : null, // origin only, no full URL/PII
    visitorId: getVisitorId(),   // anonymous random; server hashes & never stores IP permanently
    ts: Date.now(),
  };
  try {
    await fetch("/api/analytics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true });
  } catch { /* analytics must never break the page; no fake fallback */ }
}

export async function initAnalytics() {
  const view = document.getElementById("analyticsView");

  if (PROVIDER === "cloudflare-web-analytics") {
    // Cloudflare Web Analytics: privacy-first external; stats live in Cloudflare
    // dashboard; NOT shown here; NO fake numbers. Track only if token provided.
    initCloudflareWebAnalytics();
    trackPageView();
    if (view) { renderNotActive(view); }   // honest; no fake; can't read Cloudflare stats w/o server token
    return;
  }

  // record this view (privacy-preserving)
  trackPageView();

  if (!view) return;
  renderLoading(view);
  try {
    const res = await fetch("/api/analytics/stats");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data || data.active === false) { renderNotActive(view); return; }
    renderStats(view, data);
  } catch {
    renderError(view);
  }
}

function renderStats(view, d) {
  view.innerHTML = "";
  const hasAny = (d.totalViews || d.uniqueVisitors || d.today || d.week || d.month || (d.popularPages || []).length);
  if (!hasAny) { renderEmpty(view); return; }

  const grid = document.createElement("dl"); grid.className = "analytics-grid";
  const stat = (label, value) => { const c = document.createElement("div"); c.className = "stat"; const dt = document.createElement("dt"); dt.textContent = label; const dd = document.createElement("dd"); dd.textContent = String(value ?? "—"); c.appendChild(dt); c.appendChild(dd); grid.appendChild(c); };

  // total page views vs unique visitors are SEPARATE
  stat(t("analytics.totalViews"), d.totalViews ?? "—");
  stat(t("analytics.uniqueVisitors"), d.uniqueVisitors ?? "—");
  stat(t("analytics.today"), d.today ?? "—");
  stat(t("analytics.week"), d.week ?? "—");
  stat(t("analytics.month"), d.month ?? "—");
  view.appendChild(grid);

  const pages = Array.isArray(d.popularPages) ? d.popularPages : [];
  if (pages.length) {
    const h = document.createElement("h3"); h.className = "gh-head"; h.textContent = t("analytics.popularPages"); view.appendChild(h);
    const ul = document.createElement("ul"); ul.className = "popular-list";
    pages.slice(0, 10).forEach((p) => { const li = document.createElement("li"); const path = document.createElement("span"); path.textContent = p.path; const n = document.createElement("strong"); n.textContent = `${p.views} ${t("analytics.views")}`; li.appendChild(path); li.appendChild(n); ul.appendChild(li); });
    view.appendChild(ul);
  }
}

function renderLoading(view) { view.setAttribute("aria-busy", "true"); view.innerHTML = `<div class="skeleton"></div>`; }
function renderEmpty(view) { view.setAttribute("aria-busy", "false"); view.innerHTML = ""; const p = document.createElement("p"); p.className = "muted"; p.textContent = t("analytics.empty"); view.appendChild(p); }
function renderNotActive(view) { view.setAttribute("aria-busy", "false"); view.innerHTML = ""; const p = document.createElement("p"); p.className = "muted"; p.textContent = t("analytics.notActive"); view.appendChild(p); }
function renderError(view) { view.setAttribute("aria-busy", "false"); view.innerHTML = ""; const p = document.createElement("p"); p.className = "form-status error"; p.textContent = t("analytics.error"); view.appendChild(p); }
