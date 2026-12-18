# 2-week C++ refresher with a robotics flavor

A 14-day study plan you work through in the browser: modern C++17/20 in week 1, autonomy code (estimation, planning, control, ROS 2) and interview practice in week 2.

Each day has short reads, videos (with timestamps where a chapter list confirmed them), a book chapter for depth, a 2.5-hour build, four LeetCode problems and a "done when" check. Nine of the builds join into one showcase project, **Waypoint**, a small GPS-denied navigation stack in C++20.

## Use it

Open the site, pick a day and tick items as you go. Progress and notes are saved in your browser's localStorage, nothing is sent anywhere. Use **Progress → Export** to move them to another browser.

## Run locally

It is plain HTML, CSS and JavaScript with no build step:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Files

- `index.html`, `style.css`, `app.js`: the app
- `data.js`: the plan content
