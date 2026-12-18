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
    topics: ["RAII and move semantics", "Templates and concepts", "Concurrency", "Real-time C++", "Quaternions", "State estimation", "Planning", "Control", "ROS 2", "Interview practice"]
  }
];

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function card(c, i) {
  return `
  <a class="course${i === 0 ? " big" : ""}" href="${esc(c.path)}" data-key="${esc(c.progressKey || "")}">
    <div class="art" aria-hidden="true">
      <div class="grid"></div>
      <span class="mark">${esc(c.mark)}</span>
      <pre class="code">auto pose = filter.update(z);
for (auto&amp; [id, wp] : route)
  co_await reach(wp);</pre>
    </div>
    <div class="body">
      <div class="eyebrow">${esc(c.eyebrow)}</div>
      <h2>${esc(c.title)}</h2>
      <p class="tag">${esc(c.tagline)}</p>
      <dl class="stats">${c.stats.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
      <ul class="topics">${c.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="cta"><span class="go">Start the course</span><span class="prog"></span></div>
    </div>
  </a>`;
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
.wrap{max-width:1180px;margin:0 auto;padding:0 clamp(16px,3vw,40px)}
header{padding:22px 0 8px}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:750;letter-spacing:-.02em;font-size:18px;color:var(--ink);text-decoration:none}
.brand i{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#6366f1,#4338ca);display:grid;place-items:center;color:#fff;font-style:normal;font-size:15px;box-shadow:0 4px 12px rgba(67,56,202,.35)}
.brand span{color:var(--mute);font-weight:600}
.hero{padding:clamp(36px,7vw,84px) 0 clamp(24px,4vw,40px)}
.hero h1{font-size:clamp(34px,5.4vw,60px);line-height:1.05;letter-spacing:-.035em;margin:0 0 14px;font-weight:800;max-width:16ch}
.hero p{font-size:clamp(16px,1.6vw,19px);color:var(--ink2);max-width:60ch;margin:0}
.courses{display:grid;gap:22px;padding-bottom:40px}
.course{display:grid;grid-template-columns:minmax(260px,5fr) 7fr;background:var(--card);border:1px solid var(--line);border-radius:22px;overflow:hidden;color:inherit;text-decoration:none;box-shadow:var(--shadow);transition:transform .18s,box-shadow .18s,border-color .18s}
.course:hover{transform:translateY(-3px);box-shadow:var(--shadow-lg);border-color:var(--line2)}
.course:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.art{position:relative;min-height:340px;background:radial-gradient(120% 90% at 0% 0%,#6d6af7 0%,#4338ca 45%,#1e1b4b 100%);overflow:hidden;display:grid;place-items:center}
.art .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:28px 28px;mask-image:radial-gradient(80% 80% at 50% 45%,#000 40%,transparent 100%)}
.art .mark{position:relative;font:800 clamp(72px,9vw,120px)/1 var(--sans);letter-spacing:-.05em;color:#fff;text-shadow:0 10px 40px rgba(0,0,0,.35)}
.art .code{position:absolute;left:22px;right:22px;bottom:18px;margin:0;font:12.5px/1.55 var(--mono);color:rgba(255,255,255,.72);background:rgba(10,10,30,.35);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:10px 12px;white-space:pre;overflow:hidden}
.body{padding:clamp(22px,3vw,40px)}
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
.soon{border:1.5px dashed var(--line2);border-radius:22px;padding:26px;color:var(--mute);text-align:center;font-weight:600}
footer{padding:20px 0 40px;color:var(--mute);font-size:13px}
@media (max-width:820px){.course{grid-template-columns:1fr}.art{min-height:220px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.course,.go::after{transition:none}.course:hover{transform:none}}
</style>
</head>
<body>
<header class="wrap"><a class="brand" href="/"><i>S</i>Society of Mind <span>Learn</span></a></header>
<main class="wrap">
  <section class="hero">
    <h1>Learn by doing, one day at a time.</h1>
    <p>Hands-on courses with the best short readings, videos, builds and problems for each day. Tick things off as you go; progress saves in your browser, or in your account if you sign in with GitHub.</p>
  </section>
  <section class="courses" aria-label="Courses">
    ${COURSES.map(card).join("")}
    <div class="soon">More courses are on the way.</div>
  </section>
</main>
<footer class="wrap">Society of Mind</footer>
<script>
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
