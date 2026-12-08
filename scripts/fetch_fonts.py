"""Fetch font families from Google Fonts css2 API and bundle woff2 files locally.

Families are all SIL OFL licensed (free for personal and commercial use):
  - Ma Shan Zheng: Chinese handwriting
  - Caveat: Latin + Cyrillic handwriting

Usage: python scripts/fetch_fonts.py
Output: public/assets/fonts/<family>/*.woff2 + public/assets/fonts/fonts.css
"""
import re
import urllib.request
from pathlib import Path

FAMILIES = {
    "mashanzheng": "family=Ma+Shan+Zheng",
    "caveat": "family=Caveat:wght@400;700",
}
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0 Safari/537.36")
OUT = Path("public/assets/fonts")


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def main():
    css_all = []
    for fam, query in FAMILIES.items():
        css = fetch(f"https://fonts.googleapis.com/css2?{query}&display=swap").decode("utf-8")
        fam_dir = OUT / fam
        fam_dir.mkdir(parents=True, exist_ok=True)
        urls = sorted(set(re.findall(r"url\((https://[^)]+\.woff2)\)", css)))
        print(f"{fam}: {len(urls)} subsets")
        for i, u in enumerate(urls):
            name = f"{i}.woff2"
            (fam_dir / name).write_bytes(fetch(u))
            css = css.replace(u, f"/assets/fonts/{fam}/{name}")
        css_all.append(f"/* {fam} */\n" + css)
    (OUT / "fonts.css").write_text("\n".join(css_all), encoding="utf-8")
    total = sum(f.stat().st_size for f in OUT.rglob("*.woff2"))
    print(f"fonts.css written, total woff2 size: {total/1e6:.1f} MB")


if __name__ == "__main__":
    main()
