// 언어 전환. ?lang=en 또는 ?lang=ja 로 열 수 있고, 고른 언어는 기억해 둡니다.
(function () {
  "use strict";
  var nodes = document.querySelectorAll("[data-t]");
  var korean = Array.prototype.map.call(nodes, function (n) { return n.innerHTML; });
  var koreanTitle = document.title;

  function show(lang) {
    if (lang !== "en" && lang !== "ja") lang = "ko";
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(nodes, function (n, i) {
      var t = window.I18N[n.getAttribute("data-t")];
      n.innerHTML = lang !== "ko" && t ? t[lang] : korean[i];
    });
    document.title = lang === "ko" ? koreanTitle : window.I18N.title[lang];
    document.querySelectorAll(".lang button[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    return lang;
  }

  function saved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }

  document.querySelectorAll(".lang button[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = show(b.dataset.lang);
      try { localStorage.setItem("lang", lang); } catch (e) {}
      var url = new URL(location.href);
      if (lang === "ko") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    });
  });

  show(new URLSearchParams(location.search).get("lang") || saved());
})();
