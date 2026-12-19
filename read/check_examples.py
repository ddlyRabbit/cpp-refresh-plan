#!/usr/bin/env python3
"""Compile every ```cpp example in read/source with g++ -std=c++20.

Examples that need ROS 2 (rclcpp) or the FreeRTOS kernel are listed as
skipped; build those as each lesson describes.
Run from anywhere: python3 read/check_examples.py
"""
import pathlib
import re
import subprocess
import sys
import tempfile

SRC = pathlib.Path(__file__).resolve().parent / "source"
FLAGS = ["g++", "-std=c++20", "-Wall", "-Wextra", "-Wpedantic", "-pthread"]
failed = 0
with tempfile.TemporaryDirectory() as tmp:
    for md in sorted(SRC.glob("*.md")):
        for i, code in enumerate(re.findall(r"```cpp\n(.*?)```", md.read_text(), re.S)):
            name = f"{md.stem}#{i + 1}"
            if "rclcpp" in code or "FreeRTOS.h" in code:
                print(f"skip  {name} (needs ROS 2 or FreeRTOS)")
                continue
            src = pathlib.Path(tmp) / f"{md.stem}_{i}.cpp"
            src.write_text(code)
            r = subprocess.run(FLAGS + [str(src), "-o", str(src.with_suffix(""))],
                               capture_output=True, text=True)
            ok = r.returncode == 0 and not r.stderr.strip()
            print(f"{'ok' if ok else 'FAIL':5} {name}")
            if not ok:
                failed += 1
                print(r.stderr)
sys.exit(1 if failed else 0)
