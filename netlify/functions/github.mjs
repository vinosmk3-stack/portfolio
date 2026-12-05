/* KINANDA4 2.0 — Netlify Function: GitHub proxy (FEATURE 3)
 * No token in frontend. Optional server-side GITHUB_TOKEN raises rate limits
 * and enables richer data; it is NEVER returned to the client.
 * Cache + honest errors; no fake data.
 */
const GITHUB_API = "https://api.github.com";
const cache = new Map(); // per-instance cache

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=300", ...headers } });
}

function mapRepo(r) {
  return {
    name: r.name || "",
    repoName: r.full_name || "",
    description: r.description || null,
    language: r.language || null,
    stars: typeof r.stargazers_count === "number" ? r.stargazers_count : 0,
    forks: typeof r.forks_count === "number" ? r.forks_count : 0,
    repoUrl: r.html_url || null,
    liveUrl: r.homepage || null,
    updatedAt: r.pushed_at || r.updated_at || null,
    createdAt: r.created_at || null,
    isFork: !!r.fork,
    topics: Array.isArray(r.topics) ? r.topics : [],
  };
}

async function gh(path, token) {
  const key = path;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.ts < 5 * 60 * 1000) return hit.data;
  const res = await fetch(GITHUB_API + path, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "kinanda4-portfolio",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) { const e = new Error("github_" + res.status); e.status = res.status; throw e; }
  const data = await res.json();
  cache.set(key, { ts: Date.now(), data });
  return data;
}

export default async (request, context) => {
  try {
    const url = new URL(request.url);
    const splat = url.pathname.replace(/^.*\/api\/github\/?/, "").replace(/^.*github\/?/, "").replace(/^\/+/, "");
    const username = (url.searchParams.get("username") || process.env.GITHUB_USERNAME || "vinosmk3-stack").replace(/[^a-zA-Z0-9-]/g, "");
    const token = process.env.GITHUB_TOKEN || null; // server-side only
    if (!username) return json({ error: "missing_username" }, 400);

    if (splat.startsWith("user")) {
      const u = await gh(`/users/${username}`, token);
      return json({ login: u.login, name: u.name || null, public_repos: u.public_repos ?? 0, followers: u.followers ?? 0, html_url: u.html_url, avatar_url: u.avatar_url, created_at: u.created_at });
    }
    // default: repos
    const repos = await gh(`/users/${username}/repos?per_page=100&sort=updated&type=public`, token);
    return json(Array.isArray(repos) ? repos.filter((r) => !r.private).map(mapRepo) : []);
  } catch (err) {
    // honest error; no fake data
    return json({ error: "github_unavailable", status: err?.status || 502 }, 502);
  }
};
