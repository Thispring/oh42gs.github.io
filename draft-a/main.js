// 화면 그리기와 언어 전환. 글은 content.js에서 고칩니다.
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.dataset.page;
  var query = new URLSearchParams(location.search);
  var lang = query.get("lang") || read() || "ko";
  if (lang !== "en") lang = "ko";

  // 색 비교 시안. 색을 정하면 THEMES, theme, renderThemes 를 지웁니다.
  var THEMES = [["", { ko: "기존", en: "Current" }], ["orange", { ko: "원색 주황", en: "Orange" }],
    ["yellow", { ko: "노랑", en: "Yellow" }], ["mix", { ko: "주황+노랑", en: "Mix" }]];
  var theme = query.get("theme") || "";
  if (!THEMES.some(function (x) { return x[0] === theme; })) theme = "";
  if (theme) document.documentElement.dataset.theme = theme;

  function read() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem("lang", v); } catch (e) { /* 저장 불가 환경 */ } }

  // { ko, en } 이면 현재 언어를, 아니면 값을 그대로 돌려줍니다.
  function t(v) { return v && typeof v === "object" && "ko" in v ? v[lang] : v; }
  function ui(key) { return t(S.ui[key]); }

  function el(tag, attrs) {
    var node = document.createElement(tag);
    for (var key in attrs || {}) {
      if (attrs[key] != null) node.setAttribute(key, attrs[key]);
    }
    for (var i = 2; i < arguments.length; i++) add(node, arguments[i]);
    return node;
  }
  function add(parent, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) child.forEach(function (c) { add(parent, c); });
    else parent.appendChild(child.nodeType ? child : document.createTextNode(child));
  }

  function href(path, hash) {
    var extra = [];
    if (lang === "en") extra.push("lang=en");
    if (theme) extra.push("theme=" + theme);
    var tail = extra.length ? (path.indexOf("?") > -1 ? "&" : "?") + extra.join("&") : "";
    return path + tail + (hash ? "#" + hash : "");
  }

  function renderThemes() {
    var box = document.querySelector(".themes");
    if (!box) {
      box = el("div", { class: "themes", role: "group", "aria-label": "Color theme" });
      document.querySelector(".banner").appendChild(box);
    }
    box.replaceChildren.apply(box, THEMES.map(function (x) {
      var button = el("button", { type: "button", "aria-pressed": String(x[0] === theme) }, t(x[1]));
      button.addEventListener("click", function () {
        theme = x[0];
        if (theme) document.documentElement.dataset.theme = theme;
        else delete document.documentElement.dataset.theme;
        var url = new URL(location.href);
        if (theme) url.searchParams.set("theme", theme);
        else url.searchParams.delete("theme");
        history.replaceState(null, "", url);
        query = new URLSearchParams(url.search);
        render();
      });
      return button;
    }));
  }

  // 창(window) 모양 패널
  function panel(id, title) {
    var body = el("div", { class: "panel-body" });
    for (var i = 2; i < arguments.length; i++) add(body, arguments[i]);
    return el("section", { class: "panel", id: id },
      el("header", { class: "panel-bar" },
        el("h2", null, title),
        el("span", { class: "panel-dots", "aria-hidden": "true" }, el("i"), el("i"), el("i"))),
      body);
  }

  function period(p) { return p.start + " ~ " + (p.end || ui("ongoing")); }
  function chips(list) { return el("ul", { class: "chips" }, list.map(function (x) { return el("li", null, x); })); }

  function thumb(p) {
    var box = el("div", { class: "thumb" }, el("span", null, p.title));
    if (p.youtube) {
      box.appendChild(el("img", { src: "https://i.ytimg.com/vi/" + p.youtube + "/hqdefault.jpg", alt: "", loading: "lazy" }));
    }
    return box;
  }

  function embed(id, title) {
    return el("div", { class: "frame" },
      el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + id, title: title, loading: "lazy",
        allow: "encrypted-media; picture-in-picture; fullscreen", referrerpolicy: "strict-origin-when-cross-origin" }));
  }

  function linkButtons(links) {
    return el("div", { class: "buttons" }, links.map(function (l) {
      var label = l.label === "source" ? ui("source") : l.label;
      return el("a", { class: "button", href: l.url, target: "_blank", rel: "noopener" }, label + " ↗");
    }));
  }

  var sections = ["about", "games", "videos", "skills", "awards", "career"];

  function renderSidebar() {
    var nav = el("nav", { class: "menu" }, sections.map(function (id) {
      var target = page === "home" ? "#" + id : href("index.html", id);
      return el("a", { href: target, "data-section": id }, ui(id));
    }));
    var side = document.getElementById("sidebar");
    side.replaceChildren(
      panel("menu", ui("menu"), nav),
      panel("status", ui("status"),
        el("p", { class: "now" }, el("span", { class: "blink", "aria-hidden": "true" }), t(S.profile.now))),
      panel("toolbox", ui("tools"),
        el("ul", { class: "badges" }, S.badges.map(function (b) { return el("li", null, b); })))
    );
  }

  function renderHome() {
    var p = S.profile;
    return [
      panel("about", ui("about"),
        el("div", { class: "hero" },
          el("canvas", { class: "mascot", width: "16", height: "16", "aria-hidden": "true" }),
          el("div", null,
            el("p", { class: "headline" }, t(p.headline)),
            el("p", null, t(p.intro)),
            el("div", { class: "buttons" },
              el("a", { class: "button solid", href: "mailto:" + p.email }, "✉ " + p.email),
              el("a", { class: "button", href: p.github, target: "_blank", rel: "noopener" }, "GitHub ↗"))))),

      panel("games", ui("games"),
        el("div", { class: "cards" }, S.projects.map(function (pr) {
          return el("a", { class: "card", href: href("project.html?id=" + pr.id) },
            thumb(pr),
            pr.award ? el("span", { class: "ribbon" }, "★ " + t(pr.award)) : null,
            el("h3", null, pr.title),
            el("p", { class: "meta" }, period(pr)),
            el("p", null, t(pr.summary)),
            chips(pr.env.filter(function (x) { return x !== "VScode" && x !== "VisualStudio"; })),
            el("span", { class: "more" }, ui("detail") + " ▶"));
        }))),

      panel("videos", ui("videos"), S.videos.map(function (v) {
        return el("article", null, el("h3", null, t(v.title)), embed(v.youtube, t(v.title)));
      })),

      panel("skills", ui("skills"), el("dl", { class: "skills" }, S.skills.map(function (s) {
        return el("div", null, el("dt", null, t(s.name)), el("dd", null, t(s.text)));
      }))),

      panel("awards", ui("awards"), el("ul", { class: "timeline" }, S.awards.map(function (a) {
        return el("li", null,
          el("span", { class: "meta" }, a.date),
          el("h3", null, "★ " + t(a.title)),
          el("p", null, el("a", { href: href("project.html?id=" + a.project) }, t(a.from))));
      }))),

      panel("career", ui("career"), el("ul", { class: "timeline" }, S.history.map(function (h) {
        return el("li", null,
          el("span", { class: "meta" }, h.period),
          el("h3", null, t(h.title)),
          el("ul", null, t(h.notes).map(function (n) { return el("li", null, n); })));
      })))
    ];
  }

  function renderProject() {
    var id = query.get("id");
    var p = S.projects.filter(function (x) { return x.id === id; })[0];
    var back = el("a", { class: "button", href: href("index.html", "games") }, "◀ " + ui("back"));
    if (!p) return [panel("missing", "404", el("p", null, ui("notFound")), back)];

    document.title = p.title + " · " + t(S.profile.name);
    var index = S.projects.indexOf(p);
    var prev = S.projects[index - 1], next = S.projects[index + 1];
    var facts = [["period", period(p)], ["team", t(p.team)], ["env", p.env.join(", ")], ["platform", p.platform.join(", ")]];

    return [
      panel("overview", p.title,
        back,
        p.youtube ? embed(p.youtube, ui("video")) : el("div", { class: "thumb wide" }, el("span", null, ui("imageTbd"))),
        el("dl", { class: "facts" }, facts.map(function (f) {
          return el("div", null, el("dt", null, ui(f[0])), el("dd", null, f[1]));
        })),
        el("h3", null, ui("overview")),
        t(p.overview).map(function (line) { return el("p", null, line); }),
        linkButtons(p.links)),
      panel("role", ui("role"), el("p", p.role ? null : { class: "todo" }, p.role ? t(p.role) : ui("tbd"))),
      panel("impl", ui("impl"), el("p", { class: "todo" }, ui("tbd"))),
      panel("trouble", ui("trouble"), el("p", { class: "todo" }, ui("troubleTbd"))),
      panel("shots", ui("shots"), el("div", { class: "shots" }, [1, 2, 3].map(function () {
        return el("div", { class: "thumb" }, el("span", null, ui("imageTbd")));
      }))),
      el("div", { class: "pager" },
        prev ? el("a", { class: "button", href: href("project.html?id=" + prev.id) }, "◀ " + prev.title) : el("span"),
        next ? el("a", { class: "button", href: href("project.html?id=" + next.id) }, next.title + " ▶") : el("span"))
    ];
  }

  // 직접 그린 16x16 픽셀 로봇
  function drawMascot() {
    var canvas = document.querySelector(".mascot");
    if (!canvas) return;
    var art = [
      ".......oo.......",
      ".......ww.......",
      "....wwwwwwww....",
      "...wddddddddw...",
      "..wwdoddddodww..",
      "..wwdoddddodww..",
      "...wddddddddw...",
      "...wdddooddddw..",
      "....wwwwwwww....",
      "......wwww......",
      "...ooooooooo....",
      "..ww.oooooo.ww..",
      "..w..oowwoo..w..",
      ".....oooooo.....",
      ".....ww..ww.....",
      "....www..www...."
    ];
    var accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    var colors = { o: accent, w: "#f3eee8", d: "#23181a" };
    var ctx = canvas.getContext("2d");
    art.forEach(function (row, y) {
      row.split("").forEach(function (c, x) {
        if (colors[c]) { ctx.fillStyle = colors[c]; ctx.fillRect(x, y, 1, 1); }
      });
    });
  }

  function watchSections() {
    if (page !== "home" || !("IntersectionObserver" in window)) return null;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        document.querySelectorAll(".menu a").forEach(function (a) {
          a.classList.toggle("active", a.dataset.section === entry.target.id);
        });
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    sections.forEach(function (id) { observer.observe(document.getElementById(id)); });
    return observer;
  }

  var observer = null;

  function render() {
    document.documentElement.lang = lang;
    document.getElementById("role").textContent = S.profile.role.en.toUpperCase();
    document.getElementById("home-link").setAttribute("href", href("index.html"));
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    document.getElementById("to-top").textContent = "▲ " + ui("top");
    renderThemes();
    renderSidebar();
    document.getElementById("content").replaceChildren.apply(
      document.getElementById("content"),
      page === "project" ? renderProject() : renderHome());
    if (page === "home") document.title = t(S.profile.name) + " · " + t(S.profile.role);
    drawMascot();
    if (observer) observer.disconnect();
    observer = watchSections();
  }

  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.addEventListener("click", function () {
      lang = button.dataset.lang;
      save(lang);
      var url = new URL(location.href);
      if (lang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      history.replaceState(null, "", url);
      query = new URLSearchParams(url.search);
      render();
    });
  });

  render();
  // 글을 스크립트로 그리므로, #위치 이동은 다 그려진 뒤 한 번 더 해 줍니다.
  var target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) {
    window.addEventListener("load", function () {
      setTimeout(function () { target.scrollIntoView({ behavior: "instant" }); }, 0);
    });
  }
})();
