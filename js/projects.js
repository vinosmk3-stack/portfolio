/* KINANDA4 2.0 — FEATURE 2: Project Case Study.
   Real projects only. Filters (category + technology + search), responsive
   cards, detail dialog. Unknown fields render honestly, never fabricated. */
import { PROJECTS, SITE } from "./data.js";
import { t, localized } from "./i18n.js";
import { fetchGithubRepos } from "./github.js";

const ACCENTS = ["var(--purple,#a8327d)", "var(--blue-bright)", "var(--green-bright)", "var(--orange-bright)", "var(--teal-bright)"];

let repoOgCache = new Map();

function repoOgImage(repoFullName) {
  // GitHub auto-generated OpenGraph image for a repo (public). Not a fake screenshot we created.
  return `https://opengraph.githubassets.com/1/${repoFullName}`;
}

function safeUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url, location.href);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u.href;
  } catch { return null; }
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function field(label, value, missingText) {
  const wrap = el("div", "cs-field");
  wrap.appendChild(el("span", "cs-label", label));
  if (value == null || (Array.isArray(value) && value.length === 0) || value === "") {
    wrap.appendChild(el("span", "cs-missing", missingText || t("projects.notProvided")));
  } else if (Array.isArray(value)) {
    const list = el("ul", "cs-list");
    value.forEach((v) => list.appendChild(el("li", null, v)));
    wrap.appendChild(list);
  } else {
    wrap.appendChild(el("span", "cs-value", value));
  }
  return wrap;
}

