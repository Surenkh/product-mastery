"""
Automated Main Course Quality Gate (9.0+ Publish-Ready Standard)
Checks all 7 live lessons (1.1-1.3, 2.1-2.4), pillar1PracticalExamples.ts,
both Pillar Capstones (src/data/capstones/index.ts), and VisualRegistry parity.
"""
from __future__ import annotations

import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LESSON_FILES = [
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
]
EXTRA_FILES = [
    ROOT / "src" / "data" / "lessons" / "pillar1PracticalExamples.ts",
    ROOT / "src" / "data" / "capstones" / "index.ts",
]
VISUAL_FILES = [
    ROOT / "src" / "components" / "visuals" / "OperatingModelVisuals.tsx",
    ROOT / "src" / "components" / "visuals" / "ProductRoleVisuals.tsx",
    ROOT / "src" / "components" / "visuals" / "StrategyOkrVisuals.tsx",
    ROOT / "src" / "components" / "visuals" / "CustomerDiscoveryVisuals.tsx",
    ROOT / "src" / "components" / "visuals" / "HumanCenteredDesignVisuals.tsx",
]
VISUAL_REGISTRY = ROOT / "src" / "components" / "visuals" / "VisualRegistry.tsx"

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
]

NEGATION_SLOP = [
    r"\bnot\s+[^.?!\n]{2,70}—\s*(?:it is|it's|they are|rather|instead|but)\b",
    r"\bno longer\s+[^.?!\n]{2,70}—",
    r"\bdo not just\s+[^.?!\n]{2,70}—",
    r"—\s*never\s+\w+",
]

PROSE_FIELDS = {
    "tagline",
    "heading",
    "problem",
    "lead",
    "body",
    "takeaway",
    "quote",
    "context",
    "mechanism",
    "outcome",
    "symptom",
    "spotIt",
    "fixIt",
    "intro",
    "coreStance",
    "bestAppliedWhen",
    "blindSpotOrLimit",
    "decisionRule",
    "action",
    "verification",
    "prompt",
    "label",
    "explanation",
    "whatThisPrevents",
    "content",
    "title",
}


def strip_comments(ts_text: str) -> str:
    """Remove // and /* */ comments outside string literals."""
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
        else:
            if ch in ("'", '"', "`"):
                in_str = ch
                out.append(ch)
                i += 1
            elif ch == "/" and i + 1 < n and ts_text[i + 1] == "/":
                while i < n and ts_text[i] != "\n":
                    i += 1
            elif ch == "/" and i + 1 < n and ts_text[i + 1] == "*":
                i += 2
                while i + 1 < n and not (ts_text[i] == "*" and ts_text[i + 1] == "/"):
                    if ts_text[i] == "\n":
                        out.append("\n")
                    i += 1
                i += 2
            else:
                out.append(ch)
                i += 1
    return "".join(out)


def extract_string_literals(ts_text: str) -> list[tuple[int, str, str]]:
    """
    Returns list of (line_no, field_name_or_empty, decoded_string_value)
    for all JS/TS string literals in ts_text (comments stripped).
    """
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
            # Inspect preceding token to infer field name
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


def word_count(text: str) -> int:
    return len(re.findall(r"[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*", text))


def split_sentences(text: str) -> list[str]:
    # Protect common abbreviations and decimal numbers
    protected = re.sub(
        r"\b(Ch|pp|p|vs|Mr|Mrs|Ms|Dr|St|Inc|Ltd|Co|U\.S|e\.g|i\.e|No|Vol|Ed|Fig|Apr|Jan|Feb|Mar|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\.",
        r"\1<DOT>",
        text,
    )
    protected = re.sub(r"(\d)\.(\d)", r"\1<DOT>\2", protected)
    protected = re.sub(r"\b([A-Z])\.\s*([A-Z])\.", r"\1<DOT> \2<DOT>", protected)
    parts = re.split(r"(?<=[.!?])\s+|\n+", protected)
    return [p.replace("<DOT>", ".").strip() for p in parts if p.strip()]


def load_registered_visuals() -> set[str]:
    text = VISUAL_REGISTRY.read_text(encoding="utf-8")
    return set(re.findall(r"'([a-z0-9-]+)'\s*:", text))


