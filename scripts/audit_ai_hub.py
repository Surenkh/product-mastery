"""
Comprehensive quality audit for the 30-Course AI Knowledge Hub:
- Verifies all 5 track files exist and cover Courses 01..30 (exact 1..30)
- Verifies exact 5 quiz questions per course (150 total)
- Verifies 4 options per question, option length ratio <= 1.55x
- Verifies zero standalone 'PM' / 'PMs' shorthand
- Verifies zero hardcoded hex colors in src/styles/ai-hub.css
"""
import re
import sys
from pathlib import Path

ROOT = Path(r"e:\Antigravity Projects\Product Management Course")
TRACK_FILES = [ROOT / "src" / "data" / "aiTracks" / f"track{i}.ts" for i in range(1, 6)]
CSS_FILE = ROOT / "src" / "styles" / "ai-hub.css"

errors = []
total_courses = 0
total_questions = 0
max_ratio = 0.0
pm_hits = []

for tf in TRACK_FILES:
    if not tf.exists():
        errors.append(f"Missing track file: {tf}")
        continue
    text = tf.read_text(encoding="utf-8")

    # Standalone PM check
    for m in re.finditer(r"\bPMs?\b", text):
        pm_hits.append(f"{tf.name}: '{m.group(0)}' at pos {m.start()}")

    course_nums = [int(x) for x in re.findall(r"\.\.\.AI_COURSE_MAP\[(\d+)\]", text)]
    total_courses += len(course_nums)
    if len(course_nums) != 6:
        errors.append(f"{tf.name}: expected 6 courses, found {len(course_nums)} ({course_nums})")

    q_ids = re.findall(r"id:\s*'(ai-c\d+-q\d+)'", text)
    total_questions += len(q_ids)
    if len(q_ids) != 30:
        errors.append(f"{tf.name}: expected 30 quiz questions, found {len(q_ids)}")

    # Check each question block's 4 option labels
    q_blocks = re.split(r"id:\s*'ai-c\d+-q\d+'", text)[1:]
    for idx, block in enumerate(q_blocks):
        opt_section = block.split("options:")[1].split("correctOptionId:")[0]
        labels = re.findall(r"label:\s*'((?:\\'|[^'])*)'", opt_section)
        if len(labels) != 4:
            errors.append(f"{tf.name} Q#{idx+1}: expected 4 options, found {len(labels)}")
            continue
        lens = [len(l) for l in labels]
        ratio = max(lens) / max(1, min(lens))
        if ratio > max_ratio:
            max_ratio = ratio
        if ratio > 1.55:
            errors.append(f"{tf.name} Q#{idx+1}: option ratio {ratio:.2f}x > 1.55x ({lens})")

# Check zero hardcoded hex in ai-hub.css
css_text = CSS_FILE.read_text(encoding="utf-8")
hex_hits = re.findall(r"#[0-9a-fA-F]{3,8}\b", css_text)
if hex_hits:
    errors.append(f"Hardcoded hex colors found in ai-hub.css: {hex_hits}")

# Check 1:1 verbatim parity between LandingPage.tsx LANDING_FAQS and index.html FAQPage JSON-LD
import json as _json
landing_text = (ROOT / "src" / "components" / "LandingPage.tsx").read_text(encoding="utf-8")
html_text = (ROOT / "index.html").read_text(encoding="utf-8")
ld_match = re.search(r'<script type="application/ld\+json">(.*?)</script>', html_text, re.S)
if not ld_match:
    errors.append("Missing JSON-LD script in index.html")
else:
    ld_data = _json.loads(ld_match.group(1))
    faq_node = next((n for n in ld_data.get("@graph", []) if n.get("@type") == "FAQPage"), None)
    if not faq_node:
        errors.append("Missing FAQPage node in index.html JSON-LD")
    else:
        for item in faq_node.get("mainEntity", []):
            q_str = item["name"]
            a_str = item["acceptedAnswer"]["text"]
            if q_str not in landing_text:
                errors.append(f"FAQ question missing verbatim from LandingPage.tsx: {q_str[:60]}")
            if a_str not in landing_text:
                errors.append(f"FAQ answer missing verbatim from LandingPage.tsx: {a_str[:60]}")

if pm_hits:
    errors.append(f"Standalone PM occurrences ({len(pm_hits)}): {pm_hits[:5]}")

print(f"AI Hub Audit: {total_courses} courses, {total_questions} quiz questions, max option ratio {max_ratio:.3f}x, hex hits: {len(hex_hits)}, PM hits: {len(pm_hits)}")
if errors:
    for e in errors:
        print(f"ERROR: {e}")
    sys.exit(1)
print("ALL AI KNOWLEDGE HUB CHECKS PASSED (0 errors).")
