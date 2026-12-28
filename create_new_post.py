#!/usr/bin/env python3
"""CLI for creating a new draft markdown post."""
import html
import re
import sys
from datetime import datetime
from pathlib import Path

CATEGORIES = [
    "Engineering", "Home & Garden", "Hardware & Homelab", "Music", "Photography",
    "Programming", "Unix & Tools", "Outdoor", "Woodwork",
]
POSTS = Path(__file__).resolve().parent / "content" / "posts"


def main():
    for number, name in enumerate(CATEGORIES, 1):
        print(f"  {number}: {name}")
    choice = input("Enter Post Category number: ").strip()
    if not choice.isdigit() or not 1 <= int(choice) <= len(CATEGORIES):
        sys.exit(f"Not a category number: {choice!r}")

    title = input("Enter Post Title: ").strip()
    words = re.findall(r"\w+", title.replace("'", ""))
    if not words:
        sys.exit("The title needs at least one letter or number.")
    tags = input("Enter Tags, comma separated: ").strip()
    summary = input("Enter Summary (blank to use the opening text): ").strip()
    # An empty Summary line would stop Pelican generating one from the body
    summary_line = f"Summary: {summary}\n" if summary else ""

    now = datetime.now()
    path = POSTS / f"{now:%Y-%m-%d}_{'_'.join(words)}.md"
    post = f"""Title: {html.escape(title, quote=False)}
Date: {now:%Y-%m-%d %H:%M}
Category: {CATEGORIES[int(choice) - 1]}
Tags: {tags}
Slug: {'-'.join(words).lower()}
Author: morganp
{summary_line}Status: draft

<!--to publish change draft to published-->
<!--Image Example: image location content/images/SubFolder/photo-900w.png-->
<!--![photo]({{static}}/images/SubFolder/photo-900w.png)-->
"""
    try:
        with open(path, "x", encoding="utf-8") as file:
            file.write(post)
    except FileExistsError:
        sys.exit(f"Already exists, not overwritten: {path}")
    print(path)


if __name__ == "__main__":
    main()
