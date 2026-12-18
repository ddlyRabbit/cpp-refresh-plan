(function () {
  "use strict";
  var PLAN = window.PLAN;
  var KEY = "cpp-refresh-progress-v1";
  // No start date until a visitor sets one; then each day gets a date in their browser.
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
      return fix(s);
    } catch (e) {
      return fix({});
    }
  }
  // Earlier versions filled in a start date by default; that date no longer fits the plan,
  // so it is cleared. A date you picked yourself stays.
  function fix(s) {
    return { checks: s.checks || {}, notes: s.notes || {},
      start: (s.start && s.start !== PLAN.legacy_start) ? s.start : "",
      off: Array.isArray(s.off) ? s.off.filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x); }).sort() : [] };
  }
  var state = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
    cloudDirty();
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
  function byNum(k) { return PLAN.days.filter(function (x) { return String(x.num) === String(k); })[0]; }
  function dayHref(d) { return "#/day/" + d.num; }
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
  // Dates come from the visitor's own start date, skipping the days off they listed.
  function iso(dt) {
    return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
  }
  function schedule() {
    if (!state.start) return null;
    var dt = new Date(state.start + "T00:00:00"), out = [], guard = 0;
    while (out.length < PLAN.days.length && guard++ < 400) {
      if (state.off.indexOf(iso(dt)) < 0) out.push(new Date(dt));
      dt.setDate(dt.getDate() + 1);
    }
    return out;
  }
  // Returns the key (n) of today's day, or 0 with no start date, on a day off or outside the plan.
  function todayN() {
    var sc = schedule();
    if (!sc) return 0;
    var t = iso(new Date());
    for (var i = 0; i < sc.length; i++) if (iso(sc[i]) === t) return PLAN.days[i].n;
    return 0;
  }
  function dateFor(dd) {
    var sc = schedule();
    if (!sc) return "";
    var d = sc[PLAN.days.indexOf(dd)];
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
    PLAN.days.forEach(function (d) { links.push([dayHref(d), d.short, d]); });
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
    document.body.classList.add("wide", "plan-page");
    // Hero band in the style of the course card on the home page.
    var nVid = 0, nProj = 0, nWarm = 0;
    PLAN.days.forEach(function (d) {
      if (d.kind === "project") nProj++;
      if (d.kind === "warmup") nWarm++;
      nVid += list(d, "videos").length;
    });
    var allIds = []; PLAN.days.forEach(function (d) { allIds = allIds.concat(ids(d)); });
    var donePct = allIds.length ? Math.round(100 * allIds.filter(function (id) { return state.checks[id]; }).length / allIds.length) : 0;
    var stats = [[PLAN.days.length, "days"], ["6 to 8 h", "a day"], [nVid, "videos"], [9, "builds, one project"], [donePct + "%", "done"]];
    v.appendChild(el("section", { "class": "plan-hero" },
      '<div class="ph-grid" aria-hidden="true"></div><div class="ph-mark" aria-hidden="true">C++</div>' +
      '<div class="ph-text"><div class="ph-eyebrow">' + PLAN.days.length + "-day course · " + nWarm + " warm-up days, then two weeks</div>" +
      "<h1>" + PLAN.title + "</h1>" +
      '<dl class="ph-stats">' + stats.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join("") + "</dl></div>"));
    if (PLAN.leadGroups) {
      v.appendChild(el("div", { "class": "lead-groups" }, PLAN.leadGroups.map(function (g) {
        return '<section class="lg"><h3>' + g.title + '</h3><ul class="lead-list">' + g.items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" + (g.chips && g.chips.length ? '<ul class="lg-chips">' + g.chips.map(function (c) { return "<li>" + c + "</li>"; }).join("") + "</ul>" : "") + "</section>";
      }).join("")));
    } else v.appendChild(el("ul", { "class": "sub lead-list" }, (PLAN.leadList || [PLAN.lead]).map(function (x) { return "<li>" + x + "</li>"; }).join("")));
    var row = el("div", { "class": "row" });
    if (t) row.appendChild(el("a", { "class": "btn primary", href: dayHref(byKey(t)) }, "Go to today: " + byKey(t).label));
    else row.appendChild(el("a", { "class": "btn primary", href: dayHref(PLAN.days[0]) }, "Start " + PLAN.days[0].label));
    var scBtn = el("button", { "class": "btn" }, "Showcase project");
    scBtn.addEventListener("click", function () { document.getElementById("showcase").scrollIntoView({ behavior: "smooth" }); });
    row.appendChild(scBtn);
    v.appendChild(row);

    var WT = { 0: "Warm-up: The basics by hand", 1: "Week 1: Modern C++ core", 2: "Week 2: Robotics in C++" };
    [0, 1, 2].forEach(function (w) {
      var head = ["Day", "Read", "Watch", w === 0 ? "Hands-on" : "Build (2.5 h)", "Depth", "Problems", "Done when"];
      var wd = PLAN.days.filter(function (d) { return d.week === w; });
      var wIds = []; wd.forEach(function (d) { wIds = wIds.concat(ids(d)); });
      var wp = wIds.length ? Math.round(100 * wIds.filter(function (id) { return state.checks[id]; }).length / wIds.length) : 0;
      var WS = { 0: "Small hands-on exercises and easy problems, no project yet", 1: "Value model, templates, concurrency and real-time C++", 2: "Estimation, planning, control, ROS 2 and interview practice" };
      var week = el("section", { "class": "week w" + w });
      week.appendChild(el("div", { "class": "week-band" },
        '<div class="wb-text"><div class="wb-eyebrow">' + wd[0].label + " to " + wd[wd.length - 1].label + " · " + wd.length + " days</div>" +
        "<h2>" + WT[w].replace(/^([^:]+):\s*/, '<span class="wb-k">$1</span><span class="wb-sep" aria-hidden="true">·</span>') + "</h2>" +
        '<p class="wb-sub">' + WS[w] + "</p></div>" +
        '<div class="wb-prog"><div class="wb-pct">' + wp + '%</div><div class="wb-bar"><i style="width:' + wp + '%"></i></div><div class="wb-lbl">done</div></div>'));
      var h = '<div class="tbl"><table class="plan"><thead><tr>' +
        head.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr></thead><tbody>";
      PLAN.days.filter(function (d) { return d.week === w; }).forEach(function (d) {
        var p = dayPct(d);
        h += '<tr class="' + (d.n === t ? "today" : "") + '" data-href="' + dayHref(d) + '"><td class="dcell">' +
          '<div class="dtile k-' + d.kind + '">' +
          '<a class="dlink" href="' + dayHref(d) + '"><span class="dl">Day</span><span class="dn">' + d.num + "</span></a>" +
          '<span class="badge ' + d.kind + '">' + badgeText(d) + "</span>" +
          (dateFor(d) ? '<div class="dd">' + dateFor(d) + "</div>" : "") +
          '<div class="t">' + d.theme + "</div>" +
          '<div class="dp"><div class="bar"><i style="width:' + p + '%"></i></div><span>' + p + "%</span></div></div></td>";
        ["topics", "videos", "build", "depth", "problems", "done"].forEach(function (sec) {
          var items = list(d, sec);
          h += "<td class=\"c-" + sec + "\"><ul class=\"cell\">" + items.map(function (html, i) {
            return '<li class="' + (state.checks[sid(d, sec, i)] ? "ok" : "") + '">' + html + "</li>";
          }).join("") + "</ul>" + (sec === "depth" ? chipsHTML(d) : "") + "</td>";
        });
        h += "</tr>";
      });
      var tcard = el("div", { "class": "week-body" }, h + "</tbody></table></div>");
      // A click anywhere on a day's row opens the day; links, buttons and selected text keep their own behavior.
      tcard.addEventListener("click", function (e) {
        var tr = e.target.closest && e.target.closest("tr[data-href]");
        if (!tr || e.target.closest("a, button, input, summary")) return;
        if (window.getSelection && String(window.getSelection()).length) return;
        location.hash = tr.getAttribute("data-href");
      });
      week.appendChild(tcard);
      v.appendChild(week);
    });
    // Showcase: a panel in the same family as the week panels, with one card per module.
    var scDays = PLAN.showcase.rows.map(function (r) { return byNum(r[0]); }).filter(Boolean);
    var scPct = scDays.length ? Math.round(scDays.reduce(function (a, d) { return a + dayPct(d); }, 0) / scDays.length) : 0;
    var sc = el("section", { id: "showcase", "class": "week wp-sec" });
    sc.appendChild(el("div", { "class": "week-band" },
      '<div class="wb-text"><div class="wb-eyebrow">Showcase project · Day 7 to Day 17</div>' +
      '<h2><span class="wb-k">Waypoint</span><span class="wb-sep" aria-hidden="true">·</span>A GPS-denied navigation stack in C++20</h2>' +
      '<p class="wb-sub">Nine builds become its modules; Day 17 turns it into a public repo you can demo</p></div>' +
      '<div class="wb-prog"><div class="wb-pct">' + scPct + '%</div><div class="wb-bar"><i style="width:' + scPct + '%"></i></div><div class="wb-lbl">built</div></div>'));
    var body = el("div", { "class": "week-body wp-body" });
    var top = el("div", { "class": "wp-top" });
    top.appendChild(el("div", { "class": "wp-intro" },
      "<p>" + PLAN.showcase.intro + "</p>" +
      (PLAN.showcase.visual ? '<p class="wp-cap">The picture shows roughly what the finished demo looks like: the vehicle follows the A* plan, GPS drops out in the shaded stretch, and landmarks keep the filter\'s error small while the IMU alone drifts. It is an illustration, not real output.</p>' : "")));
    if (PLAN.showcase.visual) top.appendChild(el("figure", { "class": "wp-figcard" }, PLAN.showcase.visual));
    body.appendChild(top);
    var grid = el("ol", { "class": "wp-mods" });
    // A plain heading for each step; the module's code name stays beside it as a small tag.
    var WPT = { "7": "Occupancy map", "8": "PID controller", "9": "Message bus", "10": "Real-time loop and telemetry",
      "12": "Frames and attitude", "13": "State estimator", "14": "Path planner", "15": "Vehicle sim and guidance",
      "16": "Full-stack integration", "17": "Package and demo" };
    PLAN.showcase.rows.forEach(function (r, i) {
      var d = byNum(r[0]);
      var tag = /<code>/.test(r[1]) ? '<div class="wm-tag">' + r[1] + "</div>" : "";
      var li = el("li", { "class": "wp-mod" },
        '<div class="wm-head"><span class="wm-step">' + (i + 1) + '</span><span class="wm-day">Day ' + r[0] + "</span></div>" +
        '<div class="wm-name">' + (WPT[r[0]] || r[1]) + "</div>" + tag +
        '<p class="wm-adds">' + r[2] + "</p>" +
        '<p class="wm-feeds"><span aria-hidden="true">→</span> ' + r[3] + "</p>");
      if (d) {
        li.setAttribute("data-href", dayHref(d));
        li.setAttribute("tabindex", "0");
        li.setAttribute("role", "link");
        li.setAttribute("aria-label", "Open Day " + r[0]);
        var go = function () { location.hash = dayHref(d); };
        li.addEventListener("click", go);
        li.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
      }
      grid.appendChild(li);
    });
    body.appendChild(grid);
    sc.appendChild(body);
    v.appendChild(sc);
  }

  // ---------- day: checklist on the left, the resource on the right ----------
  function dayView(v, k) {
    var d = /^w/.test(k) ? byKey(k) : byNum(k), n;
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

    left.appendChild(el("p", { "class": "muted" }, d.label + " · " + (di + 1) + " of " + PLAN.days.length + (dateFor(d) ? " · " + dateFor(d) : "") + " · 6 to 8 hours" +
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
      overall(); nav(dayHref(d));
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
      var card = el("section", { "class": "card sec sec-" + s[0] });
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
        var txt = el("div", { "class": "txt" }, step.html + (step.sec === "depth" ? chipsHTML(d) : ""));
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
    var ta = el("textarea", { placeholder: "One-line notes per topic, gaps to revisit on Day 18..." });
    ta.value = state.notes[d.n] || "";
    ta.addEventListener("input", function () { state.notes[d.n] = ta.value; save(); });
    notes.appendChild(ta);
    left.appendChild(notes);

    var pager = el("div", { "class": "pager" });
    pager.appendChild(prevD ? el("a", { "class": "btn", href: dayHref(prevD) }, "← " + prevD.label) : el("span"));
    pager.appendChild(nextD ? el("a", { "class": "btn primary", href: dayHref(nextD) }, nextD.label + " →") : el("a", { "class": "btn", href: "#/" }, "Full plan"));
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
        if (step.sec === "depth" && d.refs && d.refs.length) c.appendChild(el("div", null, chipsHTML(d)));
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
        (nextD ? '<p><a class="btn primary" href="' + dayHref(nextD) + '">Go to ' + nextD.label + " →</a></p>" : "") + "</div>";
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
    // Show the visitor's own copy of a book at the found page.
    function openBook(k, href, label) {
      if (k >= 0 && k < steps.length) {
        cur = k;
        Object.keys(lis).forEach(function (id) { lis[id].classList.remove("current"); });
        lis[steps[k].id].classList.add("current");
      }
      layout.classList.add("open");
      document.body.classList.add("wide", "viewing");
      pHead.innerHTML = '<div class="p-crumb">Depth · your copy</div><div class="p-title">' + esc(label) + "</div>";
      var tools = el("div", { "class": "p-tools" });
      tools.appendChild(el("a", { "class": "btn", href: href, target: "_blank", rel: "noopener" }, "Open in new tab ↗"));
      var x = el("button", { "class": "btn", "aria-label": "Close viewer" }, "✕");
      x.addEventListener("click", close); tools.appendChild(x);
      pHead.appendChild(tools);
      pBody.innerHTML = ""; pBody.className = "p-body page";
      pBody.appendChild(el("iframe", { src: href, title: label }));
      if (cur >= 0) paneFoot(); else pFoot.innerHTML = "";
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
      var bc = e.target.closest && e.target.closest(".bref");
      if (bc) {
        e.preventDefault();
        var bli = bc.closest("li[data-k]"), bk = bli ? parseInt(bli.getAttribute("data-k"), 10) : cur;
        var blabel = bc.textContent.replace(/\s*\?$/, "");
        openRef(bc.getAttribute("data-b"), bc.getAttribute("data-key"), function (href) { openBook(bk, href, blabel); });
        return;
      }
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) {
        // A click anywhere else on a checklist item opens it, apart from its checkbox and buttons.
        var hit = e.target.closest && e.target.closest(".checklist li[data-k]");
        if (hit && !e.target.closest("input, button, textarea, summary") && !(window.getSelection && String(window.getSelection()).length)) {
          open(parseInt(hit.getAttribute("data-k"), 10));
        }
        return;
      }
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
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
    v.appendChild(el("p", { "class": "sub" }, "Answer each out loud in under a minute, then check yourself against the short answer and tick it."));
    var card = el("section", { "class": "card" }), ul = el("ul", { "class": "items" });
    PLAN.bank.rows.forEach(function (r) {
      var id = "bank-" + r[0], li = el("li"), cb = el("input", { type: "checkbox", "aria-label": "Question " + r[0] });
      cb.checked = !!state.checks[id];
      cb.addEventListener("change", function () { if (cb.checked) state.checks[id] = 1; else delete state.checks[id]; save(); });
      li.appendChild(cb);
      var ans = (PLAN.answers || {})[r[0]];
      li.appendChild(el("div", { "class": "txt" }, "<strong>" + r[0] + ".</strong> " + r[1] + ' <span class="muted">· ' + r[2] + "</span>" +
        (ans ? '<details class="ans"><summary><span class="sa">Show answer</span><span class="ha">Hide answer</span></summary><p>' + ans + "</p></details>" : "")));
      ul.appendChild(li);
    });
    card.appendChild(ul); v.appendChild(card);
  }

  // ---------- books: each visitor's own PDFs, kept in this browser ----------
  var BKEY = "cpp-refresh-books-v1";
  var SHORT = { emc: "EMC", tour: "Tour", ccia: "CCiA", pr: "Prob. Robotics", labbe: "Labbe", lav: "LaValle", mr: "Modern Robotics" };
  var bookMeta = (function () { try { return JSON.parse(localStorage.getItem(BKEY)) || {}; } catch (e) { return {}; } })();
  function saveBooks() { try { localStorage.setItem(BKEY, JSON.stringify(bookMeta)); } catch (e) {} cloudDirty(); }
  function bookInfo(id) { return PLAN.booklist.filter(function (b) { return b.id === id; })[0]; }
  // Every reference to a book across the plan, once each, with the days that use it.
  function bookRefs(id) {
    var out = [], seen = {};
    PLAN.days.forEach(function (d) {
      (d.refs || []).forEach(function (r) {
        if (r.b !== id) return;
        var key = r.k + ":" + r.x;
        if (!seen[key]) { seen[key] = { k: r.k, x: r.x, t: r.t, l: r.l, key: key, days: [] }; out.push(seen[key]); }
        if (seen[key].days.indexOf(d.num) < 0) seen[key].days.push(d.num);
      });
    });
    return out;
  }
  function pageOf(id, key) { var m = bookMeta[id]; return m && m.pages ? m.pages[key] : null; }

  var dbP = null;
  function db() {
    if (dbP) return dbP;
    dbP = new Promise(function (res, rej) {
      var rq = indexedDB.open("cpp-refresh-books", 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore("pdfs"); };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error); };
    });
    return dbP;
  }
  function idb(mode, fn) {
    return db().then(function (x) {
      return new Promise(function (res, rej) {
        var tx = x.transaction("pdfs", mode), rq = fn(tx.objectStore("pdfs"));
        tx.oncomplete = function () { res(rq && rq.result); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  var urls = {};
  function bookURL(id) {
    if (urls[id]) return Promise.resolve(urls[id]);
    return getBlob(id).then(function (blob) {
      if (!blob) return null;
      urls[id] = URL.createObjectURL(blob);
      return urls[id];
    });
  }
  // The PDF from this browser, or from your account when this browser doesn't have it yet.
  function getBlob(id) {
    return idb("readonly", function (st) { return st.get(id); }).then(function (blob) {
      if (blob || !signedIn() || !cloudBooks[id]) return blob || null;
      toast("Getting your copy of " + bookInfo(id).title + " from your account...");
      return cloudGetBook(id).then(function (b) {
        return idb("readwrite", function (st) { return st.put(b, id); }).then(function () { toast(""); return b; });
      }).catch(function (e) { toast("Couldn't get the book from your account: " + e.message, 6000); return null; });
    });
  }
  function dropURL(id) { if (urls[id]) { URL.revokeObjectURL(urls[id]); delete urls[id]; } }

  var pdfjsP = null;
  function pdfjs() {
    if (!pdfjsP) pdfjsP = import("./vendor/pdfjs/pdf.min.mjs").then(function (m) {
      m.GlobalWorkerOptions.workerSrc = new URL("vendor/pdfjs/pdf.worker.min.mjs", location.href).href;
      return m;
    });
    return pdfjsP;
  }
  // Read a PDF and find the page of every reference this plan makes to the book.
  function indexBook(id, blob, onProgress) {
    return pdfjs().then(function (lib) {
      return blob.arrayBuffer().then(function (buf) { return lib.getDocument({ data: new Uint8Array(buf) }).promise; });
    }).then(function (pdf) {
      var refs = bookRefs(id);
      return BookIndex.locate(pdf, refs, onProgress).then(function (found) {
        var old = (bookMeta[id] && bookMeta[id].pages) || {};
        Object.keys(old).forEach(function (k) { if (old[k].how === "manual" && bookMeta[id].size === blob.size) found[k] = old[k]; });
        return { numPages: pdf.numPages, pages: found };
      });
    });
  }

  // Chips under a Depth cell: one per book reference, opening the visitor's own copy.
  function chipsHTML(d) {
    if (!d.refs || !d.refs.length) return "";
    return '<div class="brefs">' + d.refs.map(function (r) {
      var key = r.k + ":" + r.x, m = bookMeta[r.b], f = pageOf(r.b, key), cls = "bref", tip;
      var txt = esc(SHORT[r.b] + " " + r.l);
      if (!m) { cls += " off"; tip = "Add your copy of " + bookInfo(r.b).title + " on the Books page to open it here"; }
      else if (!f) { cls += " miss"; tip = "Page not found in your copy; set it on the Books page"; }
      else {
        txt += " · p. " + esc(f.label || String(f.p));
        tip = (r.t ? r.t + ". " : "") + (f.ok ? "Opens your copy at this page" : "Heading didn't match; check this page on the Books page");
        if (!f.ok) cls += " check";
      }
      return '<button type="button" class="' + cls + '" data-b="' + r.b + '" data-key="' + esc(key) + '" title="' + esc(tip) + '">' + txt + (f && !f.ok ? " ?" : "") + "</button>";
    }).join("") + "</div>";
  }
  // Open a book reference in a new tab (or hand it to the day pane through show).
  function openRef(b, key, show) {
    var f = pageOf(b, key);
    if (!bookMeta[b] || !f) { location.hash = "#/books"; return; }
    bookURL(b).then(function (u) {
      if (!u) { location.hash = "#/books"; return; }
      var href = u + "#page=" + f.p;
      if (show) show(href, f); else window.open(href, "_blank", "noopener");
    });
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest && e.target.closest(".bref");
    if (!c || c.closest(".day")) return;
    e.preventDefault();
    openRef(c.getAttribute("data-b"), c.getAttribute("data-key"));
  });

  var shutBooks = (function () { try { return JSON.parse(localStorage.getItem("cpp-refresh-bookfold-v1")) || {}; } catch (x) { return {}; } })();
  function books(v) {
    v.appendChild(el("h1", null, "Books for depth"));
    v.appendChild(el("p", { "class": "sub" }, "If you have a PDF of a book, add it here. The site finds the page of every item, chapter and section the plan uses, and the Depth cells open your copy at that page. " +
      "Your PDFs stay in this browser. If you sign in on the Progress page, they're also kept in your own private storage so your other browsers can open them. Nobody else can see them."));
    v.appendChild(el("p", { "class": "muted" }, "Pages come from the PDF's own bookmarks first, then from its headings, and each one is checked against the expected title, so different copies and editions still land right. " +
      "A page marked ? had no matching title: check it and set the number by hand if it's off. A scanned PDF with no text needs bookmarks or pages set by hand."));
    PLAN.booklist.forEach(function (b) {
      var refs = bookRefs(b.id); if (!refs.length) return;
      var m = bookMeta[b.id];
      var card = el("section", { "class": "card book" });
      var head = el("div", { "class": "sec-h" }, "<h3>" + esc(b.title) + "</h3><small>" + refs.length + " references, used on Day" + (function () {
        var ds = []; refs.forEach(function (r) { r.days.forEach(function (x) { if (ds.indexOf(x) < 0) ds.push(x); }); });
        ds.sort(function (a, c) { return a - c; });
        return (ds.length > 1 ? "s " : " ") + ds.join(", ");
      })() + "</small>");
      card.appendChild(head);
      var row = el("div", { "class": "row" });
      var file = el("input", { type: "file", accept: "application/pdf,.pdf", hidden: "" });
      var add = el("button", { "class": "btn" + (m ? "" : " primary") }, m ? "Replace PDF" : "Add your PDF");
      var status = el("span", { "class": "muted" });
      add.addEventListener("click", function () { file.click(); });
      file.addEventListener("change", function () {
        var f = file.files[0]; if (!f) return;
        add.disabled = true; status.textContent = "Reading " + f.name + "...";
        idb("readwrite", function (st) { return st.put(f, b.id); }).then(function () {
          dropURL(b.id);
          return indexBook(b.id, f, function (p, n) { status.textContent = "Finding pages: " + p + " of " + n + "..."; });
        }).then(function (r) {
          bookMeta[b.id] = { name: f.name, size: f.size, numPages: r.numPages, pages: r.pages, at: new Date().toISOString() };
          saveBooks(); render();
          if (signedIn()) uploadBook(b.id, f);
        }).catch(function (err) {
          add.disabled = false;
          status.textContent = "Couldn't read that PDF (" + (err && err.message ? err.message : err) + "). Is it password protected?";
        });
      });
      row.appendChild(add); row.appendChild(file);
      if (m) {
        var again = el("button", { "class": "btn" }, "Find pages again");
        again.addEventListener("click", function () {
          again.disabled = true; status.textContent = "Finding pages...";
          getBlob(b.id).then(function (blob) {
            if (!blob) throw new Error("the PDF is no longer stored in this browser; add it again");
            return indexBook(b.id, blob, function (p, n) { status.textContent = "Finding pages: " + p + " of " + n + "..."; });
          }).then(function (r) { bookMeta[b.id].pages = r.pages; bookMeta[b.id].numPages = r.numPages; saveBooks(); render(); })
            .catch(function (err) { again.disabled = false; status.textContent = "Couldn't read it: " + (err && err.message ? err.message : err); });
        });
        var rm = el("button", { "class": "btn" }, "Remove");
        rm.addEventListener("click", function () {
          if (!confirm("Remove your copy of " + b.title + (signedIn() && cloudBooks[b.id] ? " from this browser and your account?" : " from this browser?"))) return;
          idb("readwrite", function (st) { return st.delete(b.id); }).then(function () {
            dropURL(b.id); delete bookMeta[b.id]; saveBooks(); render();
            if (signedIn() && cloudBooks[b.id]) cloudDeleteBook(b.id);
          });
        });
        row.appendChild(again); row.appendChild(rm);
        var nf = refs.filter(function (r) { return m.pages[r.key]; }).length;
        var nb = refs.filter(function (r) { return m.pages[r.key] && m.pages[r.key].how === "bookmark"; }).length;
        var nq = refs.filter(function (r) { return m.pages[r.key] && !m.pages[r.key].ok; }).length;
        status.textContent = m.name + " · " + m.numPages + " pages · found " + nf + " of " + refs.length + " (" + nb + " from bookmarks)" + (nq ? " · " + nq + " to check" : "");
      }
      row.appendChild(status);
      if (m) {
        var where = el("span", { "class": "where muted" });
        row.appendChild(where);
        bookPlace(b.id, where, row);
      }
      card.appendChild(row);
      if (m) {
        var t = el("table", { "class": "refs" });
        t.innerHTML = "<thead><tr><th>Reference</th><th>Expected heading</th><th>Days</th><th>PDF page</th><th>Found by</th><th></th></tr></thead>";
        var tb = el("tbody");
        refs.forEach(function (r) {
          var f = m.pages[r.key], tr = el("tr", { "class": f ? (f.ok ? "" : "check") : "miss" });
          tr.appendChild(el("td", null, esc(r.l)));
          tr.appendChild(el("td", null, esc(r.t || "") + (f && f.title && f.how !== "manual" ? '<div class="muted">Found: ' + esc(f.title) + "</div>" : "")));
          tr.appendChild(el("td", null, r.days.join(", ")));
          var td = el("td");
          var inp = el("input", { type: "number", min: "1", max: String(m.numPages || 9999), value: f ? String(f.p) : "", "aria-label": "PDF page for " + r.l });
          inp.addEventListener("change", function () {
            var p = parseInt(inp.value, 10);
            if (p >= 1 && p <= (m.numPages || 9999)) m.pages[r.key] = { p: p, how: "manual", ok: true };
            else delete m.pages[r.key];
            saveBooks(); render();
          });
          td.appendChild(inp);
          if (f && f.label) td.appendChild(el("span", { "class": "muted" }, " printed p. " + esc(f.label)));
          tr.appendChild(td);
          tr.appendChild(el("td", null, f ? ({ bookmark: "Bookmark", text: "Heading", manual: "You" }[f.how] || f.how) + (f.ok ? "" : " · check") : "Not found"));
          var o = el("td");
          if (f) {
            var ob = el("button", { "class": "btn" }, "Open");
            ob.addEventListener("click", function () { openRef(b.id, r.key); });
            o.appendChild(ob);
          }
          tr.appendChild(o);
          tb.appendChild(tr);
        });
        t.appendChild(tb);
        var wrap = el("div", { "class": "tablewrap" }); wrap.appendChild(t);
        card.appendChild(wrap);
        // The page list folds away: a click on the top of the card (not its buttons) opens or closes it.
        card.classList.add("fold");
        if (shutBooks[b.id]) card.classList.add("shut");
        head.appendChild(el("span", { "class": "fold-ic", "aria-hidden": "true" }, "▾"));
        head.setAttribute("title", "Show or hide the pages found");
        var flip = function (e) {
          if (e.target.closest("button, input, a, label, select, textarea")) return;
          var shut = card.classList.toggle("shut");
          if (shut) shutBooks[b.id] = 1; else delete shutBooks[b.id];
          try { localStorage.setItem("cpp-refresh-bookfold-v1", JSON.stringify(shutBooks)); } catch (x) {}
        };
        head.addEventListener("click", flip);
        row.addEventListener("click", flip);
      }
      v.appendChild(card);
    });
    v.appendChild(el("h2", null, "What each book is for"));
    v.appendChild(el("div", { "class": "card" }, tableHTML(PLAN.books)));
    v.appendChild(el("p", { "class": "muted" }, PLAN.notes));
  }

  function settings(v) {
    v.appendChild(el("h1", null, "Your progress"));
    v.appendChild(el("p", { "class": "sub" }, signedIn() ? "Saved in this browser and in your account." : "Saved in this browser. Sign in to keep it in your account and pick up in any browser."));
    v.appendChild(accountCard());

    var c1 = el("section", { "class": "card" }, '<div class="sec-h"><h3>Your dates</h3><small>Optional. Set the date you start Day 1 and each day gets a date; add any days off and the plan skips them.</small></div>');
    var r1 = el("div", { "class": "row" });
    r1.appendChild(el("label", null, "Start date "));
    var inp = el("input", { type: "date", value: state.start });
    inp.addEventListener("change", function () { state.start = inp.value || ""; save(); render(); });
    r1.appendChild(inp);
    if (state.start) {
      var clr = el("button", { "class": "btn" }, "Clear dates");
      clr.addEventListener("click", function () { state.start = ""; state.off = []; save(); render(); });
      r1.appendChild(clr);
    }
    c1.appendChild(r1);
    var r2 = el("div", { "class": "row" });
    r2.appendChild(el("label", null, "Add a day off "));
    var offIn = el("input", { type: "date" });
    var addOff = el("button", { "class": "btn" }, "Add");
    addOff.addEventListener("click", function () {
      if (offIn.value && state.off.indexOf(offIn.value) < 0) { state.off.push(offIn.value); state.off.sort(); save(); render(); }
    });
    r2.appendChild(offIn); r2.appendChild(addOff);
    c1.appendChild(r2);
    if (state.off.length) {
      var ul = el("ul", { "class": "offs" });
      state.off.forEach(function (o) {
        var li = el("li", null, esc(new Date(o + "T00:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })) + " ");
        var rm = el("button", { "class": "btn" }, "Remove");
        rm.addEventListener("click", function () { state.off = state.off.filter(function (x) { return x !== o; }); save(); render(); });
        li.appendChild(rm); ul.appendChild(li);
      });
      c1.appendChild(ul);
    }
    var sc = schedule();
    if (sc) c1.appendChild(el("p", { "class": "muted" }, "Day 1 is " + dateFor(PLAN.days[0]) + ", Day 5 is " + dateFor(PLAN.days[4]) + " and Day " + PLAN.days.length + " is " + dateFor(PLAN.days[PLAN.days.length - 1]) + "."));
    v.appendChild(c1);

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
          state = fix(s);
          save(); render(); alert("Progress imported.");
        } catch (e) { alert("That file is not a progress export."); }
      });
    });
    var reset = el("button", { "class": "btn" }, "Reset all progress");
    reset.addEventListener("click", function () {
      if (confirm("Clear every tick and note in this browser?")) { state = { checks: {}, notes: {}, start: state.start, off: state.off }; save(); render(); }
    });
    [exp, imp, reset, file].forEach(function (b) { row.appendChild(b); });
    c2.appendChild(row); v.appendChild(c2);
  }

  // ---------- account: GitHub sign-in, synced progress, books kept in your account ----------
  var API = "https://api.societyofmind.co";
  var AKEY = "cpp-refresh-account-v1";
  var MAX_UPLOAD = 100 * 1024 * 1024;
  var acct = (function () { try { return JSON.parse(localStorage.getItem(AKEY)) || {}; } catch (e) { return {}; } })();
  var cloudBooks = {}, syncing = false, pushTimer = null, lastPull = 0, acctMsg = "", uploading = {};
  function signedIn() { return !!(acct && acct.token); }
  function saveAcct() { try { localStorage.setItem(AKEY, JSON.stringify(acct)); } catch (e) {} }
  function api(path, opts) {
    opts = opts || {};
    var h = opts.headers || {};
    if (acct.token) h.Authorization = "Bearer " + acct.token;
    opts.headers = h;
    return fetch(API + path, opts).then(function (r) {
      if (r.status === 401 && acct.token) { dropAccount("You were signed out. Sign in again to keep syncing."); throw new Error("signed out"); }
      if (!r.ok) return r.json().catch(function () { return {}; }).then(function (b) { throw new Error(b.error || ("error " + r.status)); });
      return r;
    });
  }
  function dropAccount(msg) {
    acct = {}; cloudBooks = {}; saveAcct(); acctMsg = msg || ""; paintAcct();
    if (location.hash === "#/settings") render();
  }
  function bundle() { return { progress: state, books: bookMeta }; }
  function writeLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); localStorage.setItem(BKEY, JSON.stringify(bookMeta)); } catch (e) {}
  }
  function cloudDirty() {
    if (!signedIn()) return;
    acct.dirty = true; saveAcct();
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 2000);
  }
  function push() {
    if (!signedIn()) return Promise.resolve();
    clearTimeout(pushTimer);
    return api("/state", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ data: bundle() }) })
      .then(function (r) { return r.json(); })
      .then(function (b) { acct.synced = b.updated; acct.at = Date.now(); acct.dirty = false; saveAcct(); syncNote(); })
      .catch(function () { /* stays dirty; tried again on the next change or visit */ });
  }
  // Ticks and days off from both; for notes and dates, what this browser has wins.
  function merge(server) {
    var sp = fix((server && server.progress) || {});
    Object.keys(sp.checks).forEach(function (k) { state.checks[k] = sp.checks[k]; });
    Object.keys(sp.notes).forEach(function (k) { if (!state.notes[k]) state.notes[k] = sp.notes[k]; });
    if (!state.start) state.start = sp.start;
    sp.off.forEach(function (o) { if (state.off.indexOf(o) < 0) state.off.push(o); });
    state.off.sort();
    var sb = (server && server.books) || {};
    Object.keys(sb).forEach(function (id) {
      if (!bookMeta[id] || (sb[id].at || "") > (bookMeta[id].at || "")) bookMeta[id] = sb[id];
    });
  }
  function pull() {
    if (!signedIn() || syncing) return Promise.resolve();
    syncing = true; lastPull = Date.now(); syncNote();
    var books = api("/books").then(function (r) { return r.json(); }).then(function (b) {
      cloudBooks = {}; (b.books || []).forEach(function (x) { cloudBooks[x.book] = x; });
    });
    var st = api("/state").then(function (r) { return r.json(); }).then(function (s) {
      if (!s.data) return push();
      if (s.updated === acct.synced && !acct.dirty) { acct.at = Date.now(); saveAcct(); return; }
      if (s.updated === acct.synced) return push();
      if (acct.dirty) { merge(s.data); writeLocal(); return push().then(redraw); }
      state = fix(s.data.progress || {}); bookMeta = s.data.books || {};
      Object.keys(urls).forEach(dropURL);
      writeLocal(); acct.synced = s.updated; acct.at = Date.now(); saveAcct(); redraw();
    });
    return Promise.all([books, st]).then(function () { if (acct.first) { acct.first = false; saveAcct(); return uploadLocalBooks(); } })
      .catch(function (e) { acctMsg = e.message === "signed out" ? acctMsg : "Couldn't sync just now (" + e.message + "). Your changes are kept here."; })
      .then(function () { syncing = false; syncNote(); if (location.hash === "#/settings" || location.hash === "#/books") redraw(); });
  }
  function redraw() {
    // Leave a page alone while someone is typing in it.
    var a = document.activeElement;
    if (a && (a.tagName === "TEXTAREA" || a.tagName === "INPUT")) return;
    render();
  }
  function uploadBook(id, blob) {
    if (!signedIn() || blob.size > MAX_UPLOAD) return Promise.resolve();
    uploading[id] = true; bookPlaceAll();
    return api("/books/" + id, { method: "PUT", headers: { "Content-Type": "application/pdf", "X-Book-Name": encodeURIComponent((bookMeta[id] && bookMeta[id].name) || "") }, body: blob })
      .then(function (r) { return r.json(); })
      .then(function (b) { cloudBooks[id] = b; })
      .catch(function (e) { toast("Couldn't save " + bookInfo(id).title + " to your account: " + e.message, 6000); })
      .then(function () { delete uploading[id]; bookPlaceAll(); });
  }
  function uploadLocalBooks() {
    return idb("readonly", function (st) { return st.getAllKeys(); }).then(function (keys) {
      var todo = (keys || []).filter(function (id) { return bookMeta[id] && !cloudBooks[id]; });
      return todo.reduce(function (p, id) {
        return p.then(function () { return idb("readonly", function (st) { return st.get(id); }); })
          .then(function (blob) { return blob ? uploadBook(id, blob) : null; });
      }, Promise.resolve());
    }).catch(function () {});
  }
  function cloudGetBook(id) { return api("/books/" + id).then(function (r) { return r.blob(); }); }
  function cloudDeleteBook(id) {
    return api("/books/" + id, { method: "DELETE" }).then(function () { delete cloudBooks[id]; })
      .catch(function (e) { toast("Couldn't remove it from your account: " + e.message, 6000); });
  }
  // Says on the Books page whether a PDF is in this browser, your account, or both.
  function bookPlace(id, span, row) {
    span.setAttribute("data-place", id);
    idb("readonly", function (st) { return st.getKey(id); }).then(function (k) {
      var here = k !== undefined, there = !!cloudBooks[id], m = bookMeta[id];
      var txt;
      if (uploading[id]) txt = "Saving to your account...";
      else if (!signedIn()) txt = here ? "" : "Not in this browser yet. Add it again here.";
      else if (here && there) txt = "In this browser and your account";
      else if (there) txt = "In your account. It comes to this browser the first time you open it.";
      else if (here && m && m.size > MAX_UPLOAD) txt = "Over 100 MB, so it stays in this browser only";
      else if (here) txt = "In this browser only";
      else txt = "Not in this browser or your account. Add it again.";
      span.textContent = txt ? " · " + txt : "";
      var old = row && row.querySelector(".tocloud"); if (old) old.remove();
      if (row && signedIn() && here && !there && !uploading[id] && !(m && m.size > MAX_UPLOAD)) {
        var up = el("button", { "class": "btn tocloud" }, "Save to account");
        up.addEventListener("click", function () {
          idb("readonly", function (st) { return st.get(id); }).then(function (blob) { if (blob) uploadBook(id, blob); });
        });
        row.insertBefore(up, span);
      }
    }).catch(function () {});
  }
  function bookPlaceAll() {
    [].forEach.call(document.querySelectorAll("[data-place]"), function (s) { bookPlace(s.getAttribute("data-place"), s, s.parentNode); });
  }
  var toastEl = null, toastT = null;
  function toast(msg, ms) {
    if (!toastEl) { toastEl = el("div", { "class": "toast", role: "status", "aria-live": "polite" }); document.body.appendChild(toastEl); }
    clearTimeout(toastT);
    toastEl.textContent = msg; toastEl.classList.toggle("show", !!msg);
    if (msg && ms) toastT = setTimeout(function () { toast(""); }, ms);
  }
  function syncNote() {
    var n = document.getElementById("syncnote");
    if (!n) return;
    n.textContent = syncing ? "Syncing..." : acct.at ? "Synced " + new Date(acct.at).toLocaleString(undefined, { hour: "numeric", minute: "2-digit", day: "numeric", month: "short" }) + (acct.dirty ? ", changes waiting" : "") : "";
  }
  function loginHref() { return API + "/login?return=" + encodeURIComponent(location.origin + location.pathname); }
  // The header button: Sign in when signed out, your GitHub name and picture when signed in.
  function paintAcct() {
    var b = document.getElementById("acct-btn");
    if (!b) return;
    b.innerHTML = "";
    if (signedIn()) {
      var u = acct.user || {};
      if (u.avatar && /^https:\/\//.test(u.avatar)) b.appendChild(el("img", { src: u.avatar, alt: "", width: "22", height: "22" }));
      b.appendChild(el("span", null, esc(u.login || "Account")));
      b.setAttribute("href", "#/settings");
      b.setAttribute("title", "Signed in with GitHub. Open your progress and account.");
      b.classList.add("in");
    } else {
      b.appendChild(el("span", null, "Sign in"));
      b.setAttribute("href", loginHref());
      b.setAttribute("title", "Sign in with GitHub to keep your progress and books in your account");
      b.classList.remove("in");
    }
  }
  function accountCard() {
    var c = el("section", { "class": "card account" });
    if (!signedIn()) {
      c.innerHTML = '<div class="sec-h"><h3>Your account</h3><small>Sign in with GitHub to keep your ticks, notes, dates and book PDFs in your account and pick up in any browser. Your PDFs are private to you.</small></div>';
      var row = el("div", { "class": "row" });
      var go = el("a", { "class": "btn primary gh", href: loginHref() }, "Sign in with GitHub");
      row.appendChild(go);
      if (acctMsg) row.appendChild(el("span", { "class": "muted" }, esc(acctMsg)));
      c.appendChild(row);
      return c;
    }
    var u = acct.user || {};
    c.appendChild(el("div", { "class": "sec-h" }, "<h3>Your account</h3><small>Ticks, notes, dates and book pages sync across your browsers.</small>"));
    var who = el("div", { "class": "row who" });
    if (u.avatar && /^https:\/\//.test(u.avatar)) who.appendChild(el("img", { src: u.avatar, alt: "", width: "32", height: "32", "class": "avatar" }));
    who.appendChild(el("span", null, "Signed in as <b>" + esc(u.login || "") + "</b>"));
    who.appendChild(el("span", { id: "syncnote", "class": "muted" }));
    c.appendChild(who);
    var row2 = el("div", { "class": "row" });
    var sync = el("button", { "class": "btn" }, "Sync now");
    sync.addEventListener("click", function () { acctMsg = ""; pull(); });
    var out = el("button", { "class": "btn" }, "Sign out");
    out.addEventListener("click", function () {
      var tok = acct.token;
      (acct.dirty ? push() : Promise.resolve()).then(function () {
        return fetch(API + "/logout", { method: "POST", headers: { Authorization: "Bearer " + tok } }).catch(function () {});
      }).then(function () { dropAccount("Signed out. Your progress stays in this browser."); render(); });
    });
    row2.appendChild(sync); row2.appendChild(out);
    if (acctMsg) row2.appendChild(el("span", { "class": "muted" }, esc(acctMsg)));
    c.appendChild(row2);
    setTimeout(syncNote, 0);
    return c;
  }
  function cloudStart() {
    var h = location.hash, m = h.match(/^#login=([A-Za-z0-9_-]+)$/), e = h.match(/^#login-error=(\w+)$/);
    if (m || e) history.replaceState(null, "", location.pathname + location.search + "#/settings");
    if (e) acctMsg = { cancelled: "Sign-in was cancelled.", expired: "That sign-in took too long. Try again." }[e[1]] || "GitHub sign-in didn't finish. Try again.";
    if (m) {
      fetch(API + "/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: m[1] }) })
        .then(function (r) { return r.json().then(function (b) { if (!r.ok) throw new Error(b.error || "sign-in failed"); return b; }); })
        .then(function (b) {
          acct = { token: b.token, user: b.user, dirty: true, first: true, synced: 0 }; saveAcct(); acctMsg = ""; paintAcct();
          render(); return pull();
        })
        .catch(function (err) { acctMsg = err.message; render(); });
    } else if (signedIn()) {
      pull();
    }
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && signedIn() && Date.now() - lastPull > 30000) pull();
      if (document.visibilityState === "hidden" && signedIn() && acct.dirty) {
        var body = JSON.stringify({ data: bundle() });
        if (body.length < 60000) {
          fetch(API + "/state", { method: "PUT", keepalive: true, headers: { "Content-Type": "application/json", Authorization: "Bearer " + acct.token }, body: body })
            .then(function (r) { return r.json(); }).then(function (b) { acct.synced = b.updated; acct.dirty = false; saveAcct(); }).catch(function () {});
        }
      }
    });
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
    document.body.classList.remove("wide", "viewing", "plan-page");
    var m = route.match(/^#\/day\/(w?\d+)$/);
    if (m && /^w/.test(m[1]) && byKey(m[1])) { location.replace(dayHref(byKey(m[1]))); return; }
    if (m) dayView(v, m[1]);
    else if (route === "#/bank") bank(v);
    else if (route === "#/books") books(v);
    else if (route === "#/settings") settings(v);
    else { route = "#/"; overview(v); }
    nav(route); overall(); paintAcct(); setTopH();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  window.addEventListener("resize", setTopH);
  cloudStart();
  render();

  // ---------- pomodoro: a silent timer in the header ----------
  (function pomodoro() {
    var box = document.getElementById("pomo");
    if (!box) return;
    var PK = "cpp-refresh-pomo-v1";
    var p = (function () { try { return JSON.parse(localStorage.getItem(PK)) || {}; } catch (e) { return {}; } })();
    if (!(p.min >= 1 && p.min <= 120)) p.min = 25;
    // p.end: when a running timer ends (ms). p.left: ms left on a paused timer.
    function savep() { try { localStorage.setItem(PK, JSON.stringify(p)); } catch (e) {} }
    var minus = el("button", { "class": "pm-adj", type: "button", "aria-label": "Five minutes less", title: "Five minutes less (Shift: one)" }, "−");
    var time = el("span", { "class": "pm-time", role: "timer", "aria-live": "off" });
    var plus = el("button", { "class": "pm-adj", type: "button", "aria-label": "Five minutes more", title: "Five minutes more (Shift: one)" }, "+");
    var go = el("button", { "class": "pm-go", type: "button" });
    var stop = el("button", { "class": "pm-stop", type: "button", "aria-label": "Stop and reset", title: "Stop and reset" }, "■");
    [minus, time, plus, go, stop].forEach(function (x) { box.appendChild(x); });
    var tick = null;
    function left() {
      if (p.end) return Math.max(0, p.end - Date.now());
      if (p.left != null) return p.left;
      return p.min * 60000;
    }
    function fmt(ms) { var t = Math.ceil(ms / 1000), m = Math.floor(t / 60), sec = t % 60; return (m < 10 ? "0" : "") + m + ":" + (sec < 10 ? "0" : "") + sec; }
    function paint() {
      var ms = left();
      if (p.end && ms <= 0) { p.end = null; p.left = 0; savep(); }   // ends silently at 00:00
      var running = !!p.end, paused = !running && p.left != null;
      time.textContent = fmt(left());
      go.textContent = running ? "Pause" : (paused && p.left > 0 ? "Resume" : "Start");
      go.setAttribute("aria-label", go.textContent + " the timer");
      minus.disabled = plus.disabled = running || paused;
      stop.disabled = !running && !paused;
      box.classList.toggle("on", running);
      if (running && !tick) tick = setInterval(paint, 500);
      if (!running && tick) { clearInterval(tick); tick = null; }
    }
    function adj(d) { p.min = Math.max(1, Math.min(120, p.min + d)); savep(); paint(); }
    minus.addEventListener("click", function (e) { adj(e.shiftKey ? -1 : (p.min > 5 ? -5 : -1)); });
    plus.addEventListener("click", function (e) { adj(e.shiftKey ? 1 : (p.min < 5 ? 1 : 5)); });
    go.addEventListener("click", function () {
      if (p.end) { p.left = Math.max(0, p.end - Date.now()); p.end = null; }
      else { var ms = (p.left != null && p.left > 0) ? p.left : p.min * 60000; p.end = Date.now() + ms; p.left = null; }
      savep(); paint();
    });
    stop.addEventListener("click", function () { p.end = null; p.left = null; savep(); paint(); });
    window.addEventListener("storage", function (e) { if (e.key === PK) { try { p = JSON.parse(e.newValue) || p; } catch (x) {} paint(); } });
    paint();
  })();
})();
