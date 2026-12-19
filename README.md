# C++ refresher · 21-day draft

The proposed 21-day plan offers paired concept routes, 48 original book anchors and 58 distinct external coding problems. Video candidates are not equivalent-by-default: missing and unverified video routes are separately disclosed and must not be treated as ready. The first-party Read pages are streamed from their canonical host on Android, not packaged in the APK.

The draft retains conceptual robotics readings and references; practical robotics capstone integration is not represented as an equivalent replacement. See `CURRICULUM-DRAFT.md` for review blockers.

## Use it

- **Full plan:** open a day directly or expand its row to see resources and completed items. Expand all shows the complete schedule.
- **Navigation:** use the day picker or arrow buttons to change days. Full plan returns to the expanded rows and scroll position in the current tab. Select a section in Day progress to jump to it. On smaller screens, open Jump to section first.
- **Day pages:** press **Start the day** and each reading or video opens in a viewer beside the checklist. On desktop, drag the divider or focus it and use the left and right arrow keys. This browser remembers the width. Double-click the divider or press Enter to reset it. **Tick and next** moves through the day item by item. Videos play inside the page and timestamps jump to the part. A few sites refuse to be shown inside another page; those open in a new tab.
- **Concept review:** use the numbered buttons to jump between questions. Explain each concept in your own words before revealing the answer, and revisit any gaps. Review has its own completion count.
- **Progress:** ticks and notes are saved in your browser's localStorage. Sign in with GitHub on the **Progress** page to keep them in your account and pick up in any browser, or use **Progress → Export** to move them by file. You can also set a start date and days off there, and each day gets a date.
- **Your own books:** on the **Books** page, add a PDF of any book the plan cites. The site finds the page of every item, chapter and section it uses (from the PDF's bookmarks first, then its headings, checked against the expected title), and the Depth cells open your copy at that page. You can correct any page. PDFs are stored in your browser's IndexedDB. If you sign in, they're also kept in private storage that only your account can read (up to 100 MB each), so your other browsers can open them.

## Run locally

It is plain HTML, CSS and JavaScript with no build step:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Files

- `index.html`, `style.css`, `app.js`: the course app
- `worker/src/home.js`: the course library served at the domain root
- `learn.css`, `layers.svg` and the WebP illustrations: shared course design, served under `/c++/`
- `data.js`: the plan content
- `annotate.mjs` embeds freehand ink and highlights using the bundled PDF.js 4.10 editor format. After updating PDF.js, verify that a saved two-page document reopens with both marks in an independent reader.
- `books.js`: finds pages in an uploaded book PDF
- `vendor/pdfjs/`: [PDF.js](https://github.com/mozilla/pdf.js) 4.10.38 (Apache-2.0), used to read the PDFs
- `worker/`: the Cloudflare Worker for sign-in, sync and book storage

## Design language

Home, Full Plan, days, Concept review, Books and Progress share `learn.css`. The expanded desktop viewer uses a wider grid to keep the resource readable.

- Keep the brand, content, and footer on the same 1,120 px grid with 4.5% gutters on smaller screens.
- Use the system sans serif for headings and body text. Reserve monospace for code and the timer.
- Indigo identifies actions and the current page. Teal marks progress and the Python course. Pair color with a visible label or percentage.
- Reuse each course’s landscape and gradient from its library card on its plan and day pages. Keep illustrations out of the study lists.
- Use 16 px corners on panels and 9 px corners on actions. Use subtle borders between rows and a light tint for group headings.
- Use `--raised` for course cards and banners, `--shadow` for groups of lessons, and `--control` for small interactive elements. Keep shadows off individual study rows.
- Keep primary actions visible and let learners expand supporting material. Check both color schemes, long lesson titles, and narrow screens.
