const $ = (selector, root = document) => root.querySelector(selector);

function setupTheme() {
  const key = "rocket-games-theme";
  const root = document.documentElement;
  const saved = (() => { try { return localStorage.getItem(key); } catch (_) { return null; } })();
  const initial = saved === "dark" || saved === "light" ? saved : (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const button = document.createElement("button");
  button.className = "theme-toggle-fab";
  button.type = "button";
  document.body.appendChild(button);
  const apply = theme => {
    root.dataset.theme = theme;
    const dark = theme === "dark";
    button.innerHTML = dark ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path></svg>' : '<svg viewBox="0 0 24 24"><path d="M20.5 15.3A8.5 8.5 0 0 1 8.7 3.5 8.5 8.5 0 1 0 20.5 15.3Z"></path></svg>';
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-label", button.title);
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = dark ? "#0e1117" : "#f5f6fa";
  };
  apply(initial);
  button.addEventListener("click", () => { const next = root.dataset.theme === "dark" ? "light" : "dark"; apply(next); try { localStorage.setItem(key,next); } catch (_) {} });
}

function setupNavigation() {
  const button = $("#menuToggle"), links = $("#navLinks");
  if (!button || !links) return;
  button.addEventListener("click", () => { const open = links.classList.toggle("open"); button.setAttribute("aria-expanded", String(open)); });
  links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); button.setAttribute("aria-expanded","false"); } });
}

document.addEventListener("DOMContentLoaded", () => {
  setupTheme();
  setupNavigation();
  $("#year").textContent = new Date().getFullYear();
});
