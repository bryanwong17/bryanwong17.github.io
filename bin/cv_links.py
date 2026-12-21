#!/usr/bin/env python3
"""Write the links of the CV PDF, with their positions, to _data/cv_links.json.

The CV tab shows the PDF pages as images; this lets the page place a real link over each one.
Usage: bin/cv_links.py cv.pdf _data/cv_links.json   (needs mutool and pdftotext)
"""
import json
import re
import subprocess
import sys
from html import unescape

pdf, out = sys.argv[1:]


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


words = []
for page in re.findall(r"<page (.*?)</page>", run("pdftotext", "-bbox", pdf, "-"), re.S):
    found = re.findall(r'<word xMin="(.*?)" yMin="(.*?)" xMax="(.*?)" yMax="(.*?)">(.*?)</word>', page)
    width, height = map(float, re.search(r'width="(.*?)" height="(.*?)"', page).groups())
    words.append((width, height, [(*map(float, w[:4]), unescape(w[4])) for w in found]))

pages = []
for number, (width, height, page_words) in enumerate(words, 1):
    links = []
    for ref in re.findall(r"(\d+) 0 R", run("mutool", "show", pdf, f"pages/{number}/Annots")):
        annotation = run("mutool", "show", pdf, ref)
        url = re.search(r"/URI\s*\((.*?)\)\s*(?:/|>>)", annotation, re.S)
        if not url:
            continue
        x0, y0, x1, y1 = map(float, re.search(r"/Rect\s*\[\s*(.*?)\s*\]", annotation, re.S)[1].split())
        top, bottom = height - y1, height - y0
        text = [w[4] for w in page_words if x0 - 1 < (w[0] + w[2]) / 2 < x1 + 1 and top - 1 < (w[1] + w[3]) / 2 < bottom + 1]
        links.append(
            {
                "url": url[1].replace("\\", ""),
                "text": " ".join(text).strip("[]"),
                "left": round(100 * x0 / width, 2),
                "top": round(100 * top / height, 2),
                "width": round(100 * (x1 - x0) / width, 2),
                "height": round(100 * (y1 - y0) / height, 2),
            }
        )
    pages.append(links)

listed = len(re.findall(r"^\s*\d+\s+Annotation", run("pdfinfo", "-url", pdf), re.M))
total = sum(map(len, pages))
if total != listed:
    sys.exit(f"found {total} links but the PDF has {listed}")
with open(out, "w") as file:
    json.dump(pages, file, indent=2, ensure_ascii=False)
    file.write("\n")
print(f"{out}: {total} links")
