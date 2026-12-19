(() => {
  "use strict";

  function readThemePreference() {
    try {
      const saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  }

  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const photo = document.querySelector(".about__photo");
  const copyrightYear = document.getElementById("copyright-year");
  const systemTheme = matchMedia("(prefers-color-scheme: dark)");
  let preference = readThemePreference();

  if (copyrightYear) {
    const year = String(new Date().getFullYear());
    copyrightYear.textContent = year;
    copyrightYear.dateTime = year;
  }

  function applyTheme(theme) {
    root.classList.add("theme-switching");
    root.dataset.theme = theme;
    if (photo) photo.src = `assets/profile_${theme}.jpg`;
    if (button) {
      const dark = theme === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    }
    void root.offsetHeight;
    root.classList.remove("theme-switching");
  }

  applyTheme(preference || (systemTheme.matches ? "dark" : "light"));

  if (button) {
    button.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(preference);
      try {
        localStorage.setItem("theme", preference);
      } catch {}
    });
  }

  systemTheme.addEventListener("change", (event) => {
    if (!preference) applyTheme(event.matches ? "dark" : "light");
  });
})();
