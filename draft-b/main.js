// 시안 B: 글은 ../js/content.js 를 함께 씁니다.
(function () {
  "use strict";
  var S = window.SITE;
  var lang = new URLSearchParams(location.search).get("lang") || read() || "ko";
  if (lang !== "en") lang = "ko";

  function read() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem("lang", v); } catch (e) { /* 저장 불가 환경 */ } }
  function t(v) { return v && typeof v === "object" && "ko" in v ? v[lang] : v; }
  function ui(key) { return t(S.ui[key]); }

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
  function svg(tag, attrs) { return make("http://www.w3.org/2000/svg", tag, attrs, [].slice.call(arguments, 2)); }

  /* ---------- 로고: 직접 그린 종이 오리기 글자 ---------- */
  var LETTERS = {
    O: [100, "M8 14L52 2L94 18L98 96L60 118L10 106L2 52ZM36 38L34 80L64 84L66 40Z"],
    H: [100, "M4 8L34 4L36 42L62 44L64 6L96 12L92 116L62 112L62 74L36 72L34 118L6 112Z"],
    G: [100, "M10 16L56 2L96 14L92 42L64 36L36 40L34 80L64 82L64 72L48 72L50 52L98 54L94 106L52 118L8 102L2 54Z"],
    I: [54, "M6 8L50 4L46 114L4 110Z"],
    S: [98, "M12 12L58 2L94 14L90 40L38 34L38 46L92 54L96 104L54 118L6 108L10 80L62 86L62 74L8 66L4 30Z"],
    E: [96, "M8 6L92 10L90 38L38 36L38 48L78 48L76 72L38 72L38 84L94 82L90 114L4 110Z"],
    K: [100, "M6 6L36 8L36 42L62 6L98 10L66 56L98 112L62 116L38 76L36 114L4 112Z"]
  };

  function logo() {
    var back = svg("g", { class: "logo-back" }), front = svg("g", { class: "logo-front" });
    [["OH", 212, 8], ["GISEOK", 24, 140]].forEach(function (line) {
      var x = line[1];
      line[0].split("").forEach(function (ch, i) {
        var letter = LETTERS[ch], tilt = i % 2 ? 5 : -6, dy = i % 2 ? 6 : -2;
        var tf = "translate(" + x + " " + (line[2] + dy) + ") rotate(" + tilt + " " + letter[0] / 2 + " 60)";
        back.appendChild(svg("path", { d: letter[1], transform: tf }));
        front.appendChild(svg("path", { d: letter[1], transform: tf, "fill-rule": "evenodd" }));
        x += letter[0] + 14;
      });
    });
    return svg("svg", { viewBox: "0 -14 652 296", "aria-hidden": "true" }, back, front);
  }

  /* ---------- 픽셀 로봇 (직접 그림) ---------- */
  var BODY = [
    "..........oo..........",
    "..........ww..........",
    "......wwwwwwwwww......",
    ".....wddddddddddw.....",
    "....wwddooddooddww....",
    "....wwddooddooddww....",
    ".....wddddddddddw.....",
    ".....wdddoooodddw.....",
    "......wwwwwwwwww......",
    ".........wwww.........",
    "......oooooooooo......",
    ".....oooowwwwoooo.....",
    "......oooooooooo......",
    "......oooooooooo......",
    ".......ww....ww.......",
    "......www....www......"
  ];
  var ARMS = [
    [[4,11],[3,11],[2,10],[2,9],[1,8],[1,7],[2,7],[17,11],[18,12],[18,13]],
    [[4,11],[3,11],[2,10],[3,9],[3,8],[3,7],[4,7],[17,11],[18,12],[18,13]]
  ];
  var COLORS = { o: "#ff8a1f", w: "#f5efe8", d: "#2a1a12" };

  function pixels(extra) {
    var out = [];
    BODY.forEach(function (row, y) {
      row.split("").forEach(function (c, x) {
        if (COLORS[c]) out.push(svg("rect", { x: x, y: y, width: 1.03, height: 1.03, fill: COLORS[c] }));
      });
    });
    extra.forEach(function (p) { out.push(svg("rect", { x: p[0], y: p[1], width: 1.03, height: 1.03, fill: COLORS.w })); });
    return out;
  }
  function robot(cls) {
    return svg("svg", { class: "robot " + cls, viewBox: "0 0 22 16", "shape-rendering": "crispEdges", "aria-hidden": "true" },
      svg("g", { class: "f1" }, pixels(ARMS[0])), svg("g", { class: "f2" }, pixels(ARMS[1])));
  }

  /* ---------- 둥근 메뉴 버튼 ---------- */
  var ICONS = {
    home: "M12 3L2 12h3v9h5v-6h4v6h5v-9h3z",
    games: "M7 7h10a5 5 0 0 1 5 5v2a3.5 3.5 0 0 1-6 2.5L14.5 15h-5L8 16.500A3.500 3.500 0 0 1 2 14v-2a5 5 0 0 1 5-5zm0 2.500v1.500H5.500v2H7v1.500h2V13h1.500v-2H9V9.500zm9 .5a1.300 1.300 0 1 0 .01 0zm2 3a1.300 1.300 0 1 0 .01 0z",
    videos: "M3 5h18v14H3zm7 3.500v7l6-3.500z",
    skills: "M8 6l-6 6 6 6 2-2-4-4 4-4zm8 0l-2 2 4 4-4 4 2 2 6-6z",
    history: "M7 3h10v2h4v3a5 5 0 0 1-4.300 4.900A5 5 0 0 1 13 15.900V18h3v3H8v-3h3v-2.100a5 5 0 0 1-3.700-3A5 5 0 0 1 3 8V5h4zM5 7v1a3 3 0 0 0 2 2.800V7zm12 0v3.800A3 3 0 0 0 19 8V7z"
  };
  var VIEWS = [["home", "home"], ["games", "gamesShort"], ["videos", "videosShort"], ["skills", "skillsShort"], ["history", "history"]];

  function route() {
    var parts = location.hash.slice(1).split("/");
    if (parts[0] === "project") return { view: "project", id: parts[1] };
    return { view: VIEWS.some(function (v) { return v[0] === parts[0]; }) ? parts[0] : "home" };
  }

  function orbs(current) {
    var active = current === "project" ? "games" : current;
    return VIEWS.map(function (v) {
      return el("a", { href: "#" + v[0], class: "orb orb-" + v[0], "aria-current": v[0] === active ? "page" : null },
        el("span", null, svg("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, svg("path", { d: ICONS[v[0]], "fill-rule": "evenodd" }))),
        el("small", null, ui(v[1])));
    });
  }

  /* ---------- 가운데 상자 ---------- */
  function title(text) { return el("h2", null, text); }
  function hr() { return el("hr"); }
  function period(p) { return p.start + " ~ " + (p.end || ui("ongoing")); }
  function tags(list) { return el("ul", { class: "tags" }, list.map(function (x) { return el("li", null, x); })); }
  function thumb(p) {
    return el("span", { class: "thumb" }, el("span", null, p.title),
      p.youtube ? el("img", { src: "https://i.ytimg.com/vi/" + p.youtube + "/hqdefault.jpg", alt: "", loading: "lazy" }) : null);
  }
  function embed(id, name) {
    return el("div", { class: "frame" }, el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + id, title: name,
      loading: "lazy", allow: "encrypted-media; picture-in-picture; fullscreen", referrerpolicy: "strict-origin-when-cross-origin" }));
  }
  function button(label, url, external) {
    return el("a", { class: "btn", href: url, target: external ? "_blank" : null, rel: external ? "noopener" : null }, label);
  }
  function card(p) {
    return el("a", { class: "card", href: "#project/" + p.id }, thumb(p),
      el("span", { class: "card-text" },
        el("strong", null, p.title),
        el("em", null, period(p)),
        el("span", null, t(p.summary)),
        p.award ? el("b", null, "★ " + t(p.award)) : null));
  }

  var pages = {
    home: function () {
      var p = S.profile;
      return [
        el("p", { class: "hi" }, ui("hi").split("").map(function (c) { return el("span", null, c); })),
        robot("waving"),
        el("p", { class: "lead" }, t(p.headline)),
        el("p", null, t(p.intro)),
        el("p", null, ui("welcome")),
        hr(), title(ui("featured")), card(S.projects[0]),
        hr(), el("div", { class: "buttons" },
          button("✉ " + p.email, "mailto:" + p.email),
          button("GitHub ↗", p.github, true))
      ];
    },
    games: function () { return [title(ui("games")), S.projects.map(card)]; },
    videos: function () {
      return [title(ui("videos")), S.videos.map(function (v) {
        return [el("h3", null, t(v.title)), embed(v.youtube, t(v.title))];
      })];
    },
    skills: function () {
      return [title(ui("skills")), S.skills.map(function (s, i) {
        return [i ? hr() : null, el("h3", null, t(s.name)), el("p", null, t(s.text))];
      })];
    },
    history: function () {
      return [
        title(ui("awards")), S.awards.map(function (a) {
          return el("p", null, el("strong", null, "★ " + t(a.title)), el("br"),
            el("a", { href: "#project/" + a.project }, t(a.from)), el("br"), el("em", null, a.date));
        }),
        hr(), title(ui("career")), S.history.map(function (h) {
          return el("div", { class: "entry" }, el("em", null, h.period), el("h3", null, t(h.title)),
            t(h.notes).map(function (n) { return el("p", null, n); }));
        })
      ];
    },
    project: function (id) {
      var p = S.projects.filter(function (x) { return x.id === id; })[0];
      if (!p) return [title("404"), el("p", null, ui("notFound")), button("◀ " + ui("back"), "#games")];
      var facts = [["period", period(p)], ["team", t(p.team)], ["env", p.env.join(", ")], ["platform", p.platform.join(", ")]];
      return [
        button("◀ " + ui("back"), "#games"),
        title(p.title),
        p.youtube ? embed(p.youtube, ui("video")) : el("span", { class: "thumb" }, el("span", null, ui("imageTbd"))),
        el("dl", null, facts.map(function (f) { return [el("dt", null, ui(f[0])), el("dd", null, f[1])]; })),
        hr(), el("h3", null, ui("overview")), t(p.overview).map(function (x) { return el("p", null, x); }),
        el("div", { class: "buttons" }, p.links.map(function (l) {
          return button((l.label === "source" ? ui("source") : l.label) + " ↗", l.url, true);
        })),
        hr(), el("h3", null, ui("role")), el("p", p.role ? null : { class: "todo" }, p.role ? t(p.role) : ui("tbd")),
        hr(), el("h3", null, ui("impl")), el("p", { class: "todo" }, ui("tbd")),
        hr(), el("h3", null, ui("trouble")), el("p", { class: "todo" }, ui("troubleTbd"))
      ];
    }
  };

  /* ---------- 양옆 기둥 ---------- */
  function changelog() {
    var items = [];
    S.projects.forEach(function (p) {
      items.push({ date: p.end || p.start, text: p.title + " " + ui(p.end ? "finished" : "started"), url: "#project/" + p.id });
    });
    S.awards.forEach(function (a) {
      items.push({ date: a.date, text: "★ " + t(a.title), url: "#project/" + a.project });
    });
    items.sort(function (a, b) { return b.date.localeCompare(a.date); });
    return items.map(function (i) { return el("p", null, el("strong", null, i.date + ":"), " ", el("a", { href: i.url }, i.text)); });
  }

  function left() {
    var p = S.projects[0];
    return [
      el("a", { class: "tv", href: "#project/" + p.id, "aria-label": p.title },
        el("span", { class: "screen" }, thumb(p)),
        el("span", { class: "knobs", "aria-hidden": "true" }, el("i"), el("i"))),
      el("section", { class: "box log" }, title(ui("changelog")), el("div", { class: "scroll", tabindex: "0" }, changelog()))
    ];
  }

  function right() {
    return [
      el("section", { class: "box" }, title(ui("status")), el("p", null, t(S.profile.now))),
      el("section", { class: "box" }, title(ui("tools")),
        el("ul", { class: "badges" }, S.badges.map(function (b) { return el("li", null, b); }))),
      robot("floating")
    ];
  }

  function render(move) {
    var r = route();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    document.getElementById("orbs").replaceChildren.apply(document.getElementById("orbs"), orbs(r.view));
    var fill = function (id, nodes) {
      var target = document.getElementById(id);
      target.textContent = "";
      (function add(n) { if (Array.isArray(n)) n.forEach(add); else if (n) target.appendChild(n); })(nodes);
    };
    fill("main", pages[r.view](r.id));
    fill("left", left());
    fill("right", right());
    var project = r.view === "project" && S.projects.filter(function (x) { return x.id === r.id; })[0];
    document.title = (project ? project.title + " · " : "") + t(S.profile.name) + " · " + t(S.profile.role);
    // 메뉴를 눌렀을 때, 아래쪽을 보고 있었다면 새 내용의 시작으로 올려 줍니다.
    if (move) {
      var nav = document.getElementById("orbs");
      if (nav.getBoundingClientRect().top < 0) nav.scrollIntoView({ behavior: "instant" });
    }
  }

  document.getElementById("logo").appendChild(logo());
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
  window.addEventListener("hashchange", function () { render(true); });
  render();
})();
