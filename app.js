(function () {
  "use strict";
  var PLAN = window.PLAN;
  var KEY = "cpp-refresh-progress-v1";
  var DEFAULT_START = "2026-12-15";
  var SECTIONS = [
    ["topics", "Read", "Short pages for the day's topics"],
    ["videos", "Watch", "Videos; timestamps jump to the part"],
    ["depth", "Depth", "Book chapters"],
    ["build", "Build (2.5 h)", ""],
    ["problems", "Problems", "LeetCode numbers, about 18 min each"],
    ["done", "Done when", "Tick when this is true"]
  ];

  // ---------- state ----------
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "{}");
      return { checks: s.checks || {}, notes: s.notes || {}, start: s.start || DEFAULT_START };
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
  function list(d, key) { return Array.isArray(d[key]) ? d[key] : [d[key]]; }
  function ids(d) {
    var out = [];
    SECTIONS.forEach(function (s) {
      list(d, s[0]).forEach(function (_, i) { out.push("d" + d.n + "-" + s[0] + "-" + i); });
    });
    return out;
  }
  function dayPct(d) {
    var all = ids(d), n = all.filter(function (id) { return state.checks[id]; }).length;
    return all.length ? Math.round(100 * n / all.length) : 0;
  }
  function todayN() {
    var start = new Date(state.start + "T00:00:00");
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var n = Math.floor((now - start) / 86400000) + 1;
    return n >= 1 && n <= PLAN.days.length ? n : 0;
  }
  function dateFor(n) {
    var d = new Date(state.start + "T00:00:00");
    d.setDate(d.getDate() + n - 1);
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

  // ---------- nav ----------
  function nav(route) {
    var tabs = document.getElementById("tabs"), t = todayN();
    tabs.innerHTML = "";
    var links = [["#/", "Overview"]];
    PLAN.days.forEach(function (d) { links.push(["#/day/" + d.n, "Day " + d.n, d]); });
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

  // ---------- views ----------
  function overview(v) {
    var t = todayN();
    v.appendChild(el("h1", null, PLAN.title));
    v.appendChild(el("p", { "class": "sub" }, PLAN.lead));
    if (t) {
      var go = el("p", null, '<a class="btn primary" href="#/day/' + t + '">Go to today: Day ' + t + "</a>");
      v.appendChild(go);
    }
    [1, 2].forEach(function (w) {
      v.appendChild(el("h2", null, w === 1 ? "Week 1: modern C++ core" : "Week 2: robotics in C++ and interview prep"));
      var g = el("div", { "class": "grid" });
      PLAN.days.filter(function (d) { return d.week === w; }).forEach(function (d) {
        var p = dayPct(d);
        var a = el("a", { "class": "daycard" + (d.n === t ? " today" : ""), href: "#/day/" + d.n },
          '<div class="d">Day ' + d.n + " · " + dateFor(d.n) +
          '<span class="badge ' + d.kind + '">' + (d.kind === "project" ? "Waypoint" : "Practice") + "</span></div>" +
          '<div class="t">' + d.theme + "</div>" +
          '<div class="bar"><i style="width:' + p + '%"></i></div><div class="muted">' + p + "% done</div>");
        g.appendChild(a);
      });
      v.appendChild(g);
    });
    v.appendChild(el("h2", null, "Showcase project: Waypoint"));
    v.appendChild(el("p", null, PLAN.showcase.intro));
    v.appendChild(el("div", { "class": "card" }, tableHTML(PLAN.showcase)));
  }

  function dayView(v, n) {
    var d = PLAN.days.filter(function (x) { return x.n === n; })[0];
    if (!d) { v.appendChild(el("p", null, "No such day.")); return; }
    v.appendChild(el("p", { "class": "muted" }, "Day " + d.n + " of " + PLAN.days.length + " · " + dateFor(d.n) +
      (todayN() === d.n ? " · today" : "")));
    v.appendChild(el("h1", null, d.theme + '<span class="badge ' + d.kind + '">' +
      (d.kind === "project" ? "Waypoint module" : "Practice") + "</span>"));
    var pctLine = el("p", { "class": "sub" });
    v.appendChild(pctLine);
    function refresh() { pctLine.textContent = dayPct(d) + "% of today's items ticked"; overall(); nav("#/day/" + n); }
    refresh();

    SECTIONS.forEach(function (s) {
      var items = list(d, s[0]);
      var card = el("section", { "class": "card" });
      var head = el("div", { "class": "sec-h" }, "<h3>" + s[1] + "</h3>" + (s[2] ? "<small>" + s[2] + "</small>" : ""));
      card.appendChild(head);
      var ul = el("ul", { "class": "items" });
      items.forEach(function (html, i) {
        var id = "d" + d.n + "-" + s[0] + "-" + i;
        var li = el("li");
        var cb = el("input", { type: "checkbox", "aria-label": s[1] + " item " + (i + 1) });
        cb.checked = !!state.checks[id];
        if (cb.checked) li.className = "checked";
        cb.addEventListener("change", function () {
          if (cb.checked) state.checks[id] = 1; else delete state.checks[id];
          li.className = cb.checked ? "checked" : "";
          save(); refresh();
        });
        li.appendChild(cb);
        li.appendChild(el("div", { "class": "txt" }, html));
        ul.appendChild(li);
      });
      card.appendChild(ul);
      v.appendChild(card);
    });

    var notes = el("section", { "class": "card" }, '<div class="sec-h"><h3>Notes and gaps</h3><small>Saved as you type</small></div>');
    var ta = el("textarea", { placeholder: "One-line notes per topic, gaps to revisit on Day 14..." });
    ta.value = state.notes[d.n] || "";
    ta.addEventListener("input", function () { state.notes[d.n] = ta.value; save(); });
    notes.appendChild(ta);
    v.appendChild(notes);

    var pager = el("div", { "class": "pager" });
    pager.appendChild(n > 1 ? el("a", { "class": "btn", href: "#/day/" + (n - 1) }, "← Day " + (n - 1)) : el("span"));
    pager.appendChild(n < PLAN.days.length ? el("a", { "class": "btn primary", href: "#/day/" + (n + 1) }, "Day " + (n + 1) + " →") : el("a", { "class": "btn", href: "#/" }, "Overview"));
    v.appendChild(pager);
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

    var c1 = el("section", { "class": "card" }, '<div class="sec-h"><h3>Start date</h3><small>Sets which day is "today"</small></div>');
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
          state = { checks: s.checks || {}, notes: s.notes || {}, start: s.start || DEFAULT_START };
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
  function render() {
    var route = location.hash || "#/";
    var v = document.getElementById("view");
    v.innerHTML = "";
    var m = route.match(/^#\/day\/(\d+)$/);
    if (m) dayView(v, parseInt(m[1], 10));
    else if (route === "#/bank") bank(v);
    else if (route === "#/books") books(v);
    else if (route === "#/settings") settings(v);
    else { route = "#/"; overview(v); }
    nav(route); overall();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  render();
})();