export async function initProjects() {
  const grid = document.getElementById("projectsGrid");
  const empty = document.getElementById("projectsEmpty");
  const search = document.getElementById("projectSearch");
  const catSel = document.getElementById("projectCategory");
  const techSel = document.getElementById("projectTech");
  const dialog = document.getElementById("projectDialog");
  if (!grid) return;

  // skeleton while we (optionally) merge live GitHub repos
  grid.innerHTML = `<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>`;

  let projects = [...PROJECTS];

  // Merge live GitHub repos we don't already list (honest, no fabrication).
  try {
    const repos = await fetchGithubRepos();
    const known = new Set(projects.map((p) => p.repoName?.toLowerCase()));
    for (const r of repos) {
      if (!r.repoName) continue;
      if (known.has(r.repoName.toLowerCase())) {
        // enrich existing entry with live repo fields where unknown
        const p = projects.find((x) => x.repoName?.toLowerCase() === r.repoName.toLowerCase());
        if (p) {
          if (p.technologies.length === 0 && r.language) p.technologies = [r.language];
          if (!p.description?.id && r.description) p.description = { id: r.description, en: r.description };
        }
        continue;
      }
      projects.push({
        id: "gh-" + r.repoName.replace(/\W+/g, "-"),
        name: r.name,
        slug: r.name,
        thumbnail: null,
        description: r.description ? { id: r.description, en: r.description } : null,
        goal: null,
        technologies: r.language ? [r.language] : [],
        category: "web",
        features: [],
        challenges: null,
        solution: null,
        results: null,
        liveUrl: r.liveUrl,
        repoUrl: r.repoUrl,
        repoName: r.repoName,
        source: "github-live",
        verified: false,
      });
    }
  } catch { /* keep local real data; no fake data on error */ }

  // populate filters
  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
  const techs = [...new Set(projects.flatMap((p) => p.technologies || []))].sort();
  fillSelect(catSel, categories, t("projects.allCategories"));
  fillSelect(techSel, techs, t("projects.allTech"));

  const render = () => {
    const q = (search?.value || "").trim().toLowerCase();
    const cat = catSel?.value || "";
    const tech = techSel?.value || "";
    const filtered = projects.filter((p) => {
      const hay = `${p.name} ${localized(p.description) || ""} ${(p.technologies || []).join(" ")}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (cat && p.category !== cat) return false;
      if (tech && !(p.technologies || []).includes(tech)) return false;
      return true;
    });

    grid.innerHTML = "";
    if (empty) empty.hidden = filtered.length > 0;

    filtered.forEach((p, i) => {
      const card = el("article", "project-card reveal visible");
      card.style.setProperty("--accent", ACCENTS[i % ACCENTS.length]);

      const media = el("div", "project-media");
      const thumb = p.thumbnail || (p.repoName ? repoOgImage(p.repoName) : null);
      const safeThumb = safeUrl(thumb);
      if (safeThumb) {
        const img = document.createElement("img");
        img.src = safeThumb; img.alt = `Thumbnail ${p.name}`; img.loading = "lazy"; img.decoding = "async";
        img.addEventListener("error", () => { media.replaceChildren(el("span", "project-media-fallback", "🗂️")); });
        media.appendChild(img);
      } else {
        media.appendChild(el("span", "project-media-fallback", "🗂️"));
      }

      const body = el("div", "project-body");
      body.appendChild(el("h3", "project-title", p.name));
      const desc = el("p", "project-desc");
      desc.textContent = localized(p.description) || t("projects.notProvided");
      body.appendChild(desc);

      const techRow = el("div", "project-tech");
      (p.technologies || []).forEach((techName) => techRow.appendChild(el("span", "tech-badge", techName)));
      if (!(p.technologies || []).length) techRow.appendChild(el("span", "tech-badge muted-badge", t("projects.notProvided")));
      body.appendChild(techRow);

      const actions = el("div", "project-actions");
      const live = safeUrl(p.liveUrl);
      const repo = safeUrl(p.repoUrl);
      if (live) { const a = el("a", "btn btn-ghost btn-sm", t("projects.liveDemo")); a.href = live; a.target = "_blank"; a.rel = "noopener"; actions.appendChild(a); }
      if (repo) { const a = el("a", "btn btn-ghost btn-sm", t("projects.repository")); a.href = repo; a.target = "_blank"; a.rel = "noopener"; actions.appendChild(a); }
      const detailBtn = el("button", "btn btn-dark btn-sm", t("projects.viewDetails"));
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openDetail(p));
      actions.appendChild(detailBtn);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  };

  const openDetail = (p) => {
    if (!dialog) return;
    const body = document.getElementById("projectDialogBody");
    body.innerHTML = "";
    const title = el("h3", "dialog-title", p.name); title.id = "projectDialogTitle";
    body.appendChild(title);
    const desc = el("p", null, localized(p.description) || t("projects.notProvided"));
    body.appendChild(desc);

    body.appendChild(field(t("projects.goal"), localized(p.goal)));
    body.appendChild(field(t("projects.tech"), p.technologies));
    body.appendChild(field(t("projects.features"), p.features));
    body.appendChild(field(t("projects.challenges"), localized(p.challenges)));
    body.appendChild(field(t("projects.solution"), localized(p.solution)));
    body.appendChild(field(t("projects.results"), localized(p.results)));

    const links = el("div", "project-actions");
    const live = safeUrl(p.liveUrl); const repo = safeUrl(p.repoUrl);
    if (live) { const a = el("a", "btn btn-ghost btn-sm", t("projects.liveDemo")); a.href = live; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); }
    if (repo) { const a = el("a", "btn btn-ghost btn-sm", t("projects.repository")); a.href = repo; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); }
    body.appendChild(links);

    if (!p.verified) body.appendChild(el("p", "cs-missing", t("projects.pending")));

    if (typeof dialog.showModal === "function") dialog.showModal();
    document.getElementById("projectDialogClose")?.focus();
  };

  search?.addEventListener("input", render);
  catSel?.addEventListener("change", render);
  techSel?.addEventListener("change", render);
  document.getElementById("projectDialogClose")?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  document.addEventListener("k4:langchange", render);

  render();
}

function fillSelect(sel, values, allLabel) {
  if (!sel) return;
  const current = sel.value;
  sel.innerHTML = "";
  const opt0 = document.createElement("option"); opt0.value = ""; opt0.textContent = allLabel; sel.appendChild(opt0);
  values.forEach((v) => { const o = document.createElement("option"); o.value = v; o.textContent = v; sel.appendChild(o); });
  sel.value = current || "";
}
