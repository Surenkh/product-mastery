"""
Automated Quiz Arena Quality Gate (9.0+ Publish-Ready Standard)
Audits:
1. All standalone drills in src/data/arena/starterDrills.ts
2. 1:1 sync between Arena drills (standalone + integrated course quizzes) and
   src/data/arena/arenaManifest.ts (ARENA_CORRECT_MAP)
3. Psychometric fairness: option-length ratios <= 1.20x, balanced authored keys,
   longest-option-correct <= 50%, shortest-option-correct <= 50%, explanation depth >= 90 chars
4. Editorial craft & citation hygiene: zero prose em-dashes, zero banned buzzwords,
   zero negation slop, zero standalone PM shorthand, zero raw markdown, zero +20 Inspired offsets.
"""
from __future__ import annotations

import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STARTER_DRILLS = ROOT / "src" / "data" / "arena" / "starterDrills.ts"
ARENA_MANIFEST = ROOT / "src" / "data" / "arena" / "arenaManifest.ts"
COURSE_QUIZ_SOURCES = [
    ROOT / "src" / "data" / "lessons" / "topic-1-1.ts",
    ROOT / "src" / "data" / "lessons" / "topic-1-2.ts",
    ROOT / "src" / "data" / "lessons" / "topic-1-3.ts",
    ROOT / "src" / "data" / "lessons" / "topic-2-1.ts",
    ROOT / "src" / "data" / "lessons" / "topic-2-2.ts",
    ROOT / "src" / "data" / "lessons" / "topic-2-3.ts",
    ROOT / "src" / "data" / "lessons" / "topic-2-4.ts",
    ROOT / "src" / "data" / "lessons" / "topic-3-1.ts",
    ROOT / "src" / "data" / "lessons" / "topic-3-2.ts",
    ROOT / "src" / "data" / "lessons" / "topic-3-3.ts",
    ROOT / "src" / "data" / "capstones" / "index.ts",
]

BANNED_BUZZWORDS = [
    r"\bcrisp\b",
    r"\bsurgical\b",
    r"\bsurgically\b",
    r"\bseamless\b",
    r"\bseamlessly\b",
    r"\bfrictionless\b",
    r"\bgoldmine\b",
    r"\bironclad\b",
    r"\bbattle-tested\b",
    r"\bturnkey\b",
    r"\bparadigm shift\b",
    r"\bexecutable leverage\b",
    r"\bcleanly\b",
    r"\bdecisively\b",
    r"\bflawlessly\b",
    r"\bcrucially\b",
    r"\bnon-negotiable\b",
    r"\brock-solid\b",
    r"\bbehavioral gold\b",
    r"\bkano drift\b",
]

NEGATION_SLOP = [
    r"\bnot\s+[^.?!\n]{2,70}—\s*(?:it is|it's|they are|rather|instead|but)\b",
    r"\bno longer\s+[^.?!\n]{2,70}—",
    r"\bdo not just\s+[^.?!\n]{2,70}—",
    r"—\s*never\s+\w+",
]

# Legacy +20 Inspired PDF offsets for Ch 6-9 (printed Ch 6=15-22, Ch 7=23-24, Ch 8=25-32, Ch 9=33-39)
INSPIRED_OFFSET_PATTERNS = [
    r"Ch\.\s*6,\s*pp?\.\s*(?:3[5-9]|4[0-2])",
    r"Ch\.\s*7,\s*pp?\.\s*4[3-5]",
    r"Ch\.\s*8,\s*pp?\.\s*(?:4[5-9]|5[0-2])",
    r"Ch\.\s*9,\s*pp?\.\s*5[3-9]",
]


def strip_comments(ts_text: str) -> str:
    out: list[str] = []
    i = 0
    n = len(ts_text)
    in_str: str | None = None
    while i < n:
        ch = ts_text[i]
        if in_str:
            out.append(ch)
            if ch == "\\" and i + 1 < n:
                out.append(ts_text[i + 1])
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            out.append(ch)
            i += 1
            continue
        if ch == "/" and i + 1 < n and ts_text[i + 1] == "/":
            while i < n and ts_text[i] != "\n":
                i += 1
            continue
        if ch == "/" and i + 1 < n and ts_text[i + 1] == "*":
            i += 2
            while i + 1 < n and not (ts_text[i] == "*" and ts_text[i + 1] == "/"):
                if ts_text[i] == "\n":
                    out.append("\n")
                i += 1
            i += 2
            continue
        out.append(ch)
        i += 1
    return "".join(out)


