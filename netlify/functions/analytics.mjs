/* KINANDA4 2.0 — Netlify Function: privacy-first visitor analytics (FEATURE 7)
 * REAL counts only; no fake numbers; total page views vs unique visitors separate.
 * Privacy: no PII; visitor id hashed (SHA-256 + salt); IP NOT stored; minimal data;
 * respects client-side Do-Not-Track. Storage: Netlify Blobs if available, else
 * in-memory (non-persistent). `active:false` if no storage → UI shows honest empty.
 *
 * NOTE: persistence cannot be verified in this environment; no fake fallback.
 */
import { createHash } from "node:crypto";

const STORE_NAME = "k4-analytics";
const DOC_KEY = "stats";
let mem = null; // in-memory fallback
let store = null;
let storeResolved = false;

async function getStore() {
  if (storeResolved) return store;
  storeResolved = true;
  try { const { getStore: gs } = await import("@netlify/blobs"); store = gs(STORE_NAME); }
  catch { store = null; }
  return store;
}

function json(data, status = 200) { return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } }); }

function emptyState() { return { totalViews: 0, uniqueVisitors: {}, days: {}, pages: {} }; }

async function load() {
  const s = await getStore();
  if (s) { try { const d = await s.get(DOC_KEY, { type: "json" }); return d || emptyState(); } catch { return emptyState(); } }
  if (!mem) mem = emptyState(); return mem;
}
async function save(state) {
  const s = await getStore();
  if (s) { try { await s.setJSON(DOC_KEY, state); } catch {} } else { mem = state; }
}

function hashId(id) { return createHash("sha256").update(String(id) + (process.env.ANALYTICS_SALT || "k4")).digest("hex").slice(0, 32); }
function dayKey(ts) { return new Date(ts).toISOString().slice(0, 10); }

export default async (request, context) => {
  try {
    const url = new URL(request.url);
    const wantsStats = request.method === "GET" || url.searchParams.get("stats") === "1";

    if (wantsStats) {
      const s = await load();
      const sReady = !!(await getStore()) || !!mem;
      if (!sReady) return json({ active: false });
      const days = s.days || {};
      const todayKey = dayKey(Date.now());
      const sumRange = (n) => { let total = 0; for (let i = 0; i < n; i++) { const k = dayKey(Date.now() - i * 86400000); total += days[k]?.views || 0; } return total; };
      const uniqRange = (n) => { const set = new Set(); for (let i = 0; i < n; i++) { const k = dayKey(Date.now() - i * 86400000); (days[k]?.visitors || []).forEach((v) => set.add(v)); } return set.size; };
      const popularPages = Object.entries(s.pages || {}).map(([path, views]) => ({ path, views })).sort((a, b) => b.views - a.views).slice(0, 10);
      return json({
        active: true,
        totalViews: s.totalViews || 0,
        uniqueVisitors: Object.keys(s.uniqueVisitors || {}).length,
        today: days[todayKey]?.views || 0,
        week: sumRange(7),
        month: sumRange(30),
        todayUnique: days[todayKey]?.visitors?.length || 0,
        weekUnique: uniqRange(7),
        monthUnique: uniqRange(30),
        popularPages,
      });
    }

    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);

    let body; try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }

    const path = String(body?.path || "/").slice(0, 300);
    const hashed = body?.visitorId ? hashId(body.visitorId) : null; // anonymous; no IP
    const ts = typeof body?.ts === "number" ? body.ts : Date.now();
    const k = dayKey(ts);

    const s = await load();
    s.totalViews = (s.totalViews || 0) + 1;
    s.pages = s.pages || {}; s.pages[path] = (s.pages[path] || 0) + 1;
    s.days = s.days || {}; s.days[k] = s.days[k] || { views: 0, visitors: [] };
    s.days[k].views += 1;
    if (hashed) {
      s.uniqueVisitors = s.uniqueVisitors || {}; s.uniqueVisitors[hashed] = (s.uniqueVisitors[hashed] || 0) + 1;
      if (!s.days[k].visitors.includes(hashed)) s.days[k].visitors.push(hashed);
    }
    await save(s);
    return json({ ok: true });
  } catch {
    return json({ error: "analytics_error", active: false }, 200); // never break page; no fake
  }
};
