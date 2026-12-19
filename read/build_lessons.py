#!/usr/bin/env python3
"""Render read/source/*.md to read/lessons/*.html and rebuild read/index.html.

Needs pandoc (3.x). Run from anywhere: python3 read/build_lessons.py
"""
import html
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent
SRC, OUT = ROOT / "source", ROOT / "lessons"
NAV = ('<nav class="site-nav"><a href="../index.html">All Read lessons</a>'
       ' · C++ refresher</nav>\n')


def title_of(md: str) -> str:
    return md.splitlines()[0].removeprefix("# ").strip()


def render(path: pathlib.Path) -> None:
    title = title_of(path.read_text())
    page = subprocess.run(
        ["pandoc", str(path), "-f", "markdown-smart", "-t", "html5", "-s",
         "--no-highlight", "--wrap=none", "--columns=10000", "--css", "../lesson.css",
         "--metadata", f"pagetitle={title}", "--metadata", "lang=en"],
        check=True, capture_output=True, text=True).stdout
    footer = (f'<footer><a href="../source/{path.name}">View Markdown source</a>'
              " · First-party reading edition</footer>\n")
    page = page.replace("<body>\n", "<body>\n" + NAV, 1)
    page = page.replace("</body>", footer + "</body>", 1)
    (OUT / f"{path.stem}.html").write_text(page)


def index(paths) -> None:
    items = []
    for p in paths:
        day = int(re.match(r"(\d+)-", p.name).group(1))
        t = html.escape(title_of(p.read_text()))
        items.append(f'<li><a href="lessons/{p.stem}.html">{t}</a><br><small>Day {day}'
                     f' · <a href="source/{p.name}">Markdown source</a></small></li>')
    (ROOT / "index.html").write_text(
        '<!doctype html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>First-party Read lessons</title><link rel="stylesheet" href="lesson.css">'
        '</head><body><h1>First-party Read lessons</h1>'
        f'<p>{len(items)} original lessons for the revised 21-day course. '
        'Available as standalone readings; course integration pending.</p><ol>' + "".join(items) +
        '</ol><footer>These are companion lessons for the paired Read/Watch curriculum. '
        'See the <a href="README.md">serving plan</a>.</footer></body></html>')


if __name__ == "__main__":
    lessons = sorted(SRC.glob("*.md"))
    for p in lessons:
        render(p)
    index(lessons)
    print(f"rendered {len(lessons)} lessons")