def extract_string_literals(ts_text: str) -> list[tuple[int, str, str]]:
    clean = strip_comments(ts_text)
    results: list[tuple[int, str, str]] = []
    i = 0
    n = len(clean)
    line = 1
    while i < n:
        ch = clean[i]
        if ch == "\n":
            line += 1
            i += 1
            continue
        if ch in ("'", '"', "`"):
            quote = ch
            start_line = line
            prefix = clean[max(0, i - 60) : i].rstrip()
            m_field = re.search(r"([A-Za-z_][A-Za-z0-9_]*)\s*:\s*$", prefix)
            field = m_field.group(1) if m_field else ""
            i += 1
            buf: list[str] = []
            while i < n:
                c = clean[i]
                if c == "\n":
                    line += 1
                if c == "\\" and i + 1 < n:
                    nxt = clean[i + 1]
                    if nxt == "n":
                        buf.append("\n")
                    elif nxt == "t":
                        buf.append("\t")
                    elif nxt == "\n":
                        line += 1
                    else:
                        buf.append(nxt)
                    i += 2
                    continue
                if c == quote:
                    i += 1
                    break
                buf.append(c)
                i += 1
            results.append((start_line, field, "".join(buf)))
        else:
            i += 1
    return results


def parse_drills(ts_text: str) -> list[dict]:
    clean = strip_comments(ts_text)
    drills: list[dict] = []
    for m in re.finditer(
        r"options:\s*\[([\s\S]*?)\],\s*correctOptionId:\s*'([a-d])'",
        clean,
    ):
        opts_raw = m.group(1)
        correct_id = m.group(2)
        lookback = clean[max(0, m.start() - 1800) : m.start()]
        ids = list(re.finditer(r"id:\s*'([^']+)'", lookback))
        did = ids[-1].group(1) if ids else "unknown"
        start_line = clean[: m.start()].count("\n") + 1

        opt_lits = extract_string_literals(opts_raw)
        opts: list[dict] = []
        curr: dict = {}
        for _, fld, val in opt_lits:
            if fld == "id":
                if curr:
                    opts.append(curr)
                curr = {"id": val}
            elif fld in ("label", "explanation"):
                curr[fld] = val
        if curr:
            opts.append(curr)

        drills.append(
            {
                "id": did,
                "line": start_line,
                "correct": correct_id,
                "options": opts,
            }
        )
    return drills


