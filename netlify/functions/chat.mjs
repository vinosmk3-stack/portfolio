/* KINANDA4 2.0 — Netlify Function: AI Portfolio Assistant (FEATURE 4)
 * SECURITY: AI key (AI_API_KEY) stays server-side; never returned.
 * Input validation + rate limiting + honest output.
 * HONESTY: real AI only if AI_API_KEY + AI_BASE_URL + AI_MODEL set;
 * otherwise CLEAR demo mode using real portfolio data (no fake AI).
 */
const rate = new Map(); // per-instance simple rate limit (note: use Netlify Rate Limiting in prod)
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 20;

// Real, verified portfolio facts for honest demo retrieval (no fabrication).
const FACTS = {
  name: "Vino Afril Kinanda",
  role: "Full Stack Developer",
  location: "Dumai, Indonesia",
  email: "vinosmk3@gmail.com",
  github: "https://github.com/vinosmk3-stack",
  instagram: "https://instagram.com/vinz.zz1404",
  skills: ["HTML5","CSS3","JavaScript","TypeScript","React","Vue","Tailwind CSS","Node.js","Express","Python","REST API","SQL / NoSQL","Git","GitHub","Docker","CI/CD","Figma / UI/UX","PHP","Laravel","MySQL","VS Code","Web Security Fundamentals"],
  projects: ["KINANDA4 · Portfolio (kinanda4.netlify.app)","web-smk","web_smk_fix"],
  note: "Level kemampuan & detail project belum dikonfirmasi; tidak mengarang.",
};

function json(data, status = 200) { return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } }); }

function clientKey(request, context) {
  const ip = context?.ip || request.headers.get("x-nf-client-connection-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  return ip; // used ONLY transiently for rate limiting; NOT stored permanently; NOT logged
}

function rateLimited(key) {
  const now = Date.now();
  const rec = rate.get(key) || { count: 0, reset: now + WINDOW_MS };
  if (now > rec.reset) { rec.count = 0; rec.reset = now + WINDOW_MS; }
  rec.count++; rate.set(key, rec);
  return rec.count > MAX_PER_WINDOW;
}

function sanitize(s) { return String(s ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, 500); }

function demoAnswer(question) {
  const q = question.toLowerCase();
  const has = (...w) => w.some((x) => q.includes(x));
  if (has("siapa", "who", "nama", "name")) return `${FACTS.name}, ${FACTS.role}. ${FACTS.location}.`;
  if (has("kontak", "contact", "email", "hubungi")) return `Email: ${FACTS.email}\nGitHub: ${FACTS.github}\nInstagram: ${FACTS.instagram}`;
  if (has("skill", "teknologi", "technolog", "stack", "kemampuan")) return `Teknologi tercantum: ${FACTS.skills.join(", ")}. ${FACTS.note}`;
  if (has("project", "proyek", "karya", "portfolio")) return `Project asli: ${FACTS.projects.join(", ")}. ${FACTS.note}`;
  if (has("github")) return `GitHub: ${FACTS.github}.`;
  if (has("lokasi", "location")) return `${FACTS.location}.`;
  return "Maaf, saya tidak punya informasi itu. (Mode demo; tanya tentang profil, skill, project, teknologi, atau kontak.)";
}

export default async (request, context) => {
  const aiConfigured = !!(process.env.AI_API_KEY && process.env.AI_BASE_URL && process.env.AI_MODEL);

  if (request.method === "GET") return json({ ok: true, ai: aiConfigured, mode: aiConfigured ? "ai" : "demo" });

  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  if (rateLimited(clientKey(request, context))) return json({ error: "rate_limited" }, 429);

  let body;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }

  const message = sanitize(body?.message);
  if (!message) return json({ error: "empty_message" }, 400);

  const history = Array.isArray(body?.history) ? body.history.slice(-8).map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: sanitize(m.content).slice(0, 500) })) : [];

  if (aiConfigured) {
    try {
      const res = await fetch(process.env.AI_BASE_URL.replace(/\/+$/, "") + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.AI_API_KEY}` },
        body: JSON.stringify({
          model: process.env.AI_MODEL,
          messages: [
            { role: "system", content: `You are a portfolio assistant for ${FACTS.name}. Answer ONLY using these verified facts; never invent personal info. Facts: ${JSON.stringify(FACTS)}. If unsure, say you don't know.` },
            ...history,
            { role: "user", content: message },
          ],
          temperature: 0.3,
          max_tokens: 400,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const answer = data?.choices?.[0]?.message?.content?.trim();
        if (answer) return json({ answer, mode: "ai" });
      }
      // fall through to honest demo on provider error; no fabrication
    } catch { /* fall through to demo */ }
  }

  return json({ answer: demoAnswer(message), mode: "demo" });
};