def parse_questions(ts_text: str, filename: str) -> list[dict]:
    """Extract QuickCheck and QuizQuestion objects with options, lengths, keys, explanations."""
    clean = strip_comments(ts_text)
    questions: list[dict] = []

    # Match each options: [ ... ], correctOptionId: 'x' and look back for the nearest id: '...'
    for m in re.finditer(
        r"options:\s*\[([\s\S]*?)\],\s*correctOptionId:\s*'([a-d])'",
        clean,
    ):
        opts_raw = m.group(1)
        correct_id = m.group(2)
        lookback = clean[max(0, m.start() - 1800) : m.start()]
        ids = list(re.finditer(r"id:\s*'([^']+)'", lookback))
        qid = ids[-1].group(1) if ids else "unknown"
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

        kind = "quickCheck" if qid.startswith("qc-") else "quiz"
        questions.append(
            {
                "file": filename,
                "id": qid,
                "kind": kind,
                "line": start_line,
                "correct": correct_id,
                "options": opts,
            }
        )
    return questions


def audit_file(path: Path, registered_visuals: set[str]) -> tuple[dict, list[str], list[str]]:
    text = path.read_text(encoding="utf-8")
    lits = extract_string_literals(text)
    errors: list[str] = []
    warnings: list[str] = []

    total_words = 0
    total_emdashes = 0
    stops_count = 0
    buzz_hits: list[str] = []
    neg_hits: list[str] = []
    pm_hits: list[str] = []
    md_hits: list[str] = []
    max_para_words = 0
    max_sent_words = 0
    long_paras: list[str] = []
    long_sents: list[str] = []

    for line_no, field, val in lits:
        # Skip technical IDs / visualIds / bookIds
        if field in ("id", "topicId", "pillarId", "bookId", "visualId", "nextTopicId", "artifactKind", "tone", "category", "type", "correctOptionId", "shortNavLabel", "number", "phase"):
            continue
        if field == "bookShortTitle":
            continue

        wc = word_count(val)
        total_words += wc
        em = val.count("—")
        total_emdashes += em

        # Check buzzwords
        for pat in BANNED_BUZZWORDS:
            if re.search(pat, val, re.IGNORECASE):
                buzz_hits.append(f"L{line_no}({field}): {pat}")

        # Check negation slop
        for pat in NEGATION_SLOP:
            if re.search(pat, val, re.IGNORECASE):
                neg_hits.append(f"L{line_no}({field}): {val[:70]}...")

        # Check standalone PM / PMs (ignore clock times like "1–5 PM" or "3 PM")
        if re.search(r"(?<!\d\s)(?<!\d)\bPMs?\b", val):
            pm_hits.append(f"L{line_no}({field}): {val[:70]}...")

        # Check raw markdown *word* or `code`
        if re.search(r"\*[A-Za-z][A-Za-z0-9 -]{0,24}\*", val) or "`" in val:
            md_hits.append(f"L{line_no}({field}): {val[:70]}...")

        # Check hardcoded Option A/B/C/D
        if field in ("explanation", "prompt") and re.search(r"\bOption\s+[A-D]\b", val):
            errors.append(f"{path.name}:L{line_no} hardcoded Option letter in {field}: {val[:70]}...")

        # Check (1.x) / (2.x) / (3.x) answer-key tags in options
        if field == "label" and re.search(r"\([123]\.[1-4](?:\s*[&,]\s*[123]\.[1-4])*\)", val):
            errors.append(f"{path.name}:L{line_no} topic tag leak in option label: {val[:70]}...")

        # Check "Stops..." template in whatThisPrevents
        if field == "whatThisPrevents" and re.match(r"^\s*Stops\b", val):
            stops_count += 1

        # Check banned hallucinations / PDF offset regressions
        if "Christian Idiodi" in val:
            errors.append(f"{path.name}:L{line_no} hallucinated author 'Christian Idiodi'")
        if "validate an entire production release upfront" in val or "never a full product" in val:
            errors.append(f"{path.name}:L{line_no} fabricated Cagan quote detected")

        # Paragraph & sentence length checks on main prose fields
        if field == "body":
            for p_idx, para in enumerate(re.split(r"\n{2,}", val)):
                pw = word_count(para)
                if pw > max_para_words:
                    max_para_words = pw
                if pw > 110:
                    long_paras.append(f"L{line_no}#p{p_idx+1} ({pw}w)")
        if field in ("body", "lead", "problem", "decisionRule"):
            for sent in split_sentences(val):
                sw = word_count(sent)
                if sw > max_sent_words:
                    max_sent_words = sw
                if sw > 40:
                    long_sents.append(f"L{line_no}({field}:{sw}w): {sent[:55]}...")

    # Check Inspired +20 PDF page regressions in topic-1-1 and pillar1PracticalExamples
    if path.name in ("topic-1-1.ts", "pillar1PracticalExamples.ts"):
        if re.search(r"Ch\.\s*6,\s*pp?\.\s*3[5-9]|Ch\.\s*9,\s*pp?\.\s*5[3-9]|Ch\.\s*8,\s*pp?\.\s*4[89]|Ch\.\s*8,\s*pp?\.\s*5[01]", text):
            errors.append(f"{path.name}: Inspired +20 PDF page offset detected")

    # Em-dash density
    em_per_100 = (total_emdashes / max(1, total_words)) * 100.0
    if em_per_100 > 0.30:
        errors.append(
            f"{path.name}: em-dash density {em_per_100:.2f}/100w ({total_emdashes} in {total_words}w) > 0.30"
        )

    if buzz_hits:
        errors.append(f"{path.name}: {len(buzz_hits)} banned buzzword(s): {', '.join(buzz_hits[:4])}")
    if neg_hits:
        errors.append(f"{path.name}: {len(neg_hits)} negation-slop hit(s): {neg_hits[0]}")
    if pm_hits:
        errors.append(f"{path.name}: {len(pm_hits)} standalone 'PM' hit(s): {pm_hits[0]}")
    if md_hits:
        errors.append(f"{path.name}: {len(md_hits)} raw markdown (* or `) hit(s): {md_hits[0]}")
    if stops_count > 1:
        errors.append(f"{path.name}: {stops_count} whatThisPrevents start with 'Stops' (max 1)")
    if long_paras:
        errors.append(f"{path.name}: {len(long_paras)} concept paragraph(s) > 110w: {', '.join(long_paras[:4])}")
    if long_sents:
        errors.append(f"{path.name}: {len(long_sents)} sentence(s) > 40w: {long_sents[0]}")

    # Check passingPercentage == 80
    for m_pass in re.finditer(r"passingPercentage:\s*(\d+)", text):
        pct = int(m_pass.group(1))
        if pct != 80:
            errors.append(f"{path.name}: passingPercentage is {pct} (must be 80)")

    # Chapter visual parity for lesson files
    visuals_missing: list[str] = []
    if path.name.startswith("topic-"):
        clean = strip_comments(text)
        ch_splits = re.split(r"(?=id:\s*'ch-\d+')", clean)
        for chunk in ch_splits[1:]:
            m_ch = re.match(r"id:\s*'(ch-\d+)'", chunk)
            if not m_ch:
                continue
            ch_id = m_ch.group(1)
            vis_ids = re.findall(r"visualId:\s*'([^']+)'", chunk)
            if not vis_ids:
                visuals_missing.append(ch_id)
            else:
                for vid in vis_ids:
                    if vid not in registered_visuals:
                        errors.append(f"{path.name} {ch_id}: unregistered visualId '{vid}'")
        if visuals_missing:
            errors.append(f"{path.name}: chapter(s) missing interactive visual: {', '.join(visuals_missing)}")

    # Question checks (split capstones by pillar if index.ts)
    questions = parse_questions(text, path.name)
    groups: list[tuple[str, list[dict]]] = []
    if path.name == "index.ts":
        p1_qs = [q for q in questions if q["id"].startswith("cap-1-")]
        p2_qs = [q for q in questions if q["id"].startswith("cap-2-")]
        p3_qs = [q for q in questions if q["id"].startswith("cap-3-")]
        groups = [("Pillar 1 Capstone", p1_qs), ("Pillar 2 Capstone", p2_qs), ("Pillar 3 Capstone", p3_qs)]
    elif questions:
        groups = [(path.name, questions)]

    max_ratio = 0.0
    longest_correct_count = 0
    total_q = len(questions)

    for grp_name, qs in groups:
        quiz_qs = [q for q in qs if q["kind"] == "quiz"]
        qc_qs = [q for q in qs if q["kind"] == "quickCheck"]

        if len(quiz_qs) >= 6:
            key_counts = Counter(q["correct"] for q in quiz_qs)
            max_key, max_cnt = key_counts.most_common(1)[0]
            max_allowed = 0.34 if len(quiz_qs) == 6 else 0.38
            share = max_cnt / len(quiz_qs)
            if share > max_allowed:
                errors.append(
                    f"{grp_name}: quiz answer key skew '{max_key}'={max_cnt}/{len(quiz_qs)} ({share*100:.0f}%) {dict(key_counts)}"
                )
        if len(qc_qs) >= 3:
            qc_counts = Counter(q["correct"] for q in qc_qs)
            if qc_counts.most_common(1)[0][1] == len(qc_qs):
                errors.append(
                    f"{grp_name}: all {len(qc_qs)} QuickChecks keyed '{qc_counts.most_common(1)[0][0]}'"
                )

        grp_longest_right = 0
        grp_shortest_right = 0
        for q in qs:
            opts = q["options"]
            expected_opts = 3 if q["kind"] == "quickCheck" else 4
            if len(opts) != expected_opts:
                errors.append(f"{grp_name} {q['id']}: expected {expected_opts} options, found {len(opts)}")
                continue
            lens = [len(o.get("label", "")) for o in opts]
            ratio = max(lens) / max(1, min(lens))
            if ratio > max_ratio:
                max_ratio = ratio
            if ratio > 1.20:
                errors.append(
                    f"{grp_name} {q['id']} (L{q['line']}): option ratio {ratio:.2f}x > 1.20x {lens}"
                )
            # Check longest & shortest option is correct
            correct_opt = next((o for o in opts if o["id"] == q["correct"]), None)
            if correct_opt and len(correct_opt.get("label", "")) == max(lens):
                longest_correct_count += 1
                grp_longest_right += 1
            if correct_opt and len(correct_opt.get("label", "")) == min(lens):
                grp_shortest_right += 1

            # Check per-option explanation depth on quiz/capstone
            if q["kind"] == "quiz":
                for o in opts:
                    exp = o.get("explanation", "")
                    if len(exp) < 90:
                        warnings.append(
                            f"{grp_name} {q['id']}.{o['id']}: short explanation ({len(exp)} chars)"
                        )

        if len(qs) >= 6 and (grp_longest_right / len(qs)) > 0.50:
            errors.append(
                f"{grp_name}: longest option is correct on {grp_longest_right}/{len(qs)} questions (>50%)"
            )
        if len(qs) >= 6 and (grp_shortest_right / len(qs)) > 0.50:
            errors.append(
                f"{grp_name}: shortest option is correct on {grp_shortest_right}/{len(qs)} questions (>50%)"
            )

    # Check capstones have >= 2 contextBoxes each
    if path.name == "index.ts":
        clean = strip_comments(text)
        p1_part, _, rest = clean.partition("id: 'cap-2-1'")
        p2_part, _, p3_part = rest.partition("id: 'cap-3-1'")
        p1_ctx = len(re.findall(r"contextBox:\s*\{", p1_part))
        p2_ctx = len(re.findall(r"contextBox:\s*\{", p2_part))
        p3_ctx = len(re.findall(r"contextBox:\s*\{", p3_part))
        if p1_ctx < 2:
            errors.append(f"Pillar 1 Capstone: only {p1_ctx} contextBox artifact(s) (need >= 2)")
        if p2_ctx < 2:
            errors.append(f"Pillar 2 Capstone: only {p2_ctx} contextBox artifact(s) (need >= 2)")
        if p3_ctx < 2:
            errors.append(f"Pillar 3 Capstone: only {p3_ctx} contextBox artifact(s) (need >= 2)")

    summary = {
        "file": path.name,
        "words": total_words,
        "emdashes": total_emdashes,
        "em_per_100": round(em_per_100, 2),
        "buzz": len(buzz_hits),
        "neg": len(neg_hits),
        "pm": len(pm_hits),
        "md": len(md_hits),
        "max_para_w": max_para_words,
        "max_sent_w": max_sent_words,
        "questions": total_q,
        "max_opt_ratio": round(max_ratio, 2),
        "longest_right": longest_correct_count,
        "errors": len(errors),
        "warnings": len(warnings),
    }
    return summary, errors, warnings


