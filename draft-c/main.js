// 시안 C: 글은 ../js/content.js 를 함께 씁니다.
(function () {
  "use strict";
  var S = window.SITE;
  var lang = new URLSearchParams(location.search).get("lang") || read() || "ko";
  if (lang !== "en") lang = "ko";
  var closed = {}, moved = {}, top = 10, points = 0, depth = 0;

  function read() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem("lang", v); } catch (e) { /* 저장 불가 환경 */ } }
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
  var COLORS = { k: "#141318", y: "#ffe433", d: "#d9ac00", h: "#fff7a8", o: "#7d6a10", w: "#f4f4ef", g: "#9a9aa2", p: "#9a94ff" };
  var ART = {
    coin: [
      "....oooooo....",
      "..ooyyyyyyoo..",
      ".oyyhhyyyyyyo.",
      ".oyhyyddddyyo.",
      "oyhyyd....ydyo",
      "oyhyydyyyyydyo",
      "oyyyydyyyyydyo",
      "oyyyydyyyyydyo",
      "oyyyydyyyyydyo",
      "oyyyyyddddyydo",
      ".oyyyyyyyyydo.",
      ".oyyyyyyyyddo.",
      "..ooddddddoo..",
      "....oooooo...."
    ],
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
        if (COLORS[c]) rects.push(make("http://www.w3.org/2000/svg", "rect", { x: x, y: y, width: 1.04, height: 1.04, fill: COLORS[c] }));
      });
    });
    return make("http://www.w3.org/2000/svg", "svg", { class: "art " + (cls || ""), viewBox: "0 0 " + w + " " + rows.length, "shape-rendering": "crispEdges", "aria-hidden": "true" }, rects);
  }

  function coin(x, y, size, delay) {
    var b = el("button", { type: "button", class: "coin", tabindex: "-1", "aria-hidden": "true",
      style: "left:" + x + "%;top:" + y + "%;width:" + size + "px;animation-delay:-" + delay + "s" }, art("coin"));
    b.firstChild.style.animationDelay = "-" + delay + "s";
    b.addEventListener("click", function () {
      points += 100; score();
      b.classList.add("got");
      setTimeout(function () { b.classList.remove("got"); }, 2500);
    });
    return b;
  }
  function score() {
    $("#score").textContent = String(points + depth).padStart(5, "0");
  }

  /* ---------- 창 ---------- */
  function win(id, title, tone, body, closable) {
    var close = closable ? el("button", { type: "button", class: "x", "aria-label": ui("close") }, "✕") : null;
    var node = el("section", { class: "win " + tone, "data-id": id },
      el("header", null, el("span", null, title), close),
      el("div", { class: "win-body" }, body));
    if (close) close.addEventListener("click", function () { closed[id] = true; node.hidden = true; $(".reopen").hidden = false; });
    return node;
  }

  function draggable(node) {
    var id = node.dataset.id, bar = node.querySelector("header");
    function place() { var m = moved[id]; if (m) { node.style.translate = m.x + "px " + m.y + "px"; node.style.zIndex = m.z; } }
    place();
    bar.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button") || !matchMedia("(min-width: 901px)").matches) return;
      var m = moved[id] || (moved[id] = { x: 0, y: 0 });
      var sx = e.clientX - m.x, sy = e.clientY - m.y;
      m.z = ++top; place();
      bar.setPointerCapture(e.pointerId);
      function move(ev) { m.x = ev.clientX - sx; m.y = ev.clientY - sy; place(); }
      function up() { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up); }
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
      bar.addEventListener("pointercancel", up);
    });
  }

  /* ---------- 화면 ---------- */
  function period(p) { return p.start + " ~ " + (p.end || ui("ongoing")); }
  function tags(list) { return el("ul", { class: "tags" }, list.map(function (x) { return el("li", null, x); })); }
  function thumb(p) {
    return el("span", { class: "thumb" }, p.youtube
      ? el("img", { src: "https://i.ytimg.com/vi/" + p.youtube + "/hqdefault.jpg", alt: "", loading: "lazy" })
      : art("pad"));
  }
  function embed(id, name) {
    return el("div", { class: "frame" }, el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + id, title: name,
      loading: "lazy", allow: "encrypted-media; picture-in-picture; fullscreen", referrerpolicy: "strict-origin-when-cross-origin" }));
  }
  function btn(label, url, external) {
    return el("a", { class: "btn", href: url, target: external ? "_blank" : null, rel: external ? "noopener" : null }, label);
  }
  function heading(word, sub) { return el("div", { class: "heading" }, el("h2", null, word), el("p", null, sub)); }

  function skillMap() {
    var spots = [[8, 22], [56, 6], [34, 44], [66, 38], [6, 70], [48, 76]];
    return el("div", { class: "map" }, S.badges.map(function (b, i) {
      return el("a", { href: "#skills", style: "left:" + spots[i][0] + "%;top:" + spots[i][1] + "%" }, b);
    }));
  }

  function hero() {
    var p = S.profile, award = S.awards[0], main = S.projects[0];
    var about = win("about", "PLAYER 1", "grey", [
      el("h1", null, t(p.name).split(" ").map(function (w) { return el("span", null, w); })),
      art("robot", "me"),
      el("p", null, t(p.headline))
    ], true);
    var trophy = win("award", "★★★★★", "dark", [art("trophy"), el("p", { class: "pix" }, t(award.title)), el("p", null, t(award.from))], true);
    var now = win("now", "NOW LOADING", "yellow", [
      el("a", { href: "#project/" + main.id }, thumb(main), el("span", { class: "pix" }, main.title + " ▶"))
    ], true);
    var tools = win("tools", "SKILL MAP", "white", skillMap(), true);
    var select = el("div", { class: "select" }, el("p", null, "GAME CLIENT", el("br"), "PROGRAMMER"),
      el("i"), el("i"), el("i"), el("i"), el("i"), el("i"), el("i"), el("i"));
    var reopen = el("button", { type: "button", class: "reopen btn" }, ui("reopen"));
    reopen.hidden = !Object.keys(closed).length;
    reopen.addEventListener("click", function () { closed = {}; moved = {}; render(); });
    [about, trophy, now, tools].forEach(function (w) { if (closed[w.dataset.id]) w.hidden = true; draggable(w); });
    return el("div", { class: "hero", id: "top" },
      el("p", { class: "giant", "aria-hidden": "true" }, "PORTFOLIO"),
      select, about, trophy, now, tools,
      coin(7, 6, 46, 0), coin(52, 1, 62, .4), coin(91, 14, 52, .9), coin(5, 72, 74, 1.3),
      coin(58, 80, 34, .2), coin(90, 78, 74, .7),
      el("p", { class: "hint" }, ui("dragHint")), reopen);
  }

  function render() {
    document.documentElement.lang = lang;
    document.title = t(S.profile.name) + " · " + t(S.profile.role);
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $("#menu").replaceChildren.apply($("#menu"), [["top", "about"], ["projects", "games"], ["videos", "videos"], ["skills", "skills"], ["history", "history"], ["contact", "contact"]]
      .map(function (m) { return el("a", { href: "#" + m[0] }, ui(m[1])); }));

    var tones = ["yellow", "white", "grey", "dark"];
    var p = S.profile;
    $("#app").replaceChildren(
      hero(),
      el("section", { class: "intro" }, el("p", null, t(p.intro))),

      el("section", { class: "block", id: "projects" }, heading("PROJECTS", ui("games")),
        el("div", { class: "grid" }, S.projects.map(function (pr, i) {
          var w = win("p-" + pr.id, "STAGE " + String(S.projects.length - i).padStart(2, "0"), tones[i % 4], [
            thumb(pr),
            el("h3", null, pr.title),
            el("p", { class: "meta" }, period(pr)),
            el("p", null, t(pr.summary)),
            pr.award ? el("p", { class: "ribbon" }, "★ " + t(pr.award)) : null,
            tags(pr.env.filter(function (x) { return x !== "VScode" && x !== "VisualStudio"; }))
          ]);
          return el("a", { class: "open", href: "#project/" + pr.id }, w);
        })),
        coin(1, 30, 40, .5), coin(96, 62, 52, 1.1)),

      el("section", { class: "block narrow", id: "videos" }, heading("MOVIES", ui("videos")),
        S.videos.map(function (v) { return win("v", t(v.title), "white", embed(v.youtube, t(v.title))); })),

      el("section", { class: "block", id: "skills" }, heading("SKILLS", ui("skills")),
        el("div", { class: "grid" }, S.skills.map(function (s, i) {
          return win("s" + i, t(s.name), ["dark", "yellow", "dark", "white"][i % 4], el("p", null, t(s.text)));
        })),
        coin(97, 8, 46, .3)),

      el("section", { class: "block narrow", id: "history" }, heading("HISTORY", ui("history")),
        win("award2", ui("awards"), "yellow", S.awards.map(function (a) {
          return el("p", null, el("span", { class: "pix" }, a.date + "  ★ " + t(a.title)), el("br"), el("a", { href: "#project/" + a.project }, t(a.from)));
        })),
        win("career", ui("career"), "grey", S.history.map(function (h) {
          return el("div", { class: "entry" }, el("p", { class: "meta" }, h.period), el("h3", null, t(h.title)),
            t(h.notes).map(function (n) { return el("p", null, n); }));
        }))),

      el("section", { class: "block contact", id: "contact" }, heading("PRESS START", ui("pressStart")),
        el("div", { class: "buttons" }, btn("✉ " + p.email, "mailto:" + p.email), btn("GITHUB ↗", p.github, true)),
        coin(16, 30, 56, .6), coin(82, 55, 44, 1.4))
    );
    openFromHash();
  }

  /* ---------- 프로젝트 상세 창 ---------- */
  function detail(p) {
    var facts = [["period", period(p)], ["team", t(p.team)], ["env", p.env.join(", ")], ["platform", p.platform.join(", ")]];
    var x = el("button", { type: "button", class: "x", "aria-label": ui("close") }, "✕");
    x.addEventListener("click", function () { $("#modal").close(); });
    return el("section", { class: "win white" },
      el("header", null, el("span", null, p.title), x),
      el("div", { class: "win-body" },
        p.youtube ? embed(p.youtube, ui("video")) : el("span", { class: "thumb" }, art("pad"), el("em", null, ui("imageTbd"))),
        el("dl", null, facts.map(function (f) { return [el("dt", null, ui(f[0])), el("dd", null, f[1])]; })),
        el("h3", null, ui("overview")), t(p.overview).map(function (l) { return el("p", null, l); }),
        el("div", { class: "buttons" }, p.links.map(function (l) {
          return btn((l.label === "source" ? ui("source") : l.label) + " ↗", l.url, true);
        })),
        el("h3", null, ui("role")), el("p", p.role ? null : { class: "todo" }, p.role ? t(p.role) : ui("tbd")),
        el("h3", null, ui("impl")), el("p", { class: "todo" }, ui("tbd")),
        el("h3", null, ui("trouble")), el("p", { class: "todo" }, ui("troubleTbd"))));
  }

  function openFromHash() {
    var parts = location.hash.slice(1).split("/"), modal = $("#modal");
    var p = parts[0] === "project" && S.projects.filter(function (x) { return x.id === parts[1]; })[0];
    if (!p) { if (modal.open) modal.close(); return; }
    modal.replaceChildren(detail(p));
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  $("#modal").addEventListener("close", function () {
    $("#modal").textContent = ""; // 영상 재생을 멈춥니다.
    if (location.hash.indexOf("#project/") === 0) history.replaceState(null, "", location.pathname + location.search);
  });
  window.addEventListener("hashchange", openFromHash);

  /* ---------- 상단 바 ---------- */
  for (var i = 0; i < 3; i++) $("#hearts").appendChild(art("heart"));
  var burger = $(".burger");
  function menu(open) { $("#menu").hidden = !open; burger.setAttribute("aria-expanded", String(open)); }
  burger.addEventListener("click", function () { menu($("#menu").hidden); });
  $("#menu").addEventListener("click", function () { menu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });
  window.addEventListener("scroll", function () { depth = Math.max(depth, Math.round(scrollY * 3)); score(); }, { passive: true });

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      save(lang);
      var url = new URL(location.href);
      if (lang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      history.replaceState(null, "", url);
      render();
    });
  });

  render();
  var anchor = location.hash && location.hash.indexOf("/") < 0 && document.getElementById(location.hash.slice(1));
  if (anchor) window.addEventListener("load", function () { setTimeout(function () { anchor.scrollIntoView({ behavior: "instant" }); }, 0); });
})();
