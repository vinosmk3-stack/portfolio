# STAGE 12 — Netlify Environment Configuration Audit

**Project:** KINANDA4 2.0 / Vino Afril Kinanda portfolio  
**Scope:** audit only (no code changes, no deploy, no secret values created/printed).  
**Method:** identified from actual code references (`process.env.*`, `window.K4_*`) in repo files.

## Evidence (code references)
- `netlify/functions/chat.mjs`: `process.env.AI_API_KEY`, `process.env.AI_BASE_URL`, `process.env.AI_MODEL` (OpenAI-compatible `POST {AI_BASE_URL}/chat/completions`; `Authorization: Bearer ${AI_API_KEY}`; `model: AI_MODEL`).
- `netlify/functions/github.mjs`: `process.env.GITHUB_USERNAME` (fallback), `process.env.GITHUB_TOKEN` (optional, server-side only).
- `netlify/functions/contact.mjs`: `process.env.CONTACT_WEBHOOK_URL` (optional).
- `netlify/functions/analytics.mjs`: `process.env.ANALYTICS_SALT` (optional hash salt).
- `js/analytics.js`: `window.K4_CLOUDFLARE_ANALYTICS_TOKEN` (public Cloudflare Web Analytics site token; not a secret API key; injected via `js/config.js` per `js/config.example.js`).
- `js/github.js`: `window.K4_GITHUB_USERNAME` (frontend global fallback; not a Netlify server env var).
- `.env.example` also lists `AI_PROVIDER=OpenAI` and `K4_CLOUDFLARE_ANALYTICS_TOKEN=` as documentation; **`AI_PROVIDER` is NOT read by any function code**. `netlify.toml` defines function routing/bundler but no env var values.

## Environment / config variables (actual)

| Variable name | Digunakan oleh file apa (aktual) | Wajib / opsional | Cara memperoleh nilainya | Lokasi pengaturan di Netlify |
|---|---|---|---|---|
| `AI_API_KEY` | `netlify/functions/chat.mjs` (server-side; Bearer auth) | **Wajib** agar AI Assistant mode `ai` (real OpenAI). Jika kosong, fungsi kembali ke mode `demo` (honest fallback). | Dari OpenAI API account (API Keys). **Secret** — jangan di frontend/repo/chat. | Netlify Site configuration → **Environment variables** (secret). Scope Functions/build sesuai kebutuhan; fungsi membaca runtime env. |
| `AI_BASE_URL` | `netlify/functions/chat.mjs` (base URL `/chat/completions`) | **Wajib** bersama `AI_API_KEY` + `AI_MODEL` untuk real AI. (Kode butuh ketiganya true.) | Untuk OpenAI: `https://api.openai.com/v1` (sesuai `.env.example`/kode). | Netlify Site configuration → **Environment variables**. |
| `AI_MODEL` | `netlify/functions/chat.mjs` (`model` request body) | **Wajib** bersama `AI_API_KEY` + `AI_BASE_URL` untuk real AI. | Pilih model OpenAI yang tersedia di akun kamu (konfirmasi sendiri; jangan dikarang). | Netlify Site configuration → **Environment variables**. |
| `GITHUB_USERNAME` | `netlify/functions/github.mjs` (fallback username; query `?username=` juga didukung). Frontend juga punya fallback hardcode `vinosmk3-stack` (`js/github.js`/`js/data.js`). | **Opsional**. Kode fallback ke `vinosmk3-stack`. | Username GitHub pemilik repo. | Netlify Site configuration → **Environment variables** (opsional). |
| `GITHUB_TOKEN` | `netlify/functions/github.mjs` (server-side only; optional `Authorization` untuk rate limit lebih tinggi) | **Opsional**. Tanpa token tetap jalan (rate limit GitHub publik lebih rendah). | GitHub Personal Access Token (minimal scope read-only/public sesuai kebutuhan). **Secret**. | Netlify Site configuration → **Environment variables** (secret). |
| `CONTACT_WEBHOOK_URL` | `netlify/functions/contact.mjs` (optional forward ke webhook) | **Opsional**. Jika kosong, endpoint mengembalikan `received` (honest; not claiming delivered). Contact form utama memakai Netlify Forms (`index.html`/`js/contact.js`), bukan secret ini. | URL webhook penerima pesan (mis. automation/CRM) yang kamu kontrol. **Treat as sensitive URL** (jangan frontend). | Netlify Site configuration → **Environment variables**. |
| `ANALYTICS_SALT` | `netlify/functions/analytics.mjs` (salt hash id pengunjung) | **Opsional**. Kode fallback ke string default `"k4"`; dipakai hanya untuk endpoint analytics own (`/api/analytics*`), bukan Cloudflare provider. | Nilai random panjang yang kamu buat sendiri (secret-ish). | Netlify Site configuration → **Environment variables**. |

