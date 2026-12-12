#!/usr/bin/env python3
"""증명 플래시카드 데이터 빌드·검사.

    python3 flashcards/build.py analysis2            # 검사 후 analysis2/flashcards-data.js 생성
    python3 flashcards/build.py settheory --check     # 검사만 (파일 안 씀)
    python3 flashcards/build.py settheory --check flashcards/src/settheory/g2.py   # 원고 파일 하나만 검사

원고: flashcards/src/<과목>/*.py — 각 파일은 CARDS (Card 목록)를, 필요하면 TOOLS (Tools 목록)를 정의한다.
파일 이름이 gap 으로 시작하면 PDF 「기말 증명 해설」에 없던 항목을 새로 쓴 해설이라 화면에 "추가 해설" 표시가 붙는다.
진술(statement)을 원고에 쓰지 않으면 사이트 단원 파일(<과목>/chNN.html)의 해당 카드 한국어 진술을 그대로 가져온다.
"""
import importlib.util
import json
import os
import re
import sys

sys.dont_write_bytecode = True
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fc  # noqa: E402

SUBJECTS = {
    "analysis2": {"title": "해석학2", "scope": "기말범위 · 단원 04–07 (2.4–3.9)"},
    "settheory": {"title": "집합론", "scope": "기말범위 · 3.66–4.77"},
}

# 근거(why)에는 '정리 4.8', '2.24', '식 (2.1)' 같은 인용 번호를 쓰지 않는다 — 그 단계가 쓰는 명제를 한 문장으로.
WHY_NUM = re.compile(r"\d+\.\d+|\(\d+\)|(정의|정리|보조정리|따름정리|주의|공리|연습문제|예제|표기법|식)\s*\d")
ALLOWED_TAG = re.compile(r"</?(?:b|strong|em|i|br|sub|sup|span|u|table|thead|tbody|tr|td|th)(?:\s[^<>]*)?/?>", re.I)


# ── 사이트 HTML에서 카드 진술 꺼내기 ─────────────────────────────────────────
def balanced_div(html, start):
    """html[start:] 가 '<div' 로 시작할 때, 짝이 맞는 '</div>' 끝 위치를 돌려준다."""
    depth, i = 0, start
    tok = re.compile(r"<div\b|</div>")
    for m in tok.finditer(html, start):
        depth += 1 if m.group(0) == "<div" else -1
        if depth == 0:
            return m.end()
    raise ValueError("unbalanced div")


_page_cache = {}


def page(subject, unit):
    key = (subject, unit)
    if key not in _page_cache:
        path = os.path.join(ROOT, subject, f"ch{unit}.html")
        with open(path, encoding="utf-8") as f:
            _page_cache[key] = f.read()
    return _page_cache[key]


def find_card(subject, cid):
    """(unit, 위치, 카드 html) — 모든 단원 파일에서 id 를 찾는다."""
    d = os.path.join(ROOT, subject)
    for name in sorted(os.listdir(d)):
        m = re.fullmatch(r"ch(\d\d)\.html", name)
        if not m:
            continue
        html = page(subject, m.group(1))
        mm = re.search(r'<div class="card [^"]*" id="' + re.escape(cid) + r'"', html)
        if not mm:
            continue
        s = mm.start()
        e = balanced_div(html, s)
        return m.group(1), s, html[s:e]
    return None


def ko_statement(card_html):
    k = card_html.find('class="ko-panel"')
    f = card_html.find('<div class="formal">', k)
    if k < 0 or f < 0:
        return None
    e = balanced_div(card_html, f)
    inner = card_html[f + len('<div class="formal">'):e - len("</div>")]
    return inner.strip()


def site_badge(card_html):
    m = re.search(r'class="[a-z]+-num">([^<]*)<', card_html)
    return m.group(1).strip() if m else None


# ── 텍스트 검사 ──────────────────────────────────────────────────────────────
def math_segments(text):
    """$$..$$, $..$ 구간을 돌려준다. 짝이 안 맞으면 ValueError."""
    segs, i, n = [], 0, len(text)
    while i < n:
        if text[i] == "\\" and i + 1 < n:
            i += 2
            continue
        if text[i] == "$":
            dbl = text.startswith("$$", i)
            close = "$$" if dbl else "$"
            j = i + len(close)
            while j < n:
                if text[j] == "\\":
                    j += 2
                    continue
                if text.startswith(close, j):
                    break
                j += 1
            if j >= n:
                raise ValueError(f"닫히지 않은 {close} : …{text[i:i + 40]}")
            segs.append(text[i + len(close):j])
            i = j + len(close)
            continue
        i += 1
    return segs


