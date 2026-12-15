/* Theme switch and copy-email button. The site works fully without this file. */
(function () {
  "use strict";
  var root = document.documentElement;

  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
      var now = root.dataset.theme || (systemDark ? "dark" : "light");
      var next = now === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("mr_portfolio_theme", next); } catch (e) { /* storage blocked */ }
    });
  }

  var copy = document.getElementById("copyEmail");
  var status = document.getElementById("copyStatus");
  if (copy && status && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(copy.dataset.email).then(
        function () { status.textContent = copy.dataset.done; },
        function () { status.textContent = copy.dataset.email; }
      );
    });
  }
})();
