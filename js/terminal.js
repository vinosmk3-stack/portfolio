/* ============================================================
   KINANDA4 2.0 — FEATURE 1: Interactive Terminal
   Safe simulation ONLY. No OS/shell execution. No dangerous commands.
   Commands: help about profile skills projects github contact clear date whoami
   Features: history (up/down), auto-scroll, live output, unknown handling.
   ============================================================ */
import { SITE } from "./data.js";
import { t } from "./i18n.js";

const COMMANDS = ["help", "about", "profile", "skills", "projects", "github", "contact", "clear", "date", "whoami"];

export function initTerminal() {
  const input = document.getElementById("terminalInput");
  const live = document.getElementById("terminalLive");
  if (!input || !live) return;

  const history = [];
  let historyIndex = -1;

  const scroll = () => { live.scrollTop = live.scrollHeight; const term = input.closest(".terminal"); if (term) term.scrollTop = term.scrollHeight; };

  const echo = (text, className) => {
    const line = document.createElement("p");
    if (className) line.className = className;
    line.textContent = text;            // textContent: XSS-safe
    live.appendChild(line);
    scroll();
  };

  const respond = (raw) => {
    const command = raw.trim().toLowerCase().split(/\s+/)[0];

    switch (command) {
      case "help":
        echo("Perintah: " + COMMANDS.join(", "), "hint");
        echo("Simulasi terminal informasi. Tidak menjalankan perintah sistem.", "hint");
        break;
      case "about":
        echo(`${SITE.owner} · ${SITE.role}. ${SITE.location}.`);
        break;
      case "profile":
        echo(`name: ${SITE.owner}\nrole: ${SITE.role}\nbase: ${SITE.location}\nmode: frontend · backend`, "ok");
        break;
      case "skills":
        echo("HTML, CSS, JavaScript, Tailwind, React, Vue, Node, Express, Python, REST API, SQL/NoSQL, Git, GitHub, Docker, CI/CD.", "ok");
        break;
      case "projects": {
        const names = ["KINANDA4 · Portfolio", "web-smk", "web_smk_fix"].join(", ");
        echo(`Project asli: ${names}. Ketik 'help' / lihat section Projects.`, "ok");
        break;
      }
      case "github":
        echo(`GitHub: ${SITE.githubUrl}`, "ok");
        break;
      case "contact":
        echo(`Email    : ${SITE.email}\nGitHub   : ${SITE.githubUrl.replace("https://", "")}\nInstagram: ${SITE.instagramUrl.replace("https://", "")}`, "ok");
        break;
      case "clear":
        live.textContent = "";      // safe clearing
        break;
      case "date":
        echo(new Date().toString());
        break;
      case "whoami":
        echo(`${SITE.owner} · ${SITE.role}`);
        break;
      default:
        echo("Perintah tidak dikenal. Ketik 'help'.", "err");
    }
  };

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const raw = input.value;
      input.value = "";
      if (!raw.trim()) return;
      echo("root@kinanda4:~$ " + raw, "cmd");
      history.unshift(raw);
      historyIndex = -1;
      respond(raw);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length && historyIndex < history.length - 1) { historyIndex++; input.value = history[historyIndex]; }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex > 0) { historyIndex--; input.value = history[historyIndex]; }
      else { historyIndex = -1; input.value = ""; }
    }
  });
}

export const TERMINAL_COMMANDS = COMMANDS;
