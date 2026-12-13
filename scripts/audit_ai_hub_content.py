"""
AI Knowledge Hub content quality gate (9.0+ publish-ready standard, Wave 3).

Extends scripts/audit_ai_hub.py with editorial, psychometric, diagram and parser checks
for all 30 courses in src/data/aiTracks/track1..5.ts.

Usage:  python scripts/audit_ai_hub_content.py
"""
from __future__ import annotations

import re
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from audit_quiz_arena import extract_string_literals, strip_comments  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
TRACK_FILES = [ROOT / "src" / "data" / "aiTracks" / f"track{i}.ts" for i in range(1, 6)]
CATALOG = ROOT / "src" / "data" / "aiHubCatalog.ts"

BANNED = [
    r"\bcrisp\b", r"\bsurgical(ly)?\b", r"\bseamless(ly)?\b", r"\bfrictionless\b", r"\bgoldmine\b",
    r"\bironclad\b", r"\bbattle-tested\b", r"\bturnkey\b", r"\bparadigm shift\b", r"\bleverag(e|ed|ing)\b",
    r"\bcleanly\b", r"\bdecisively\b", r"\bflawlessly\b", r"\bcrucially\b", r"\bnon-negotiable\b",
    r"\bshadow ai sprawl\b", r"\brock-solid\b", r"\bgame-chang(er|ing)\b", r"\bsupercharg(e|ed|ing)\b",
    r"\bunlock(s|ed|ing)? the power\b", r"\bin today.s (fast-paced|rapidly)\b", r"\bdelve\b", r"\btapestry\b",
]
NEGATION_SLOP = [
    r"\bnot\s+[^.?!\n]{2,70}\u2014\s*(?:it is|it's|they are|rather|instead|but)\b",
    r"\bno longer\s+[^.?!\n]{2,70}\u2014",
    r"\u2014\s*never\s+\w+",
    r"\bnot (?:mutually exclusive )?(?:rivals|competitors|adversaries)\b",
    r"\blets? (?:product )?(?:builders|managers|teams) ",
]
POSTER_LEAKS = [r"\bPanel\s+\d+", r"\byellow (sandbox|boundary)\b", r"\bdiamond (decision )?gates?\b", r"\bEdit feedback arrow\b", r"\bContext Delusion\b"]
HYPE_OPENERS = re.compile(r"^(?:Product (?:Managers|Builders)(?: and Product Builders)?)\b")


def words(text: str) -> int:
    return len(re.findall(r"[A-Za-z0-9]+(?:['\u2019-][A-Za-z0-9]+)*", text))


def split_sentences(text: str) -> list[str]:
    t = re.sub(r"\b(Ch|pp|p|vs|e\.g|i\.e|etc|Fig|No|Inc|Dr)\.", r"\1<D>", text)
    t = re.sub(r"(\d)\.(\d)", r"\1<D>\2", t)
    return [s.replace("<D>", ".").strip() for s in re.split(r"(?<=[.!?])\s+|\n+", t) if s.strip()]


def shingles(text: str, n: int = 5) -> set[tuple[str, ...]]:
    toks = re.findall(r"[a-z0-9]+", text.lower())
    return {tuple(toks[i : i + n]) for i in range(max(0, len(toks) - n + 1))}


def literals_in(chunk: str) -> list[tuple[int, str, str]]:
    return extract_string_literals(chunk)


def parse_bullet_kind(raw: str) -> str:
    colon = raw.find(":")
    arrow = raw.find("\u2192")
    colon_leads = 1 < colon <= 68 and (arrow == -1 or colon < arrow)
    if not colon_leads and len(re.split(r"\s*\u2192\s*", raw)) >= 3:
        return "chain"
    return "term" if colon_leads else "plain"


