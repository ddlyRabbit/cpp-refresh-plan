# C++ refresher with a robotics flavor

An 18-day study plan you work through in the browser. Days 1 to 4 are gentle warm-up days that rebuild the basics by hand. Days 5 to 11 cover modern C++17/20, and Days 12 to 18 cover autonomy code (estimation, planning, control, ROS 2) and interview practice.

Every day is a 6 to 8 hour day. Each day from Day 5 has short reads, videos (with timestamps where a chapter list confirmed them), a book chapter for depth, a 2.5-hour build, four LeetCode problems and a "done when" check. Warm-up days swap the build for small hands-on exercises and use three easy problems. Each day's first video is the most visual way into the topic. Nine of the builds join into one showcase project, **Waypoint**, a small GPS-denied navigation stack in C++20.

## Use it

- **Full plan:** the home page shows all 18 days in three tables, with your ticks.
- **Day pages:** press **Start the day** and each reading or video opens in a viewer beside the checklist. **Tick and next** moves through the day item by item. Videos play inside the page and timestamps jump to the part. A few sites refuse to be shown inside another page; those open in a new tab.
- **Progress:** ticks and notes are saved in your browser's localStorage. Sign in with GitHub on the **Progress** page to keep them in your account and pick up in any browser, or use **Progress → Export** to move them by file. You can also set a start date and days off there, and each day gets a date.
- **Your own books:** on the **Books** page, add a PDF of any book the plan cites. The site finds the page of every item, chapter and section it uses (from the PDF's bookmarks first, then its headings, checked against the expected title), and the Depth cells open your copy at that page. You can correct any page. PDFs are stored in your browser's IndexedDB. If you sign in, they're also kept in private storage that only your account can read (up to 100 MB each), so your other browsers can open them.

## Run locally

It is plain HTML, CSS and JavaScript with no build step:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Files

- `index.html`, `style.css`, `app.js`: the app
- `data.js`: the plan content
- `books.js`: finds pages in an uploaded book PDF
- `vendor/pdfjs/`: [PDF.js](https://github.com/mozilla/pdf.js) 4.10.38 (Apache-2.0), used to read the PDFs
- `worker/`: the Cloudflare Worker for sign-in, sync and book storage
