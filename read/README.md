# First-party Read lessons — proposed serving contract

This is an editorial draft for the 21-day C++ refresher. Main is unchanged. The source is one Markdown file per learning outcome; HTML is a generated, accessible reading edition (no JavaScript, network dependencies, accounts or tracking). The lessons use original neutral software examples. External primary references remain available for further reading.

## Review locally

From the package root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/read/`. The index links all 14 rendered lessons and their source Markdown.

## Production (when approved)

- Place `read/` under the website's static repository root. GitHub Pages serves it, and the existing Worker proxies all paths under `/c++/` to that static origin. Canonical paths are `https://learn.societyofmind.co/c++/read/lessons/<slug>.html`. No new Worker route, database, login, storage bucket or service is required.
- On the web, each Read button in a paired concept row links to its same-origin lesson. The existing resource viewer can embed same-origin pages; open in a new tab remains an option. A single checkbox records completed concept, regardless of chosen Read or Watch route.
- On Android, add `read` to the existing allowlist in `android/package-site.mjs`, preserving relative paths below `/c++/`. Bundled static HTML and CSS can open locally offline at the same path. Test guest/offline, narrow viewport, theme, Back and resource viewer behavior before shipping.
- Avoid storing rendered articles in the progress database. Use stable concept IDs, not filenames, for completion. Preserve progress across course versions.
- For S Pen ink, generate PDFs from the same authoritative Markdown/HTML source as an optional secondary rendition, then add stable course-owned document IDs and version-aware routing to the existing PDF reader. HTML does not automatically support the existing PDF annotation layer. Do not silently claim ink sync for these articles until this integration is tested.
- Review before merging. Validate links and rendered code blocks, confirm all 14 lessons match their paired Watch outcomes and the day budget, and test both web and Android. Keep existing Depth and Build items intact. Do not add a duplicated mandatory Read assignment.

`source/` is canonical; `lessons/` is generated. The production repository can generate and check deterministic HTML in CI or check in the rendered HTML to keep the current zero-build-step publishing model.
