#!/usr/bin/env python3
"""Import publications: ORCID (list of DOIs) -> Crossref (metadata + BibTeX) -> Hugo Blox."""
import json, re, time, unicodedata, html
import urllib.request, urllib.parse
from pathlib import Path

ORCID = "0000-0001-8764-3655"
MY_FAMILY = "kanani"
FEATURED = {
    "10.1039/d3cp02472e",
    "10.1016/j.est.2023.107983",
    "10.1016/j.susmat.2025.e01308",
    "10.1016/j.molliq.2025.128167",
    "10.1016/j.molliq.2024.126009",
}
OUT = Path("content/publications")
UA = "personal-academic-site (mailto:mansour.kanani@rub.de)"
TYPES = {"journal-article": "article-journal", "proceedings-article": "paper-conference",
         "posted-content": "manuscript", "book-chapter": "chapter", "book": "book"}


def get(url, accept="application/json"):
    req = urllib.request.Request(url, headers={"Accept": accept, "User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8")


def clean_doi(s):
    m = re.search(r"10\.\d{4,9}/\S+", s or "")
    return m.group(0).lower().rstrip(".") if m else None


def orcid_works():
    data = json.loads(get(f"https://pub.orcid.org/v3.0/{ORCID}/works"))
    dois, nodoi = set(), []
    for g in data.get("group", []):
        found = None
        for e in (g.get("external-ids") or {}).get("external-id", []):
            if e.get("external-id-type") == "doi":
                found = clean_doi(e.get("external-id-value"))
                if found:
                    break
        if found:
            dois.add(found)
        else:
            nodoi.append(g["work-summary"][0]["title"]["title"]["value"])
    return dois, nodoi


def strip_tags(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s or "")).strip()


def pub_date(w):
    for k in ("issued", "published-print", "published-online", "published"):
        parts = (w.get(k) or {}).get("date-parts", [[None]])[0]
        if parts and parts[0]:
            y, m, d = (parts + [1, 1])[:3]
            return f"{y:04d}-{m:02d}-{d:02d}"
    return "2000-01-01"


def authors(w):
    out = []
    for a in w.get("author", []):
        fam, giv = a.get("family", ""), a.get("given", "")
        if fam.lower() == MY_FAMILY:
            out.append("me")
        else:
            out.append((giv + " " + fam).strip() or a.get("name", "Unknown"))
    return out


def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def q(x):  # JSON strings are valid YAML strings
    return json.dumps(x, ensure_ascii=False)


def main():
    dois, nodoi = orcid_works()
    dois |= FEATURED
    print(f"{len(dois)} DOIs found (ORCID + featured list)")
    OUT.mkdir(parents=True, exist_ok=True)

    for doi in sorted(dois):
        try:
            w = json.loads(get("https://api.crossref.org/works/" + urllib.parse.quote(doi)))["message"]
        except Exception as e:
            print(f"  FAILED {doi}: {e}")
            continue
        title = strip_tags((w.get("title") or ["Untitled"])[0])
        date = pub_date(w)
        auth = authors(w)
        first = (w.get("author") or [{}])[0].get("family", "paper")
        slug = slugify(f"{date[:4]}-{first}-{' '.join(title.split()[:4])}")
        venue = strip_tags((w.get("container-title") or [""])[0])
        abstract = re.sub(r"^\s*abstract\s*", "", strip_tags(w.get("abstract")), flags=re.I)

        folder = OUT / slug
        folder.mkdir(exist_ok=True)
        (folder / "index.md").write_text(
            "---\n"
            f"title: {q(title)}\n"
            f"authors: {q(auth)}\n"
            f"date: {q(date)}\n"
            f"publishDate: {q(date)}\n"
            f"publication_types: {q([TYPES.get(w.get('type'), 'article-journal')])}\n"
            f"publication: {q('*' + venue + '*') if venue else q('')}\n"
            f"doi: {q(doi)}\n"
            f"abstract: {q(abstract)}\n"
            f"summary: ''\n"
            f"featured: {'true' if doi in FEATURED else 'false'}\n"
            "---\n",
            encoding="utf-8",
        )
        try:
            bib = get("https://api.crossref.org/works/" + urllib.parse.quote(doi)
                      + "/transform/application/x-bibtex", "application/x-bibtex")
            (folder / "cite.bib").write_text(bib, encoding="utf-8")
        except Exception:
            print(f"  (no BibTeX for {doi})")
        print(f"  OK  {slug}" + ("   [featured]" if doi in FEATURED else ""))
        time.sleep(0.3)

    if nodoi:
        print("\nWorks without a DOI (add these by hand):")
        for t in nodoi:
            print("  -", t)


if __name__ == "__main__":
    main()