def check_text(text, where, errs):
    if text is None:
        return
    if not isinstance(text, str):
        errs.append(f"{where}: 문자열이 아님 ({type(text).__name__})")
        return
    if "**" in text:
        errs.append(f"{where}: 마크다운 ** 금지 — <b>…</b> 사용")
    if "\\(" in text or "\\[" in text:
        errs.append(f"{where}: \\( \\) / \\[ \\] 대신 $…$ / $$…$$ 사용")
    if "[번역 예정]" in text:
        errs.append(f"{where}: [번역 예정] 남음")
    try:
        segs = math_segments(text)
    except ValueError as e:
        errs.append(f"{where}: {e}")
        return
    for m in segs:
        if "<" in m:
            errs.append(f"{where}: 수식 안 '<' 금지 — \\lt 사용: ${m[:50]}$")
        depth = 0
        for k, ch in enumerate(m):
            if ch in "{}" and (k == 0 or m[k - 1] != "\\"):
                depth += 1 if ch == "{" else -1
                if depth < 0:
                    break
        if depth != 0:
            errs.append(f"{where}: 수식 중괄호 짝 안 맞음: ${m[:60]}$")
        if len(re.findall(r"\\left\b", m)) != len(re.findall(r"\\right\b", m)):
            errs.append(f"{where}: \\left / \\right 짝이 한 수식 안에서 안 맞음 (한국어는 \\text{{…}}로 안에 넣기): ${m[:60]}$")
    plain = re.sub(r"\$\$.*?\$\$|\$.*?\$", "", text, flags=re.S)
    plain = ALLOWED_TAG.sub("", plain)
    if "<" in plain:
        bad = re.search(r".{0,20}<.{0,20}", plain)
        errs.append(f"{where}: 허용되지 않은 태그나 꺾쇠: {bad.group(0) if bad else ''}")


# ── 원고 읽기 ───────────────────────────────────────────────────────────────
def load_sources(subject, only=None):
    d = os.path.join(ROOT, "flashcards", "src", subject)
    files = only or [os.path.join(d, f) for f in sorted(os.listdir(d)) if f.endswith(".py") and not f.startswith("_")]
    cards, tools = [], []
    for path in files:
        name = "fcsrc_" + re.sub(r"\W", "_", os.path.relpath(path, ROOT))
        spec = importlib.util.spec_from_file_location(name, path)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        for c in getattr(mod, "CARDS", []):
            c._src = os.path.relpath(path, ROOT)
            cards.append(c)
        tools.extend(getattr(mod, "TOOLS", []))
    return cards, tools


