#!/usr/bin/env python3
"""Convert scripts/publications.bib into Hugo Blox publication folders.

- Source of truth: scripts/publications.bib  (edit this file, never the generated folders)
- Add `featured = {true},` to an entry to show it in the home page grid.
- Folders created by this script contain a `.generated` marker and are rebuilt on every run.
  Folders you make by hand (without the marker) are never touched.
"""
import json, re, shutil, unicodedata
from pathlib import Path

BIB = Path("scripts/publications.bib")
OUT = Path("content/publications")
MONTHS = {m: i for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}
TYPES = {"article": "article-journal", "inproceedings": "paper-conference",
         "conference": "paper-conference", "proceedings": "paper-conference",
         "incollection": "chapter", "book": "book", "misc": "manuscript",
         "unpublished": "manuscript", "phdthesis": "thesis", "mastersthesis": "thesis"}


def parse_fields(s):
    fields, i, n = {}, 0, len(s)
    name_re = re.compile(r"[\s,]*([A-Za-z_\-]+)\s*=\s*")
    while i < n:
        m = name_re.match(s, i)
        if not m:
            break
        name, i = m.group(1).lower(), m.end()
        if i >= n:
            break
        if s[i] == "{":
            depth, j = 0, i
            while j < n:
                if s[j] == "{":
                    depth += 1
                elif s[j] == "}":
                    depth -= 1
                    if depth == 0:
                        break
                j += 1
            val, i = s[i + 1:j], j + 1
        elif s[i] == '"':
            j = s.find('"', i + 1)
            val, i = s[i + 1:j], j + 1
        else:
            m2 = re.compile(r"[^,\s}]+").match(s, i)
            val, i = (m2.group(0), m2.end()) if m2 else ("", i + 1)
        fields[name] = val.strip()
    return fields


def parse_bib(text):
    entries, i, n = [], 0, len(text)
    head = re.compile(r"@(\w+)\s*\{")
    while True:
        at = text.find("@", i)
        if at == -1:
            break
        m = head.match(text, at)
        if not m:
            i = at + 1
            continue
        depth, j = 1, m.end()
        while j < n and depth:
            depth += {"{": 1, "}": -1}.get(text[j], 0)
            j += 1
        body = text[m.end():j - 1]
        key, _, rest = body.partition(",")
        entries.append(dict(type=m.group(1).lower(), key=key.strip(),
                            fields=parse_fields(rest), raw=text[at:j].strip()))
        i = j
    return entries


def clean(s):
    s = re.sub(r"[{}]", "", s or "")
    return re.sub(r"\s+", " ", s.replace("\\&", "&")).strip()


def parse_authors(s):
    out = []
    for a in re.split(r"\s+and\s+", clean(s)):
        if "," in a:
            fam, giv = [x.strip() for x in a.split(",", 1)]
            name = f"{giv} {fam}".strip()
        else:
            name, fam = a, (a.split() or [""])[-1]
        out.append("me" if re.match(r"kana(a)?ni$", fam, re.I) else name)
    return out


def date_of(f):
    y = re.search(r"\d{4}", f.get("year", ""))
    y = int(y.group(0)) if y else 2000
    mo = f.get("month", "").strip().lower()
    mo = int(mo) if mo.isdigit() else MONTHS.get(mo[:3], 1)
    return f"{y:04d}-{mo:02d}-01"


def slugify(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def q(x):  # JSON strings/lists are valid YAML
    return json.dumps(x, ensure_ascii=False)


def main():
    entries = parse_bib(BIB.read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    for d in OUT.iterdir():                      # remove only previously generated folders
        if d.is_dir() and (d / ".generated").exists():
            shutil.rmtree(d)

    used, keys = set(), {}
    for e in entries:
        f = e["fields"]
        keys[e["key"]] = keys.get(e["key"], 0) + 1
        title = clean(f.get("title", "Untitled"))
        auth = parse_authors(f.get("author", ""))
        date = date_of(f)
        doi = re.sub(r"^https?://(dx\.)?doi\.org/", "", f.get("doi", "")).strip()
        venue = clean(f.get("journal") or f.get("booktitle") or "")
        ptype = TYPES.get(e["type"], "article-journal")
        if venue.lower() == "arxiv" or doi.startswith("10.48550"):
            ptype = "manuscript"
        a0 = clean(f.get("author", "paper")).split(" and ")[0].strip()
        fam0 = a0.split(",")[0] if "," in a0 else (a0.split() or ["paper"])[-1]
        slug = base = slugify(f"{date[:4]}-{fam0}-{' '.join(title.split()[:4])}")
        k = 2
        while slug in used:
            slug, k = f"{base}-{k}", k + 1
        used.add(slug)

        folder = OUT / slug
        folder.mkdir()
        (folder / ".generated").write_text("")
        lines = ["---",
                 f"title: {q(title)}",
                 f"authors: {q(auth)}",
                 f"date: {q(date)}",
                 f"publishDate: {q(date)}",
                 f"publication_types: {q([ptype])}",
                 f"publication: {q('*' + venue + '*') if venue else q('')}"]
        if doi:
            lines.append(f"doi: {q(doi)}")
        if f.get("abstract"):
            lines.append(f"abstract: {q(clean(f['abstract']))}")
        lines += ["summary: ''",
                  f"featured: {'true' if f.get('featured', '').lower() in ('true', 'yes', '1') else 'false'}",
                  "---", ""]
        (folder / "index.md").write_text("\n".join(lines), encoding="utf-8")
        (folder / "cite.bib").write_text(e["raw"] + "\n", encoding="utf-8")
        print(("  * " if 'featured' in lines[-3] and 'true' in lines[-3] else "    ") + slug)

    print(f"\n{len(entries)} entries written to {OUT}")
    for k, c in keys.items():
        if c > 1:
            print(f"WARNING: BibTeX key '{k}' used {c} times (rename one, e.g. {k}b)")


if __name__ == "__main__":
    main()