def catalog_minutes() -> dict[int, int]:
    txt = CATALOG.read_text(encoding="utf-8")
    out: dict[int, int] = {}
    for m in re.finditer(r"number:\s*(\d+),[\s\S]*?estimatedMinutes:\s*(\d+)", txt):
        out[int(m.group(1))] = int(m.group(2))
    return out


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []
    mins = catalog_minutes()
    rows: list[str] = []
    all_keys: list[str] = []
    openers: list[str] = []
    per_track_keys: dict[str, list[str]] = {}
    longest_right = shortest_right = total_q = 0
    total_em = total_words = 0

    for tf in TRACK_FILES:
        text = strip_comments(tf.read_text(encoding="utf-8"))
        chunks = re.split(r"(?=\.\.\.AI_COURSE_MAP\[\d+\])", text)[1:]
        track_keys: list[str] = []
        for ch in chunks:
            num = int(re.match(r"\.\.\.AI_COURSE_MAP\[(\d+)\]", ch).group(1))
            tag = f"C{num:02d}"
            i_diag = ch.find("diagram:")
            i_sec = ch.find("sections:")
            i_take = ch.find("productDecisionTakeaway:")
            i_quiz = ch.find("quiz:")
            why_part, diag_part = ch[:i_diag], ch[i_diag:i_sec]
            sec_part, take_part, quiz_part = ch[i_sec:i_take], ch[i_take:i_quiz], ch[i_quiz:]

            prose_chunks = [why_part, diag_part, sec_part, take_part]
            body_text = " ".join(v for _, f, v in literals_in(sec_part) if f in ("body", "text") or f == "")
            diag_text = " ".join(v for _, f, v in literals_in(diag_part) if f in ("detail", "caption", "centerDetail"))
            why = " ".join(v for _, f, v in literals_in(why_part) if f == "productBuilderWhy")
            openers.append(" ".join(why.split()[:3]))

            course_words = course_em = 0
            for part in prose_chunks:
                for line_no, field, val in literals_in(part):
                    if field in ("id", "kind", "tone", "badge", "label") and part is not why_part:
                        pass
                    if field in ("id", "kind", "tone"):
                        continue
                    wc = words(val)
                    course_words += wc
                    course_em += val.count("\u2014")
                    for pat in BANNED:
                        if re.search(pat, val, re.I):
                            errors.append(f"{tag}: banned buzzword {pat} in {field}: {val[:60]}")
                    for pat in NEGATION_SLOP:
                        if re.search(pat, val, re.I):
                            errors.append(f"{tag}: negation/template slop {pat} in {field}: {val[:60]}")
                    for pat in POSTER_LEAKS:
                        if re.search(pat, val, re.I):
                            errors.append(f"{tag}: poster leak {pat} in {field}: {val[:60]}")
                    if re.search(r"(?<!\d\s)(?<!\d)\bPMs?\b", val):
                        errors.append(f"{tag}: standalone PM shorthand in {field}")
                    if "`" in val or re.search(r"\*[A-Za-z][^*]{0,24}\*", val):
                        errors.append(f"{tag}: raw markdown in {field}: {val[:50]}")
                    if field in ("body", "text", "detail", "rule", "watchOut", "productBuilderWhy") or field == "":
                        for s in split_sentences(val):
                            if words(s) > 40:
                                errors.append(f"{tag}: sentence {words(s)}w > 40 in {field}: {s[:60]}")
            total_em += course_em
            total_words += course_words
            if course_words and course_em / course_words * 100 > 0.30:
                errors.append(f"{tag}: em-dash density {course_em / course_words * 100:.2f}/100w > 0.30")

            # Bullets parse
            for m in re.finditer(r"bullets:\s*\[([\s\S]*?)\],\s*(?:callout|\}|id:|heading:)", sec_part):
                for _, _, b in literals_in(m.group(1)):
                    if parse_bullet_kind(b) == "plain":
                        errors.append(f"{tag}: bullet renders as 'Takeaway N' (needs 'Term: ...' within 68 chars or a 3-step chain): {b[:60]}")
                    if b.count("\u2192") >= 2 and parse_bullet_kind(b) != "chain" and b.find(":") > 68:
                        errors.append(f"{tag}: bullet with arrows misparsed: {b[:60]}")

            # Worked example requirement
            if not re.search(r"heading:\s*['\"]Worked Example", sec_part):
                errors.append(f"{tag}: missing a section whose heading starts with 'Worked Example'")

            # Diagram overlap + length
            dw, bw = words(diag_text), words(body_text)
            if bw and dw > bw:
                errors.append(f"{tag}: diagram text ({dw}w) longer than body ({bw}w)")
            ds, bs = shingles(diag_text), shingles(body_text)
            overlap = len(ds & bs) / max(1, len(ds))
            if overlap > 0.25:
                errors.append(f"{tag}: diagram/body 5-gram overlap {overlap*100:.0f}% > 25%")

            # Read time honesty
            computed = max(3, round((bw + dw + words(why)) / 180))
            est = mins.get(num, 0)
            if abs(est - computed) > 2:
                errors.append(f"{tag}: estimatedMinutes {est} vs computed {computed} from {bw + dw}w")

            # Quiz checks
            qs = re.split(r"id:\s*'ai-c\d+-q\d+'", quiz_part)[1:]
            if len(qs) != 5:
                errors.append(f"{tag}: expected 5 quiz questions, found {len(qs)}")
            course_keys: list[str] = []
            for qi, blk in enumerate(qs, 1):
                try:
                    opt_section = blk.split("options:")[1].split("correctOptionId:")[0]
                    correct = re.search(r"correctOptionId:\s*'([a-d])'", blk).group(1)
                except Exception:
                    errors.append(f"{tag} Q{qi}: unparseable")
                    continue
                labels = [v for _, f, v in literals_in(opt_section) if f == "label"]
                expl = [v for _, f, v in literals_in(opt_section) if f == "explanation"]
                ids = [v for _, f, v in literals_in(opt_section) if f == "id"]
                if len(labels) != 4:
                    errors.append(f"{tag} Q{qi}: expected 4 options")
                    continue
                lens = [len(x) for x in labels]
                ratio = max(lens) / max(1, min(lens))
                if ratio > 1.20:
                    errors.append(f"{tag} Q{qi}: option ratio {ratio:.2f}x > 1.20x {lens}")
                ci = ids.index(correct) if correct in ids else -1
                if ci >= 0 and lens[ci] == max(lens):
                    longest_right += 1
                if ci >= 0 and lens[ci] == min(lens):
                    shortest_right += 1
                for e in expl:
                    if len(e) < 90:
                        warnings.append(f"{tag} Q{qi}: short explanation ({len(e)} chars)")
                    if "\u2014" in e:
                        errors.append(f"{tag} Q{qi}: em-dash in explanation")
                for lab in labels:
                    if "\u2014" in lab:
                        errors.append(f"{tag} Q{qi}: em-dash in option")
                    for pat in BANNED:
                        if re.search(pat, lab, re.I):
                            errors.append(f"{tag} Q{qi}: buzzword in option")
                course_keys.append(correct)
                total_q += 1
            seq = "".join(course_keys)
            if seq in ("abcda", "bcdab", "cdabc", "dabcd", "abcd", "aaaaa", "bbbbb", "ccccc", "ddddd"):
                errors.append(f"{tag}: cyclic/flat answer key '{seq}'")
            if len(set(course_keys)) < 3:
                errors.append(f"{tag}: answer key uses only {len(set(course_keys))} distinct letters '{seq}'")
            track_keys += course_keys
            all_keys += course_keys
            rows.append(f"{tag} {course_words:>5}w  em={course_em:<2} read~{est}m (calc {computed}m) key={seq} overlap={overlap*100:.0f}%")
        per_track_keys[tf.name] = track_keys
        if track_keys:
            c = Counter(track_keys)
            k, n = c.most_common(1)[0]
            if n / len(track_keys) > 0.34:
                errors.append(f"{tf.name}: answer key skew '{k}'={n}/{len(track_keys)} {dict(c)}")

    # Cross-course checks
    firsts = Counter(openers)
    for o, n in firsts.items():
        if n > 2:
            errors.append(f"productBuilderWhy opener '{o}' repeated {n} times (max 2)")
    hype = sum(1 for o in openers if o.startswith("Product Managers") or o.startswith("Product Builders"))
    if hype > 8:
        errors.append(f"{hype}/30 productBuilderWhy openers start with 'Product Managers/Builders' (max 8)")
    if total_q and longest_right / total_q > 0.40:
        errors.append(f"longest option correct on {longest_right}/{total_q} (>40%)")
    if total_q and shortest_right / total_q > 0.40:
        errors.append(f"shortest option correct on {shortest_right}/{total_q} (>40%)")

    kc = Counter(all_keys)
    print("\n".join(rows))
    print(f"\nAI Hub Content Audit: {total_q} questions | keys {dict(kc)} | longest-right {longest_right} | shortest-right {shortest_right}")
    print(f"Total em-dashes in course prose: {total_em} over {total_words} words ({(total_em/max(1,total_words))*100:.2f}/100w)")
    if errors:
        print(f"\n--- ERRORS ({len(errors)}) ---")
        for e in errors[:120]:
            print(f"  [ERR] {e}")
        if len(errors) > 120:
            print(f"  ... and {len(errors) - 120} more")
    else:
        print("\nALL AI HUB CONTENT QUALITY GATES PASSED (0 errors).")
    if warnings:
        print(f"\n--- WARNINGS ({len(warnings)}) ---")
        for w in warnings[:10]:
            print(f"  [WARN] {w}")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
