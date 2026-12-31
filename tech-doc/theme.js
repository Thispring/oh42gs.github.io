// 다크 모드. 처음에는 기기 설정을 따르고, 단추를 누르면 고른 값을 기억합니다.
(function () {
  "use strict";
  var system = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() { try { return localStorage.getItem("tech-doc-theme"); } catch (e) { return null; } }
  function current() { return saved() || (system.matches ? "dark" : "light"); }

  function show(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var b = document.querySelector(".lang .theme");
    if (!b) return;
    b.setAttribute("aria-pressed", String(theme === "dark"));
    b.textContent = theme === "dark" ? "☀" : "☾";
  }

  // 본문을 그리기 전에 먼저 적용해 흰 화면이 번쩍이지 않게 합니다.
  show(current());

  document.addEventListener("DOMContentLoaded", function () {
    show(current());
    document.querySelector(".lang .theme").addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem("tech-doc-theme", next); } catch (e) {}
      show(next);
    });
  });

  system.addEventListener("change", function () { show(current()); });
})();
