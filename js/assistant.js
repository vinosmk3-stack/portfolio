/* ============================================================
   KINANDA4 2.0 — FEATURE 4: AI Portfolio Assistant
   - Floating chat button + modern window + typing indicator + history (session)
     + suggested questions + responsive.
   - SECURITY: no AI key in frontend; calls serverless /api/chat if available.
   - HONESTY: if no AI backend, CLEAR demo mode; answers from real portfolio
     data (retrieval); never invents personal info; rate-limited; input-validated.
   ============================================================ */
import { SITE, SKILLS, PROJECTS } from "./data.js";
import { t } from "./i18n.js";

const SUGGESTED_ID = [
  "Siapa Vino Afril Kinanda?",
  "Apa skill utama kamu?",
  "Ceritakan tentang project kamu.",
  "Teknologi apa yang kamu pakai?",
  "Bagaimana cara menghubungi kamu?",
];
const SUGGESTED_EN = [
  "Who is Vino Afril Kinanda?",
  "What are your main skills?",
  "Tell me about your projects.",
  "What technologies do you use?",
  "How can I contact you?",
];

let sessionHistory = [];
let mode = "demo"; // "ai" | "demo"

export function initAssistant() {
  const root = document.getElementById("assistant");
  const fab = document.getElementById("assistantFab");
  const panel = document.getElementById("assistantPanel");
  const closeBtn = document.getElementById("assistantClose");
  const form = document.getElementById("assistantForm");
  const input = document.getElementById("assistantInput");
  const log = document.getElementById("assistantLog");
  const suggest = document.getElementById("assistantSuggest");
  const modeEl = document.getElementById("assistantMode");
  const noteEl = document.getElementById("assistantNote");
  if (!root || !fab || !panel) return;

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const setOpen = (open) => {
    panel.hidden = !open;
    fab.setAttribute("aria-expanded", String(open));
    const sr = fab.querySelector(".sr-only"); if (sr) sr.textContent = open ? t("assistant.close") : t("assistant.open");
    if (open) { renderSuggested(); requestAnimationFrame(() => input?.focus()); }
  };

  fab.addEventListener("click", () => setOpen(panel.hidden));
  closeBtn?.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) setOpen(false); });

  const renderSuggested = () => {
    if (!suggest) return;
    suggest.innerHTML = "";
    const list = (document.documentElement.lang === "en" ? SUGGESTED_EN : SUGGESTED_ID);
    list.forEach((q) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "suggest-chip"; b.textContent = q;
      b.addEventListener("click", () => { input.value = q; ask(q); });
      suggest.appendChild(b);
    });
  };

  const appendMsg = (role, text) => {
    const msg = document.createElement("div"); msg.className = `msg msg-${role}`;
    const p = document.createElement("p"); p.textContent = text; msg.appendChild(p);   // XSS-safe
    log.appendChild(msg); log.scrollTop = log.scrollHeight;
    return msg;
  };

  const appendTyping = () => {
    const msg = document.createElement("div"); msg.className = "msg msg-bot typing"; msg.innerHTML = `<span></span><span></span><span></span>`;
    log.appendChild(msg); log.scrollTop = log.scrollHeight; return msg;
  };

  const setMode = (m) => {
    mode = m;
    if (modeEl) modeEl.textContent = m === "ai" ? "AI" : t("assistant.demoMode");
    if (noteEl) { noteEl.textContent = m === "ai" ? "" : t("assistant.demoNote"); noteEl.hidden = m === "ai"; }
  };

  const ask = async (rawQuestion) => {
    const question = sanitize(rawQuestion);
    if (!question) return;
    input.value = "";
    appendMsg("user", question);
    const typing = appendTyping();
    try {
      const answer = await getAnswer(question, sessionHistory);
      typing.remove();
      appendMsg("bot", answer.text);
      if (answer.mode) setMode(answer.mode);
      sessionHistory.push({ role: "user", content: question });
      sessionHistory.push({ role: "assistant", content: answer.text });
      sessionHistory = sessionHistory.slice(-20);   // keep session history bounded
    } catch (err) {
      typing.remove();
      const status = err?.status;
      appendMsg("bot", status === 429 ? t("assistant.rateLimited") : t("assistant.error"));
    }
  };

  form?.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });

  // init
  setMode("demo");
  renderSuggested();
  appendMsg("bot", t("assistant.subtitle"));
  // probe backend capability without exposing keys; fall back to demo honestly
  probeBackend().then((ok) => setMode(ok ? "ai" : "demo"));
}

async function getAnswer(question, history) {
  // Try serverless AI first (key stays server-side). No key in frontend.
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question, history: history.slice(-8) }),
    });
    if (res.status === 429) throw { status: 429 };
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.answer === "string" && data.answer.trim()) {
        return { text: data.answer, mode: data.mode === "ai" ? "ai" : "demo" };
      }
      // backend responded but no real AI → demo from server
      if (data && data.mode === "demo" && data.answer) return { text: data.answer, mode: "demo" };
    }
  } catch (e) { if (e?.status === 429) throw e; /* fall through to local demo */ }

  // Honest local DEMO mode: retrieval over real portfolio data; no fake AI.
  return { text: localAnswer(question), mode: "demo" };
}

async function probeBackend() {
  try { const res = await fetch("/api/chat", { method: "GET" }); if (!res.ok) return false; const d = await res.json(); return !!d.ai; }
  catch { return false; }
}

function sanitize(s) { return String(s ?? "").replace(/\s+/g, " ").trim().slice(0, 500); }

/* Simple, truthful retrieval (NOT a claim of real AI). Answers only from real data. */
function localAnswer(question) {
  const q = question.toLowerCase();
  const id = document.documentElement.lang !== "en";

  const has = (...words) => words.some((w) => q.includes(w));

  if (has("siapa", "who", "nama", "name")) return id ? `${SITE.owner}, ${SITE.role}. Berbasis di ${SITE.location}.` : `${SITE.owner}, ${SITE.role}. Based in ${SITE.location}.`;
  if (has("lokasi", "location", "dimana", "where")) return `${SITE.location}.`;
  if (has("kontak", "contact", "email", "hubungi", "reach")) return id ? `Email: ${SITE.email}\nGitHub: ${SITE.githubUrl}\nInstagram: ${SITE.instagramUrl}` : `Email: ${SITE.email}\nGitHub: ${SITE.githubUrl}\nInstagram: ${SITE.instagramUrl}`;
  if (has("github")) return `GitHub: ${SITE.githubUrl} (@${SITE.githubUsername}).`;
  if (has("skill", "kemampuan", "teknologi", "technolog", "stack", "tools")) {
    const names = [...new Set(SKILLS.map((s) => s.name))].slice(0, 18).join(", ");
    return (id ? "Teknologi yang tercantum: " : "Listed technologies: ") + names + ". " + (id ? "Level belum dikonfirmasi." : "Level not confirmed.");
  }
  if (has("project", "proyek", "portfolio", "karya")) {
    const names = PROJECTS.map((p) => p.name).join(", ");
    return (id ? "Project asli: " : "Real projects: ") + names + ". " + (id ? "Detail yang belum tersedia ditandai." : "Unavailable details are marked.");
  }
  if (has("role", "kerja", "job", "developer", "kamu siapa", "profil", "profile", "about", "tentang")) {
    return id ? `${SITE.owner} adalah ${SITE.role} yang membangun pengalaman digital cepat & aksesibel; frontend & backend.` : `${SITE.owner} is a ${SITE.role} building fast, accessible digital experiences; frontend & backend.`;
  }
  return t("assistant.noAnswer");
}
