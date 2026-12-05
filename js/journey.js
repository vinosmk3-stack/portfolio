/* KINANDA4 2.0 — FEATURE 8: Developer Journey Timeline.
   Real history only; unknown dates marked; no invented dates. */
import { JOURNEY } from "./data.js";
import { t, localized } from "./i18n.js";

export function initJourney() {
  const list = document.getElementById("timeline");
  if (!list) return;

  const render = () => {
    list.innerHTML = "";
    JOURNEY.forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item reveal visible" + (item.verified ? " is-verified" : "");

      const marker = document.createElement("span"); marker.className = "timeline-marker"; marker.setAttribute("aria-hidden", "true");

      const content = document.createElement("div"); content.className = "timeline-content";
      const meta = document.createElement("div"); meta.className = "timeline-meta";
      const date = document.createElement("time"); date.className = "timeline-date";
      if (item.realDate) { date.setAttribute("datetime", item.realDate); date.textContent = item.realDate; }
      else { date.textContent = t("journey.unknownDate"); }
      meta.appendChild(date);
      const flag = document.createElement("span"); flag.className = "timeline-flag" + (item.verified ? " ok" : "");
      flag.textContent = item.verified ? t("journey.verified") : t("journey.needsConfirmation");
      meta.appendChild(flag);

      const title = document.createElement("h3"); title.className = "timeline-title"; title.textContent = localized(item.title);
      const desc = document.createElement("p"); desc.className = "timeline-desc"; desc.textContent = localized(item.description) || "";

      const badges = document.createElement("div"); badges.className = "timeline-badges";
      (item.badges || []).forEach((b) => { const s = document.createElement("span"); s.className = "tech-badge"; s.textContent = b; badges.appendChild(s); });

      content.appendChild(meta); content.appendChild(title); content.appendChild(desc); content.appendChild(badges);

      if (item.note) { const note = document.createElement("p"); note.className = "timeline-note"; note.textContent = localized(item.note); content.appendChild(note); }

      if (item.repoUrl) {
        const link = document.createElement("a"); link.className = "link-arrow"; link.href = item.repoUrl; link.target = "_blank"; link.rel = "noopener";
        link.textContent = t("journey.viewRepo"); content.appendChild(link);
      }

      li.appendChild(marker); li.appendChild(content);
      list.appendChild(li);
    });
    observe();
  };

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const observe = () => {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    list.querySelectorAll(".timeline-item").forEach((el) => io.observe(el));
  };

  render();
  document.addEventListener("k4:langchange", render);
}
