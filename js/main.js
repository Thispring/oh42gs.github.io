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

  // 습득 스프라이트: 32×32 프레임 10장. 동전이 번쩍 → 큰 별 → 조각이 퍼지며 +100 이 떠오릅니다.
  var GLYPHS = {
    "+": ["...", ".#.", "###", ".#.", "..."],
    "1": [".#.", "##.", ".#.", ".#.", "###"],
    "0": ["###", "#.#", "#.#", "#.#", "###"]
  };
  function pickupSheet() {
    var size = 32, count = 10, mid = 16;
    var canvas = document.createElement("canvas");
    canvas.width = size * count;
    canvas.height = size;
    var g = canvas.getContext("2d");
    function dot(n, x, y, color) { g.fillStyle = color; g.fillRect(n * size + x, y, 1, 1); }

    // 0번: 하얗게 번쩍이는 동전 (16×16 을 가운데에)
    COIN.forEach(function (row, y) {
      row.split("").forEach(function (c, x) { if (c !== ".") dot(0, x + 8, y + 8, c === "o" ? "#fff7a8" : "#ffffff"); });
    });

    // 1번: 네 갈래 큰 별
    for (var d = 0; d <= 11; d++) {
      var wide = d < 3 ? 2 : d < 6 ? 1 : 0;
      for (var w = -wide; w <= wide; w++) {
        [[d, w], [-d, w], [w, d], [w, -d]].forEach(function (p) { dot(1, mid + p[0], mid + p[1], d < 6 ? "#ffffff" : "#ffe500"); });
      }
    }

    // 2~6번: 여덟 방향으로 퍼지는 조각 [거리, 크기]
    [[7, 2], [10, 2], [12, 1], [13, 1], [14, 0]].forEach(function (s, i) {
      var r = s[0], q = Math.round(r * .7);
      [[r, 0], [-r, 0], [0, r], [0, -r], [q, q], [-q, q], [q, -q], [-q, -q]].forEach(function (p) {
        var x = mid + p[0], y = mid + p[1];
        for (var k = 1; k <= s[1]; k++) {
          [[k, 0], [-k, 0], [0, k], [0, -k]].forEach(function (a) { dot(i + 2, x + a[0], y + a[1], "#ffe500"); });
        }
        dot(i + 2, x, y, "#ffffff");
      });
    });

    // 2~9번: 위로 떠오르는 +100 (어두운 테두리를 먼저 그립니다)
    [15, 12, 10, 8, 6, 5, 4, 4].forEach(function (top, i) {
      var pixels = [];
      "+100".split("").forEach(function (ch, at) {
        GLYPHS[ch].forEach(function (row, y) {
          row.split("").forEach(function (c, x) { if (c === "#") pixels.push([9 + at * 4 + x, top + y]); });
        });
      });
      pixels.forEach(function (p) {
        for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) dot(i + 2, p[0] + dx, p[1] + dy, "#141318");
      });
      pixels.forEach(function (p) { dot(i + 2, p[0], p[1], i < 2 ? "#ffffff" : "#ffe500"); });
    });
    return canvas.toDataURL();
  }
  var pickup = pickupSheet();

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
      if (b.classList.contains("got")) return;
      points += 100; save("points", points); score();
      var effect = el("span", { class: "pickup" });
      effect.style.backgroundImage = "url(" + pickup + ")";
      b.classList.add("got");
      b.appendChild(effect);
      setTimeout(function () { effect.remove(); }, 800);
      setTimeout(function () { b.classList.remove("got"); }, 2500);
    });
    return b;
  }
  function score() {
    $("#score").textContent = String(points + depth).padStart(5, "0");
  }

  /* ---------- 창과 링크 ---------- */
  // 창을 옛 게임 화면처럼 몇 칸씩 끊어서 접고 폅니다. 접히는 끝에는 노란 줄이 따라갑니다.
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  function fold(node, folded) {
    var body = node.lastChild;
    var from = node.classList.contains("folded") ? 0 : body.getBoundingClientRect().height; // 움직이는 중이면 그 높이에서 이어집니다.
    if (body.moving) body.moving.cancel();
    node.classList.remove("folded", "folding");
    if (still.matches || !body.animate) { node.classList.toggle("folded", folded); return; }

    var css = getComputedStyle(body);
    var open = { height: body.getBoundingClientRect().height + "px", paddingTop: css.paddingTop, paddingBottom: css.paddingBottom, marginBottom: css.marginBottom };
    var shut = { height: "0px", paddingTop: "0px", paddingBottom: "0px", marginBottom: "0px" };
    var start = from ? Object.assign({}, open, { height: from + "px" }) : shut;

    node.classList.add("folding");
    var moving = body.moving = body.animate([start, folded ? shut : open], { duration: 240, easing: "steps(6, jump-end)", fill: "forwards" });
    moving.onfinish = function () {
      node.classList.remove("folding");
      node.classList.toggle("folded", folded);
      moving.cancel();
      body.moving = null;
    };
  }

  // id가 있는 창은 ∨ 를 눌러 접고, ∧ 로 다시 펼칩니다. 프로젝트 카드(id 없음)에는 버튼이 없습니다.
  function win(id, title, tone, body) {
    var toggle = id ? el("button", { type: "button", class: "x", "aria-expanded": "true", "aria-label": title }) : null;
    var node = el("section", { class: "win " + tone, id: id },
      el("header", null, el("h2", null, title), toggle),
      el("div", { class: "win-body" }, body));
    if (toggle) toggle.addEventListener("click", function () {
      var folded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!folded));
      fold(node, folded);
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
      sec.pages ? el("div", { class: "shots" }, sec.pages.map(function (name, n) {
        return zoom(picture(p, name), t(sec.title) + " " + (n + 1));
      })) : null,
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

  function card(item, label, list) {
    return el("a", { class: "card", href: href("project.html?id=" + item.id) },
      win(null, label, "grey", [
        thumb(item),
        el("h3", null, t(item.title)),
        el("p", { class: "meta" }, period(item)),
        el("p", null, t(item.summary)),
        item.award ? el("p", null, el("span", { class: "ribbon" }, "★ " + t(item.award))) : null,
        tags(list),
        el("p", { class: "more" }, ui("detail") + " ▶")
      ]));
  }

  function facts(list) {
    return el("dl", { class: "facts" }, list.map(function (f) { return el("div", null, el("dt", null, f[0]), el("dd", null, f[1])); }));
  }

  // 영상 작업물의 상세 페이지
  function work(v) {
    var name = t(v.title);
    document.title = name + " · " + t(S.profile.name);
    return [
      win("overview", name, "white", [
        btn("◀ " + ui("back"), href("index.html", "videos")),
        el("img", { class: "cover", src: picture(v, "cover"), alt: name }),
        facts([[ui("production"), period(v)]].concat(v.facts.map(function (f) { return [t(f[0]), t(f[1])]; }))),
        el("h3", null, ui("aboutWork")),
        t(v.overview).map(function (line) { return el("p", null, line); })
      ]),
      win("video", ui("finalVideo"), "dark", embed(v.youtube, name)),
      v.sections.map(function (sec, i) { return section(v, sec, i); }),
      win("role", ui("role"), "yellow", el("p", null, t(v.role)))
    ];
  }

  function home() {
    var p = S.profile;
    return [
      win("about", ui("about"), "grey", el("div", { class: "hero" },
        el("img", { class: "me", src: S.profile.photo, alt: t(p.name), width: 520, height: 669 }),
        el("div", null,
          el("p", { class: "headline" }, t(p.headline)),
          el("p", null, t(p.intro)),
          el("div", { class: "buttons" }, btn("✉ " + p.email, "mailto:" + p.email), btn("GitHub ↗", p.github, true),
            btn(ui("techdoc") + " ↗", "tech-doc/index.html?lang=" + lang, true))))),

      win("games", ui("games"), "dark", el("div", { class: "cards" }, S.projects.map(function (pr, i) {
        return card(pr, "STAGE " + String(S.projects.length - i).padStart(2, "0"),
          pr.env.filter(function (x) { return x !== "VScode" && x !== "VisualStudio"; }));
      }))),

      win("videos", ui("videos"), "dark", el("div", { class: "cards" }, S.videos.map(function (v, i) {
        return card(v, "TAKE " + String(S.videos.length - i).padStart(2, "0"), t(v.tags));
      }))),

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
    var v = S.videos.filter(function (x) { return x.id === id; })[0];
    if (v) return work(v);
    var back = btn("◀ " + ui("back"), href("index.html", "games"));
    if (!p) return [win("missing", "404", "white", [el("p", null, ui("notFound")), back])];

    document.title = p.title + " · " + t(S.profile.name);
    var i = S.projects.indexOf(p), prev = S.projects[i - 1], next = S.projects[i + 1];
    var info = [[ui("period"), period(p)], [ui("team"), t(p.team)], [ui("env"), p.env.join(", ")], [ui("platform"), p.platform.join(", ")]];
    return [
      win("overview", p.title, "white", [
        back,
        el("img", { class: "cover", src: picture(p, "cover"), alt: p.title }),
        facts(info),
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