## Frontend/public config (BUKAN Netlify server env var)

| Variable name | Digunakan oleh file apa (aktual) | Wajib / opsional | Cara memperoleh nilainya | Lokasi pengaturan |
|---|---|---|---|---|
| `window.K4_CLOUDFLARE_ANALYTICS_TOKEN` (via `js/config.js`) | `js/analytics.js` (membaca token; inject beacon `https://static.cloudflareinsights.com/beacon.min.js` dengan `data-cf-beacon`). `js/config.example.js` mendokumentasikan. | **Wajib** agar Cloudflare Web Analytics aktif. Jika kosong/tidak ada, analytics **tidak aktif** (honest no-op). | Cloudflare Dashboard → Web Analytics → site token (public site token; **bukan secret API key**). | **Bukan Netlify env var.** Buat `js/config.js` (lokal/deploy artifact, jangan commit secret; token ini public tapi jangan hardcode di source tracked) berisi `window.K4_CLOUDFLARE_ANALYTICS_TOKEN = "<token>";`. `js/config.js` saat ini **tidak ada**. |
| `window.K4_GITHUB_USERNAME` | `js/github.js` (optional frontend override) | **Opsional**. Fallback ke `SITE.githubUsername` / `vinosmk3-stack`. | Username GitHub. | Frontend global (tidak perlu; tidak dikonfigurasi). |

## Dicatat tapi TIDAK dipakai kode
| Name | Evidence | Status |
|---|---|---|
| `AI_PROVIDER` | Ada di `.env.example` (`AI_PROVIDER=OpenAI`) | **Tidak direferensikan** oleh `process.env` di functions. Dokumentasi saja; tidak wajib oleh kode. |

## Netlify Forms (bukan env var)
- `index.html` form: `name="contact"`, `data-netlify="true"`, hidden `form-name="contact"`, honeypot `data-netlify-honeypot="website"`. `js/contact.js` POST urlencoded ke `/`.
- **Tidak ada env var/secret** dibutuhkan. Perlu **aktif/terdeteksi di Netlify** (site settings/forms) dan uji kirim real.

## Keamanan / exposure check
- **Secret server-side only (kode):** `AI_API_KEY`, `GITHUB_TOKEN` hanya di `netlify/functions/*` via `process.env`; tidak dikembalikan ke client. `CONTACT_WEBHOOK_URL`, `ANALYTICS_SALT` juga server-side.
- **Frontend:** tidak membaca secret API key; hanya `window.K4_CLOUDFLARE_ANALYTICS_TOKEN` (public token) dan `window.K4_GITHUB_USERNAME`.
- **Repo:** `.env` absent; `.gitignore` mengabaikan `.env`, `.env.local`, `.env.*.local`. `js/config.js` absent (tetapi **belum ada aturan ignore eksplisit** untuk `js/config.js` — perlu keputusan sebelum membuat file ber-token).
- **Tidak ada nilai secret dicetak/dibuat.**

## Status
Audit selesai. **Tidak ada kode diubah. Tidak ada deploy.** Konfigurasi Netlify/env yang belum siap tetap menjadi blocker verifikasi produksi (OpenAI real, Cloudflare real, Forms real). 