def build(subject, check_only=False, only=None):
    cards, tools = load_sources(subject, only)
    errs, out = [], []
    seen = {}
    for c in cards:
        w = f"[{c._src}] {c.badge}"
        if not isinstance(c, fc.Card):
            errs.append(f"{w}: Card 가 아님")
            continue
        for fld in ("num", "badge", "title", "unit"):
            if not getattr(c, fld):
                errs.append(f"{w}: {fld} 비어 있음")
        if c.kind not in fc.KINDS:
            errs.append(f"{w}: kind={c.kind}")
        if not re.fullmatch(r"\d\d", c.unit or ""):
            errs.append(f"{w}: unit 은 '04' 같은 두 자리")
        if c.num in seen:
            errs.append(f"{w}: num {c.num} 중복 ({seen[c.num]})")
        seen[c.num] = c._src
        if not c.ids:
            errs.append(f"{w}: ids 비어 있음")
        stmt_parts, order = [], None
        for cid in c.ids:
            found = find_card(subject, cid)
            if not found:
                errs.append(f"{w}: 사이트에 id {cid} 없음")
                continue
            unit, pos, html = found
            if order is None:
                order = (unit, pos)
                if unit != c.unit:
                    errs.append(f"{w}: unit {c.unit} 인데 {cid} 는 ch{unit}.html 에 있음")
            st = ko_statement(html)
            if st is None:
                errs.append(f"{w}: {cid} 한국어 진술을 못 찾음")
                continue
            stmt_parts.append((site_badge(html), st))
        if c.statement is None:
            if len(stmt_parts) == 1:
                statement = stmt_parts[0][1]
            else:
                statement = "".join(
                    f'<div class="fc-sub"><span class="fc-sub-tag">{b}</span>{s}</div>' for b, s in stmt_parts)
        else:
            statement = c.statement
            check_text(statement, f"{w} statement", errs)
        check_text(c.title, f"{w} title", errs)
        check_text(c.key, f"{w} key", errs)
        check_text(c.answer, f"{w} answer", errs)
        body = []
        n_steps = 0
        for k, item in enumerate(c.body):
            if not isinstance(item, (fc.S, fc.H, fc.P, fc.B)):
                errs.append(f"{w} body[{k}]: S/H/P/B 가 아님 ({type(item).__name__})")
                continue
            j = item.to_json()
            for fld, v in j.items():
                if fld != "t":
                    check_text(v, f"{w} body[{k}].{fld}", errs)
            if j.get("why") and WHY_NUM.search(re.sub(r"\$[^$]*\$", "", j["why"])):
                errs.append(f"{w} body[{k}].why: 근거에 번호 금지 — 쓰는 명제를 한 문장으로: {j['why'][:50]}")
            if j["t"] == "s":
                n_steps += 1
            body.append(j)
        if n_steps == 0:
            errs.append(f"{w}: 단계(S)가 하나도 없음")
        boxes = []
        for k, b in enumerate(c.boxes):
            if not isinstance(b, fc.B):
                errs.append(f"{w} boxes[{k}]: B 가 아님")
                continue
            j = b.to_json()
            check_text(j["text"], f"{w} boxes[{k}]", errs)
            check_text(j["label"], f"{w} boxes[{k}].label", errs)
            boxes.append(j)
        rec = {"num": c.num, "badge": c.badge, "kind": c.kind, "title": c.title, "unit": c.unit,
               "href": f"ch{c.unit}.html#{c.ids[0]}" if c.ids else None,
               "statement": statement, "label": c.label, "body": body}
        if os.path.basename(c._src).startswith("gap"):
            rec["added"] = True   # gap*.py = 「기말 증명 해설」 PDF에 없던 항목을 새로 쓴 해설
        if c.key:
            rec["key"] = c.key
        if c.answer:
            rec["answer"] = c.answer
        if boxes:
            rec["boxes"] = boxes
        rec["_order"] = order or ("99", 0)
        out.append(rec)
    tool_json = []
    for t in tools:
        j = t.to_json()
        check_text(j["title"], f"tools {t.title}", errs)
        check_text(j.get("note"), f"tools {t.title} note", errs)
        for r in j["rows"]:
            for v in r.values():
                check_text(v, f"tools {t.title} row {r['name'][:20]}", errs)
        tool_json.append(j)

    out.sort(key=lambda r: r["_order"])
    for r in out:
        del r["_order"]
    steps = sum(1 for r in out for b in r["body"] if b["t"] == "s")
    print(f"{subject}: 카드 {len(out)} · 단계 {steps} · 도구 표 {len(tool_json)} · 오류 {len(errs)}")
    for e in errs:
        print("  ✗", e)
    if errs or check_only:
        return not errs
    meta = SUBJECTS[subject]
    data = {"subject": subject, "title": meta["title"], "scope": meta["scope"],
            "cards": out, "tools": tool_json}
    js = ("/* 자동 생성 — flashcards/build.py. 직접 고치지 말고 flashcards/src/ 원고를 고친 뒤 다시 빌드할 것. */\n"
          "window.FLASH_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    dest = os.path.join(ROOT, subject, "flashcards-data.js")
    with open(dest, "w", encoding="utf-8") as f:
        f.write(js)
    print(f"  → {os.path.relpath(dest, ROOT)} ({len(js):,} bytes)")
    return True


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args or args[0] not in SUBJECTS:
        sys.exit(__doc__)
    subj = args[0]
    check = "--check" in args
    only = [os.path.abspath(a) for a in args[1:] if a != "--check"] or None
    sys.exit(0 if build(subj, check, only) else 1)
