try {
  const savedTheme = localStorage.getItem("site-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch (error) {
  console.warn("Could not read the saved theme.", error);
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function setTheme(theme, save = false) {
    document.documentElement.dataset.theme = theme;
    const nextTheme = theme === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeToggle.setAttribute("title", `Switch to ${nextTheme} theme`);
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    themeToggleIcon.textContent = theme === "dark" ? "☀" : "☾";
    themeToggleLabel.textContent = nextTheme === "dark" ? "Dark" : "Light";
    themeColorMeta.content = theme === "dark" ? "#090b10" : "#f6f5f0";

    if (save) {
      try {
        localStorage.setItem("site-theme", theme);
      } catch (error) {
        console.warn("Could not save the selected theme.", error);
      }
    }
  }

  setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme, true);
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "site-theme") {
      setTheme(event.newValue === "dark" ? "dark" : "light");
    }
  });
}, { once: true });