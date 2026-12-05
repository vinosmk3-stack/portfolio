# KINANDA4 2.0 — Netlify Deployment

Static site + Netlify Functions. **No build step. No secrets in frontend.**

## Build settings (Netlify UI or `netlify.toml`)
- **Base directory:** repo root
- **Build command:** *(empty)*
- **Publish directory:** `.`
- **Functions directory:** `netlify/functions` (see `netlify.toml`)
- **Node version:** 18+ (functions run on Netlify-managed Node)

`netlify.toml` already encodes publish, functions, redirects for `/api/*`, and
a custom `404.html`. `_headers` adds security headers + CSP. `_redirects`
adds `/cv`. Review CSP in `_headers` if you add third-party scripts.

## Environment variables (Netlify UI → Site settings → Environment variables)
Set in **scope: Functions** where relevant. See `.env.example`. **No secret is
read by frontend code.**

| Variable | Used by | Required? | Notes |
|---|---|---|---|
| `GITHUB_USERNAME` | `github.mjs`, Feature 3 | no | default `vinosmk3-stack`; single place to change user. Also configurable in `js/data.js`. |
| `GITHUB_TOKEN` | `github.mjs` | no | **server-side only**; raises rate limits; enables richer data; **never returned**. Omit for public-only. |
| `AI_API_KEY` | `chat.mjs`, Feature 4 | no | **server-side only**. Real AI only if `AI_API_KEY`+`AI_BASE_URL`+`AI_MODEL` set; else **clear demo mode**. Never in frontend. |
| `AI_BASE_URL` | `chat.mjs` | no | e.g. `https://api.openai.com/v1`. |
| `AI_MODEL` | `chat.mjs` | no | model name. |
| `CONTACT_WEBHOOK_URL` | `contact.mjs` | no | if unset, contact returns honest `demo`, **not `sent`**. |
| `ANALYTICS_SALT` | `analytics.mjs`, Feature 7 | no | salt for SHA-256 hashing anonymous visitor id. **IP not stored.** |
| `CONTACT_*` | `contact.mjs` | no | optional provider wiring. |

## Analytics storage (Feature 7)
`analytics.mjs` uses **Netlify Blobs** (`@netlify/blobs`, available in Netlify
Functions runtime) store `k4-analytics`. Without it, **in-memory fallback**
(non-persistent) — UI shows honest data/empty, **never fake numbers**. If no
backend, client shows **"Analytics belum aktif."** No PII; visitor id hashed;
IP not stored permanently; respects Do-Not-Track / Global Privacy Control.
**Persistence must be verified on Netlify**; it is not verifiable in local dev.

## Honesty guarantees
- No fabricated stats/projects/skills/dates/certificates. Unknown → marked.
- No secret in frontend. No `innerHTML` with untrusted data.
- Contact / AI / analytics never report success without a real backend result.

## Verify after deploy
`/` 200 · `/cv.html` · `/404.html` on unknown · `/robots.txt` · `/sitemap.xml`
· `/api/github/user`, `/api/github/repos` (no token leak) · `/api/chat`
(GET → `{ai}`; POST honest `mode`) · `/api/contact` (`sent` only if delivered)
· `/api/analytics/stats` (`active`, real numbers or empty).


## STAGE 11.2 configuration
- **Identity:** Full Stack Developer. **Public email:** vinosmk3@gmail.com.
- **AI Provider OpenAI:** AI_PROVIDER=OpenAI, AI_API_KEY(secret server), AI_BASE_URL=https://api.openai.com/v1, AI_MODEL.
- **Contact provider Netlify Forms:** 
ame="contact" data-netlify="true", hidden orm-name=contact, data-netlify-honeypot, urlencoded POST /; enable in Netlify; **no secret**; verify inbox; **not claiming sent**. Optional CONTACT_WEBHOOK_URL.
- **Analytics provider Cloudflare Web Analytics:** privacy; no fake; conditional snippet; K4_CLOUDFLARE_ANALYTICS_TOKEN(public,not secret) inject via js/config.js (no build); _headers CSP script-src/connect-src *.cloudflareinsights.com + cloudflareinsights.com; **not active + NOT VERIFIED**. Optional ANALYTICS_SALT.
- See docs/STAGE11.md.