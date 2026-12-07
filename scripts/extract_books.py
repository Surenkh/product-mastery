#!/usr/bin/env python3
"""
Local book extraction, TOC/heading indexing, and search utility for the
Product Management Mastery Course.

Extracts every book in Books/ into .book-cache/:
  - .book-cache/manifest.json
  - .book-cache/books/<slug>/meta.json
  - .book-cache/books/<slug>/toc.md
  - .book-cache/books/<slug>/full_text.txt
  - .book-cache/books/<slug>/pages.jsonl

Supports:
  - Text PDFs via PyMuPDF (pymupdf)
  - Image/vector-only PDFs via PyMuPDF page rendering + Windows built-in offline OCR
    (Windows.Media.Ocr.OcrEngine)
  - DOCX files via stdlib zipfile + xml.etree.ElementTree

Usage:
  python scripts/extract_books.py                  # Index all books (skips already cached OCR)
  python scripts/extract_books.py --force          # Re-extract everything including OCR
  python scripts/extract_books.py --list           # Print inventory table from manifest
  python scripts/extract_books.py --toc <slug>     # Show extracted TOC & headings
  python scripts/extract_books.py --pages <slug> 1 5
  python scripts/extract_books.py --search "opportunity tree" [--book <slug>]
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import statistics
import subprocess
import sys
import tempfile
import unicodedata
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path
from typing import Any

import pymupdf

# Silence non-fatal MuPDF PDF dict syntax warnings (e.g., Don't Make Me Think)
pymupdf.TOOLS.mupdf_display_errors(False)

REPO_ROOT = Path(__file__).resolve().parent.parent
BOOKS_DIR = REPO_ROOT / "Books"
CACHE_DIR = REPO_ROOT / ".book-cache"
BOOKS_CACHE_DIR = CACHE_DIR / "books"

# Regex patterns for chapter/part/section headings when PDF bookmarks are absent or sparse
HEADING_REGEXES = [
    re.compile(r"^(PART|SECTION)\s+([A-Z0-9IVX]+)\b[:.\-\s]*(.*)$", re.IGNORECASE),
    re.compile(r"^(CHAPTER|CH\.?)\s+([0-9IVX]+)\b[:.\-\s]*(.*)$", re.IGNORECASE),
    re.compile(r"^(STEP|PHASE|DAY|MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY)\b[:.\-\s]*(.*)$", re.IGNORECASE),
    re.compile(r"^([IVX]{1,5})\.\s+([A-Z][A-Za-z0-9 ,'\-\u2019:()&/]{3,90})$"),
    re.compile(r"^(\d{1,2})\.\s+([A-Z][A-Za-z0-9 ,'\-\u2019:()&/]{3,90})$"),
    re.compile(r"^(INTRODUCTION|PREFACE|PROLOGUE|EPILOGUE|CONCLUSION|APPENDIX(?:\s+[A-Z0-9]+)?|AFTERWORD|SUMMARY)\b[:.\-\s]*(.*)$", re.IGNORECASE),
]

TOC_TRIGGER_RE = re.compile(
    r"^\s*(TABLE\s+OF\s+CONTENTS|CONTENTS|BRIEF\s+CONTENTS|CONTENTS\s+AT\s+A\s+GLANCE)\s*$",
    re.IGNORECASE,
)

POWERSHELL_OCR_SCRIPT = r"""
param(
    [Parameter(Mandatory=$true)][string]$ImageDir,
    [Parameter(Mandatory=$true)][string]$OutJson
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Runtime.WindowsRuntime

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
})[0]

function Await-WinRT($WinRtTask, $ResultType) {
    $asTask = $asTaskGeneric.MakeGenericMethod($ResultType)
    $netTask = $asTask.Invoke($null, @($WinRtTask))
    $netTask.Wait(-1) | Out-Null
    return $netTask.Result
}

[Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataWriter, Windows.Storage.Streams, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime] | Out-Null
[Windows.Graphics.Imaging.SoftwareBitmap, Windows.Graphics.Imaging, ContentType = WindowsRuntime] | Out-Null
[Windows.Media.Ocr.OcrEngine, Windows.Media.Ocr, ContentType = WindowsRuntime] | Out-Null
[Windows.Media.Ocr.OcrResult, Windows.Media.Ocr, ContentType = WindowsRuntime] | Out-Null
[Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime] | Out-Null

$lang = New-Object Windows.Globalization.Language("en-US")
$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($lang)
if (-not $engine) {
    $engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
}
if (-not $engine) {
    throw "No Windows OCR engine available."
}

$files = Get-ChildItem -Path $ImageDir -Filter "page_*.png" | Sort-Object Name
$results = @()

foreach ($f in $files) {
    $pageNum = [int]($f.BaseName -replace '^page_', '')
    $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $mem = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
    try {
        $writer = New-Object Windows.Storage.Streams.DataWriter($mem.GetOutputStreamAt(0))
        $writer.WriteBytes($bytes)
        Await-WinRT ($writer.StoreAsync()) ([uint32]) | Out-Null
        $writer.DetachStream() | Out-Null
        $writer.Dispose()
        $mem.Seek(0)

        $decoder = Await-WinRT ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($mem)) ([Windows.Graphics.Imaging.BitmapDecoder])
        $bitmap = Await-WinRT ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
        try {
            $ocrRes = Await-WinRT ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
            $lines = @()
            foreach ($line in $ocrRes.Lines) {
                $lines += $line.Text
            }
            $results += [PSCustomObject]@{
                page = $pageNum
                text = ($lines -join "`n")
            }
        } finally {
            $bitmap.Dispose()
        }
    } finally {
        $mem.Dispose()
    }
}

$json = $results | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText($OutJson, $json, [System.Text.UTF8Encoding]::new($false))
"""


def slugify(filename: str) -> str:
    stem = Path(filename).stem
    normalized = unicodedata.normalize("NFKD", stem).encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", normalized).strip("-").lower()
    ext = Path(filename).suffix.lstrip(".").lower()
    if ext and ext != "pdf":
        slug = f"{slug}-{ext}"
    return slug[:80].rstrip("-")


def clean_toc_title(raw: str) -> str:
    cleaned = raw.replace("\x00", "").replace("\r", " ").replace("\n", " ")
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned


def clean_page_text(raw: str) -> str:
    text = raw.replace("\x00", "").replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def normalize_title_key(filename: str) -> str:
    stem = Path(filename).stem.lower()
    stem = re.sub(r"\(\d+\)$", "", stem).strip()
    stem = re.sub(r"[^a-z0-9]+", " ", stem).strip()
    return stem


def run_windows_ocr(pdf_path: Path, slug: str, dpi: int = 160, max_dim: int = 2400) -> list[dict[str, Any]]:
    """Render each page of an image/vector PDF to PNG and OCR via Windows.Media.Ocr."""
    tmp_root = Path(tempfile.mkdtemp(prefix=f"pm_ocr_{slug[:20]}_"))
    img_dir = tmp_root / "pages"
    img_dir.mkdir(parents=True, exist_ok=True)
    ps_file = tmp_root / "ocr_batch.ps1"
    out_json = tmp_root / "ocr_out.json"
    ps_file.write_text(POWERSHELL_OCR_SCRIPT, encoding="utf-8")

    try:
        doc = pymupdf.open(pdf_path)
        page_count = len(doc)
        print(f"    Rendering {page_count} pages (target {dpi} DPI, max {max_dim}px) for Windows OCR...", flush=True)
        for idx, page in enumerate(doc, start=1):
            rect = page.rect
            scale = dpi / 72.0
            longest = max(rect.width, rect.height) * scale
            if longest > max_dim:
                scale *= max_dim / longest
            pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale))
            pix.save(str(img_dir / f"page_{idx:04d}.png"))
        doc.close()

        print(f"    Running Windows built-in OCR on {page_count} pages...", flush=True)
        proc = subprocess.run(
            [
                "powershell",
                "-NoProfile",
                "-ExecutionPolicy",
                "Bypass",
                "-File",
                str(ps_file),
                "-ImageDir",
                str(img_dir),
                "-OutJson",
                str(out_json),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        if proc.returncode != 0:
            raise RuntimeError(f"Windows OCR failed ({proc.returncode}): {proc.stderr.strip()}")

        raw = json.loads(out_json.read_text(encoding="utf-8"))
        if isinstance(raw, dict):
            raw = [raw]
        pages = [
            {"page": int(item["page"]), "text": clean_page_text(item.get("text", ""))}
            for item in sorted(raw, key=lambda x: int(x["page"]))
        ]
        return pages
    finally:
        shutil.rmtree(tmp_root, ignore_errors=True)


def detect_printed_toc_pages(pages: list[dict[str, Any]], max_scan_pages: int = 25) -> list[dict[str, Any]]:
    """Find pages in the front matter that contain the book's printed Table of Contents."""
    found: list[dict[str, Any]] = []
    in_toc = False
    toc_pages_remaining = 0

    for item in pages[:max_scan_pages]:
        text = item["text"]
        lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
        if not lines:
            continue
        header_match = any(TOC_TRIGGER_RE.match(ln) for ln in lines[:8])
        dotted_or_numbered = sum(
            1
            for ln in lines
            if re.search(r"(\.{3,}\s*\d+|\bChapter\s+\d+|\bPart\s+[IVX0-9A-E]+\b|\s\d{1,3}$)", ln, re.IGNORECASE)
        )
        if header_match:
            in_toc = True
            toc_pages_remaining = 8
            found.append({"page": item["page"], "text": text})
        elif in_toc and toc_pages_remaining > 0 and (dotted_or_numbered >= 3 or (len(lines) >= 6 and dotted_or_numbered >= 2)):
            found.append({"page": item["page"], "text": text})
            toc_pages_remaining -= 1
        elif in_toc:
            in_toc = False
    return found


