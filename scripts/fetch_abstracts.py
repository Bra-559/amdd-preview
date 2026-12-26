import html
import json
import re
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

PUBS_DIR = Path("content/publications")
UA = "AMDD-Website/1.0 (mailto:mkanani@shirazu.ac.ir)"


def http_get(url: str, timeout: int = 15) -> str | None:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json,application/xml,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read().decode("utf-8", errors="replace")
    except Exception:
        return None


def clean_abstract(text: str) -> str:
    if not text:
        return ""
    text = re.sub(r"<jats:title[^>]*>.*?</jats:title>", " ", text, flags=re.I | re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"^(abstract\s*[:.\-–—]?\s*)", "", text, flags=re.I).strip()
    return text


def extract_doi(folder: Path, md_text: str) -> str | None:
    m = re.search(r"10\.\d{4,9}/[^\s\"'<>}\]]+", md_text)
    if not m:
        bib = folder / "cite.bib"
        if bib.exists():
            m = re.search(r"10\.\d{4,9}/[^\s\"'<>}\]]+", bib.read_text(encoding="utf-8", errors="ignore"))
    if not m:
        return None
    return m.group(0).rstrip(".,;)")


def from_openalex(doi: str) -> str:
    url = f"https://api.openalex.org/works/https://doi.org/{urllib.parse.quote(doi, safe='')}"
    raw = http_get(url)
    if not raw:
        return ""
    try:
        inv = json.loads(raw).get("abstract_inverted_index")
        if not inv or not isinstance(inv, dict):
            return ""
        max_pos = max(pos for positions in inv.values() for pos in positions)
        words = [""] * (max_pos + 1)
        for word, positions in inv.items():
            for pos in positions:
                words[pos] = word
        return clean_abstract(" ".join(w for w in words if w))
    except Exception:
        return ""


def from_crossref(doi: str) -> str:
    url = f"https://api.crossref.org/works/{urllib.parse.quote(doi, safe='')}"
    raw = http_get(url)
    if not raw:
        return ""
    try:
        return clean_abstract(json.loads(raw).get("message", {}).get("abstract", ""))
    except Exception:
        return ""


def from_semantic_scholar(doi: str) -> str:
    url = f"https://api.semanticscholar.org/graph/v1/paper/DOI:{urllib.parse.quote(doi, safe='')}?fields=abstract"
    raw = http_get(url)
    if not raw:
        return ""
    try:
        return clean_abstract(json.loads(raw).get("abstract") or "")
    except Exception:
        return ""


def from_arxiv(doi: str) -> str:
    m = re.search(r"10\.48550/arxiv\.(.+)", doi, flags=re.I)
    if not m:
        return ""
    raw = http_get(f"https://export.arxiv.org/api/query?id_list={urllib.parse.quote(m.group(1))}")
    if not raw:
        return ""
    try:
        root = ET.fromstring(raw)
        ns = {"a": "http://www.w3.org/2005/Atom"}
        el = root.find(".//a:entry/a:summary", ns)
        return clean_abstract(el.text or "") if el is not None else ""
    except Exception:
        return ""


def fetch_abstract(doi: str) -> str:
    for fn in (from_arxiv, from_crossref, from_openalex, from_semantic_scholar):
        abs_text = fn(doi)
        if len(abs_text) >= 40:
            return abs_text
        time.sleep(0.2)
    return ""


def inject_abstract(md_text: str, abstract: str) -> str:
    m = re.match(r"^(---\r?\n)([\s\S]*?)(\r?\n---)", md_text)
    if not m:
        return md_text
    head, fm, close = m.group(1), m.group(2), m.group(3)
    rest = md_text[m.end():]
    encoded = f"abstract: {json.dumps(abstract, ensure_ascii=False)}"
    if re.search(r"(?m)^abstract:\s*.*$", fm):
        fm = re.sub(r"(?m)^abstract:\s*.*$", lambda _: encoded, fm, count=1)
    else:
        fm = fm.rstrip() + "\n" + encoded
    return head + fm + close + rest


def main():
    updated, skipped, missing = [], [], []
    for index_md in sorted(PUBS_DIR.glob("*/index.md")):
        folder = index_md.parent
        text = index_md.read_text(encoding="utf-8")
        existing = re.search(r"(?m)^abstract:\s*['\"]?(.{30,})", text)
        if existing:
            skipped.append(folder.name)
            continue

        doi = extract_doi(folder, text)
        if not doi:
            missing.append((folder.name, "No DOI found"))
            continue

        print(f"Fetching: {folder.name} ({doi}) ...")
        abstract = fetch_abstract(doi)
        if abstract:
            index_md.write_text(inject_abstract(text, abstract), encoding="utf-8")
            updated.append(folder.name)
            print(f"  OK ({len(abstract)} chars)")
        else:
            missing.append((folder.name, doi))
            print("  NOT FOUND")

    print("\n=== SUMMARY ===")
    print(f"Updated : {len(updated)}")
    print(f"Skipped : {len(skipped)}")
    print(f"Missing : {len(missing)}")
    for name, info in missing:
        print(f"  - {name}: {info}")


if __name__ == "__main__":
    main()