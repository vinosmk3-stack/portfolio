/* KINANDA4 2.0 — Netlify Function: contact form (secure + honest)
 * Server-side validation, output escaping, rate limiting, honeypot.
 * No secrets in frontend. HONEST: only reports `sent` if a delivery provider
 * actually accepted the message; otherwise `demo` (not "sent").
 */
const rate = new Map();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(data, status = 200) { return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } }); }
function sanitize(s, max) { return String(s ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max); }

export default async (request, context) => {
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  const ip = context?.ip || request.headers.get("x-nf-client-connection-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  const now = Date.now();
  const rec = rate.get(ip) || { count: 0, reset: now + WINDOW_MS };
  if (now > rec.reset) { rec.count = 0; rec.reset = now + WINDOW_MS; }
  rec.count++; rate.set(ip, rec); // transient only; not stored permanently
  if (rec.count > MAX_PER_WINDOW) return json({ error: "rate_limited" }, 429);

  let body;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }

  // honeypot: silently accept but don't process (anti-spam); not "sent"
  if (body?.website) return json({ sent: false, demo: true });

  const name = sanitize(body?.name, 100);
  const email = sanitize(body?.email, 200);
  const subject = sanitize(body?.subject, 200);
  const message = sanitize(body?.message, 5000);

  if (!name || !email || !emailRe.test(email) || !subject || !message) return json({ error: "invalid_fields" }, 400);

  // Optional delivery provider (server-side secret). Nothing is claimed sent without it.
  const webhook = process.env.CONTACT_WEBHOOK_URL || null;
  if (webhook) {
    try {
      const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, subject, message }) });
      if (res.ok) return json({ sent: true });
    } catch { /* fall through */ }
    return json({ sent: false, error: "delivery_failed" }, 502);
  }

  // No provider configured → honest demo, not "sent".
  return json({ sent: false, demo: true });
};
