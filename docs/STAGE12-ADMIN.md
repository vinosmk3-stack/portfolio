# STAGE 12 — Admin Dashboard (honest scaffolding; NOT VERIFIED)

Split from `docs/STAGE12.md`. (Earlier admin scaffolding.)

**Rules:** secure admin login; dashboard stats; CRUD project/skills/timeline/certificates; content mgmt; logout + session; **NOT accessible without authentication**; **no secret frontend**; **no fake statistics**; no breaking existing features; no stack swap w/o reason; backend+DB only if needed; one stage + test + docs + approval. **NOT implemented; NOT verified; NOT working.**

## Current honest state
- Existing 8 features preserved; repo has prior uncommitted work; not deployed; no admin; no auth; no DB.
- Scaffold: `admin/admin.html.example` (**not served**, `*.example`, `noindex`, no data, no functions); `admin/README.md`. **No active admin route.**

## Required configuration (NEEDS CONFIGURATION; not invented; no secret in chat)
1. **Auth provider** — Netlify Identity / external / custom **server-side**. Admin-only; **server-side session**; logout; rate limit; CSRF; **never trust frontend**. 
2. **Admin credentials** — set in provider/Netlify; **not chat**; **not frontend**. 
3. **Database + storage.** 
4. **Netlify access** + permission; **no deploy without approval.** 

## Architecture (not applied)
Static public + protected `/admin` (server-auth gated; `noindex`; `X-Robots-Tag`; CSP `frame-ancestors 'none'`); **server-side admin API**; DB; `/api/admin/*` session+role; admin activity log; rate limit. **No fake stats.** 

## Security
no secret frontend; server auth+authz; session + logout; CSRF; rate limit; validation + escaping; no `innerHTML` untrusted; **not accessible without auth**; minimal data. 

## Status
**NOT VERIFIED / NEEDS CONFIGURATION.** 
