#!/usr/bin/env python3
"""Set the project's app id and app name in its config files.

Usage: python3 scripts/rename_project.py com.example.coolapp "Cool App"
"""

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Same shape Capacitor requires: a Java package name with at least two segments.
APP_ID_RE = re.compile(r"[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+")


def ts_string(value: str) -> str:
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def json_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def npm_name(app_name: str) -> str:
    """npm names can't contain spaces or most punctuation."""
    return re.sub(r"[^A-Za-z0-9._-]+", "-", app_name).strip("-._")


def replace_ts_value(text: str, key: str, value: str) -> str:
    pattern = rf"""^(\s*{key}:\s*)(?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")"""
    return replace_once(text, pattern, key, ts_string(value))


def replace_json_name(text: str, value: str) -> str:
    # The first "name" key is the top-level one in both JSON files.
    pattern = r'^(\s*"name"\s*:\s*)"(?:\\.|[^"\\])*"'
    return replace_once(text, pattern, "name", json_string(value))


def replace_once(text: str, pattern: str, key: str, literal: str) -> str:
    new_text, count = re.subn(
        pattern, lambda m: m.group(1) + literal, text, count=1, flags=re.MULTILINE
    )
    if count == 0:
        raise ValueError(f"could not find a value for {key!r}")
    return new_text


def main() -> None:
    parser = argparse.ArgumentParser(description="Set the project's app id and app name.")
    parser.add_argument("appId", help="for example com.example.coolapp")
    parser.add_argument("appName", help='for example "Cool App"')
    args = parser.parse_args()

    app_id = args.appId.strip()
    app_name = args.appName.strip()
    package_name = npm_name(app_name)

    if not APP_ID_RE.fullmatch(app_id):
        parser.error(f"invalid appId {app_id!r}: expected something like com.example.coolapp")
    if not app_name.isprintable() or not package_name:
        parser.error(f"invalid appName {app_name!r}: it needs at least one ASCII letter or digit")

    edits = {
        "capacitor.config.ts": lambda text: replace_ts_value(
            replace_ts_value(text, "appId", app_id), "appName", app_name
        ),
        "ionic.config.json": lambda text: replace_json_name(text, app_name),
        "package.json": lambda text: replace_json_name(text, package_name),
    }

    # Work out every change before writing, so a failure leaves all files untouched.
    results = {}
    for filename, edit in edits.items():
        try:
            old_text = (ROOT / filename).read_text(encoding="utf-8")
            results[filename] = (old_text, edit(old_text))
        except (OSError, ValueError) as error:
            sys.exit(f"{filename}: {error}. No files were changed.")

    for filename, (old_text, new_text) in results.items():
        if new_text == old_text:
            print(f"unchanged  {filename}")
        else:
            (ROOT / filename).write_text(new_text, encoding="utf-8")
            print(f"updated    {filename}")

    if package_name != app_name:
        print(f"package.json uses the npm-safe name {package_name!r}")


if __name__ == "__main__":
    main()
