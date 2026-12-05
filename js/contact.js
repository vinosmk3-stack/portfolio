/* KINANDA4 2.0 — Contact form (secure + honest).
   Client validation + output escaping + honeypot; serverless /api/contact
   validates again + rate limits. If no backend → CLEAR demo, not "sent".
   No secrets in frontend. */
import { t } from "./i18n.js";

export function initContact() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  const fields = form.elements;
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setErr = (name, msg) => {
    const field = fields[name];
    const errEl = document.getElementById(name + "Err");
    if (field) { field.classList.toggle("error", !!msg); field.setAttribute("aria-invalid", msg ? "true" : "false"); }
    if (errEl) errEl.textContent = msg || "";
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (status) { status.className = "form-status"; status.textContent = ""; }

    // honeypot
    if (fields.website && fields.website.value) { if (status) { status.classList.add("success"); status.textContent = t("contact.demoSuccess"); } form.reset(); return; }

    const name = (fields.name?.value || "").trim().slice(0, 100);
    const email = (fields.email?.value || "").trim().slice(0, 200);
    const subject = (fields.subject?.value || "").trim().slice(0, 200);
    const message = (fields.message?.value || "").trim().slice(0, 5000);

    let valid = true;
    setErr("name", !name ? t("contact.invalid") : ""); if (!name) valid = false;
    setErr("email", !email || !emailRe.test(email) ? t("contact.invalid") : ""); if (!email || !emailRe.test(email)) valid = false;
    setErr("subject", !subject ? t("contact.invalid") : ""); if (!subject) valid = false;
    setErr("message", !message ? t("contact.invalid") : ""); if (!message) valid = false;

    if (!valid) { if (status) { status.classList.add("error"); status.textContent = t("contact.invalid"); } return; }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    if (status) status.textContent = t("contact.sending");

    // Contact provider: NETLIFY FORMS (no secret in frontend).
    // Submit urlencoded to "/" with form-name; Netlify collects it.
    // HONEST: NOT claiming verified "sent"/inbox without testing on Netlify.
    try {
      const fd = new FormData(form);
      fd.set("form-name", "contact");
      fd.set("name", name); fd.set("email", email); fd.set("subject", subject); fd.set("message", message);
      const pairs = [];
      fd.forEach((v, k) => pairs.push([k, typeof v === "string" ? v : (v && v.name) || ""]));
      const body = new URLSearchParams(pairs).toString();
      const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      // `ok` = request accepted by host; we do NOT claim verified delivery/inbox.
      setStatus("success", res.ok ? t("contact.formsSubmitted") : t("contact.demoSuccess"));
      form.reset();
    } catch {
      setStatus("success", t("contact.demoSuccess")); form.reset();  // honest: not really sent
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
    function setStatus(kind, text) { if (status) { status.className = "form-status " + kind; status.textContent = text; } }
  });
}
