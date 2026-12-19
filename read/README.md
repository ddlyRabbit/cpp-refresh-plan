# First-party Read lessons — proposed serving contract

This is the first-party reading edition for the 21-day C++ refresher. The generated articles are intended for standalone publication; integration into the web and Android course checklists is pending. The source is one Markdown file per learning outcome; HTML is a generated, accessible reading edition (no JavaScript, network dependencies, accounts or tracking). Lessons on pure C++ topics use original neutral software examples; the robotics days (10, 14, 16 and 19) use robotics examples because those topics are the point of the day. External primary references remain available for further reading.

## Review locally

From the package root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/read/`. The index links all 15 rendered lessons and their source Markdown.

## Production (when approved)

- Place `read/` under the website's static repository root. GitHub Pages serves it, and the existing Worker proxies all paths under `/c++/` to that static origin. Canonical paths are `https://learn.societyofmind.co/c++/read/lessons/<slug>.html`. No new Worker route, database, login, storage bucket or service is required.
- On the web, each Read button in a paired concept row identifies its same-origin canonical lesson. Use the dedicated first-party Read viewer described below; open the canonical page in a normal browser tab as an option. A single checkbox records completed concept, regardless of chosen Read or Watch route.
- On Android, **do not bundle the Read lessons in the APK**. Retrieve the selected hosted first-party article on demand from precisely the same canonical URL used on the website. Do not add `read/` to the package-site allowlist. The existing app shell, paired checkboxes, PDF books and Watch behavior remain independent of article availability. The implementation and security contract are below.
- Avoid storing rendered articles in the progress database. Use stable concept IDs, not filenames, for completion. Preserve progress across course versions.
- For S Pen ink, generate PDFs from the same authoritative Markdown/HTML source as an optional secondary rendition, then add stable course-owned document IDs and version-aware routing to the existing PDF reader. HTML does not automatically support the existing PDF annotation layer. Do not silently claim ink sync for these articles until this integration is tested.
- Review before merging. Validate links and rendered code blocks, confirm all 15 lessons match their paired Watch outcomes and the day budget, and test both web and Android. Keep existing Depth and Build items intact. Do not add a duplicated mandatory Read assignment.

## Android on-demand retrieval (proposed; no app code changes in this package)

### Why a normal iframe or fetch is not sufficient

The current Android build bundles the course shell using Capacitor 8.3.0. In `android/package-site.mjs`, the local asset server is configured with hostname `learn.societyofmind.co` and scheme `https`, without a remote `server.url`. Consequently its virtual origin is identical to the public website origin. Capacitor's [WebViewLocalServer 8.3.0](https://github.com/ionic-team/capacitor/blob/8.3.0/android/capacitor/src/main/java/com/getcapacitor/WebViewLocalServer.java) intercepts matching URLs and serves packaged assets; a same-origin URL is not a reliable way to retrieve an unbundled article from the internet. The native `Tablet` plugin already serves the local app through the bridge and its binary file channel is scoped to this origin and the main frame. This makes loading remote HTML as a local/privileged document unsafe.

The site's existing `app.js` resource viewer also gives ordinary page iframes script and same-origin permissions together. Do **not** reuse those permissions for this dedicated Read path, and do not change the Capacitor hostname, server URL, allowNavigation or global fetch interception to make these articles work.

### Minimal safe delivery path

