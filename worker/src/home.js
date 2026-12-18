// The home page at learn.societyofmind.co: one card per course. Add a course by adding an entry to COURSES.
export const COURSES = [
  {
    path: "/c++/",
    progressKey: "cpp-refresh-progress-v1",
    mark: "C++",
    eyebrow: "18-day course",
    title: "C++ refresh",
    tagline: "Modern C++17/20 with a robotics flavor. Four warm-up days rebuild the basics by hand, then two weeks take you from move semantics and concurrency to estimation, planning, control and ROS 2.",
    stats: [["18", "days"], ["6 to 8 h", "a day"], ["92", "videos"], ["9", "builds, one project"]],
    topics: ["RAII and move semantics", "Templates and concepts", "Concurrency", "Real-time C++", "Quaternions", "State estimation", "Planning", "Control", "ROS 2", "Interview practice"],
    code: "auto pose = filter.update(z);\nfor (auto& [id, wp] : route)\n  co_await reach(wp);"
  },
  {
    // Placeholder card: no course page yet, so it is not a link.
    soon: true,
    theme: "py",
    mark: "Py",
    eyebrow: "14-day course \u00b7 coming soon",
    title: "Python for robotics refresh",
    tagline: "A two-week Python refresh for robotics work. The day-by-day plan is being written.",
    stats: [["14", "days"], ["6 to 8 h", "a day"]],
    topics: [],
    code: "pose = ekf.update(z)\nfor wp in route:\n    await reach(wp)"
  }
];

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function card(c) {
  const tag = c.soon ? "div" : "a";
  const attrs = c.soon ? ' aria-disabled="true"' : ` href="${esc(c.path)}" data-key="${esc(c.progressKey || "")}"`;
  const cta = c.soon ? '<span class="go off">Coming soon</span>' : '<span class="go">Start the course</span><span class="prog"></span>';
  return `
  <${tag} class="course${c.soon ? " is-soon" : ""}${c.theme ? " t-" + esc(c.theme) : ""}"${attrs}>
    <div class="art" aria-hidden="true">
      <div class="grid"></div>
      <span class="mark">${esc(c.mark)}</span>
      <pre class="code">${esc(c.code || "")}</pre>
    </div>
    <div class="body">
      <div class="eyebrow">${esc(c.eyebrow)}</div>
      <h2>${esc(c.title)}</h2>
      <p class="tag">${esc(c.tagline)}</p>
      <dl class="stats">${c.stats.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
      ${c.topics.length ? `<ul class="topics">${c.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      <div class="cta">${cta}</div>
    </div>
  </${tag}>`;
}

export function homePage() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Learn · Society of Mind</title>
<meta name="description" content="Hands-on courses you work through day by day, with videos, builds and problems.">
<meta name="theme-color" content="#f6f5f1" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f1218" media="(prefers-color-scheme: dark)">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%234338ca'/%3E%3Ctext x='32' y='42' font-family='Arial' font-weight='700' font-size='30' fill='white' text-anchor='middle'%3ES%3C/text%3E%3C/svg%3E">
<style>
:root{--bg:#f6f5f1;--card:#fff;--ink:#16181d;--ink2:#3a3f4b;--mute:#6b7080;--line:#e4e1d9;--line2:#d6d2c8;--accent:#4338ca;--accent-soft:#eef0ff;--accent-glow:rgba(67,56,202,.18);--ok:#15803d;
--shadow:0 1px 2px rgba(20,20,30,.04),0 2px 8px rgba(20,20,30,.04);--shadow-lg:0 18px 50px rgba(20,20,30,.12),0 4px 10px rgba(20,20,30,.05);
--sans:"Inter","InterVariable",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--mono:ui-monospace,"SF Mono","Cascadia Code","JetBrains Mono",Menlo,Consolas,monospace}
@media (prefers-color-scheme:dark){:root{--bg:#0f1218;--card:#171b24;--ink:#e8eaf0;--ink2:#c3c8d4;--mute:#8d94a5;--line:#252b37;--line2:#323a49;--accent:#8b8cff;--accent-soft:#1d2040;--accent-glow:rgba(139,140,255,.22);--ok:#4ade80;--shadow:0 1px 2px rgba(0,0,0,.3);--shadow-lg:0 18px 50px rgba(0,0,0,.5)}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
.wrap{max-width:1680px;margin:0 auto;padding:0 clamp(16px,3vw,40px)}
header.wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:24px;padding-bottom:12px}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:750;letter-spacing:-.02em;font-size:18px;color:var(--ink);text-decoration:none}
.brand i{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#6366f1,#4338ca);display:grid;place-items:center;color:#fff;font-style:normal;font-size:15px;box-shadow:0 4px 12px rgba(67,56,202,.35)}
.brand span{color:var(--mute);font-weight:600}
.hero{padding:clamp(4px,.8vw,12px) 0 clamp(22px,2.4vw,30px)}
.hero h1{font-size:clamp(34px,5.4vw,60px);line-height:1.05;letter-spacing:-.035em;margin:0 0 14px;font-weight:800;max-width:16ch}
.hero p{font-size:clamp(16px,1.6vw,19px);color:var(--ink2);max-width:60ch;margin:0}
.courses{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;padding-bottom:40px;align-items:stretch}
.course{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden;color:inherit;text-decoration:none;box-shadow:var(--shadow);transition:transform .18s,box-shadow .18s,border-color .18s}
.course:hover{transform:translateY(-3px);box-shadow:var(--shadow-lg);border-color:var(--line2)}
.course:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.art{position:relative;min-height:240px;background:radial-gradient(120% 90% at 0% 0%,#6d6af7 0%,#4338ca 45%,#1e1b4b 100%);overflow:hidden;display:grid;place-items:center}
.art .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:28px 28px;mask-image:radial-gradient(80% 80% at 50% 45%,#000 40%,transparent 100%)}
.art .mark{position:relative;font:800 clamp(72px,9vw,120px)/1 var(--sans);letter-spacing:-.05em;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.35)}
.art .code{position:absolute;left:22px;right:22px;bottom:18px;margin:0;font:12.5px/1.55 var(--mono);color:rgba(255,255,255,.72);background:rgba(10,10,30,.35);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:10px 12px;white-space:pre;overflow:hidden}
.body{padding:clamp(22px,2.6vw,34px);display:flex;flex-direction:column;flex:1}
.cta{margin-top:auto}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.course h2{font-size:clamp(28px,3.2vw,40px);line-height:1.1;letter-spacing:-.03em;margin:6px 0 10px;font-weight:800}
.tag{color:var(--ink2);margin:0 0 20px;max-width:62ch}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0 0 20px}
.stats div{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px}
.stats dt{font-weight:800;font-size:20px;letter-spacing:-.02em;line-height:1.2}
.stats dd{margin:0;font-size:12.5px;color:var(--mute)}
.topics{list-style:none;padding:0;margin:0 0 24px;display:flex;flex-wrap:wrap;gap:6px}
.topics li{font-size:12.5px;font-weight:600;padding:4px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent)}
.cta{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.go{display:inline-flex;align-items:center;gap:8px;font-weight:700;padding:11px 20px;border-radius:12px;background:linear-gradient(180deg,#5850e6,#4338ca);color:#fff;box-shadow:0 4px 14px rgba(67,56,202,.3)}
.go::after{content:"→";transition:transform .18s}
.course:hover .go::after{transform:translateX(3px)}
.prog{font-size:14px;color:var(--ok);font-weight:600}
.course.is-soon:hover{transform:none;box-shadow:var(--shadow);border-color:var(--line)}
.course.t-py .art{background:radial-gradient(120% 90% at 0% 0%,#2dd4bf 0%,#0f766e 45%,#042f2e 100%)}
.go.off{background:var(--bg);color:var(--mute);box-shadow:none;border:1px solid var(--line2)}
.go.off::after{content:none}
.art{display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:18px;padding:30px 22px 18px;min-height:0!important}
.art .mark{font-size:clamp(64px,6.5vw,104px)!important}
.art .code{position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;align-self:stretch}
.soon{border:1.5px dashed var(--line2);border-radius:22px;padding:26px;color:var(--mute);text-align:center;font-weight:600}
footer{padding:20px 0 40px;color:var(--mute);font-size:13px}
.acct{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:650;padding:8px 16px;border-radius:999px;border:1px solid var(--ink);background:var(--ink);color:var(--bg);text-decoration:none;white-space:nowrap;transition:box-shadow .15s,border-color .15s}
.acct:hover{box-shadow:0 0 0 3px var(--accent-glow)}
.acct svg{width:16px;height:16px;fill:currentColor}
.acct.in{background:var(--card);color:var(--ink);border-color:var(--line2);padding:4px 14px 4px 4px}
.acct.in img{width:26px;height:26px;border-radius:50%}
.acct-msg{font-size:13px;color:#b91c1c;margin-top:8px}
/* rev 16: wider page, compact square cards */
.courses{grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));gap:20px}
.course{width:100%;min-width:0;min-height:min(440px,100%);align-self:stretch;border-radius:18px;overflow:visible}
.courses{align-items:stretch}
.course .art{border-radius:17px 17px 0 0}
.course:hover{transform:translateY(-2px)}
.art{flex-direction:row!important;align-items:center;justify-content:flex-start!important;gap:18px!important;padding:22px 22px!important;height:150px;flex:none}
.art .mark{font-size:60px!important;flex:none}
.art .code{flex:1;min-width:0;font-size:11.5px;padding:8px 10px}
.body{padding:18px 22px 20px}
.course h2{font-size:clamp(22px,1.9vw,28px);margin:4px 0 8px}
.tag{font-size:14.5px;line-height:1.5;margin:0 0 14px}
.stats{gap:8px;margin:0 0 14px}
.stats div{padding:7px 10px;border-radius:10px}
.stats dt{font-size:16px}
.stats dd{font-size:11.5px}
.topics{margin:0 0 16px;gap:5px}
.topics li{font-size:11.5px;padding:3px 9px}
.go{padding:9px 16px;font-size:14.5px}
.hero h1{max-width:none}
/* Two cards across the full page width, with larger text */
.wrap{max-width:none}
.courses{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.course{min-height:0}
.art{height:170px}
.body{padding:24px 30px 28px}
.eyebrow{font-size:13.5px}
.course h2{font-size:clamp(28px,2.5vw,40px);margin:6px 0 10px}
.tag{font-size:clamp(16px,1.2vw,19px);line-height:1.55;margin:0 0 18px;max-width:none}
.stats{gap:10px;margin:0 0 18px}
.stats div{padding:10px 14px;border-radius:12px}
.stats dt{font-size:clamp(18px,1.5vw,24px)}
.stats dd{font-size:14px}
.topics{margin:0 0 20px;gap:7px}
.topics li{font-size:14px;padding:5px 12px}
.go{font-size:16.5px;padding:12px 22px}
@media (max-width:820px){.courses{grid-template-columns:1fr}}
@media (max-width:1100px){.stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:820px){.course{aspect-ratio:auto}}
@media (prefers-reduced-motion:reduce){.course,.go::after{transition:none}.course:hover{transform:none}}
</style>
</head>
<body>
<header class="wrap"><a class="brand" href="/"><i>S</i>Society of Mind <span>Learn</span></a><a class="acct" id="acct" href="https://api.societyofmind.co/login?return=https%3A%2F%2Flearn.societyofmind.co%2F"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg><span>Sign in</span></a></header>
<main class="wrap">
  <section class="hero">
    <h1>Learn by doing, one day at a time.</h1>
    <p>Hands-on courses with the best short readings, videos, builds and problems for each day. Tick things off as you go; progress saves in your browser, or in your account if you sign in with GitHub.</p>
  </section>
  <section class="courses" aria-label="Courses">
    ${COURSES.map(card).join("")}
  </section>
</main>
<footer class="wrap">Society of Mind</footer>
<script>
(function () {
  var API = "https://api.societyofmind.co", AKEY = "cpp-refresh-account-v1";
  var b = document.getElementById("acct");
  function get() { try { return JSON.parse(localStorage.getItem(AKEY)) || {}; } catch (e) { return {}; } }
  function paint() {
    var a = get();
    if (!a.token) return;
    var u = a.user || {};
    b.textContent = "";
    if (u.avatar && u.avatar.indexOf("https://") === 0) { var i = document.createElement("img"); i.src = u.avatar; i.alt = ""; b.appendChild(i); }
    var s = document.createElement("span"); s.textContent = u.login || "Account"; b.appendChild(s);
    b.href = "/c++/#/settings"; b.title = "Signed in with GitHub. Open your progress and account."; b.classList.add("in");
  }
  function msg(t) { var m = document.createElement("div"); m.className = "acct-msg"; m.textContent = t; document.querySelector(".hero").appendChild(m); }
  var h = location.hash, m = h.match(/^#login=([A-Za-z0-9_-]+)$/), e = h.match(/^#login-error=([a-z]+)$/);
  if (m || e) history.replaceState(null, "", location.pathname + location.search);
  if (e) msg(e[1] === "cancelled" ? "Sign-in was cancelled." : "GitHub sign-in didn't finish. Try again.");
  if (m) {
    fetch(API + "/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: m[1] }) })
      .then(function (r) { return r.json().then(function (x) { if (!r.ok) throw new Error(x.error || "sign-in failed"); return x; }); })
      .then(function (x) {
        // The course merges this browser's progress with the account the next time it opens.
        localStorage.setItem(AKEY, JSON.stringify({ token: x.token, user: x.user, dirty: true, first: true, synced: 0 }));
        paint();
      })
      .catch(function (err) { msg("Sign-in didn't finish: " + err.message); });
  }
  paint();
  window.addEventListener("pageshow", paint);
})();
document.querySelectorAll(".course[data-key]").forEach(function (a) {
  try {
    var s = JSON.parse(localStorage.getItem(a.getAttribute("data-key")) || "{}");
    var n = Object.keys(s.checks || {}).length;
    if (n) { a.querySelector(".go").textContent = "Continue"; a.querySelector(".prog").textContent = n + " item" + (n === 1 ? "" : "s") + " ticked"; }
  } catch (e) {}
});
</script>
</body>
</html>`;
}
