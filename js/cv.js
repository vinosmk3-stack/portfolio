/* KINANDA4 2.0 — Download CV (honest).
   - If owner provides a real CV file (SITE.cvUrl), download it.
   - Else open a printable CV page generated ONLY from verified data; no
     fabricated experience. `window.print()` lets user save as PDF. */
import { SITE } from "./data.js";

export function initCv() {
  const trigger = () => {
    if (SITE.cvUrl) {
      const a = document.createElement("a");
      a.href = SITE.cvUrl; a.download = SITE.cvFileName; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
    } else {
      window.open("/cv.html", "_blank", "noopener");
    }
  };

  document.querySelectorAll("[data-download-cv]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      // if no real file, don't leave a broken href
      trigger();
    });
    // honest state when no CV asset exists
    if (!SITE.cvUrl) { el.setAttribute("title", "CV tercetak dari data terverifikasi"); }
  });

  document.addEventListener("k4:download-cv", trigger);

  // footer link fallback
  const footerCv = document.getElementById("footerCv");
  if (footerCv && !SITE.cvUrl) { /* keep /cv.html target */ }
}
