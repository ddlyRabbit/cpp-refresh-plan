# C++ refresher with a robotics flavor

A study plan you work through in the browser: four gentle warm-up days that rebuild the basics by hand, then 14 days of modern C++17/20 in week 1, autonomy code (estimation, planning, control, ROS 2) and interview practice in week 2.

Each main day has short reads, videos (with timestamps where a chapter list confirmed them), a book chapter for depth, a 2.5-hour build, four LeetCode problems and a "done when" check. Warm-up days swap the build for small hands-on exercises and use three easy problems. Each day's first video is the most visual way into the topic. Nine of the builds join into one showcase project, **Waypoint**, a small GPS-denied navigation stack in C++20.

## Use it


- **Full plan:** the home page shows the 4 warm-up days and all 14 main days in three tables, with your ticks.
- **Day pages:** press **Start the day** and each reading or video opens in a viewer beside the checklist. **Tick and next** moves through the day item by item. Videos play inside the page and timestamps jump to the part. A few sites refuse to be shown inside another page; those open in a new tab.
- **Progress:** ticks and notes are saved in your browser's localStorage, and nothing is sent anywhere. Use **Progress → Export** to move them to another browser.

## Run locally

It is plain HTML, CSS and JavaScript with no build step:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Files

- `index.html`, `style.css`, `app.js`: the app
- `data.js`: the plan content
