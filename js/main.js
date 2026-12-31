// 화면 그리기와 언어 전환. 글은 content.js에서 고칩니다.
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.dataset.page;
  var query = new URLSearchParams(location.search);
  var lang = query.get("lang") || read("lang") || "ko";
  if (lang !== "en" && lang !== "ja") lang = "ko";
  var points = Number(read("points")) || 0, depth = 0;

  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 저장 불가 환경 */ } }
  function t(v) { return v && typeof v === "object" && "ko" in v ? v[lang] : v; }
  function ui(key) { return t(S.ui[key]); }
  function $(sel) { return document.querySelector(sel); }

  function make(ns, tag, attrs, children) {
    var node = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
    for (var key in attrs || {}) if (attrs[key] != null) node.setAttribute(key, attrs[key]);
    (function add(c) {
      if (c == null || c === false) return;
      if (Array.isArray(c)) c.forEach(add);
      else node.appendChild(c.nodeType ? c : document.createTextNode(c));
    })(children);
    return node;
  }
  function el(tag, attrs) { return make(null, tag, attrs, [].slice.call(arguments, 2)); }

  /* ---------- 픽셀 그림 (직접 그림) ---------- */
  var COLORS = { k: "#141318", y: "var(--yellow)", d: "#d9ac00", h: "#fff7a8", o: "#7d6a10", w: "#f4f4ef", g: "#9a9aa2", p: "#9a94ff" };
  var ART = {
    heart: [".yy.yy.", "yyyyyyy", "yyyyyyy", ".yyyyy.", "..yyy..", "...y..."],
    robot: [
      ".......yy.......",
      ".......kk.......",
      "....kkkkkkkk....",
      "...kwwwwwwwwk...",
      "..kkwwyywyywkk..",
      "..kkwwyywyywkk..",
      "...kwwwwwwwwk...",
      "....kkkkkkkk....",
      "......kkkk......",
      "...kkyyyyyykk...",
      "..kk.yywwyy.kk..",
      ".....yyyyyy.....",
      ".....kk..kk.....",
      "....kkk..kkk...."
    ],
    trophy: [
      "..kkkkkkkkkkkk..",
      "kkkyhyyyyyyydkkk",
      "k.kyhyyyyyyydk.k",
      "k.kyhyyyyyyydk.k",
      "kkkyhyyyyyyydkkk",
      "...kyyyyyyydk...",
      "....kyyyyydk....",
      ".....kkyykk.....",
      "......kyyk......",
      ".....kyyyyk.....",
      "....kkkkkkkk....",
      "....kwwwwwwk....",
      "....kkkkkkkk...."
    ],
    pad: [
      "....kkkk....kkkk....",
      "..kkggggkkkkggggkk..",
      ".kggggggggggggggggk.",
      "kgggkgggggggggyggggk",
      "kggkkkgggggggygygggk",
      "kgggkgggggggggyggggk",
      "kggggggkkggkkgggggggk",
      "kgggggkkkkkkkkgggggk",
      "kggggk........kggggk",
      ".kggk..........kggk.",
      "..kk............kk.."
    ]
  };
  function art(name, cls) {
    var rows = ART[name], w = Math.max.apply(null, rows.map(function (r) { return r.length; }));
    var rects = [];
    rows.forEach(function (row, y) {
      row.split("").forEach(function (c, x) {
        if (COLORS[c]) rects.push(make("http://www.w3.org/2000/svg", "rect", { x: x, y: y, width: 1.04, height: 1.04, style: "fill:" + COLORS[c] }));
      });
    });
    return make("http://www.w3.org/2000/svg", "svg", { class: "art " + (cls || ""), viewBox: "0 0 " + w + " " + rows.length, "shape-rendering": "crispEdges", "aria-hidden": "true" }, rects);
  }

  /* ---------- 동전 (16×16, 가운데 별) ---------- */
  var COIN = [
    ".....oooooo.....",
    "...ooyyyyyyoo...",
    "..oyhhyyyyyyyo..",
    ".oyhyyyyyyyyydo.",
    ".ohyyyyooyyyydo.",
    "oyhyyyyooyyyyydo",
    "oyhyooooooooyydo",
    "oyyyyooooooyyydo",
    "oyyyyyooooyyyydo",
    "oyyyyooooooyyydo",
    "oyyyyooyyooyyydo",
    ".oyyyoyyyyoyydo.",
    ".oyyyyyyyyyyddo.",
    "..oyyyyyyyyddo..",
    "...ooddddddoo...",
    ".....oooooo....."
  ];

  // 반짝임 스프라이트: 20×20 프레임을 가로로 이어 붙인 그림 한 장을 만듭니다.
  // 순서는 가만히 → 빛줄기가 지나감 → 오른쪽 위 별빛 → 왼쪽 아래 별빛.
  function coinSheet() {
    var size = 20, pad = 2, frames = [], i;
    for (i = 0; i < 10; i++) frames.push({});
    [5, 9, 13, 17, 21].forEach(function (g) { frames.push({ glint: g }); });
    var a = [16, 3], b = [3, 15];
    [[[a, 0]], [[a, 1]], [[a, 2]], [[a, 1], [b, 0]], [[b, 1]], [[b, 2]], [[b, 1]]].forEach(function (s) { frames.push({ sparks: s }); });

    var canvas = document.createElement("canvas");
    canvas.width = size * frames.length;
    canvas.height = size;
    var g = canvas.getContext("2d");
    var fill = { o: "#7d6a10", y: "#ffe500", d: "#d9ac00", h: "#fff7a8" };
    function dot(n, x, y, color) { g.fillStyle = color; g.fillRect(n * size + x, y, 1, 1); }

    frames.forEach(function (frame, n) {
      COIN.forEach(function (row, y) {
        row.split("").forEach(function (c, x) {
          if (!fill[c]) return;
          var lit = frame.glint != null && c !== "o" && x + y >= frame.glint && x + y < frame.glint + 4;
          dot(n, x + pad, y + pad, lit ? "#ffffff" : fill[c]);
        });
      });
      (frame.sparks || []).forEach(function (s) {
        var cx = s[0][0], cy = s[0][1], r = s[1];
        dot(n, cx, cy, "#ffffff");
        for (var k = 1; k <= r; k++) {
          [[k, 0], [-k, 0], [0, k], [0, -k]].forEach(function (d) { dot(n, cx + d[0], cy + d[1], "#ffffff"); });
        }
        if (r === 2) [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (d) { dot(n, cx + d[0], cy + d[1], "#fff7a8"); });
      });
    });
    return { url: canvas.toDataURL(), count: frames.length };
  }
  var sheet = coinSheet();

  // size 는 20의 배수로 줘야 픽셀이 고르게 보입니다.
  function coin(x, y, size, delay) {
    var sprite = el("span", { class: "sprite" });
    sprite.style.backgroundImage = "url(" + sheet.url + ")";
    sprite.style.backgroundSize = sheet.count * 100 + "% 100%";
    sprite.style.animationDuration = sheet.count / 10 + "s";
    sprite.style.animationTimingFunction = "steps(" + sheet.count + ", jump-none)";
    sprite.style.animationDelay = "-" + delay + "s";
    var b = el("button", { type: "button", class: "coin", tabindex: "-1", "aria-hidden": "true",
      style: "left:" + x + "%;top:" + y + "%;width:" + size + "px;animation-delay:-" + delay + "s" }, sprite);
    b.addEventListener("click", function () {
      points += 100; save("points", points); score();
      b.classList.add("got");
      setTimeout(function () { b.classList.remove("got"); }, 2500);
    });
    return b;
  }
  function score() {
    $("#score").textContent = String(points + depth).padStart(5, "0");
  }

  /* ---------- 창과 링크 ---------- */
  // id가 있는 창은 ∨ 를 눌러 접고, ∧ 로 다시 펼칩니다. 프로젝트 카드(id 없음)에는 버튼이 없습니다.
  function win(id, title, tone, body) {
    var toggle = id ? el("button", { type: "button", class: "x", "aria-expanded": "true", "aria-label": title }) : null;
    var node = el("section", { class: "win " + tone, id: id },
      el("header", null, el("h2", null, title), toggle),
      el("div", { class: "win-body" }, body));
    if (toggle) toggle.addEventListener("click", function () {
      var folded = node.classList.toggle("folded");
      toggle.setAttribute("aria-expanded", String(!folded));
    });
    return node;
  }
  function href(path, hash) {
    var extra = [];
    if (lang !== "ko") extra.push("lang=" + lang);
    var tail = extra.length ? (path.indexOf("?") > -1 ? "&" : "?") + extra.join("&") : "";
    return path + tail + (hash ? "#" + hash : "");
  }
  function period(p) { return p.start + " ~ " + (p.end || ui("ongoing")); }
  function tags(list) { return el("ul", { class: "tags" }, list.map(function (x) { return el("li", null, x); })); }
  function picture(p, name) { return "img/" + p.id + "/" + name + ".jpg"; }
  function thumb(p) {
    return el("span", { class: "thumb" }, el("img", { src: picture(p, "cover"), alt: "", loading: "lazy" }));
  }
  // 누르면 원본 크기로 새 창에서 열립니다.
  function zoom(src, alt) {
    return el("a", { class: "zoom", href: src, target: "_blank", rel: "noopener" }, el("img", { src: src, alt: alt, loading: "lazy" }));
  }
  function section(p, sec, i) {
    var table = sec.table && t(sec.table);
    var caption = sec.caption && t(sec.caption);
    return win("section-" + i, t(sec.title), ["white", "grey"][i % 2], [
      t(sec.text).map(function (line) { return line.indexOf("## ") === 0 ? el("h4", null, line.slice(3)) : el("p", null, line); }),
      sec.image ? el("figure", null, zoom(sec.image, caption), el("figcaption", null, caption)) : null,
      table ? el("figure", { class: "table" }, el("table", null, el("tbody", null, table.map(function (row, r) {
        return el("tr", null, row.map(function (cell, c) { return el(r === 0 || c === 0 ? "th" : "td", null, cell); }));
      }))), el("figcaption", null, caption)) : null,
      sec.links ? el("div", { class: "buttons" }, sec.links.map(function (l) { return btn(l.label + " ↗", l.url, true); })) : null
    ]);
  }
  function embed(id, name) {
    return el("div", { class: "frame" }, el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + id, title: name,
      loading: "lazy", allow: "encrypted-media; picture-in-picture; fullscreen", referrerpolicy: "strict-origin-when-cross-origin" }));
  }
  function btn(label, url, external) {
    return el("a", { class: "btn", href: url, target: external ? "_blank" : null, rel: external ? "noopener" : null }, label);
  }

  var sections = ["about", "games", "videos", "skills", "awards", "work", "education"];

  function banner() {
    var handles = [];
    for (var i = 0; i < 8; i++) handles.push(el("i"));
    return [
      el("p", { class: "giant", "aria-hidden": "true" }, "PORTFOLIO"),
      el("div", { class: "select" }, el("h1", null, "OH GISEOK"), el("p", null, "GAME CLIENT PROGRAMMER"), handles),
      coin(3, 14, 60, 0), coin(16, 66, 40, .9), coin(81, 62, 40, .4), coin(93, 10, 60, 1.5)
    ];
  }

  function sidebar() {
    var nav = el("nav", { class: "menu" }, sections.map(function (id) {
      return el("a", { href: page === "home" ? "#" + id : href("index.html", id), "data-section": id }, ui(id));
    }));
    return [
      win("menu", ui("menu"), "yellow", nav),
      win("status", ui("status"), "white", el("p", { class: "now" }, el("span", { class: "blink", "aria-hidden": "true" }), t(S.profile.now))),
      win("toolbox", ui("tools"), "grey", tags(S.badges))
    ];
  }

  function timeline(type) {
    var items = S.history.filter(function (h) { return h.type === type; });
    return el("ul", { class: "timeline" }, items.map(function (h) {
      return el("li", null,
        el("p", { class: "meta" }, h.period),
        el("h3", null, t(h.title)),
        el("ul", null, t(h.notes).map(function (n) { return el("li", null, n); })));
    }));
  }

  function home() {
    var p = S.profile;
    return [
      win("about", ui("about"), "grey", el("div", { class: "hero" },
        art("robot", "me"),
        el("div", null,
          el("p", { class: "headline" }, t(p.headline)),
          el("p", null, t(p.intro)),
          el("div", { class: "buttons" }, btn("✉ " + p.email, "mailto:" + p.email), btn("GitHub ↗", p.github, true))))),

      win("games", ui("games"), "dark", el("div", { class: "cards" }, S.projects.map(function (pr, i) {
        return el("a", { class: "card", href: href("project.html?id=" + pr.id) },
          win(null, "STAGE " + String(S.projects.length - i).padStart(2, "0"), "grey", [
            thumb(pr),
            el("h3", null, pr.title),
            el("p", { class: "meta" }, period(pr)),
            el("p", null, t(pr.summary)),
            pr.award ? el("p", null, el("span", { class: "ribbon" }, "★ " + t(pr.award))) : null,
            tags(pr.env.filter(function (x) { return x !== "VScode" && x !== "VisualStudio"; })),
            el("p", { class: "more" }, ui("detail") + " ▶")
          ]));
      }))),

      win("videos", ui("videos"), "white", S.videos.map(function (v) {
        return el("article", null, el("h3", null, t(v.title)), embed(v.youtube, t(v.title)));
      })),

      win("skills", ui("skills"), "dark", el("dl", { class: "skills" }, S.skills.map(function (s) {
        return el("div", null, el("dt", null, t(s.name)), el("dd", null, t(s.text)));
      }))),

      win("awards", ui("awards"), "yellow", S.awards.map(function (a) {
        return el("div", { class: "award" }, art("trophy"), el("div", null,
          el("p", { class: "meta" }, a.date),
          el("h3", null, "★ " + t(a.title)),
          el("p", null, el("a", { href: href("project.html?id=" + a.project) }, t(a.from)))));
      })),

      win("work", ui("work"), "white", timeline("work")),

      win("education", ui("education"), "grey", timeline("edu"))
    ];
  }

  function project() {
    var id = query.get("id");
    var p = S.projects.filter(function (x) { return x.id === id; })[0];
    var back = btn("◀ " + ui("back"), href("index.html", "games"));
    if (!p) return [win("missing", "404", "white", [el("p", null, ui("notFound")), back])];

    document.title = p.title + " · " + t(S.profile.name);
    var i = S.projects.indexOf(p), prev = S.projects[i - 1], next = S.projects[i + 1];
    var facts = [["period", period(p)], ["team", t(p.team)], ["env", p.env.join(", ")], ["platform", p.platform.join(", ")]];
    return [
      win("overview", p.title, "white", [
        back,
        el("img", { class: "cover", src: picture(p, "cover"), alt: p.title }),
        el("dl", { class: "facts" }, facts.map(function (f) { return el("div", null, el("dt", null, ui(f[0])), el("dd", null, f[1])); })),
        el("h3", null, ui("overview")),
        t(p.overview).map(function (line) { return el("p", null, line); }),
        el("div", { class: "buttons" }, p.links.map(function (l) {
          return btn((l.label === "source" ? ui("source") : l.label) + " ↗", l.url, true);
        }))
      ]),
      p.youtube ? win("video", ui("video"), "dark", embed(p.youtube, p.title + " · " + ui("video"))) : null,
      (p.sections || []).map(function (sec, i) { return section(p, sec, i); }),
      win("role", ui("role"), "yellow", el("p", p.role ? null : { class: "todo" }, p.role ? t(p.role) : ui("tbd"))),
      win("impl", ui("impl"), "grey", el("p", { class: "todo" }, ui("tbd"))),
      win("trouble", ui("trouble"), "dark", el("p", { class: "todo" }, ui("troubleTbd"))),
      win("shots", ui("shots"), "white", el("div", { class: "shots" }, Array.from({ length: p.shots }, function (_, n) {
        return zoom(picture(p, "shot-" + String(n + 1).padStart(2, "0")), p.title + " " + ui("shots") + " " + (n + 1));
      }))),
      el("div", { class: "pager" },
        prev ? btn("◀ " + prev.title, href("project.html?id=" + prev.id)) : el("span"),
        next ? btn(next.title + " ▶", href("project.html?id=" + next.id)) : el("span"))
    ];
  }

  var observer = null;
  function activate(id) {
    document.querySelectorAll(".menu a").forEach(function (a) { a.classList.toggle("active", a.dataset.section === id); });
  }

  // 맨 아래의 경력·학력 칸은 화면 위쪽까지 올라오지 못하므로, 끝까지 내렸을 때 따로 표시합니다.
  function atBottom() {
    if (page !== "home" || innerHeight + scrollY < document.documentElement.scrollHeight - 2) return;
    activate(location.hash === "#work" ? "work" : "education");
  }
  function checkBottom() { setTimeout(atBottom, 100); }
  window.addEventListener("scroll", checkBottom, { passive: true });
  window.addEventListener("hashchange", checkBottom);

  function watch() {
    if (observer) observer.disconnect();
    if (page !== "home" || !("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        activate(entry.target.id);
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    sections.forEach(function (id) { observer.observe(document.getElementById(id)); });
  }

  function fill(selector, nodes) {
    var target = $(selector);
    target.textContent = "";
    nodes.flat().forEach(function (n) { if (n) target.appendChild(n); });
  }

  function render() {
    document.documentElement.lang = lang;
    document.title = t(S.profile.name) + " · " + t(S.profile.role);
    $("#home-link").setAttribute("href", href("index.html"));
    $("#to-top").textContent = "▲ " + ui("top");
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    fill("#banner", banner());
    fill("#sidebar", sidebar());
    fill("#content", page === "project" ? project() : home());
    watch();
  }

  for (var h = 0; h < 3; h++) $("#hearts").appendChild(art("heart"));
  window.addEventListener("scroll", function () { depth = Math.max(depth, Math.round(scrollY * 3)); score(); }, { passive: true });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      save("lang", lang);
      var url = new URL(location.href);
      if (lang !== "ko") url.searchParams.set("lang", lang);
      else url.searchParams.delete("lang");
      history.replaceState(null, "", url);
      query = new URLSearchParams(url.search);
      render();
    });
  });

  // iOS Safari는 touchstart 처리기가 있어야 누르는 동안 :active 색을 보여 줍니다.
  document.addEventListener("touchstart", function () {}, { passive: true });

  score();
  render();
  var anchor = location.hash && document.getElementById(location.hash.slice(1));
  if (anchor) window.addEventListener("load", function () { setTimeout(function () { anchor.scrollIntoView({ behavior: "instant" }); }, 0); });
})();