def audit_visual_file(path: Path) -> tuple[dict, list[str]]:
    text = path.read_text(encoding="utf-8")
    errors: list[str] = []
    em_count = 0
    buzz_count = 0
    neg_count = 0
    pm_count = 0
    total_words = 0

    # Check string literals + JSX captions/text for visual copy regressions
    clean = strip_comments(text)
    for line_no, line in enumerate(clean.splitlines(), 1):
        stripped = line.strip()
        if not stripped or stripped.startswith("import "):
            continue
        if "bookShortTitle" in stripped or "id: 'lvl-pm'" in stripped:
            continue
        # Only inspect visible copy lines (captions, node details/titles, JSX text)
        if any(k in stripped for k in ("title:", "detail:", "sublabel:", "caption=", "label=", "metric:", "quote:", "riskTag:", "diagram:", "runway:")) or (
            not stripped.startswith("<") and not stripped.startswith("const ") and not stripped.startswith("export ") and not stripped.startswith("return") and "'" not in stripped and "=" not in stripped
        ):
            total_words += word_count(stripped)
            if "—" in stripped:
                em_count += stripped.count("—")
                errors.append(f"{path.name}:L{line_no} em-dash in visual copy: {stripped[:75]}...")
            for pat in BANNED_BUZZWORDS:
                if re.search(pat, stripped, re.IGNORECASE):
                    buzz_count += 1
                    errors.append(f"{path.name}:L{line_no} banned buzzword {pat}: {stripped[:70]}...")
            for pat in NEGATION_SLOP:
                if re.search(pat, stripped, re.IGNORECASE):
                    neg_count += 1
                    errors.append(f"{path.name}:L{line_no} negation slop: {stripped[:70]}...")
            if re.search(r"(?<!\d\s)(?<!\d)\bPMs?\b", stripped) and "History of PM" not in stripped:
                pm_count += 1
                errors.append(f"{path.name}:L{line_no} standalone PM shorthand: {stripped[:70]}...")
            for bad in ("2–3 Product Managers", "Kano Drift", "TLA Category", "2–3 yrs", "2–4 yrs"):
                if bad in stripped:
                    errors.append(f"{path.name}:L{line_no} banned legacy visual text '{bad}'")

    return {
        "file": path.name,
        "words": total_words,
        "emdashes": em_count,
        "buzz": buzz_count,
        "neg": neg_count,
        "pm": pm_count,
        "errors": len(errors),
    }, errors


