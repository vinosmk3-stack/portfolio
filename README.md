# KINANDA4 2.0 — Next Generation Developer Portfolio

Vino Afril Kinanda · Full Stack Developer. Modern dark + light, responsive,
accessible, fast, secure. **Static + vanilla + Netlify Functions. No framework.**

Live: https://kinanda4.netlify.app/

## Stack
- HTML5 + CSS3 + vanilla ES-module JavaScript (no build step, no framework)
- Netlify static hosting + Netlify Functions (`netlify/functions/*.mjs`)
- Google Fonts (Inter); optional serverless GitHub/AI/contact/analytics APIs

## Structure
```
index.html            main page
404.html              custom 404
cv.html               printable CV (verified data only; no fabricated history)
css/style.css         design system + responsive + dark/light + reduced motion
js/
  main.js             orchestrator
  data.js             verified data (no invented facts/levels/projects/dates)
  i18n.js             Indonesia / English
  theme.js            dark/light
  terminal.js         FEATURE 1 interactive terminal (safe simulation)
  projects.js         FEATURE 2 project case study + filters + search + detail
  github.js           FEATURE 3 GitHub live activity (cache, states, no fake)
  assistant.js        FEATURE 4 AI portfolio assistant (serverless; demo mode)
  skills.js           FEATURE 5 interactive skills map (no invented levels)
  palette.js          FEATURE 6 command palette (Ctrl/Cmd+K, ESC, search)
  analytics.js        FEATURE 7 privacy-first visitor analytics (no fake)
  journey.js          FEATURE 8 developer journey timeline (no invented dates)
  contact.js          secure contact + honest demo
  cv.js               Download CV
  ...
netlify/functions/    github.mjs · chat.mjs · contact.mjs · analytics.mjs
netlify.toml _headers _redirects
docs/DEPLOYMENT.md .env.example
```

## Eight features
1. Interactive Terminal (safe; `help about profile skills projects github contact clear date whoami`)
2. Project Case Study (real projects; filters; search; detail; no fabrication)
3. GitHub Live Activity (public API + optional serverless token; cache; loading/error/empty; no fake)
4. AI Portfolio Assistant (serverless key; clear **demo mode** if no AI; no key in frontend)
5. Interactive Skills Map (6 categories; no invented levels)
6. Command Palette (Ctrl/Cmd+K; ESC; live search; keyboard)
7. Visitor Analytics (real counts; separate views vs uniques; privacy; no fake; needs Netlify)
8. Developer Journey (real history; unknown dates marked)

## Honesty
No fake statistics, projects, skills, levels, dates, certificates, or analytics.
No secrets in frontend. Unknown data is shown as unknown.

## Local dev
No build. Serve statically (any static server) at project root. Frontend works
without `/api/*` (graceful honest fallbacks); features needing serverless run
on Netlify. `node --check` passes on all JS.

## Deploy
See `docs/DEPLOYMENT.md`.