def main() -> int:
    text = STARTER_DRILLS.read_text(encoding="utf-8")
    lits = extract_string_literals(text)
    drills = parse_drills(text)

    errors: list[str] = []
    warnings: list[str] = []

    em_prose = 0
    em_context_label = 0
    buzz_hits = []
    neg_hits = []
    pm_hits = []
    md_hits = []
    offset_hits = []

    for line_no, field, val in lits:
        if field in ("id", "pillarId", "topicId", "category", "difficulty", "doodleKind", "correctOptionId", "bookId", "bookShortTitle"):
            continue
        if "—" in val:
            if field == "label" and len(val) < 85 and not val.endswith("."):
                em_context_label += val.count("—")
            else:
                em_prose += val.count("—")
        for pat in BANNED_BUZZWORDS:
            if re.search(pat, val, re.IGNORECASE):
                buzz_hits.append(f"L{line_no}({field}): {pat}")
        for pat in NEGATION_SLOP:
            if re.search(pat, val, re.IGNORECASE):
                neg_hits.append(f"L{line_no}({field}): {val[:65]}...")
        if re.search(r"(?<!\d\s)(?<!\d)\bPMs?\b", val):
            pm_hits.append(f"L{line_no}({field}): {val[:65]}...")
        if re.search(r"\*[A-Za-z][A-Za-z0-9 -]{0,24}\*", val) or "`" in val:
            md_hits.append(f"L{line_no}({field}): {val[:65]}...")
        for pat in INSPIRED_OFFSET_PATTERNS:
            if re.search(pat, val):
                offset_hits.append(f"L{line_no}({field}): {re.search(pat, val).group(0)}")

    if em_prose > 0:
        errors.append(f"starterDrills.ts: {em_prose} em-dash(es) in prose (must be 0)")
    if buzz_hits:
        errors.append(f"starterDrills.ts: {len(buzz_hits)} banned buzzword(s): {', '.join(buzz_hits[:6])}")
    if neg_hits:
        errors.append(f"starterDrills.ts: {len(neg_hits)} negation-slop hit(s): {neg_hits[0]}")
    if pm_hits:
        errors.append(f"starterDrills.ts: {len(pm_hits)} standalone PM hit(s): {pm_hits[0]}")
    if md_hits:
        errors.append(f"starterDrills.ts: {len(md_hits)} raw markdown hit(s): {md_hits[0]}")
    if offset_hits:
        errors.append(f"starterDrills.ts: {len(offset_hits)} Inspired +20 PDF offset(s): {', '.join(offset_hits[:6])}")

    # Psychometrics
    keys = Counter(d["correct"] for d in drills)
    max_key, max_cnt = keys.most_common(1)[0]
    if max_cnt / len(drills) > 0.34:
        errors.append(f"starterDrills.ts: answer key skew '{max_key}'={max_cnt}/{len(drills)} ({max_cnt/len(drills)*100:.0f}%) {dict(keys)}")

    longest_right = 0
    shortest_right = 0
    max_ratio = 0.0
    for d in drills:
        opts = d["options"]
        if len(opts) != 4:
            errors.append(f"{d['id']}: expected 4 options, got {len(opts)}")
            continue
        lens = [len(o.get("label", "")) for o in opts]
        ratio = max(lens) / max(1, min(lens))
        max_ratio = max(max_ratio, ratio)
        if ratio > 1.20:
            errors.append(f"{d['id']} (L{d['line']}): option ratio {ratio:.2f}x > 1.20x {lens}")
        c_opt = next((o for o in opts if o["id"] == d["correct"]), None)
        if c_opt and len(c_opt.get("label", "")) == max(lens):
            longest_right += 1
        if c_opt and len(c_opt.get("label", "")) == min(lens):
            shortest_right += 1
        for o in opts:
            if len(o.get("explanation", "")) < 90:
                warnings.append(f"{d['id']}.{o['id']}: short explanation ({len(o.get('explanation',''))} chars)")

    if longest_right / len(drills) > 0.50:
        errors.append(f"starterDrills.ts: longest option is correct on {longest_right}/{len(drills)} (>50%)")
    if shortest_right / len(drills) > 0.50:
        errors.append(f"starterDrills.ts: shortest option is correct on {shortest_right}/{len(drills)} (>50%)")

    # Collect all 101 expected Arena drills (30 standalone + 71 course/capstone)
    expected_manifest: list[tuple[str, str]] = [(d["id"], d["correct"]) for d in drills]
    for src_path in COURSE_QUIZ_SOURCES:
        src_drills = parse_drills(src_path.read_text(encoding="utf-8"))
        for sd in src_drills:
            if sd["id"].startswith("qc-"):
                continue
            expected_manifest.append((f"course-{sd['id']}", sd["correct"]))

    if "--sync-manifest" in sys.argv:
        lines = [
            "/**",
            f" * Lightweight answer-key manifest for Product Quiz Arena drills ({len(expected_manifest)} total:",
            f" * {len(drills)} standalone drills + {len(expected_manifest) - len(drills)} integrated Main Course & Capstone drills).",
            " * Decouples initial-load progress metrics and gamification evaluation from",
            " * the full prose datasets, which stay lazy-loaded inside `QuizArenaView`.",
            " *",
            " * Keep in 1:1 sync with `src/data/arena/starterDrills.ts` and `src/data/arena/courseQuizPool.ts`.",
            " */",
            "export const ARENA_CORRECT_MAP: Readonly<Record<string, string>> = {",
        ]
        for k, v in expected_manifest:
            lines.append(f"  '{k}': '{v}',")
        lines.extend(
            [
                "};",
                "",
                "export const ARENA_DRILL_IDS: readonly string[] = Object.keys(ARENA_CORRECT_MAP);",
                "export const ARENA_DRILL_COUNT = ARENA_DRILL_IDS.length;",
                "",
            ]
        )
        ARENA_MANIFEST.write_text("\n".join(lines), encoding="utf-8")
        print(f"Synced arenaManifest.ts with {len(expected_manifest)} drills.")

    # Manifest sync check across ALL 101 drills
    manifest_text = ARENA_MANIFEST.read_text(encoding="utf-8")
    manifest_map = dict(re.findall(r"'([^']+)'\s*:\s*'([a-d])'", manifest_text))
    expected_map = dict(expected_manifest)
    for did, ans in expected_manifest:
        if did not in manifest_map:
            errors.append(f"arenaManifest.ts: missing '{did}'")
        elif manifest_map[did] != ans:
            errors.append(f"arenaManifest.ts: '{did}' key mismatch (manifest={manifest_map[did]} vs expected={ans})")
    for did in manifest_map:
        if did not in expected_map:
            errors.append(f"arenaManifest.ts: orphan key '{did}'")

    print(f"Quiz Arena Audit: {len(drills)} standalone + {len(expected_manifest) - len(drills)} course = {len(expected_manifest)} total drills, manifest keys={len(manifest_map)}")
    print(f"  Keys: {dict(keys)} | MaxRatio: {max_ratio:.2f}x | LongestRight: {longest_right}/{len(drills)} | ShortestRight: {shortest_right}/{len(drills)}")
    print(f"  Prose em-dashes: {em_prose} | Buzz: {len(buzz_hits)} | Neg: {len(neg_hits)} | PM: {len(pm_hits)} | Inspired +20 offsets: {len(offset_hits)}")
    if errors:
        print("\n--- ERRORS ---")
        for e in errors:
            print(f"  [ERR] {e}")
    else:
        print("\nALL QUIZ ARENA QUALITY GATES PASSED (0 errors).")
    if warnings:
        print(f"\n--- WARNINGS ({len(warnings)}) ---")
        for w in warnings[:10]:
            print(f"  [WARN] {w}")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