def main() -> int:
    registered = load_registered_visuals()
    all_errors: list[str] = []
    all_warnings: list[str] = []

    print(
        f"{'File':<30} {'Words':>6} {'—':>4} {'—/100':>6} {'Buzz':>4} {'Neg':>3} {'PM':>3} {'MD':>3} {'MaxP':>5} {'MaxS':>5} {'Qs':>3} {'Ratio':>6} {'Err':>4}"
    )
    print("-" * 100)
    for p in LESSON_FILES + EXTRA_FILES:
        s, errs, warns = audit_file(p, registered)
        all_errors.extend(errs)
        all_warnings.extend(warns)
        print(
            f"{s['file']:<30} {s['words']:>6} {s['emdashes']:>4} {s['em_per_100']:>6.2f} "
            f"{s['buzz']:>4} {s['neg']:>3} {s['pm']:>3} {s['md']:>3} "
            f"{s['max_para_w']:>5} {s['max_sent_w']:>5} {s['questions']:>3} {s['max_opt_ratio']:>5.2f}x {s['errors']:>4}"
        )

    print("-" * 100)
    for vp in VISUAL_FILES:
        vs, verrs = audit_visual_file(vp)
        all_errors.extend(verrs)
        print(
            f"{vs['file']:<30} {vs['words']:>6} {vs['emdashes']:>4} {'0.00' if vs['emdashes'] == 0 else 'FAIL':>6} "
            f"{vs['buzz']:>4} {vs['neg']:>3} {vs['pm']:>3} {'-':>3} "
            f"{'-':>5} {'-':>5} {'-':>3} {'-':>6} {vs['errors']:>4}"
        )

    print("\n--- ERRORS ---")
    if not all_errors:
        print("NONE! ALL MAIN COURSE QUALITY GATES PASSED.")
    else:
        for e in all_errors:
            print(f"  [ERR] {e}")

    if all_warnings:
        print(f"\n--- WARNINGS ({len(all_warnings)}) ---")
        for w in all_warnings[:25]:
            print(f"  [WARN] {w}")
        if len(all_warnings) > 25:
            print(f"  ... and {len(all_warnings) - 25} more warnings")

    print(f"\nTOTAL: {len(all_errors)} errors, {len(all_warnings)} warnings.")
    return 1 if all_errors else 0


if __name__ == "__main__":
    sys.exit(main())