def detect_headings_from_pdf_spans(doc: pymupdf.Document) -> list[dict[str, Any]]:
    """Use font-size hierarchy + heading regexes on text-layer PDFs to find chapter/section headings."""
    font_sizes: list[float] = []
    page_blocks: list[tuple[int, list[tuple[float, str]]]] = []

    for page_idx, page in enumerate(doc, start=1):
        d = page.get_text("dict")
        lines_info: list[tuple[float, str]] = []
        for blk in d.get("blocks", []):
            if blk.get("type") != 0:
                continue
            for line in blk.get("lines", []):
                spans = line.get("spans", [])
                if not spans:
                    continue
                txt = "".join(sp.get("text", "") for sp in spans).strip()
                if not txt:
                    continue
                max_sz = max(float(sp.get("size", 0.0)) for sp in spans)
                if len(txt) > 25:
                    font_sizes.append(round(max_sz, 1))
                lines_info.append((max_sz, txt))
        page_blocks.append((page_idx, lines_info))

    body_size = statistics.median(font_sizes) if font_sizes else 11.0
    heading_threshold = body_size * 1.28

    headings: list[dict[str, Any]] = []
    seen: set[tuple[int, str]] = set()

    for page_idx, lines_info in page_blocks:
        i = 0
        while i < len(lines_info):
            sz, txt = lines_info[i]
            clean = re.sub(r"\s+", " ", txt).strip()
            is_large = sz >= heading_threshold and 3 <= len(clean) <= 140
            is_regex = any(rx.match(clean) for rx in HEADING_REGEXES) and len(clean) <= 120
            if is_large or (is_regex and sz >= body_size * 1.05):
                combined = clean
                if is_large and i + 1 < len(lines_info) and lines_info[i + 1][0] >= heading_threshold:
                    nxt = re.sub(r"\s+", " ", lines_info[i + 1][1]).strip()
                    if nxt and len(combined) + len(nxt) < 160:
                        combined = f"{combined} — {nxt}"
                        i += 1
                if not re.fullmatch(r"[\d\W]+", combined) and len(combined) >= 4:
                    key = (page_idx, combined.lower())
                    if key not in seen:
                        seen.add(key)
                        level = 1 if sz >= body_size * 1.55 or re.match(r"^(PART|CHAPTER)\b", combined, re.I) else 2
                        headings.append({"level": level, "title": combined, "page": page_idx})
            i += 1

    title_counts: dict[str, int] = {}
    for h in headings:
        k = h["title"].lower()
        title_counts[k] = title_counts.get(k, 0) + 1
    filtered = [h for h in headings if title_counts[h["title"].lower()] < 4]
    return filtered


