(function () {
  "use strict";
  var PLAN = window.PLAN;
  var KEY = "cpp-refresh-progress-v1";
  var DEFAULT_START = PLAN.default_start || "2026-12-19";
  var SECTIONS = [
    ["topics", "Read", "Short pages for the day's topics"],
    ["videos", "Watch", "Plays here; timestamps jump to the part"],
    ["depth", "Depth", "Book chapters"],
    ["build", "Build (2.5 h)", ""],
    ["problems", "Problems", "LeetCode numbers, about 18 min each"],
    ["done", "Done when", "Tick when this is true"]
  ];
  // Sites known to refuse being shown inside another page.
  var NOFRAME = ["github.com", "leetcode.com", "mathworks.com"];

  // ---------- state ----------
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "{}");
      // The plan used to start on Day 1 (15 Dec). It now starts with the warm-up days,
      // so the old default start moves to the new one. A date you picked yourself stays.
      var st = (!s.start || s.start === PLAN.old_start) ? DEFAULT_START : s.start;
      return { checks: s.checks || {}, notes: s.notes || {}, start: st };
    } catch (e) {
      return { checks: {}, notes: {}, start: DEFAULT_START };
    }
  }
  var state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
  }

  // ---------- helpers ----------
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function list(d, key) { return Array.isArray(d[key]) ? d[key] : [d[key]]; }
  // Video ticks use a stable slot number, so reordering videos keeps ticks on the same video.
  function sid(d, sec, i) { return "d" + d.n + "-" + sec + "-" + (sec === "videos" && d.vk ? d.vk[i] : i); }
  function secLabel(d, s) {
    if (d.kind === "warmup" && s[0] === "build") return "Hands-on";
    if (d.kind === "warmup" && s[0] === "problems") return "Problems";
    return s[1];
  }
  function secNote(d, s) {
    if (d.kind === "warmup" && s[0] === "build") return "Small exercises, no project";
    if (d.kind === "warmup" && s[0] === "problems") return "Easy LeetCode, no timer";
    return s[2];
  }
  function badgeText(d, long) {
    if (d.kind === "warmup") return "Warm-up";
    return d.kind === "project" ? (long ? "Waypoint module" : "Waypoint") : "Practice";
  }
  function idx(d) { return PLAN.days.indexOf(d); }
  function byKey(k) { return PLAN.days.filter(function (x) { return String(x.n) === String(k); })[0]; }
  function ids(d) {
    var out = [];
    SECTIONS.forEach(function (s) {
      list(d, s[0]).forEach(function (_, i) { out.push(sid(d, s[0], i)); });
    });
    return out;
  }
  function dayPct(d) {
    var all = ids(d), n = all.filter(function (id) { return state.checks[id]; }).length;
    return all.length ? Math.round(100 * n / all.length) : 0;
  }
  // Returns the key (n) of today's day, or 0 on a day off or outside the plan.
  function todayN() {
    var start = new Date(state.start + "T00:00:00");
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var off = Math.round((now - start) / 86400000);
    var d = PLAN.days.filter(function (x) { return x.off === off; })[0];
    return d ? d.n : 0;
  }
  function dateFor(dd) {
    var d = new Date(state.start + "T00:00:00");
    d.setDate(d.getDate() + dd.off);
    return d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
  }
  function overall() {
    var all = [], done = 0;
    PLAN.days.forEach(function (d) { all = all.concat(ids(d)); });
    all.forEach(function (id) { if (state.checks[id]) done++; });
    var pct = all.length ? Math.round(100 * done / all.length) : 0;
    document.getElementById("overall-bar").style.width = pct + "%";
    document.getElementById("overall-pct").textContent = pct + "%";
  }
  function tableHTML(t) {
    var h = '<div class="tbl"><table><thead><tr>' +
      t.head.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr></thead><tbody>";
    t.rows.forEach(function (r) {
      h += "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
    });
    return h + "</tbody></table></div>";
  }
  function firstHref(html) {
    var m = /href="([^"]+)"/.exec(html);
    return m ? m[1].replace(/&amp;/g, "&") : null;
  }
  function plain(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent; }

  // What to show in the side pane for a link.
  function resource(href) {
    var u;
    try { u = new URL(href); } catch (e) { return null; }
    var host = u.hostname.replace(/^www\./, "");
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtu.be") {
      var id = host === "youtu.be" ? u.pathname.slice(1) : u.searchParams.get("v");
      var t = parseInt((u.searchParams.get("t") || "0").replace(/s$/, ""), 10) || 0;
      if (id) return { kind: "video", url: href, src: "https://www.youtube.com/embed/" + id + "?rel=0&autoplay=1" + (t ? "&start=" + t : "") };
    }
    if (host === "vimeo.com" && /^\/\d+/.test(u.pathname)) {
      return { kind: "video", url: href, src: "https://player.vimeo.com/video/" + u.pathname.split("/")[1] + "?autoplay=1" };
    }
    var blocked = u.protocol !== "https:" || NOFRAME.some(function (h) { return host === h || host.slice(-h.length - 1) === "." + h; });
    return { kind: blocked ? "external" : "page", url: href, src: href };
  }

  // ---------- nav ----------
  function nav(route) {
    var tabs = document.getElementById("tabs"), t = todayN();
    tabs.innerHTML = "";
    var links = [["#/", "Full plan"]];
    PLAN.days.forEach(function (d) { links.push(["#/day/" + d.n, d.short, d]); });
    links.push(["#/bank", "Rapid-fire"], ["#/books", "Books"], ["#/settings", "Progress"]);
    links.forEach(function (l) {
      var a = el("a", { href: l[0] }, l[1]);
      if (l[0] === route) a.className = "on";
      if (l[2]) {
        if (dayPct(l[2]) === 100) a.classList.add("done");
        if (l[2].n === t) { a.classList.add("today"); a.title = "Today"; }
      }
      tabs.appendChild(a);
    });
    var on = tabs.querySelector(".on");
    if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
  }

  // ---------- full plan ----------
  function overview(v) {
    var t = todayN();
    document.body.classList.add("wide");
    v.appendChild(el("h1", null, PLAN.title));
    v.appendChild(el("p", { "class": "sub" }, PLAN.lead));
    var row = el("div", { "class": "row" });
    if (t) row.appendChild(el("a", { "class": "btn primary", href: "#/day/" + t }, "Go to today: " + byKey(t).label));
    else row.appendChild(el("a", { "class": "btn primary", href: "#/day/" + PLAN.days[0].n }, "Start " + PLAN.days[0].label));
    var scBtn = el("button", { "class": "btn" }, "Showcase project");
    scBtn.addEventListener("click", function () { document.getElementById("showcase").scrollIntoView({ behavior: "smooth" }); });
    row.appendChild(scBtn);
    v.appendChild(row);

    var WT = { 0: "Warm-up: the basics by hand, 3 to 4 hours a day", 1: "Week 1: modern C++ core", 2: "Week 2: robotics in C++ and interview prep" };
    [0, 1, 2].forEach(function (w) {
      var head = ["Day", "Read", "Watch", w === 0 ? "Hands-on" : "Build (2.5 h)", "Depth", "Problems", "Done when"];
      v.appendChild(el("h2", null, WT[w]));
      if (w === 1) v.appendChild(el("p", { "class": "muted" }, "Wed 23 Dec is a day off for the TOEFL."));
      var h = '<div class="tbl"><table class="plan"><thead><tr>' +
        head.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr></thead><tbody>";
      PLAN.days.filter(function (d) { return d.week === w; }).forEach(function (d) {
        var p = dayPct(d);
        h += '<tr class="' + (d.n === t ? "today" : "") + '"><td class="dcell">' +
          '<a class="dlink" href="#/day/' + d.n + '">' + d.label + "</a>" +
          '<div class="muted">' + dateFor(d) + "</div>" +
          '<div class="t">' + d.theme + "</div>" +
          '<span class="badge ' + d.kind + '">' + badgeText(d) + "</span>" +
          '<div class="bar"><i style="width:' + p + '%"></i></div><div class="muted">' + p + "% done</div></td>";
        ["topics", "videos", "build", "depth", "problems", "done"].forEach(function (sec) {
          var items = list(d, sec);
          h += "<td><ul class=\"cell\">" + items.map(function (html, i) {
            return '<li class="' + (state.checks[sid(d, sec, i)] ? "ok" : "") + '">' + html + "</li>";
          }).join("") + "</ul></td>";
        });
        h += "</tr>";
      });
      v.appendChild(el("div", { "class": "card flush" }, h + "</tbody></table></div>"));
    });
    var sc = el("h2", { id: "showcase" }, "Showcase project: Waypoint");
    v.appendChild(sc);
    v.appendChild(el("p", null, PLAN.showcase.intro));
    v.appendChild(el("div", { "class": "card" }, tableHTML(PLAN.showcase)));
  }

  // ---------- day: checklist on the left, the resource on the right ----------
  function dayView(v, n) {
    var d = byKey(n);
    if (!d) { v.appendChild(el("p", null, "No such day.")); return; }
    n = d.n;
    var di = idx(d), prevD = PLAN.days[di - 1], nextD = PLAN.days[di + 1];

    var steps = [];
    SECTIONS.forEach(function (s) {
      list(d, s[0]).forEach(function (html, i) {
        steps.push({ id: sid(d, s[0], i), sec: s[0], label: secLabel(d, s), i: i, html: html, href: firstHref(html) });
      });
    });

    var layout = el("div", { "class": "day" });
    var left = el("div", { "class": "checklist" });
    var pane = el("aside", { "class": "pane", "aria-label": "Resource viewer" });
    layout.appendChild(left); layout.appendChild(pane);
    v.appendChild(layout);

    left.appendChild(el("p", { "class": "muted" }, d.label + " · " + (di + 1) + " of " + PLAN.days.length + " · " + dateFor(d) +
      (todayN() === d.n ? " · today" : "")));
    left.appendChild(el("h1", null, d.theme + '<span class="badge ' + d.kind + '">' + badgeText(d, true) + "</span>"));
    var pctLine = el("p", { "class": "sub" });
    left.appendChild(pctLine);
    var startBtn = el("button", { "class": "btn primary" });
    left.appendChild(el("p")).appendChild(startBtn);

    var lis = {}, cur = -1;
    function nextOpen(from) {
      for (var k = from; k < steps.length; k++) if (!state.checks[steps[k].id]) return k;
      return -1;
    }
    function refresh() {
      pctLine.textContent = dayPct(d) + "% of today's items ticked";
      var k = nextOpen(0);
      startBtn.textContent = k < 0 ? "Day complete: review" : (k === 0 ? "Start the day" : "Continue: " + steps[k].label + " item " + (steps[k].i + 1));
      overall(); nav("#/day/" + n);
    }
    function setCheck(step, on) {
      if (on) state.checks[step.id] = 1; else delete state.checks[step.id];
      var li = lis[step.id];
      li.classList.toggle("checked", on);
      li.querySelector("input").checked = on;
      save(); refresh();
      if (steps[cur] === step) paneFoot();
    }

    SECTIONS.forEach(function (s) {
      var card = el("section", { "class": "card" });
      var sl = secLabel(d, s), sn = secNote(d, s);
      card.appendChild(el("div", { "class": "sec-h" }, "<h3>" + sl + "</h3>" + (sn ? "<small>" + sn + "</small>" : "")));
      var ul = el("ul", { "class": "items" });
      steps.forEach(function (step, k) {
        if (step.sec !== s[0]) return;
        var li = el("li", { "data-k": k });
        var cb = el("input", { type: "checkbox", "aria-label": sl + " item " + (step.i + 1) });
        cb.checked = !!state.checks[step.id];
        if (cb.checked) li.classList.add("checked");
        cb.addEventListener("change", function () { setCheck(step, cb.checked); });
        li.appendChild(cb);
        var txt = el("div", { "class": "txt" }, step.html);
        li.appendChild(txt);
        var go = el("button", { "class": "open", title: "Open here", "aria-label": "Open " + sl + " item " + (step.i + 1) + " here" }, "▸");
        go.addEventListener("click", function () { open(k); });
        li.appendChild(go);
        lis[step.id] = li;
        ul.appendChild(li);
      });
      card.appendChild(ul);
      left.appendChild(card);
    });

    var notes = el("section", { "class": "card" }, '<div class="sec-h"><h3>Notes and gaps</h3><small>Saved as you type</small></div>');
    var ta = el("textarea", { placeholder: "One-line notes per topic, gaps to revisit on Day 14..." });
    ta.value = state.notes[d.n] || "";
    ta.addEventListener("input", function () { state.notes[d.n] = ta.value; save(); });
    notes.appendChild(ta);
    left.appendChild(notes);

    var pager = el("div", { "class": "pager" });
    pager.appendChild(prevD ? el("a", { "class": "btn", href: "#/day/" + prevD.n }, "← " + prevD.label) : el("span"));
    pager.appendChild(nextD ? el("a", { "class": "btn primary", href: "#/day/" + nextD.n }, nextD.label + " →") : el("a", { "class": "btn", href: "#/" }, "Full plan"));
    left.appendChild(pager);

    // ----- pane -----
    var pHead = el("div", { "class": "p-head" });
    var pBody = el("div", { "class": "p-body" });
    var pFoot = el("div", { "class": "p-foot" });
    pane.appendChild(pHead); pane.appendChild(pBody); pane.appendChild(pFoot);

    function show(href) {
      var r = href ? resource(href) : null;
      pBody.innerHTML = "";
      var step = steps[cur];
      var title = href ? plain(step.html).replace(/^Start here:\s*/, "").split(":")[0] : step.label;
      pHead.innerHTML = '<div class="p-crumb">' + esc(step.label) + " · item " + (step.i + 1) + " of " + list(d, step.sec).length +
        '</div><div class="p-title">' + esc(title) + "</div>";
      var tools = el("div", { "class": "p-tools" });
      if (href) tools.appendChild(el("a", { "class": "btn", href: href, target: "_blank", rel: "noopener" }, "Open in new tab ↗"));
      var x = el("button", { "class": "btn", "aria-label": "Close viewer" }, "✕");
      x.addEventListener("click", close);
      tools.appendChild(x);
      pHead.appendChild(tools);

      if (r && (r.kind === "video" || r.kind === "page")) {
        if (r.kind === "page") pBody.appendChild(el("div", { "class": "p-hint" },
          'If this stays blank or says it refused to connect, the site doesn\'t allow being shown here. <a href="' + esc(href) + '" target="_blank" rel="noopener">Open it in a new tab</a>.'));
        var attrs = { src: r.src, title: title, referrerpolicy: "strict-origin-when-cross-origin", loading: "eager" };
        if (r.kind === "video") {
          attrs.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
          attrs.allowfullscreen = "";
        } else {
          attrs.sandbox = "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms";
        }
        pBody.appendChild(el("iframe", attrs));
        pBody.className = "p-body " + r.kind;
        if (r.kind === "video") pBody.appendChild(el("div", { "class": "p-note txt" }, step.html));
      } else {
        pBody.className = "p-body text";
        var c = el("div", { "class": "p-card txt" }, step.html);
        if (r && r.kind === "external") c.appendChild(el("p", { "class": "muted" }, "This site can't be shown inside another page, so it opens in a new tab."));
        if (step.sec === "problems") c.appendChild(el("p", { "class": "muted" }, "Solve it on LeetCode in another tab, then come back and tick it."));
        if (step.sec === "build") {
          c.appendChild(el("p", { "class": "muted" }, "Links above open in this pane. Use the notes box on the left for anything to revisit."));
        }
        pBody.appendChild(c);
      }
      paneFoot();
    }
    function paneFoot() {
      var step = steps[cur];
      pFoot.innerHTML = "";
      var prev = el("button", { "class": "btn" }, "← Previous");
      prev.disabled = cur <= 0;
      prev.addEventListener("click", function () { open(cur - 1); });
      var done = !!state.checks[step.id];
      var tick = el("button", { "class": "btn" + (done ? "" : " ok") }, done ? "Untick" : "Tick");
      tick.addEventListener("click", function () { setCheck(step, !state.checks[step.id]); });
      var nxt = el("button", { "class": "btn primary" }, done ? "Next →" : "Tick and next →");
      nxt.addEventListener("click", function () {
        if (!state.checks[step.id]) setCheck(step, true);
        var k = nextOpen(cur + 1);
        if (k < 0) k = nextOpen(0);
        if (k < 0) { finished(); return; }
        open(k);
      });
      pFoot.appendChild(prev); pFoot.appendChild(tick); pFoot.appendChild(nxt);
    }
    function finished() {
      pHead.innerHTML = '<div class="p-title">' + d.label + " complete</div>";
      var tools = el("div", { "class": "p-tools" }), x = el("button", { "class": "btn" }, "✕");
      x.addEventListener("click", close); tools.appendChild(x); pHead.appendChild(tools);
      pBody.className = "p-body text";
      pBody.innerHTML = '<div class="p-card"><p>Every item for today is ticked.</p>' +
        (nextD ? '<p><a class="btn primary" href="#/day/' + nextD.n + '">Go to ' + nextD.label + " →</a></p>" : "") + "</div>";
      pFoot.innerHTML = "";
      Object.keys(lis).forEach(function (k) { lis[k].classList.remove("current"); });
    }
    function open(k, href) {
      if (k < 0 || k >= steps.length) return;
      cur = k;
      Object.keys(lis).forEach(function (id) { lis[id].classList.remove("current"); });
      var li = lis[steps[k].id];
      li.classList.add("current");
      layout.classList.add("open");
      document.body.classList.add("wide", "viewing");
      show(href || steps[k].href);
      if (li.scrollIntoView && window.innerWidth > 900) li.scrollIntoView({ block: "nearest" });
    }
    function close() {
      layout.classList.remove("open");
      document.body.classList.remove("viewing");
      Object.keys(lis).forEach(function (id) { lis[id].classList.remove("current"); });
      cur = -1;
    }

    startBtn.addEventListener("click", function () {
      var k = nextOpen(0);
      if (k < 0) open(0); else open(k);
    });

    // Links in the checklist or the pane open in the pane; Ctrl/Cmd-click still opens a tab.
    layout.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      if (a.closest(".p-tools") || a.closest(".p-hint") || a.closest(".pager") || a.getAttribute("href").charAt(0) === "#") return;
      var r = resource(a.href);
      if (!r || r.kind === "external") return;
      e.preventDefault();
      var li = a.closest("li[data-k]");
      open(li ? parseInt(li.getAttribute("data-k"), 10) : cur, a.href);
    });
    document.addEventListener("keydown", escClose);
    function escClose(e) {
      if (!document.body.contains(layout)) { document.removeEventListener("keydown", escClose); return; }
      if (e.key === "Escape" && layout.classList.contains("open")) close();
    }
    refresh();
  }

  function bank(v) {
    v.appendChild(el("h1", null, "C++ rapid-fire bank"));
    v.appendChild(el("p", { "class": "sub" }, "Answer each out loud in under a minute, then tick it."));
    var card = el("section", { "class": "card" }), ul = el("ul", { "class": "items" });
    PLAN.bank.rows.forEach(function (r) {
      var id = "bank-" + r[0], li = el("li"), cb = el("input", { type: "checkbox", "aria-label": "Question " + r[0] });
      cb.checked = !!state.checks[id];
      cb.addEventListener("change", function () { if (cb.checked) state.checks[id] = 1; else delete state.checks[id]; save(); });
      li.appendChild(cb);
      li.appendChild(el("div", { "class": "txt" }, "<strong>" + r[0] + ".</strong> " + r[1] + ' <span class="muted">· ' + r[2] + "</span>"));
      ul.appendChild(li);
    });
    card.appendChild(ul); v.appendChild(card);
  }

  function books(v) {
    v.appendChild(el("h1", null, "Books for depth"));
    v.appendChild(el("div", { "class": "card" }, tableHTML(PLAN.books)));
    v.appendChild(el("p", { "class": "muted" }, PLAN.notes));
  }

  function settings(v) {
    v.appendChild(el("h1", null, "Your progress"));
    v.appendChild(el("p", { "class": "sub" }, "Everything is stored in this browser only. Nothing is sent anywhere."));

    var c1 = el("section", { "class": "card" }, '<div class="sec-h"><h3>Start date</h3><small>The date of Warm-up 1. Day 1 comes five days later, after the TOEFL day off.</small></div>');
    var inp = el("input", { type: "date", value: state.start });
    inp.addEventListener("change", function () { if (inp.value) { state.start = inp.value; save(); nav("#/settings"); } });
    c1.appendChild(inp); v.appendChild(c1);

    var c2 = el("section", { "class": "card" }, '<div class="sec-h"><h3>Move progress to another browser</h3></div>');
    var row = el("div", { "class": "row" });
    var exp = el("button", { "class": "btn" }, "Export progress");
    exp.addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 1)], { type: "application/json" });
      var a = el("a", { href: URL.createObjectURL(blob), download: "cpp-refresh-progress.json" });
      document.body.appendChild(a); a.click(); a.remove();
    });
    var file = el("input", { type: "file", accept: "application/json", style: "display:none" });
    var imp = el("button", { "class": "btn" }, "Import progress");
    imp.addEventListener("click", function () { file.click(); });
    file.addEventListener("change", function () {
      var f = file.files[0]; if (!f) return;
      f.text().then(function (txt) {
        try {
          var s = JSON.parse(txt);
          if (typeof s !== "object" || !s.checks) throw new Error("bad file");
          state = { checks: s.checks || {}, notes: s.notes || {}, start: (!s.start || s.start === PLAN.old_start) ? DEFAULT_START : s.start };
          save(); render(); alert("Progress imported.");
        } catch (e) { alert("That file is not a progress export."); }
      });
    });
    var reset = el("button", { "class": "btn" }, "Reset all progress");
    reset.addEventListener("click", function () {
      if (confirm("Clear every tick and note in this browser?")) { state = { checks: {}, notes: {}, start: state.start }; save(); render(); }
    });
    [exp, imp, reset, file].forEach(function (b) { row.appendChild(b); });
    c2.appendChild(row); v.appendChild(c2);
  }

  // ---------- router ----------
  function setTopH() {
    var h = document.querySelector(".top");
    if (h) document.documentElement.style.setProperty("--top-h", h.offsetHeight + "px");
  }
  function render() {
    var route = location.hash || "#/";
    var v = document.getElementById("view");
    v.innerHTML = "";
    document.body.classList.remove("wide", "viewing");
    var m = route.match(/^#\/day\/(w?\d+)$/);
    if (m) dayView(v, m[1]);
    else if (route === "#/bank") bank(v);
    else if (route === "#/books") books(v);
    else if (route === "#/settings") settings(v);
    else { route = "#/"; overview(v); }
    nav(route); overall(); setTopH();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  window.addEventListener("resize", setTopH);
  render();
})();
