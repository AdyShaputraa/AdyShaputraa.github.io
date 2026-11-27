(function () {
  try {
    // Keep the key in sync with THEME_STORAGE_KEY in lib/theme.ts.
    var key = "theme";
    var theme = localStorage.getItem(key);
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    var root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  } catch (error) {
    // Storage can be unavailable in private mode; the CSS fallback still works.
  }
})();