1. Keep one article identifier in the agreed paired concept metadata. Construct its canonical URL as `https://learn.societyofmind.co/c++/read/lessons/<slug>.html`, without query strings or user-provided paths. When a learner chooses Read, load only that article, without downloading the whole catalog.
2. Web: retrieve the canonical HTML using the normal same-origin network fetch (GET, credentials omitted, redirects rejected), then show it in the existing side pane using the isolated article renderer below. Android: add a narrowly scoped native `Tablet.fetchReadLesson({slug})` method and JavaScript wrapper in `android/tablet.js`; do **not** expose a generic arbitrary-URL HTTP method. The native method uses an ordinary HTTPS connection outside the WebView asset interceptor. Since the Worker already forwards the `/c++/` prefix to the GitHub Pages static origin, the request needs no special API route or CORS workaround.
3. Native validation: accept only an explicitly assigned lesson slug (a conservative lowercase ASCII letters/digits/hyphen slug, bounded length, with an allowlist from approved concept metadata) and construct the fixed HTTPS host/path internally. Reject all alternate hosts, ports, encoded traversal, slashes, redirects, query strings and fragments. Use GET only, normal TLS verification, no account cookie/token/authentication headers, no forwarded WebView headers, short connection/read timeouts and a bounded response (for example 1 MiB UTF-8 HTML, rejecting non-success statuses, wrong content types and oversize even without Content-Length). Do network work off the UI thread and return only bounded public article text or an explicit error. No database or credential access.
4. Treat returned HTML as document data, never as app code. Parse it inertly, reconstruct only known article elements and safe attributes (headings, paragraphs, lists, code/pre, tables, vetted internal hash anchors); remove scripts, event handlers, forms, frames, embeds, arbitrary styles/URLs, meta refresh, base tags and unknown markup. Never assign unsanitized remote HTML to app DOM, load it as a bridge-enabled WebView document, or evaluate it. Display the reconstructed article in an iframe with an **empty sandbox attribute** (no scripts, same-origin, forms, downloads, popups or top navigation) plus a restrictive CSP in the generated `srcdoc` (default-src none; style-src limited to the app-provided inline stylesheet; no connect/frame/object/base/form sources). Use app-owned reading CSS, not remote CSS or styles. External HTTPS reference links stay available via vetted parent controls that explicitly open the system browser, never through executable remote content or arbitrary native fetch. On the website, opening the canonical original in a separate normal browser is also available.
5. Loading, failure and return navigation: show clearly labeled loading and retry states; abort or ignore stale responses when the user switches lessons or closes the pane. If offline and no copy is cached, explain that the hosted lesson requires internet and offer Retry. Do not fall back silently to the app's bundled home page or mark the lesson completed on fetch or failure. The paired Watch choice, progress checkbox, chapter assignments and notes remain independent. The canonical original can be opened in the system browser on explicit request (on Android, use a fixed validated canonical path, not in-app navigation).
6. Initial release may be network-only to uphold one source of truth. Optional follow-up: cache only validated public lesson data in an isolated size-bounded last-success cache keyed by canonical slug and revision/ETag (never credentials or learner state). Revalidate online, distinguish cached/offline/stale copies visibly, evict safely, and show unavailable state if no cached copy exists. Do not ship the article text in the APK as a fallback. The article completion ID remains stable even when the hosted content changes.

### Acceptance before integration

- Confirm the real Android emulator fetch reaches the deployed canonical host rather than the bundled index/asset fallback (inspect network results or a harmless hosted revision change); confirm updates appear without rebuilding the APK.
- Verify valid first-party article and code blocks in both web and tablet side panes, dark/light theme, narrow viewport, Back/close, link navigation, and only one paired checkbox. Verify guest and signed-in runs produce the same public article request without credentials.
- Test no network, timeout, malformed response, non-200, oversized text, wrong content type, rapid switching, stale response, optional cache behavior and retry. Never tick a concept automatically after a successful fetch or on error.
- Negative tests: malformed slug, path traversal/encoded separators, arbitrary origin/port/query, redirect to external or login route, HTML scripts/event handlers/base/meta refresh/forms/iframe, external resource requests and attempted bridge access. Confirm only the authorized public path is fetched, no received scripts run, and app account or native files cannot be accessed from article content.
- Verify the build allowlist excludes the lesson directory; the deployed website remains the authoritative first-party reading edition. PDF annotation remains a separate optional rendition, not part of this HTML retrieval proposal.

Standalone publication does not change any app, Worker, or syllabus behavior. Implement and test course integration separately after its approval.

`source/` is canonical; `lessons/` is generated. The production repository can generate and check deterministic HTML in CI or check in the rendered HTML to keep the current zero-build-step publishing model.

- `python3 read/build_lessons.py` regenerates `lessons/*.html` and `index.html` with pandoc 3.x. Unchanged sources render byte-for-byte the same as the checked-in HTML.
- `python3 read/check_examples.py` compiles every C++ example with `g++ -std=c++20 -Wall -Wextra -Wpedantic`. The ROS 2 node (Day 19) and the FreeRTOS demo (Day 14) are skipped there; build them as their lessons describe.