def detect_headings_from_plain_text(pages: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Fallback heading detection for OCR'd PDFs (no font sizes)."""
    headings: list[dict[str, Any]] = []
    line_freq: dict[str, int] = {}
    for item in pages:
        for ln in item["text"].splitlines():
            s = re.sub(r"\s+", " ", ln).strip()
            if s:
                line_freq[s.lower()] = line_freq.get(s.lower(), 0) + 1

    for item in pages:
        page_num = item["page"]
        lines = [re.sub(r"\s+", " ", ln).strip() for ln in item["text"].splitlines() if ln.strip()]
        non_repeat = [ln for ln in lines if line_freq.get(ln.lower(), 0) < 4]
        if not non_repeat:
            continue
        added_on_page = 0
        for idx, ln in enumerate(non_repeat):
            if len(ln) < 4 or len(ln) > 130 or re.fullmatch(r"[\d\W]+", ln):
                continue
            regex_hit = any(rx.match(ln) for rx in HEADING_REGEXES)
            short_title_hit = (
                idx <= 1
                and len(ln) <= 90
                and not ln.endswith(".")
                and not ln.endswith(",")
                and len(ln.split()) <= 12
                and (ln.isupper() or ln[0].isupper())
            )
            if regex_hit or (short_title_hit and added_on_page == 0):
                headings.append({"level": 1 if regex_hit else 2, "title": ln, "page": page_num})
                added_on_page += 1
                if added_on_page >= 3:
                    break
    return headings


def extract_docx(docx_path: Path) -> tuple[list[dict[str, Any]], list[dict[str, Any]], dict[str, Any]]:
    """Extract paragraphs and heading structure from a .docx archive."""
    ns = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
    paragraphs: list[str] = []
    headings: list[dict[str, Any]] = []

    with zipfile.ZipFile(docx_path) as zf:
        root = ET.fromstring(zf.read("word/document.xml"))
        for idx, p_el in enumerate(root.iter(ns + "p"), start=1):
            text = "".join(t.text for t in p_el.iter(ns + "t") if t.text).strip()
            if not text:
                continue
            paragraphs.append(text)
            style_el = p_el.find(f".//{ns}pStyle")
            style_val = style_el.attrib.get(f"{ns}val", "") if style_el is not None else ""
            if "heading" in style_val.lower() or any(rx.match(text) for rx in HEADING_REGEXES[:2]):
                m = re.search(r"(\d)", style_val)
                lvl = int(m.group(1)) if m else 1
                headings.append({"level": lvl, "title": text[:140], "page": idx})

    full_text = "\n\n".join(paragraphs)
    pages = [{"page": 1, "text": full_text}]
    meta = {
        "paragraph_count": len(paragraphs),
        "text_sha256": hashlib.sha256(full_text.encode("utf-8")).hexdigest(),
    }
    return pages, headings, meta


def render_toc_markdown(
    filename: str,
    meta: dict[str, Any],
    pdf_toc: list[dict[str, Any]],
    detected_headings: list[dict[str, Any]],
    printed_toc_pages: list[dict[str, Any]],
) -> str:
    lines: list[str] = [
        f"# {filename}",
        "",
        f"- **Slug:** `{meta['slug']}`",
        f"- **Format:** `{meta['format']}` | **Size:** {meta['size_mb']:.2f} MB ({meta['size_bytes']:,} bytes)",
        f"- **Pages:** {meta['page_count']} | **Extracted Chars:** {meta['total_chars']:,} | **Method:** `{meta['extraction_method']}`",
    ]
    if meta.get("author"):
        lines.append(f"- **PDF Author Metadata:** {meta['author']}")
    if meta.get("canonical_note"):
        lines.append(f"- **Status:** {meta['canonical_note']}")
    lines.append("")

    if pdf_toc:
        lines.append(f"## Embedded PDF Table of Contents ({len(pdf_toc)} entries)")
        lines.append("")
        for item in pdf_toc:
            indent = "  " * max(0, item["level"] - 1)
            lines.append(f"{indent}- {item['title']} *(p. {item['page']})*")
        lines.append("")

    if printed_toc_pages:
        lines.append(f"## Printed Contents Pages ({len(printed_toc_pages)} pages)")
        lines.append("")
        for item in printed_toc_pages:
            lines.append(f"### Page {item['page']}")
            lines.append("```text")
            lines.append(item["text"])
            lines.append("```")
            lines.append("")

    if detected_headings:
        lines.append(f"## Detected Headings ({len(detected_headings)} candidates)")
        lines.append("")
        for h in detected_headings[:300]:
            indent = "  " * max(0, h["level"] - 1)
            lines.append(f"{indent}- {h['title']} *(p. {h['page']})*")
        lines.append("")

    return "\n".join(lines).rstrip() + "\n"


def extract_all(force: bool = False) -> None:
    if not BOOKS_DIR.exists():
        print(f"ERROR: Books directory not found at {BOOKS_DIR}", file=sys.stderr)
        sys.exit(1)

    BOOKS_CACHE_DIR.mkdir(parents=True, exist_ok=True)
    files = sorted([p for p in BOOKS_DIR.iterdir() if p.is_file()], key=lambda p: p.name.lower())
    manifest_entries: list[dict[str, Any]] = []

    print(f"Found {len(files)} files in {BOOKS_DIR}. Indexing into {CACHE_DIR}...\n", flush=True)

    for idx, file_path in enumerate(files, start=1):
        ext = file_path.suffix.lower()
        size_bytes = file_path.stat().st_size
        size_mb = size_bytes / (1024 * 1024)
        slug = slugify(file_path.name)
        book_dir = BOOKS_CACHE_DIR / slug
        book_dir.mkdir(parents=True, exist_ok=True)

        pages_jsonl = book_dir / "pages.jsonl"
        meta_json = book_dir / "meta.json"
        full_txt_path = book_dir / "full_text.txt"
        toc_md_path = book_dir / "toc.md"

        print(f"[{idx:02d}/{len(files):02d}] {file_path.name} ({size_mb:.2f} MB)", flush=True)

        pdf_toc: list[dict[str, Any]] = []
        detected_headings: list[dict[str, Any]] = []
        printed_toc_pages: list[dict[str, Any]] = []
        extra_meta: dict[str, Any] = {}
        author = ""
        pdf_title = ""
        extraction_method = ""
        pages: list[dict[str, Any]] = []

        if ext == ".pdf":
            doc = pymupdf.open(file_path)
            raw_meta = doc.metadata or {}
            author = clean_toc_title(raw_meta.get("author") or "")
            pdf_title = clean_toc_title(raw_meta.get("title") or "")
            page_count = len(doc)
            raw_toc = doc.get_toc()
            pdf_toc = [
                {"level": int(lvl), "title": clean_toc_title(title), "page": int(pg)}
                for lvl, title, pg in raw_toc
                if clean_toc_title(title)
            ]

            for pg_idx, page in enumerate(doc, start=1):
                pages.append({"page": pg_idx, "text": clean_page_text(page.get_text("text"))})
            total_chars = sum(len(p["text"]) for p in pages)

            if total_chars > 0:
                extraction_method = "pymupdf_text"
                if len(pdf_toc) < 12:
                    detected_headings = detect_headings_from_pdf_spans(doc)
                doc.close()
            else:
                doc.close()
                cached_ok = False
                if not force and pages_jsonl.exists() and meta_json.exists():
                    try:
                        prev_meta = json.loads(meta_json.read_text(encoding="utf-8"))
                        if (
                            prev_meta.get("extraction_method") == "windows_ocr"
                            and prev_meta.get("size_bytes") == size_bytes
                            and prev_meta.get("total_chars", 0) > 0
                        ):
                            pages = [
                                json.loads(line)
                                for line in pages_jsonl.read_text(encoding="utf-8").splitlines()
                                if line.strip()
                            ]
                            cached_ok = len(pages) == page_count
                    except Exception:
                        cached_ok = False

                if cached_ok:
                    print("    Using cached Windows OCR output (pass --force to re-OCR).", flush=True)
                else:
                    pages = run_windows_ocr(file_path, slug, dpi=160)
                extraction_method = "windows_ocr"
                detected_headings = detect_headings_from_plain_text(pages)

            printed_toc_pages = detect_printed_toc_pages(pages)
            total_chars = sum(len(p["text"]) for p in pages)

        elif ext == ".docx":
            extraction_method = "docx_xml"
            pages, detected_headings, extra_meta = extract_docx(file_path)
            page_count = 1
            total_chars = sum(len(p["text"]) for p in pages)
        else:
            extraction_method = "unsupported"
            page_count = 0
            total_chars = 0

        entry: dict[str, Any] = {
            "filename": file_path.name,
            "slug": slug,
            "title_key": normalize_title_key(file_path.name),
            "format": ext.lstrip("."),
            "size_bytes": size_bytes,
            "size_mb": round(size_mb, 3),
            "page_count": page_count,
            "total_chars": total_chars,
            "extraction_method": extraction_method,
            "author": author,
            "pdf_title": pdf_title,
            "pdf_toc_count": len(pdf_toc),
            "detected_headings_count": len(detected_headings),
            "printed_toc_pages": [p["page"] for p in printed_toc_pages],
            "canonical_status": "canonical",
            "canonical_note": "",
            **extra_meta,
        }

        with pages_jsonl.open("w", encoding="utf-8") as fh:
            for p in pages:
                fh.write(json.dumps(p, ensure_ascii=False) + "\n")

        full_text_chunks = [f"=== PAGE {p['page']} ===\n{p['text']}" for p in pages]
        full_txt_path.write_text("\n\n".join(full_text_chunks) + "\n", encoding="utf-8")

        meta_payload = {
            **entry,
            "pdf_toc": pdf_toc,
            "detected_headings": detected_headings,
        }
        meta_json.write_text(json.dumps(meta_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        toc_md_path.write_text(
            render_toc_markdown(file_path.name, entry, pdf_toc, detected_headings, printed_toc_pages),
            encoding="utf-8",
        )

        manifest_entries.append(entry)
        print(
            f"    -> method={extraction_method} | pages={page_count} | chars={total_chars:,} | "
            f"toc={len(pdf_toc)} | headings={len(detected_headings)}",
            flush=True,
        )

    by_title: dict[str, list[dict[str, Any]]] = {}
    for e in manifest_entries:
        by_title.setdefault(e["title_key"], []).append(e)

    for key, group in by_title.items():
        if len(group) <= 1:
            continue
        canonical = max(group, key=lambda item: (item["format"] == "pdf", item["total_chars"]))
        for item in group:
            if item["slug"] == canonical["slug"]:
                item["canonical_status"] = "canonical"
                item["canonical_note"] = f"Canonical complete source (supersedes {len(group)-1} duplicate/partial export(s))."
            else:
                pct = round((item["total_chars"] / max(1, canonical["total_chars"])) * 100, 1)
                item["canonical_status"] = "duplicate_partial" if pct < 90 else "duplicate_exact"
                item["canonical_note"] = (
                    f"Duplicate/partial copy ({pct}% of canonical '{canonical['filename']}' text length)."
                )
            b_meta_path = BOOKS_CACHE_DIR / item["slug"] / "meta.json"
            b_meta = json.loads(b_meta_path.read_text(encoding="utf-8"))
            b_meta["canonical_status"] = item["canonical_status"]
            b_meta["canonical_note"] = item["canonical_note"]
            b_meta_path.write_text(json.dumps(b_meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    manifest = {
        "total_files": len(manifest_entries),
        "canonical_count": sum(1 for e in manifest_entries if e["canonical_status"] == "canonical"),
        "duplicate_count": sum(1 for e in manifest_entries if e["canonical_status"] != "canonical"),
        "books": manifest_entries,
    }
    (CACHE_DIR / "manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(
        f"\nDone! Indexed {manifest['total_files']} files "
        f"({manifest['canonical_count']} canonical, {manifest['duplicate_count']} duplicate/partial). "
        f"Manifest: {CACHE_DIR / 'manifest.json'}"
    )


def cmd_list() -> None:
    manifest = json.loads((CACHE_DIR / "manifest.json").read_text(encoding="utf-8"))
    for i, b in enumerate(manifest["books"], start=1):
        print(
            f"{i:02d}. [{b['format']:4s}] {b['size_mb']:6.2f} MB | {b['page_count']:3d}p | "
            f"{b['total_chars']:7,d} ch | {b['extraction_method']:12s} | {b['canonical_status']:17s} | "
            f"{b['slug']}  ({b['filename']})"
        )


def cmd_toc(slug: str) -> None:
    toc_path = BOOKS_CACHE_DIR / slug / "toc.md"
    if not toc_path.exists():
        print(f"Unknown slug '{slug}'. Run --list to see valid slugs.", file=sys.stderr)
        sys.exit(1)
    print(toc_path.read_text(encoding="utf-8"))


def cmd_pages(slug: str, start: int, end: int) -> None:
    jsonl_path = BOOKS_CACHE_DIR / slug / "pages.jsonl"
    if not jsonl_path.exists():
        print(f"Unknown slug '{slug}'. Run --list to see valid slugs.", file=sys.stderr)
        sys.exit(1)
    for line in jsonl_path.read_text(encoding="utf-8").splitlines():
        if not line.strip():
            continue
        rec = json.loads(line)
        pg = int(rec["page"])
        if start <= pg <= end:
            print(f"\n=== {slug} | PAGE {pg} ===\n")
            print(rec["text"])


def cmd_search(query: str, book_slug: str | None = None, limit: int = 30) -> None:
    manifest = json.loads((CACHE_DIR / "manifest.json").read_text(encoding="utf-8"))
    pattern = re.compile(re.escape(query), re.IGNORECASE)
    hits = 0
    for b in manifest["books"]:
        if book_slug and b["slug"] != book_slug:
            continue
        if not book_slug and b["canonical_status"] != "canonical":
            continue
        jsonl_path = BOOKS_CACHE_DIR / b["slug"] / "pages.jsonl"
        for line in jsonl_path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            rec = json.loads(line)
            m = pattern.search(rec["text"])
            if m:
                start = max(0, m.start() - 80)
                end = min(len(rec["text"]), m.end() + 140)
                snippet = re.sub(r"\s+", " ", rec["text"][start:end]).strip()
                print(f"[{b['slug']} p.{rec['page']}] ...{snippet}...")
                hits += 1
                if hits >= limit:
                    print(f"\n(Stopped at {limit} matches; pass --book <slug> to narrow.)")
                    return
    print(f"\nTotal matches shown: {hits}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract and query PM course books in .book-cache/")
    parser.add_argument("--force", action="store_true", help="Re-extract all files including cached OCR")
    parser.add_argument("--list", action="store_true", help="List indexed books from manifest")
    parser.add_argument("--toc", metavar="SLUG", help="Print TOC/headings markdown for a book slug")
    parser.add_argument("--pages", nargs=3, metavar=("SLUG", "START", "END"), help="Print page range")
    parser.add_argument("--search", metavar="QUERY", help="Search across cached books")
    parser.add_argument("--book", metavar="SLUG", help="Filter --search to a single book slug")
    args = parser.parse_args()

    if args.list:
        cmd_list()
    elif args.toc:
        cmd_toc(args.toc)
    elif args.pages:
        cmd_pages(args.pages[0], int(args.pages[1]), int(args.pages[2]))
    elif args.search:
        cmd_search(args.search, args.book)
    else:
        extract_all(force=args.force)


if __name__ == "__main__":
    main()
