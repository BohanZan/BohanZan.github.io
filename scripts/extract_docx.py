"""Extract text (with heading structure) and inline image positions from .docx
files into Markdown. Images are copied next to the output.

Usage: python scripts/extract_docx.py <input.docx> <output_dir>
"""
import re
import shutil
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

NS = {
    "w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
    "pic": "http://schemas.openxmlformats.org/drawingml/2006/picture",
    "rel": "http://schemas.openxmlformats.org/package/2006/relationships",
}


def load_rels(zf: zipfile.ZipFile) -> dict:
    rels = {}
    root = ET.fromstring(zf.read("word/_rels/document.xml.rels"))
    for rel in root.findall("rel:Relationship", NS):
        rels[rel.get("Id")] = rel.get("Target")
    return rels


def run_text(r) -> str:
    parts = []
    for node in r.iter():
        tag = node.tag.split("}")[-1]
        if tag == "t" and node.text:
            parts.append(node.text)
        elif tag == "tab":
            parts.append("    ")
        elif tag == "br":
            parts.append("\n")
    text = "".join(parts)
    if not text.strip():
        return text
    bold = r.find("w:rPr/w:b", NS) is not None
    italic = r.find("w:rPr/w:i", NS) is not None
    if bold and italic:
        return f"***{text}***"
    if bold:
        return f"**{text}**"
    if italic:
        return f"*{text}*"
    return text


def para_markdown(p, rels, zf, media_out: Path, media_prefix: str) -> str:
    # image?
    blips = p.findall(".//a:blip", NS)
    if blips:
        out = []
        for blip in blips:
            rid = blip.get(f"{{{NS['r']}}}embed")
            target = rels.get(rid)
            if not target:
                continue
            src_name = target.split("/")[-1]
            media_out.mkdir(parents=True, exist_ok=True)
            dst = media_out / src_name
            with zf.open(f"word/media/{src_name}") as fsrc, open(dst, "wb") as fdst:
                shutil.copyfileobj(fsrc, fdst)
            out.append(f"![image]({media_prefix}/{src_name})")
        return "\n\n".join(out)

    texts = [run_text(r) for r in p.findall("w:r", NS)]
    # hyperlinks
    for hl in p.findall("w:hyperlink", NS):
        hl_text = "".join(run_text(r) for r in hl.findall("w:r", NS))
        rid = hl.get(f"{{{NS['r']}}}id")
        url = rels.get(rid, "")
        texts.append(f"[{hl_text}]({url})" if url else hl_text)
    text = "".join(texts).strip()
    if not text:
        return ""

    pstyle = p.find("w:pPr/w:pStyle", NS)
    style = pstyle.get(f"{{{NS['w']}}}val") if pstyle is not None else ""
    style_l = (style or "").lower()
    m = re.match(r"heading(\d)", style_l)
    if m:
        return "#" * min(int(m.group(1)), 6) + " " + text
    if style_l in ("title",):
        return "# " + text
    numpr = p.find("w:pPr/w:numPr", NS)
    if numpr is not None:
        return "- " + text
    return text


def extract(docx: Path, out_dir: Path, media_prefix: str):
    out_dir.mkdir(parents=True, exist_ok=True)
    media_out = out_dir / "media"
    with zipfile.ZipFile(docx) as zf:
        rels = load_rels(zf)
        root = ET.fromstring(zf.read("word/document.xml"))
        body = root.find("w:body", NS)
        blocks = []
        for p in body.findall("w:p", NS):
            md = para_markdown(p, rels, zf, media_out, media_prefix)
            if md:
                blocks.append(md)
    out_md = out_dir / (docx.stem + ".md")
    out_md.write_text("\n\n".join(blocks) + "\n", encoding="utf-8")
    print(f"wrote {out_md} ({len(blocks)} blocks)")


if __name__ == "__main__":
    docx = Path(sys.argv[1])
    out_dir = Path(sys.argv[2])
    media_prefix = sys.argv[3] if len(sys.argv) > 3 else "media"
    extract(docx, out_dir, media_prefix)
