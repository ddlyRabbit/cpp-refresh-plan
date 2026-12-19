# Society of Mind — Android preview

This Android build is deliberately isolated on the Android integration branch. It packages the existing web course and keeps the Cloudflare website deployment independent. It targets Android 16, min SDK 33, with the existing preview package ID.

## Native reader
Tablet-first scrolling, pinch zoom, position persistence, direct S Pen ink/highlight/eraser, undo/redo, and PDF.js serialization into standard PDF Ink annotations. Native live strokes respond to pressure; standard exported Ink records use the selected line width. The original document bytes and existing annotations are kept. Opening an unsupported platform PDF falls back to the shared web reader.

## Offline books
PDFs live in app-private, account-scoped native files in the no-backup directory. A generation is flushed before its metadata is replaced; a failed save keeps the prior generation. Save PDF works offline even as a guest. Guest and oversized files stay local. Signed-in files use WorkManager with network constraints, exponential retry and the existing conditional book revision endpoint. The current account token is wrapped by Android Keystore; it is removed when signing out. Legacy browser data is assigned once to the active local profile rather than automatically copied into a later account.

Conflicts keep the annotated local PDF. Books exposes explicit choices to replace a known remote revision or retrieve the account copy; download edits first when needed. Local edits saved during an older upload are queued against the acknowledged revision without losing their newer bytes. The existing server PDF revision check prevents known conflicts, but a fully atomic multi-device simultaneous object update requires an additional server-side reservation; this integration does not change deployed object storage.

## Study progress
The Android profile stores its pending study snapshot and uses three-way merging on foreground reconnect, including unchecks and deleted notes. A native background worker sends progress only when the backend advertises atomic conditional writes. The additive CAS endpoint implementation is included in the branch, not deployed on the live Worker. Until the backend revision is reviewed and deployed, foreground progress sync remains compatible with the current API; offline progress remains stored locally. PDF uploads do not need that server change.

## Verification
- Node regression suites: PDF ink serialization, three-way progress merge, exact conditional SQL.
- Android instrumentation: native shelf generation, account boundaries, upload rebasing, conflict retention, progress acknowledgments; reader smoke test on Android 16.
- The integration workflow builds and signs preview APKs with the existing encrypted preview keys. The separate PR workflow checks development branches without signing secrets.
- Real Samsung S Pen, sign-in on physical hardware, storage limits, and live multi-device synchronization must still be verified before public release.

## Preview distribution and updates

The private preview uses application ID `co.societyofmind.learn.preview` and a
stable repository-managed preview signing key. The integration branch produces installable previews during migration. After consolidation, main is the active preview channel; the old branch is retained for rollback and historical downloads. Each workflow run uses its run number as version
code and displays version `0.1.<run number>`. The workflow publishes the signed
APK in a GitHub Actions artifact for 30 days and links it from the run summary.
Download the archive while signed in to GitHub, extract the APK and install it.
An installed preview can be upgraded in place using the same signing key.

The app's Settings → App updates shows the installed version and checks public
GitHub Actions metadata from both main and the legacy codex/android-app branch for signed, newer artifacts. A transition APK must be released and installed before previews move exclusively to main. The same workflow filename, package ID and signing identity must be retained, so globally increasing workflow run numbers remain valid version codes. It offers tested builds first
and labels unsuccessful runs experimental. Once daily, while online, it checks
for a newer tested build and provides a dismissible link. Links open in the
system browser; the app does not download or install packages silently and never
handles GitHub credentials. Expired and unsigned artifacts are excluded.
Play Store publishing and a production signing identity are separate from this
preview workflow.
