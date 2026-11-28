/* ============================================================
   PORTFOLIO — Interactivity
   ============================================================ */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header, scroll progress, back to top ---------- */
  const header = document.getElementById("header");
  const progress = document.getElementById("scrollProgress");
  const toTop = document.getElementById("toTop");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    const y = window.scrollY;

    header.classList.toggle("is-scrolled", y > 12);
    toTop.classList.toggle("visible", y > 600);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";

    let current = "home";
    sections.forEach((section) => {
      if (y >= section.offsetTop - 140) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  function setMenu(open) {
    menuToggle.classList.toggle("open", open);
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    document.body.classList.toggle("menu-open", open);
  }

  menuToggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && nav.classList.contains("open")) {
      setMenu(false);
    }
  });

  /* ---------- Typing effect ---------- */
  const typeEl = document.getElementById("typeText");
  const roles = [
    "Creative Developer",
    "Frontend Engineer",
    "Problem Solver",
    "UI/UX Enthusiast",
  ];

  if (typeEl) {
    if (prefersReducedMotion) {
      typeEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const typeLoop = () => {
        const word = roles[roleIndex];

        if (!deleting) {
          charIndex++;
          typeEl.textContent = word.slice(0, charIndex);
          if (charIndex === word.length) {
            deleting = true;
            setTimeout(typeLoop, 1700);
            return;
          }
          setTimeout(typeLoop, 75);
        } else {
          charIndex--;
          typeEl.textContent = word.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeLoop, 350);
            return;
          }
          setTimeout(typeLoop, 35);
        }
      };

      typeLoop();
    }
  }

  /* ---------- Demo terminal (information only) ---------- */
  const terminalInput = document.getElementById("terminalInput");
  const terminalLive = document.getElementById("terminalLive");

  if (terminalInput && terminalLive) {
    const echo = (text, className) => {
      const line = document.createElement("p");
      if (className) line.className = className;
      line.textContent = text;
      terminalLive.appendChild(line);
    };

    const responses = {
      help: () => echo("Perintah: help, whoami, skills, contact, about, clear", "hint"),
      whoami: () => echo("Vino Afril Kinanda — Creative Developer"),
      about: () => echo("Frontend & backend, design system, dan UI/UX. Berbasis di Dumai, Indonesia."),
      skills: () => echo("HTML, CSS, JS/TS, React, Vue, Tailwind, Node, Python, SQL, Git, Docker.", "ok"),
      contact: () => echo("Email    : vinokinanda536@gmail.com\nGitHub   : github.com/vinosmk3-stack\nInstagram: instagram.com/vinz.zz1404", "ok"),
      clear: () => { terminalLive.textContent = ""; },
    };

    terminalInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;

      const raw = terminalInput.value.trim();
      terminalInput.value = "";
      if (!raw) return;

      echo("root@kinanda4:~$ " + raw, "cmd");

      const command = raw.toLowerCase().split(/\s+/)[0];
      const respond = responses[command];
      if (respond) {
        respond();
      } else {
        echo("Perintah tidak dikenal. Ketik 'help'.", "err");
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Marquee: duplicate for seamless loop ---------- */
  const marqueeInner = document.getElementById("marqueeInner");
  if (marqueeInner) {
    marqueeInner.innerHTML += marqueeInner.innerHTML;
  }

  /* ---------- Count-up stats ---------- */
  const statNums = document.querySelectorAll(".stat-num");

  const countUp = (el) => {
    const target = Number(el.dataset.count) || 0;

    if (prefersReducedMotion) {
      el.textContent = target;
      return;
    }

    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progressValue = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      el.textContent = Math.round(eased * target);
      if (progressValue < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const statObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            countUp(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNums.forEach((el) => statObserver.observe(el));
  } else {
    statNums.forEach(countUp);
  }

  /* ---------- Contact form (demo) ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (form) {
    const fields = form.elements;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.className = "form-status";
      status.textContent = "";

      form
        .querySelectorAll(".error")
        .forEach((field) => field.classList.remove("error"));

      const name = fields.name.value.trim();
      const email = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();
      let valid = true;

      if (!name) {
        fields.name.classList.add("error");
        valid = false;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fields.email.classList.add("error");
        valid = false;
      }
      if (!subject) {
        fields.subject.classList.add("error");
        valid = false;
      }
      if (!message) {
        fields.message.classList.add("error");
        valid = false;
      }

      if (!valid) {
        status.classList.add("error");
        status.textContent = "Oops! Isi semua kolom dengan benar ya.";
        return;
      }

      status.classList.add("success");
      status.textContent =
        "Terima kasih! Ini form demo — pesan belum benar-benar terkirim.";
      form.reset();
    });
  }
})();
