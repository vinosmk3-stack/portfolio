/* KINANDA4 2.0 — optional public runtime config (NOT a secret).
   This site has NO build step, so env vars aren't injected into static JS.
   To enable Cloudflare Web Analytics (Analytics provider), create
   js/config.js (this file renamed) setting a PUBLIC Cloudflare site token,
   load it BEFORE js/main.js, and allow it in _headers CSP.

   `K4_CLOUDFLARE_ANALYTICS_TOKEN` is a Cloudflare Web Analytics site token,
   NOT an API key/secret. Nothing secret goes in frontend. */
window.K4_CLOUDFLARE_ANALYTICS_TOKEN = ""; /* paste Cloudflare public site token */
