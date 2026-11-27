(function () {
  // Keep the key in sync with SESSION_KEY in components/boot-intro.tsx.
  var key = "boot-intro";
  var path = window.location.pathname;
  var isHome =
    path === "/" ||
    path === "/index.html" ||
    path === "/en" ||
    path === "/en/" ||
    path === "/en/index.html";

  if (!isHome || window.location.hash) return;

  var reduce = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (error) {
    // Older browsers without matchMedia still get the intro.
  }
  if (reduce) return;

  var seen = false;
  try {
    seen = window.sessionStorage.getItem(key) === "seen";
  } catch (error) {
    // Blocked storage means the intro can only repeat per page load.
  }
  if (seen) return;

  var root = document.documentElement;
  root.setAttribute("data-intro", "play");

  try {
    window.sessionStorage.setItem(key, "seen");
  } catch (error) {
    // The intro still runs; the next load simply shows it again.
  }

  // Failsafe for a hydration failure: never leave the overlay covering the page
  // or its skip listeners attached. The component also removes both on finish.
  window.setTimeout(stop, 3200);

  // Skip works from the first paint, before React hydrates. Once the attribute
  // is gone the CSS hides the overlay and the component unmounts on hydration.
  var stopped = false;
  function stop() {
    if (stopped) return;
    stopped = true;
    root.removeAttribute("data-intro");
    window.removeEventListener("keydown", stop, true);
    window.removeEventListener("click", stop, true);
  }
  window.addEventListener("keydown", stop, true);
  window.addEventListener("click", stop, true);
})();
