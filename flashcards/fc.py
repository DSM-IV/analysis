"""증명 플래시카드 데이터 DSL.

카드 원고는 flashcards/src/<과목>/*.py 에 이 모듈의 생성자로 쓴다.
모든 텍스트 인자는 raw 문자열(r"..." 또는 r\"\"\"...\"\"\")로 쓴다 — LaTeX 백슬래시를 그대로 두기 위해.
텍스트는 HTML 조각이다: 인라인 수식 $...$, 디스플레이 수식 $$...$$, 허용 태그 b·strong·em·i·br·sub·sup·span·u.
수식 안에서도 '<' 는 쓰지 않는다 — \\lt 를 쓴다 ('>' 는 괜찮다) (innerHTML 파싱 사고 방지).

    from fc import Card, S, H, P, B, Tools, Row

    CARDS = [
      Card("2.4", badge="THM 2.4", title=r"하리만적분은 상리만적분을 넘지 않는다",
           unit="04", ids=["c2-4"],
           key=r"상적분에 $\\varepsilon$만큼 가까운 상합 하나 ...",
           body=[
             S(r"$U(P_0,f) \\lt \\overline{\\int_a^b} f\\,dx + \\varepsilon$인 $P_0$가 있다",
               why=r"inf의 $\\varepsilon$-특징, 주의 1.49",
               note=r"상적분은 모든 상합의 하한(inf)이므로 ..."),
             H(r"경우 1: 점 $x^*$ 하나 추가"),
             ...
           ],
           boxes=[B("따름정리 2.5", r"임의의 분할 $P$에 대해 ...")]),
    ]
"""

KINDS = {"thm", "ex", "exam"}


class S:
    """증명 단계 하나. claim = 굵게 보이는 단계 제목(주장), why = (근거), note = 아래 줄 설명.

    why 에는 인용 번호('정리 4.8', '2.24', '식 (2.1)')를 쓰지 않고, 그 단계가 쓰는 명제를 한 문장으로 쓴다:
    "외연공리에 의해", "집합의 합집합은 집합이므로", "①–③을 이어 붙이면".
    """
    def __init__(self, claim, why=None, note=None):
        self.claim, self.why, self.note = claim, why, note

    def to_json(self):
        d = {"t": "s", "claim": self.claim}
        if self.why:
            d["why"] = self.why
        if self.note:
            d["note"] = self.note
        return d


class H:
    """소제목 (경우 1, (⇒) 방향, (1) 등). 다음 단계와 함께 펼쳐진다."""
    def __init__(self, text):
        self.text = text

    def to_json(self):
        return {"t": "h", "text": self.text}


class P:
    """단계 번호 없는 서술 한 단락 (예: '정리 4.8에 의해 세 가지를 보이면 충분하다'). 다음 단계와 함께 펼쳐진다."""
    def __init__(self, text):
        self.text = text

    def to_json(self):
        return {"t": "p", "text": self.text}


class B:
    """주황 상자 (따름정리 · 쓰이는 곳 · 주의 · 시험 포인트 · 더 짧은 길 ...)."""
    def __init__(self, label, text):
        self.label, self.text = label, text

    def to_json(self):
        return {"t": "b", "label": self.label, "text": self.text}


class Card:
    def __init__(self, num, badge, title, unit, ids, body, key=None, label="증명",
                 statement=None, answer=None, boxes=None, kind=None):
        self.num = num            # "2.4", "2.16·2.17"
        self.badge = badge        # "THM 2.4", "COR / EX 2.16 · 2.17"
        self.title = title
        self.unit = unit          # "04" (사이트 단원 파일 chNN)
        self.ids = list(ids)      # 사이트 카드 id. 첫 번째가 '노트에서 보기' 링크
        self.body = list(body)    # S / H / P / B 의 나열
        self.key = key            # 핵심 (초록 상자)
        self.label = label        # "증명" / "풀이" / ...
        self.statement = statement  # None 이면 build.py 가 사이트 ko 진술을 ids 에서 가져온다
        self.answer = answer      # 증명/반증형 연습문제의 결론 한 줄 (예: "적분불가능")
        self.boxes = list(boxes or [])
        self.kind = kind or self._guess_kind()

    def _guess_kind(self):
        b = self.badge.upper()
        if b.startswith("EXAM"):
            return "exam"
        if b.startswith("EX"):
            return "ex"
        return "thm"


class Row:
    def __init__(self, name, content, where=None):
        self.name, self.content, self.where = name, content, where

    def to_json(self):
        d = {"name": self.name, "content": self.content}
        if self.where:
            d["where"] = self.where
        return d


class Tools:
    """'자주 쓰는 도구' 한 묶음 (표 하나). note 는 표 아래 한 단락."""
    def __init__(self, title, rows, note=None, head=None):
        self.title, self.rows, self.note = title, list(rows), note
        self.head = head  # 열 제목 3개 (기본: 이름 / 내용 / 쓰는 곳)

    def to_json(self):
        d = {"title": self.title, "rows": [r.to_json() for r in self.rows]}
        if self.note:
            d["note"] = self.note
        if self.head:
            d["head"] = self.head
        return d
