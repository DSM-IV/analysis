/* 자동 생성 — flashcards/build.py. 직접 고치지 말고 flashcards/src/ 원고를 고친 뒤 다시 빌드할 것. */
window.FLASH_DATA = {
 "subject": "settheory",
 "title": "집합론",
 "scope": "기말범위 · 3.66–4.77",
 "cards": [
  {
   "num": "3.71",
   "badge": "THM 3.71",
   "kind": "thm",
   "title": "모임과 비교한 합집합과 교집합",
   "unit": "05",
   "href": "ch05.html#c3-71",
   "statement": "<p>$\\{A_i\\}_{i \\in I}$를 모임의 첨수족이라 하고 $B$를 모임이라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>모든 $i \\in I$에 대해 $A_i \\subset B$이면,\n            <div class=\"math-display\">$$\\bigcup_{i \\in I} A_i \\subset B$$</div>\n          </li>\n          <li>모든 $i \\in I$에 대해 $B \\subset A_i$이면,\n            <div class=\"math-display\">$$B \\subset \\bigcap_{i \\in I} A_i.$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) $A_i \\subset B$ ($\\forall i \\in I$) $\\Rightarrow \\bigcup_{i \\in I} A_i \\subset B$"
    },
    {
     "t": "p",
     "text": "모든 $i \\in I$에 대해 $A_i \\subset B$라 하고, $x \\in \\bigcup_{i \\in I} A_i$를 임의로 잡는다."
    },
    {
     "t": "s",
     "claim": "$x \\in A_j$인 $j \\in I$가 존재한다",
     "why": "합모임의 원소는 적어도 하나의 $A_j$의 원소이므로"
    },
    {
     "t": "s",
     "claim": "$x \\in B$",
     "why": "$A_j \\subset B$이고 $x \\in A_j$이므로",
     "note": "$x$가 임의였으므로 $\\bigcup_{i \\in I} A_i \\subset B$이다."
    },
    {
     "t": "h",
     "text": "(2) $B \\subset A_i$ ($\\forall i \\in I$) $\\Rightarrow B \\subset \\bigcap_{i \\in I} A_i$"
    },
    {
     "t": "p",
     "text": "모든 $i \\in I$에 대해 $B \\subset A_i$라 하고, $x \\in B$를 임의로 잡는다."
    },
    {
     "t": "s",
     "claim": "모든 $i \\in I$에 대해 $x \\in A_i$",
     "why": "모든 $i$에 대해 $B \\subset A_i$이고 $x \\in B$이므로"
    },
    {
     "t": "s",
     "claim": "$x \\in \\bigcap_{i \\in I} A_i$",
     "why": "모든 $i \\in I$에 대해 $x \\in A_i$이면 $x$는 교모임의 원소이므로",
     "note": "$x$가 임의였으므로 $B \\subset \\bigcap_{i \\in I} A_i$이다."
    }
   ],
   "added": true,
   "key": "합집합은 “어떤 $A_j$에 속한다”, 교집합은 “모든 $A_i$에 속한다”는 뜻이다. 합집합은 <b>그 $A_j$ 하나만 $B$에 들어가면</b> 되고, 교집합은 <b>$x \\in B$에서 모든 $A_i$로 한꺼번에</b> 간다.",
   "boxes": [
    {
     "t": "b",
     "label": "한 줄 요약",
     "text": "합집합 $\\subset B$를 보이려면 <b>각 $A_i$를 따로</b> $B$에 넣고, $B \\subset$ 교집합을 보이려면 <b>$B$를 각 $A_i$ 안에</b> 넣는다. 둘 다 정의를 그대로 푼 것이 전부다."
    }
   ]
  },
  {
   "num": "3.72",
   "badge": "THM 3.72",
   "kind": "thm",
   "title": "일반화된 드모르간 법칙",
   "unit": "05",
   "href": "ch05.html#c3-72",
   "statement": "<p>$\\{A_i\\}_{i \\in I}$를 모임의 첨수족이라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>\n            <div class=\"math-display\">$$\\left( \\bigcup_{i \\in I} A_i \\right)^c = \\bigcap_{i \\in I} A_i^c$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\left( \\bigcap_{i \\in I} A_i \\right)^c = \\bigcup_{i \\in I} A_i^c.$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) $\\left(\\bigcup_{i \\in I} A_i\\right)^c = \\bigcap_{i \\in I} A_i^c$"
    },
    {
     "t": "p",
     "text": "임의의 $x$에 대해:"
    },
    {
     "t": "s",
     "claim": "$x \\in \\left(\\bigcup_{i \\in I} A_i\\right)^c \\iff x \\notin \\bigcup_{i \\in I} A_i$",
     "why": "$x \\in C^c$는 $x \\notin C$라는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ $x \\in A_j$인 $j \\in I$가 존재하지 않는다",
     "why": "$x \\in \\bigcup_{i \\in I} A_i$는 $x \\in A_j$인 $j$가 있다는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 모든 $i \\in I$에 대해 $x \\notin A_i$",
     "why": "“어떤 $j$에 대해 성립한다”의 부정은 “모든 $i$에 대해 성립하지 않는다”이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 모든 $i \\in I$에 대해 $x \\in A_i^c$",
     "why": "$x \\notin A_i$는 $x \\in A_i^c$와 같은 말이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcap_{i \\in I} A_i^c$",
     "why": "교모임의 원소라는 것은 모든 $i$에 대해 $x \\in A_i^c$라는 뜻이므로"
    },
    {
     "t": "p",
     "text": "모든 단계가 $\\iff$이므로 외연공리에 의해 (1)이 성립한다."
    },
    {
     "t": "h",
     "text": "(2) $\\left(\\bigcap_{i \\in I} A_i\\right)^c = \\bigcup_{i \\in I} A_i^c$"
    },
    {
     "t": "p",
     "text": "임의의 $x$에 대해:"
    },
    {
     "t": "s",
     "claim": "$x \\in \\left(\\bigcap_{i \\in I} A_i\\right)^c \\iff x \\notin \\bigcap_{i \\in I} A_i$",
     "why": "$x \\in C^c$는 $x \\notin C$라는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ $x \\notin A_j$인 $j \\in I$가 존재한다",
     "why": "교모임의 원소는 모든 $A_i$에 속한다는 뜻이고, “모든”의 부정은 “어떤 것은 아니다”이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ $x \\in A_j^c$인 $j \\in I$가 존재한다",
     "why": "$x \\notin A_j$는 $x \\in A_j^c$와 같은 말이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcup_{i \\in I} A_i^c$",
     "why": "합모임의 원소라는 것은 어떤 $j$에 대해 $x \\in A_j^c$라는 뜻이므로"
    },
    {
     "t": "p",
     "text": "모든 단계가 $\\iff$이므로 외연공리에 의해 (2)가 성립한다."
    }
   ],
   "added": true,
   "key": "원소 $x$ 하나를 잡고 <b>$\\iff$ 사슬</b>로 간다. “어떤 $j$에 대해 $x \\in A_j$”의 부정은 “모든 $i$에 대해 $x \\notin A_i$”이고, “모든 $i$에 대해 $x \\in A_i$”의 부정은 “어떤 $j$에 대해 $x \\notin A_j$”이다. 즉 <b>부정은 $\\exists$와 $\\forall$을 맞바꾼다.</b>",
   "boxes": [
    {
     "t": "b",
     "label": "외우는 법",
     "text": "여집합을 씌우면 <b>$\\bigcup \\leftrightarrow \\bigcap$, $\\exists \\leftrightarrow \\forall$</b>이 바뀌고 각 $A_i$에는 $^c$가 붙는다. 사슬의 가운데 두 줄(부정을 안으로 넣는 곳)이 증명의 전부다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "두 모임에 대한 원래의 드모르간 법칙을 반복해 쓰면 유한 개($n$개)까지만 얻는다. 첨수모임 $I$가 무한일 수 있으므로, 이 증명은 “어떤”과 “모든”의 부정을 직접 쓴다."
    }
   ]
  },
  {
   "num": "3.74",
   "badge": "EX 3.74",
   "kind": "ex",
   "title": "가산 첨수모임에 대한 일반화된 드모르간 법칙",
   "unit": "05",
   "href": "ch05.html#c3-74",
   "statement": "<p>$\\{A_n\\}_{i \\in \\mathbb{N}}$을 모임의 첨수족이라 하자. 원래의 드모르간 법칙을 사용하여 다음을 증명하라.</p>\n        <div class=\"math-display\">$$\\left( \\bigcap_{i=1}^{\\infty} A_i \\right)^c := \\left( \\bigcap_{i \\in \\mathbb{N}} A_i \\right)^c = \\left( \\bigcup_{i \\in \\mathbb{N}} A_i^c \\right) =: \\left( \\bigcup_{i=1}^{\\infty} A_i^c \\right).$$</div>",
   "label": "풀이",
   "body": [
    {
     "t": "p",
     "text": "첨수족은 $\\mathbb{N}$ 위에 첨수된 $\\{A_i\\}_{i \\in \\mathbb{N}}$로 읽는다. 임의의 $x$에 대해:"
    },
    {
     "t": "s",
     "claim": "$x \\in \\left(\\bigcap_{i \\in \\mathbb{N}} A_i\\right)^c \\iff x \\notin \\bigcap_{i \\in \\mathbb{N}} A_i$",
     "why": "$x \\in C^c$는 $x \\notin C$라는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff \\neg\\left(\\text{모든 } i \\in \\mathbb{N}\\text{에 대해 } x \\in A_i\\right)$",
     "why": "$x \\in \\bigcap_{i \\in \\mathbb{N}} A_i$는 모든 $i$에 대해 $x \\in A_i$라는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 어떤 $i \\in \\mathbb{N}$에 대해 $\\neg(x \\in A_i)$",
     "why": "“모든 $i$에 대해 성립한다”의 부정은 “어떤 $i$에 대해 성립하지 않는다”이므로",
     "note": "이것이 명제에 대한 드모르간 법칙 $\\neg(P \\wedge Q) \\iff \\neg P \\vee \\neg Q$와 같은 원리다."
    },
    {
     "t": "s",
     "claim": "$\\iff$ 어떤 $i \\in \\mathbb{N}$에 대해 $x \\in A_i^c$",
     "why": "$x \\notin A_i$는 $x \\in A_i^c$와 같은 말이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcup_{i \\in \\mathbb{N}} A_i^c$",
     "why": "합모임의 원소라는 것은 어떤 $i$에 대해 $x \\in A_i^c$라는 뜻이므로"
    },
    {
     "t": "p",
     "text": "따라서 외연공리에 의해 $\\left(\\bigcap_{i \\in \\mathbb{N}} A_i\\right)^c = \\bigcup_{i \\in \\mathbb{N}} A_i^c$이다."
    }
   ],
   "added": true,
   "key": "일반화된 드모르간 법칙의 둘째 식에서 $I = \\mathbb{N}$인 경우다. 사슬의 핵심은 <b>“모든 $i$에 대해 $x \\in A_i$”의 부정이 “어떤 $i$에 대해 $x \\notin A_i$”</b>라는 한 단계다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "원래의 드모르간 법칙을 유한 번 반복해서는 $\\mathbb{N}$처럼 원소가 무한히 많은 첨수모임에 도달할 수 없다. 그래서 “모든”의 부정이 “어떤 … 아니다”라는 전칭 명제의 부정 원리를 직접 쓴다."
    }
   ]
  },
  {
   "num": "3.75",
   "badge": "THM 3.75",
   "kind": "thm",
   "title": "일반화된 분배법칙",
   "unit": "05",
   "href": "ch05.html#c3-75",
   "statement": "<p>$\\{A_i\\}_{i \\in I}$와 $\\{B_j\\}_{j \\in J}$를 모임의 첨수족이라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>\n            <div class=\"math-display\">$$\\left( \\bigcup_{i \\in I} A_i \\right) \\cap \\left( \\bigcup_{j \\in J} B_j \\right) = \\bigcup_{(i,j) \\in I \\times J} (A_i \\cap B_j)$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\left( \\bigcap_{i \\in I} A_i \\right) \\cup \\left( \\bigcap_{j \\in J} B_j \\right) = \\bigcap_{(i,j) \\in I \\times J} (A_i \\cup B_j).$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) $\\left(\\bigcup_{i \\in I} A_i\\right) \\cap \\left(\\bigcup_{j \\in J} B_j\\right) = \\bigcup_{(i,j) \\in I \\times J} (A_i \\cap B_j)$"
    },
    {
     "t": "p",
     "text": "임의의 $x$에 대해:"
    },
    {
     "t": "s",
     "claim": "$x \\in \\left(\\bigcup_{i \\in I} A_i\\right) \\cap \\left(\\bigcup_{j \\in J} B_j\\right) \\iff x \\in \\bigcup_{i \\in I} A_i$이고 $x \\in \\bigcup_{j \\in J} B_j$",
     "why": "교집합의 원소는 두 모임에 모두 속하는 원소이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ $x \\in A_h$인 $h \\in I$가 있고, $x \\in B_k$인 $k \\in J$가 있다",
     "why": "합모임의 원소라는 것은 어떤 첨수의 모임에 속한다는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ $h \\in I$, $k \\in J$가 있어 $x \\in A_h$이고 $x \\in B_k$이다",
     "why": "서로 독립인 두 존재 명제는 하나의 문장으로 합칠 수 있으므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ $x \\in A_h \\cap B_k$인 $(h,k) \\in I \\times J$가 있다",
     "why": "$h \\in I$, $k \\in J$인 쌍은 $I \\times J$의 원소이고, $x \\in A_h$이고 $x \\in B_k$는 $x \\in A_h \\cap B_k$이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcup_{(i,j) \\in I \\times J} (A_i \\cap B_j)$",
     "why": "합모임의 원소라는 것은 어떤 $(h,k)$에 대해 $x \\in A_h \\cap B_k$라는 뜻이므로"
    },
    {
     "t": "p",
     "text": "모든 단계가 $\\iff$이므로 외연공리에 의해 (1)이 성립한다."
    },
    {
     "t": "h",
     "text": "(2) $\\left(\\bigcap_{i \\in I} A_i\\right) \\cup \\left(\\bigcap_{j \\in J} B_j\\right) = \\bigcap_{(i,j) \\in I \\times J} (A_i \\cup B_j)$"
    },
    {
     "t": "p",
     "text": "임의의 $x$에 대해:"
    },
    {
     "t": "s",
     "claim": "$x \\in \\left(\\bigcap_{i \\in I} A_i\\right) \\cup \\left(\\bigcap_{j \\in J} B_j\\right) \\iff x \\in \\bigcap_{i \\in I} A_i$ 또는 $x \\in \\bigcap_{j \\in J} B_j$",
     "why": "합집합의 원소는 두 모임 중 적어도 하나에 속하는 원소이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ (모든 $i \\in I$에 대해 $x \\in A_i$) 또는 (모든 $j \\in J$에 대해 $x \\in B_j$)",
     "why": "교모임의 원소라는 것은 모든 첨수의 모임에 속한다는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 모든 $(i,j) \\in I \\times J$에 대해 ($x \\in A_i$ 또는 $x \\in B_j$)",
     "why": "$\\Rightarrow$는 바로 나오고, $\\Leftarrow$는 결론이 거짓이면 $x \\notin A_{i_0}$, $x \\notin B_{j_0}$인 쌍이 생기므로",
     "note": "$\\Leftarrow$ 방향이 이 증명에서 유일하게 자명하지 않은 곳이다. 다음 카드(풀이 카드)에서 대우로 증명한다."
    },
    {
     "t": "s",
     "claim": "$\\iff$ 모든 $(i,j) \\in I \\times J$에 대해 $x \\in A_i \\cup B_j$",
     "why": "합집합의 원소는 두 모임 중 적어도 하나에 속하는 원소이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcap_{(i,j) \\in I \\times J} (A_i \\cup B_j)$",
     "why": "교모임의 원소라는 것은 모든 $(i,j)$에 대해 $x \\in A_i \\cup B_j$라는 뜻이므로"
    },
    {
     "t": "p",
     "text": "모든 단계가 $\\iff$이므로 외연공리에 의해 (2)가 성립한다."
    }
   ],
   "added": true,
   "key": "두 법칙 모두 원소 $x$로 <b>$\\iff$ 사슬</b>을 쓴다. 합·교의 경우는 두 “어떤”을 합쳐 <b>순서쌍 $(h,k)$ 하나</b>로 만들고, 교·합의 경우는 두 “모든”을 <b>모든 $(i,j)$</b>로 합친다. 단 (2)의 한 단계(“또는”을 $\\forall$ 안으로 넣기)는 $\\Leftarrow$ 방향이 자명하지 않아 대우로 보인다(바로 다음 카드).",
   "boxes": [
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "(1)은 “어떤 $h$, 어떤 $k$”가 그대로 “어떤 $(h,k)$”가 되어 쉽다. (2)는 <b>“또는”과 “모든”의 교환</b>이 걸려 있어, 방향 $\\Leftarrow$에서 반드시 대우(부정하면 “어떤 $i_0$, 어떤 $j_0$”)가 필요하다."
    }
   ]
  },
  {
   "num": "3.76",
   "badge": "EX 3.76",
   "kind": "ex",
   "title": "일반화된 분배법칙에서의 대우 단계",
   "unit": "05",
   "href": "ch05.html#c3-76",
   "statement": "<p>대우를 사용하여 다음을 증명하라.</p>\n        <div class=\"math-display\">$$x \\in A_i \\text{ or } x \\in B_j \\quad \\forall (i, j) \\in I \\times J \\implies x \\in A_i \\ \\forall i \\in I \\text{ or } x \\in B_j \\ \\forall j \\in J.$$</div>",
   "label": "풀이",
   "body": [
    {
     "t": "h",
     "text": "대우로 바꾸기"
    },
    {
     "t": "p",
     "text": "다음 대우를 증명하면 충분하다.<br>$\\neg\\big(x \\in A_i\\ \\forall i \\in I$ 또는 $x \\in B_j\\ \\forall j \\in J\\big) \\implies \\neg\\big(x \\in A_i$ 또는 $x \\in B_j\\ \\ \\forall (i,j) \\in I \\times J\\big).$"
    },
    {
     "t": "h",
     "text": "대우의 가정에서 반례 얻기"
    },
    {
     "t": "s",
     "claim": "$\\neg\\left(x \\in A_i\\ \\forall i \\in I\\right)$이고 $\\neg\\left(x \\in B_j\\ \\forall j \\in J\\right)$",
     "why": "“$P$ 또는 $Q$”의 부정은 “$P$의 부정이고 $Q$의 부정”이므로"
    },
    {
     "t": "s",
     "claim": "$x \\notin A_{i_0}$인 $i_0 \\in I$가 있고, $x \\notin B_{j_0}$인 $j_0 \\in J$가 있다",
     "why": "“모든 $i$에 대해 성립한다”의 부정은 “어떤 $i_0$에 대해 성립하지 않는다”이므로"
    },
    {
     "t": "h",
     "text": "쌍 $(i_0, j_0)$가 가정을 깨뜨린다"
    },
    {
     "t": "s",
     "claim": "$(i_0, j_0) \\in I \\times J$",
     "why": "$i_0 \\in I$이고 $j_0 \\in J$이므로"
    },
    {
     "t": "s",
     "claim": "$\\neg\\left(x \\in A_{i_0} \\text{ 또는 } x \\in B_{j_0}\\right)$",
     "why": "$x \\notin A_{i_0}$이고 $x \\notin B_{j_0}$이면 “또는”이 성립하지 않으므로"
    },
    {
     "t": "s",
     "claim": "$\\neg\\left(x \\in A_i \\text{ 또는 } x \\in B_j\\ \\ \\forall (i,j) \\in I \\times J\\right)$",
     "why": "어떤 $(i_0, j_0) \\in I \\times J$에서 “$x \\in A_i$ 또는 $x \\in B_j$”가 성립하지 않으므로",
     "note": "이것이 원하는 대우의 결론이므로, 원래의 함의가 증명된다."
    }
   ],
   "added": true,
   "key": "결론 “($\\forall i$ $x \\in A_i$) 또는 ($\\forall j$ $x \\in B_j$)”을 직접 만들기는 어렵다. <b>대우</b>로 가면 결론의 부정에서 <b>반례 $i_0$, $j_0$</b> 하나씩을 얻고, 이 쌍 $(i_0, j_0)$가 가정을 깨뜨린다.",
   "boxes": [
    {
     "t": "b",
     "label": "대우를 쓰는 이유",
     "text": "원래 결론은 “또는”으로 이어진 두 전칭 명제라 직접 만들 방법이 없다. 부정하면 “그리고”로 이어진 두 존재 명제가 되어 $i_0$, $j_0$를 <b>하나씩 꺼내 쓸 수 있다</b>."
    }
   ]
  },
  {
   "num": "3.77",
   "badge": "THM 3.77",
   "kind": "thm",
   "title": "그래프 합집합의 정의역과 치역",
   "unit": "05",
   "href": "ch05.html#c3-77",
   "statement": "<p>$\\{G_i\\}_{i \\in I}$를 그래프들의 족이라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>\n            <div class=\"math-display\">$$dom \\left( \\bigcup_{i \\in I} G_i \\right) = \\bigcup_{i \\in I} (dom \\ G_i)$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$ran \\left( \\bigcup_{i \\in I} G_i \\right) = \\bigcup_{i \\in I} (ran \\ G_i).$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "증명 — 정의역"
    },
    {
     "t": "p",
     "text": "임의의 $x$에 대해:"
    },
    {
     "t": "s",
     "claim": "$x \\in dom\\left(\\bigcup G_i\\right) \\iff (x,y) \\in \\bigcup G_i$인 $y$가 있다",
     "why": "$x \\in dom\\ G$는 $(x,y) \\in G$인 $y$가 있다는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ $y$가 있고, $(x,y)$가 어떤 $G_j$에 들어 있다",
     "why": "합모임의 원소는 적어도 하나의 $G_j$의 원소이므로",
     "note": "합모임의 원소라는 것은 “적어도 하나의 $G_j$의 원소”라는 뜻이다."
    },
    {
     "t": "s",
     "claim": "$\\iff$ $j$가 있고, $(x,y) \\in G_j$인 $y$가 있다",
     "why": "존재 기호끼리는 순서를 바꿔도 같은 말이므로",
     "note": "“어떤 반에 어떤 학생이 있다” = “어떤 학생이 어떤 반에 있다”. 교재의 셋째·넷째 줄이 바로 이 단계다."
    },
    {
     "t": "s",
     "claim": "$\\iff$ 어떤 $j$에 대해 $x \\in dom\\ G_j$",
     "why": "$x \\in dom\\ G_j$는 $(x,y) \\in G_j$인 $y$가 있다는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcup dom\\ G_i$",
     "why": "합모임의 원소는 적어도 하나의 $dom\\ G_j$의 원소이므로"
    },
    {
     "t": "p",
     "text": "모든 단계가 $\\iff$이므로 외연공리에 의해 두 모임은 같다."
    },
    {
     "t": "h",
     "text": "증명 — 치역"
    },
    {
     "t": "p",
     "text": "첫째 성분 대신 둘째 성분을 보면 된다. $y \\in ran(\\bigcup G_i) \\iff (x,y) \\in \\bigcup G_i$인 $x$가 있다 $\\iff$ $x$와 $j$가 있어 $(x,y) \\in G_j \\iff$ 어떤 $j$에 대해 $(x,y) \\in G_j$인 $x$가 있다 $\\iff$ 어떤 $j$에 대해 $y \\in ran\\ G_j \\iff y \\in \\bigcup ran\\ G_i$."
    }
   ],
   "key": "“어떤 $y$가 있고 어떤 $j$가 있다”를 “어떤 $j$가 있고 어떤 $y$가 있다”로 바꾸는 것이 전부다. <b>존재($\\exists$)끼리는 순서를 바꿔도 같은 말</b>이라서 모든 단계가 $\\iff$이고, 그래서 등호가 나온다.",
   "boxes": [
    {
     "t": "b",
     "label": "교집합이면?",
     "text": "$dom(\\bigcap G_i) \\subset \\bigcap dom\\ G_i$만 성립한다. 예: $G_1 = \\{(1,2)\\}$, $G_2 = \\{(1,3)\\}$이면 $G_1 \\cap G_2 = \\varnothing$이라 좌변은 $\\varnothing$인데 우변은 $\\{1\\}$이다. “모든 $G_i$에 공통인 $y$ 하나”($\\exists\\forall$)와 “$G_i$마다 각자의 $y$”($\\forall\\exists$)가 다르기 때문이다. 4.59(2)와 똑같은 구조다."
    },
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "4.23에서 $dom(f \\cup K) = dom\\ f \\cup dom\\ K$, $ran(f \\cup K) = ran\\ f \\cup ran\\ K$를 계산할 때."
    }
   ]
  },
  {
   "num": "3.86",
   "badge": "THM 3.86",
   "kind": "thm",
   "title": "두 집합의 데카르트 곱은 집합이다",
   "unit": "05",
   "href": "ch05.html#c3-86",
   "statement": "<p>$A$와 $B$를 집합이라 하자. 그러면 $A \\times B$는 집합이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "b",
     "label": "대상과 $A \\cup B$의 관계",
     "text": "<table><tr><th>대상</th><th>$A \\cup B$와의 관계</th></tr><tr><td>$x,\\ y$</td><td>$A \\cup B$의 원소</td></tr><tr><td>$\\{x\\},\\ \\{x,y\\}$</td><td>$A \\cup B$의 부분집합 = $\\mathcal{P}(A \\cup B)$의 원소</td></tr><tr><td>$(x,y) = \\{\\{x\\},\\{x,y\\}\\}$</td><td>$\\mathcal{P}(A \\cup B)$의 부분집합 = $\\mathcal{P}[\\mathcal{P}(A \\cup B)]$의 원소</td></tr><tr><td>$A \\times B$</td><td>$\\mathcal{P}[\\mathcal{P}(A \\cup B)]$의 부분모임 $\\Rightarrow$ 부분집합 공리로 집합</td></tr></table>"
    },
    {
     "t": "h",
     "text": "1단계: $A \\times B \\subset \\mathcal{P}[\\mathcal{P}(A \\cup B)]$ (3.17)"
    },
    {
     "t": "p",
     "text": "$(x,y) \\in A \\times B$를 잡는다. 즉 $x \\in A,\\ y \\in B$."
    },
    {
     "t": "s",
     "claim": "$\\{x\\} \\subset A \\cup B$, $\\{x,y\\} \\subset A \\cup B$",
     "why": "$x, y$가 모두 $A \\cup B$의 원소이므로",
     "note": "$x \\in A \\subset A \\cup B$이고 $y \\in B \\subset A \\cup B$이므로."
    },
    {
     "t": "s",
     "claim": "$\\{x\\} \\in \\mathcal{P}(A \\cup B)$, $\\{x,y\\} \\in \\mathcal{P}(A \\cup B)$",
     "why": "$A \\cup B$의 부분모임은 $\\mathcal{P}(A \\cup B)$의 원소이므로",
     "note": "엄밀히는: $A \\cup B$가 집합(아래 ⑤)이므로 그 부분모임 $\\{x\\}$, $\\{x,y\\}$는 부분집합 공리로 집합이고, 그래서 $\\mathcal{P}(A \\cup B)$의 원소가 될 자격이 있다."
    },
    {
     "t": "s",
     "claim": "$(x,y) = \\{\\{x\\},\\{x,y\\}\\} \\subset \\mathcal{P}(A \\cup B)$",
     "why": "$(x,y) = \\{\\{x\\},\\{x,y\\}\\}$의 두 원소가 모두 $\\mathcal{P}(A \\cup B)$에 있으므로",
     "note": "$(x,y)$의 두 원소 $\\{x\\}$, $\\{x,y\\}$가 모두 $\\mathcal{P}(A \\cup B)$에 있으므로."
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in \\mathcal{P}[\\mathcal{P}(A \\cup B)]$",
     "why": "$(x,y)$는 $\\mathcal{P}(A \\cup B)$의 부분모임이므로",
     "note": "이것이 (3.18)이다. $(x,y)$가 임의였으므로 (3.17)이 증명된다."
    },
    {
     "t": "h",
     "text": "2단계: 담는 그릇이 집합이다"
    },
    {
     "t": "s",
     "claim": "$A \\cup B$는 집합",
     "why": "두 집합의 짝은 집합이고, 집합들의 집합의 합집합은 집합이므로",
     "note": "짝공리로 $\\{A,B\\}$가 집합이고, $A \\cup B = \\bigcup\\{A,B\\}$이므로 합집합 공리가 적용된다."
    },
    {
     "t": "s",
     "claim": "$\\mathcal{P}(A \\cup B)$, $\\mathcal{P}[\\mathcal{P}(A \\cup B)]$는 집합",
     "why": "집합의 멱집합은 집합이므로"
    },
    {
     "t": "h",
     "text": "3단계: 잘라내기"
    },
    {
     "t": "s",
     "claim": "$A \\times B$는 집합",
     "why": "집합의 부분모임은 집합이고, $A \\times B$는 $\\mathcal{P}[\\mathcal{P}(A \\cup B)]$의 부분모임이므로",
     "note": "집합 $\\mathcal{P}[\\mathcal{P}(A \\cup B)]$의 부분모임이므로."
    }
   ],
   "key": "부분집합 공리는 <b>이미 집합인 것의 부분</b>만 집합으로 만들어 준다. 그래서 $A \\times B$를 통째로 담는 집합 $\\mathcal{P}[\\mathcal{P}(A \\cup B)]$를 먼저 찾고, 그 안에서 잘라낸다. 순서쌍의 정의에서 <b>중괄호를 한 겹 씌울 때마다 $\\mathcal{P}$가 하나 붙는다.</b>",
   "boxes": [
    {
     "t": "b",
     "label": "답안 팁",
     "text": "교재는 “합집합 공리와 멱집합 공리”라고만 쓴다. 하지만 공리 3.81은 “집합들의 집합 $\\mathscr{A}$”에 대한 것이라, $A \\cup B$에 쓰려면 짝공리로 $\\{A,B\\}$를 먼저 만들어야 한다. “짝공리와 합집합 공리에 의해”라고 쓰면 안전하다."
    },
    {
     "t": "b",
     "label": "짝꿍 문제",
     "text": "3.89는 이 문제의 거울상이다. 3.86은 $\\mathcal{P}$를 두 번 씌워 <b>위로</b> 올라가고, 3.89는 $\\bigcup$를 두 번 해서 <b>아래로</b> 내려간다."
    }
   ]
  },
  {
   "num": "3.87",
   "badge": "COR 3.87",
   "kind": "thm",
   "title": "데카르트 곱의 합집합은 집합이다",
   "unit": "05",
   "href": "ch05.html#c3-87",
   "statement": "<p>$A$와 $B$를 집합이라 하자. 그러면 $\\bigcup (A \\times B)$는 집합이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$A \\times B$는 집합이다",
     "why": "$A$, $B$가 집합이면 $A \\times B$도 집합이므로",
     "note": "합집합 공리의 가정 “집합들로 이루어진 집합”을 이 단계가 채운다. 순서쌍은 집합이므로(정리 3.53) $A \\times B$의 원소는 모두 집합이다."
    },
    {
     "t": "s",
     "claim": "$\\bigcup (A \\times B)$는 집합이다",
     "why": "집합들의 집합의 합집합은 집합이므로"
    }
   ],
   "added": true,
   "key": "합집합 공리는 “집합들의 집합”에만 쓸 수 있다. 정리 3.86으로 $A \\times B$가 집합임을 확보하면 곧바로 적용된다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "따름정리 3.88에서 $\\bigcup (A \\times B)$를 담는 그릇으로 쓰인다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "정리 3.86을 인용하지 않고 합집합 공리만 쓰면 감점된다. $A \\times B$가 집합이어야 공리를 적용할 수 있다."
    }
   ]
  },
  {
   "num": "3.88",
   "badge": "COR 3.88",
   "kind": "thm",
   "title": "두 순서쌍으로 만든 모임은 집합이다",
   "unit": "05",
   "href": "ch05.html#c3-88",
   "statement": "<p>$A$와 $B$를 집합이라 하자. 그러면 모든 $a_1, a_2 \\in A$와 $b_1, b_2 \\in B$에 대해,</p>\n        <div class=\"math-display\">$$\\{\\{a_1\\}, \\{a_2\\}, \\{a_1, b_1\\}, \\{a_2, b_2\\}\\}$$</div>\n        <p>는 집합이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$(a_1,b_1) \\in A \\times B$이고 $(a_2,b_2) \\in A \\times B$",
     "why": "$a_i \\in A$, $b_i \\in B$이면 $(a_i,b_i) \\in A \\times B$이므로",
     "note": "$a_i \\in A$, $b_i \\in B$이기 때문이다."
    },
    {
     "t": "s",
     "claim": "$(a_1,b_1) \\cup (a_2,b_2) \\subset \\bigcup (A \\times B)$",
     "why": "$A \\times B$의 원소의 원소는 $\\bigcup (A \\times B)$의 원소이므로",
     "note": "두 순서쌍은 모두 $A \\times B$의 원소이므로 그 원소들은 $\\bigcup (A \\times B)$의 원소이다."
    },
    {
     "t": "s",
     "claim": "$(a_1,b_1) \\cup (a_2,b_2)$는 집합이다",
     "why": "$\\bigcup (A \\times B)$가 집합이고 그 부분모임은 부분집합 공리에 의해 집합이므로",
     "note": "집합 $\\bigcup (A \\times B)$의 부분모임이다."
    },
    {
     "t": "s",
     "claim": "$(a_1,b_1) \\cup (a_2,b_2) = \\{\\{a_1\\},\\{a_1,b_1\\}\\} \\cup \\{\\{a_2\\},\\{a_2,b_2\\}\\}$",
     "why": "순서쌍 $(a,b)$는 $\\{\\{a\\},\\{a,b\\}\\}$로 정의되므로"
    },
    {
     "t": "s",
     "claim": "$\\{\\{a_1\\},\\{a_2\\},\\{a_1,b_1\\},\\{a_2,b_2\\}\\} = \\{\\{a_1\\},\\{a_1,b_1\\}\\} \\cup \\{\\{a_2\\},\\{a_2,b_2\\}\\}$",
     "why": "양쪽이 같은 네 원소를 가지므로 외연공리에 의해",
     "note": "양변은 같은 네 원소를 가진다."
    },
    {
     "t": "s",
     "claim": "$\\{\\{a_1\\},\\{a_2\\},\\{a_1,b_1\\},\\{a_2,b_2\\}\\}$는 집합이다",
     "why": "④, ⑤와 ③을 이어 붙이면"
    }
   ],
   "added": true,
   "key": "$\\{\\{a_1\\},\\{a_2\\},\\{a_1,b_1\\},\\{a_2,b_2\\}\\}$는 순서쌍 $(a_1,b_1)$과 $(a_2,b_2)$의 합집합과 같은 모임이다. 이 합집합이 집합인 $\\bigcup (A \\times B)$의 부분모임임을 보이면 부분집합 공리로 끝난다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "원소 네 개짜리 모임을 직접 짝공리로 만들지 않고도 집합임을 얻는다. 순서쌍 두 개의 성분을 한꺼번에 담아야 할 때 쓴다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "$a_1,a_2$와 $b_1,b_2$는 각각 같을 수도 있다. 같으면 모임의 원소 수가 줄어들 뿐 논증은 그대로이다."
    }
   ]
  },
  {
   "num": "3.89",
   "badge": "EX 3.89",
   "kind": "ex",
   "title": "집합인 그래프의 정의역과 치역",
   "unit": "05",
   "href": "ch05.html#c3-89",
   "statement": "<p>$G$를 그래프라 하자. $G$가 집합이라고 가정하자. 다음을 증명하라.</p>\n        <ol class=\"paren\">\n          <li>$dom \\ G$는 집합이다</li>\n          <li>$Ran \\ G$는 집합이다</li>\n        </ol>\n        <p>(힌트: $\\bigcup(\\bigcup G)$를 생각하라.)</p>",
   "label": "풀이",
   "body": [
    {
     "t": "h",
     "text": "1단계: $\\bigcup(\\bigcup G)$는 집합"
    },
    {
     "t": "s",
     "claim": "$G$는 집합들의 집합",
     "why": "모임의 원소는 집합이므로",
     "note": "$G$의 원소 $(x,y)$는 $G$라는 모임에 속하므로 “원소”, 즉 집합이다. 그리고 가정에서 $G$ 자체가 집합이다."
    },
    {
     "t": "s",
     "claim": "$\\bigcup G$는 집합",
     "why": "집합들의 집합의 합집합은 집합이므로"
    },
    {
     "t": "s",
     "claim": "$\\bigcup(\\bigcup G)$는 집합",
     "why": "$\\bigcup G$의 원소도 집합이고, 집합들의 집합의 합집합은 집합이므로",
     "note": "$\\bigcup G$의 원소($\\{x\\}$ 꼴과 $\\{x,y\\}$ 꼴)도 어떤 모임의 원소이므로 집합이다. 따라서 $\\bigcup G$도 집합들의 집합이고, 합집합 공리를 한 번 더 쓸 수 있다."
    },
    {
     "t": "h",
     "text": "2단계: $dom\\ G$는 집합"
    },
    {
     "t": "s",
     "claim": "$x \\in dom\\ G$이면 $(x,y) \\in G$인 $y$가 있다",
     "why": "정의역의 원소 $x$에는 $(x,y) \\in G$인 $y$가 있으므로"
    },
    {
     "t": "s",
     "claim": "$\\{x\\} \\in \\bigcup G$",
     "why": "$\\{x\\} \\in (x,y) \\in G$이고, $\\bigcup G$는 $G$의 원소들의 원소를 모은 것이므로",
     "note": "$\\{x\\} \\in (x,y)$이고 $(x,y) \\in G$이므로."
    },
    {
     "t": "s",
     "claim": "$x \\in \\bigcup(\\bigcup G)$, 즉 $dom\\ G \\subset \\bigcup(\\bigcup G)$",
     "why": "$x \\in \\{x\\} \\in \\bigcup G$이므로",
     "note": "$x \\in \\{x\\}$이고 $\\{x\\} \\in \\bigcup G$이므로."
    },
    {
     "t": "s",
     "claim": "$dom\\ G$는 집합",
     "why": "집합의 부분모임은 집합이므로"
    },
    {
     "t": "h",
     "text": "3단계: $ran\\ G$는 집합"
    },
    {
     "t": "s",
     "claim": "$y \\in ran\\ G$이면 $y \\in \\bigcup(\\bigcup G)$",
     "why": "$y \\in \\{x,y\\} \\in (x,y) \\in G$이므로",
     "note": "$(x,y) \\in G$인 $x$가 있고, $y \\in \\{x,y\\} \\in (x,y) \\in G$이므로 $\\{x,y\\} \\in \\bigcup G$, 따라서 $y \\in \\bigcup(\\bigcup G)$."
    },
    {
     "t": "s",
     "claim": "$ran\\ G$는 집합",
     "why": "집합의 부분모임은 집합이므로"
    }
   ],
   "key": "$(x,y) = \\{\\{x\\},\\{x,y\\}\\}$이므로 $x$와 $y$는 $G$에서 $\\in$ <b>두 단계 아래</b>에 있다.<br>$x \\in \\{x\\} \\in (x,y) \\in G,\\qquad y \\in \\{x,y\\} \\in (x,y) \\in G.$<br>$\\bigcup$는 $\\in$을 한 단계 평평하게 만든다($\\bigcup\\mathscr{A} = \\{z : z \\in X$인 $X \\in \\mathscr{A}$가 있다$\\}$). 그러니 두 번 하면 모든 $x,y$가 $\\bigcup(\\bigcup G)$ 안에 모이고, 그 안에서 $dom\\ G$와 $ran\\ G$를 잘라내면 된다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "정의역에서는 $\\{x\\}$를, 치역에서는 $\\{x,y\\}$를 거쳐야 한다. $y$는 $\\{x\\}$에는 없고 $\\{x,y\\}$에만 들어 있기 때문이다."
    },
    {
     "t": "b",
     "label": "가정이 왜 필요?",
     "text": "“$G$가 집합”이 없으면 ②에서 합집합 공리를 쓸 수 없다. 거꾸로 보면, 정의역이 고유모임인 그래프(예: 모든 원소 위의 항등 그래프)는 이 문제에 의해 집합일 수 없다."
    }
   ]
  },
  {
   "num": "4.5",
   "badge": "LEM 4.5",
   "kind": "thm",
   "title": "함수의 정의역과 치역",
   "unit": "06",
   "href": "ch06.html#c4-5",
   "statement": "<p>$f : A \\to B$를 함수라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>$dom\\ f = A$</li>\n          <li>$ran\\ f \\subset B$이다.</li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) $dom\\ f = A$"
    },
    {
     "t": "s",
     "claim": "$x \\in dom\\ f$이면 $(x,y) \\in f$인 $y$가 있다",
     "why": "정의역은 $(x,y) \\in f$인 $y$가 있는 $x$들의 모임이므로",
     "note": "$dom\\ f \\subset A$를 보이는 방향이다."
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f \\subset A \\times B$이므로 $x \\in A$",
     "why": "$f \\subset A \\times B$이면 $(x,y) \\in f$의 첫째 성분은 $A$의 원소이므로",
     "note": "그러므로 $dom\\ f \\subset A$이다."
    },
    {
     "t": "s",
     "claim": "$x \\in A$이면 $(x,y) \\in f$인 $y \\in B$가 있다",
     "why": "함수의 조건 (F1)에 의해 $A$의 모든 원소에 상이 있으므로",
     "note": "$A \\subset dom\\ f$를 보이는 방향이다."
    },
    {
     "t": "s",
     "claim": "$x \\in dom\\ f$",
     "why": "$(x,y) \\in f$인 $y$가 있으면 $x \\in dom\\ f$이므로",
     "note": "그러므로 $A \\subset dom\\ f$이고, ②와 합쳐 $dom\\ f = A$이다."
    },
    {
     "t": "h",
     "text": "(2) $ran\\ f \\subset B$"
    },
    {
     "t": "s",
     "claim": "$y \\in ran\\ f$이면 $(x,y) \\in f$인 $x$가 있다",
     "why": "치역은 $(x,y) \\in f$인 $x$가 있는 $y$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f \\subset A \\times B$이므로 $y \\in B$",
     "why": "$f \\subset A \\times B$이면 $(x,y) \\in f$의 둘째 성분은 $B$의 원소이므로"
    }
   ],
   "added": true,
   "key": "(1)은 두 포함을 따로 보인다. $\\subset$은 $f \\subset A \\times B$에서, $\\supset$은 (F1)에서 나온다. (2)는 $f \\subset A \\times B$ 하나로 끝난다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "치역은 등호가 아니라 $\\subset$이다. (F1)은 $A$의 모든 원소가 상을 가진다는 조건이라 $dom\\ f$에는 등호를 주지만, $B$의 모든 원소가 상이 된다는 조건(SURJ)은 없다."
    },
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "정리 4.8의 (⇒) 방향, 표기 4.6(정의역)에서 쓰인다."
    }
   ]
  },
  {
   "num": "4.8",
   "badge": "THM 4.8",
   "kind": "thm",
   "title": "그래프 가운데 함수의 특징화",
   "unit": "06",
   "href": "ch06.html#c4-8",
   "statement": "<p>$A$와 $B$를 모임이라 하고, $f$를 그래프라 하자. 그러면 $f : A \\to B$가 함수인 것과 다음 세 성질이 성립하는 것은 동치이다.</p>\n        <ol class=\"paren\">\n          <li>$f$는 (F2)를 만족한다</li>\n          <li>$dom\\ f = A$</li>\n          <li>$ran\\ f \\subset B$이다.</li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(⇒)"
    },
    {
     "t": "s",
     "claim": "$f : A \\to B$가 함수이면 (1)–(3)이 성립한다",
     "why": "함수의 정의에 (F2)가 들어 있고, 함수의 정의역은 $A$, 치역은 $B$에 포함되므로",
     "note": "(F2)는 정의에 들어 있고, $dom\\ f = A$와 $ran\\ f \\subset B$는 보조정리 4.5이다."
    },
    {
     "t": "h",
     "text": "(⇐) (1)–(3)을 가정한다. $f \\subset A \\times B$를 보인다"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f$이면 $x \\in dom\\ f$이고 $y \\in ran\\ f$",
     "why": "정의역은 첫째 성분들의, 치역은 둘째 성분들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$x \\in A$이고 $y \\in B$",
     "why": "$dom\\ f = A$이고 $ran\\ f \\subset B$이므로"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in A \\times B$",
     "why": "$x \\in A$, $y \\in B$이면 $(x,y) \\in A \\times B$이므로",
     "note": "그러므로 $f \\subset A \\times B$이다."
    },
    {
     "t": "h",
     "text": "(F1)을 보인다"
    },
    {
     "t": "s",
     "claim": "$x \\in A$이면 $x \\in dom\\ f$",
     "why": "$dom\\ f = A$이므로"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f$인 $y$가 있다",
     "why": "$x \\in dom\\ f$이면 $(x,y) \\in f$인 $y$가 있으므로"
    },
    {
     "t": "s",
     "claim": "그 $y$는 $y \\in ran\\ f \\subset B$",
     "why": "$y$는 치역의 원소이고 $ran\\ f \\subset B$이므로",
     "note": "그러므로 $y \\in B$이고 (F1)이 성립한다."
    },
    {
     "t": "h",
     "text": "(F2)를 보인다"
    },
    {
     "t": "s",
     "claim": "(F2)는 가정 (1) 그대로이다",
     "why": "(F2)가 가정으로 주어져 있으므로"
    },
    {
     "t": "p",
     "text": "$f \\subset A \\times B$, (F1), (F2)가 모두 성립하므로 정의 4.2에 의해 $f : A \\to B$는 함수이다."
    }
   ],
   "added": true,
   "key": "(⇒)는 보조정리 4.5로 끝난다. (⇐)에서는 함수의 정의 (F1), (F2), $f \\subset A \\times B$ 중 (F2)는 이미 가정이고, 나머지 둘을 $dom\\ f = A$, $ran\\ f \\subset B$에서 꺼내 온다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "따름정리 4.9, 연습문제 4.23(확장 $g = f \\cup K$가 함수임을 확인), 보조정리 4.24, 정리 4.26·4.27, 보조정리 4.33, 연습문제 4.66·4.71에서 “그래프가 함수인가”를 확인할 때 쓰인다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "함수 판정은 세 가지 확인이다. (F2), $dom\\ f = A$, $ran\\ f \\subset B$. (F1)과 $f \\subset A \\times B$는 따로 확인하지 않아도 된다는 것이 이 정리의 요점이다."
    }
   ]
  },
  {
   "num": "4.9",
   "badge": "COR 4.9",
   "kind": "thm",
   "title": "공역을 더 큰 모임으로 교체하기",
   "unit": "06",
   "href": "ch06.html#c4-9",
   "statement": "<p>$f : A \\to B$를 함수라 하고, $C$를 $ran\\ f \\subset C$를 만족하는 모임이라 하자. 그러면 $f : A \\to C$는 함수이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "(F2)가 성립하고 $dom\\ f = A$이다",
     "why": "함수 $f : A \\to B$의 그래프는 (F2)를 만족하고 정의역이 $A$이므로",
     "note": "$f : A \\to B$가 함수라는 가정에서 나온다."
    },
    {
     "t": "s",
     "claim": "$ran\\ f \\subset C$이다",
     "why": "$ran\\ f \\subset C$가 가정이므로",
     "note": "$ran\\ f \\subset B$는 쓰지 않는다."
    },
    {
     "t": "s",
     "claim": "모임 $A$, $C$와 그래프 $f$에 대해 정리 4.8의 (1), (2), (3)이 성립한다",
     "why": "①, ②를 합치면"
    },
    {
     "t": "s",
     "claim": "$f : A \\to C$는 함수이다",
     "why": "그래프가 (F2)를 만족하고 정의역이 $A$, 치역이 $C$에 포함되면 함수 $A \\to C$이므로"
    }
   ],
   "added": true,
   "key": "정리 4.8의 세 조건 중 공역 $B$가 들어가는 것은 $ran\\ f \\subset B$ 하나뿐이다. 이 조건만 $ran\\ f \\subset C$로 바꾸면 되므로 나머지 둘은 그대로 둔다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "함수의 그래프 $f$는 그대로 두고 공역만 바꾼다. 정리 4.47에서 공역을 $C = ran\\ f$로 줄여 단사 $f$를 전단사 $f : A \\to C$로 만들 때 쓰인다. 연습문제 4.16(그래프는 $ran\\ G$로 전사)과 함께 보면 전사성이 공역을 무엇으로 잡느냐의 문제임이 드러난다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "$C$는 $B$의 부분모임일 필요가 없다. $ran\\ f$만 포함하면 된다. 따라서 $C$를 $B$보다 작게(예: $ran\\ f$로) 줄이는 것도 가능하다."
    }
   ]
  },
  {
   "num": "4.11",
   "badge": "EX 4.11",
   "kind": "ex",
   "title": "(F2)와 (F2')의 동치",
   "unit": "06",
   "href": "ch06.html#c4-11",
   "statement": "<p>$f : A \\to B$를 함수라 하자. (F2)와 (F2')이 동치임을 증명하라.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "h",
     "text": "(⇒) (F2)를 가정하고 (F2')을 보인다"
    },
    {
     "t": "s",
     "claim": "$x_1, x_2 \\in dom\\ f$, $x_1=x_2$를 잡는다. $(x_1,y_1) \\in f$, $(x_2,y_2) \\in f$인 $y_1, y_2$가 있고 $y_1=f(x_1)$, $y_2=f(x_2)$",
     "why": "$x \\in dom\\ f$이면 $(x,y) \\in f$인 $y$가 있고, $y = f(x) \\iff (x,y) \\in f$이므로"
    },
    {
     "t": "s",
     "claim": "$(x_1,y_1) = (x_2,y_1)$, 즉 $(x_2,y_1) \\in f$",
     "why": "$x_1 = x_2$이면 외연공리에 의해 $(x_1,y_1) = (x_2,y_1)$이므로",
     "note": "$\\{x_1\\}=\\{x_2\\}$이고 $\\{x_1,y_1\\}=\\{x_2,y_1\\}$이므로 두 순서쌍의 원소가 같다."
    },
    {
     "t": "s",
     "claim": "$y_1 = y_2$",
     "why": "첫째 성분이 같은 두 쌍 $(x_2,y_1)$, $(x_2,y_2) \\in f$에 (F2)를 쓰면",
     "note": "$(x_2,y_1) \\in f$이고 $(x_2,y_2) \\in f$이다."
    },
    {
     "t": "s",
     "claim": "$f(x_1) = y_1 = y_2 = f(x_2)$",
     "why": "①, ③을 이어 붙이면",
     "note": "(F2')이 성립한다."
    },
    {
     "t": "h",
     "text": "(⇐) (F2')을 가정하고 (F2)를 보인다"
    },
    {
     "t": "s",
     "claim": "$(x,y_1) \\in f$, $(x,y_2) \\in f$를 잡는다. $x \\in dom\\ f$이고 $y_1=f(x)$, $y_2=f(x)$",
     "why": "$(x,y_1) \\in f$이면 $x \\in dom\\ f$이고, $y = f(x) \\iff (x,y) \\in f$이므로"
    },
    {
     "t": "s",
     "claim": "$x_1:=x$, $x_2:=x$로 두면 $x_1=x_2 \\in dom\\ f$",
     "why": "$x_1$, $x_2$를 같은 $x$로 두었고 ⑤에서 $x \\in dom\\ f$이므로"
    },
    {
     "t": "s",
     "claim": "$y_1 = f(x_1) = f(x_2) = y_2$",
     "why": "⑤, ⑥에서 (F2')의 가정이 충족되므로",
     "note": "(F2)가 성립한다."
    }
   ],
   "added": true,
   "key": "(⇒)는 같은 점 $x_1=x_2$를 쌍 $(x_1,y_1)$ 안의 $x$로 옮겨서 (F2)를 쓴다. (⇐)는 $y_1=f(x)$, $y_2=f(x)$로 읽은 뒤 (F2')에 $x_1=x_2=x$를 넣는다.",
   "answer": "(F2) $\\iff$ (F2')",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "(⇒)에서 $(x_2,y_1) \\in f$를 먼저 확보해야 (F2)를 쓸 수 있다. (F2)의 전제는 두 쌍의 첫째 성분이 같다는 것이다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "(F2')은 “같은 점이면 같은 값”, (F2)는 “같은 점에 붙은 두 값은 같다”이다. 표기 (4.2)가 둘을 연결한다."
    }
   ]
  },
  {
   "num": "4.12",
   "badge": "EX 4.12",
   "kind": "ex",
   "title": "그래프에 대한 (F2)와 (F2')",
   "unit": "06",
   "href": "ch06.html#c4-12",
   "statement": "<p>$G$를 그래프라 하자. 다음을 증명하거나 반증하라.</p>\n        <ol class=\"paren\">\n          <li>(F2)는 (F2')일 때만 성립한다</li>\n          <li>(F2)는 (F2')이면 성립한다.</li>\n        </ol>",
   "label": "풀이",
   "body": [
    {
     "t": "h",
     "text": "(1) 참: (F2) $\\Rightarrow$ (F2')"
    },
    {
     "t": "s",
     "claim": "$G$가 (F2)를 만족한다고 가정하고 $x_1, x_2 \\in dom\\ G$, $x_1=x_2$를 잡는다",
     "why": "그래프의 (F2)는 $(x,y_1),(x,y_2) \\in G$이면 $y_1 = y_2$인 성질이므로"
    },
    {
     "t": "s",
     "claim": "$(x_1,y_1) \\in G$, $(x_2,y_2) \\in G$인 $y_1, y_2$가 있고 $G(x_1)=y_1$, $G(x_2)=y_2$",
     "why": "$x \\in dom\\ G$이면 $(x,y) \\in G$인 $y$가 있고, $G(x) = y \\iff (x,y) \\in G$이므로"
    },
    {
     "t": "s",
     "claim": "$(x_2,y_1) \\in G$",
     "why": "$x_1 = x_2$이면 외연공리에 의해 $(x_1,y_1) = (x_2,y_1)$이므로",
     "note": "$x_1=x_2$이므로 $(x_1,y_1)=(x_2,y_1)$이다."
    },
    {
     "t": "s",
     "claim": "$y_1=y_2$이므로 $G(x_1)=y_1=y_2=G(x_2)$",
     "why": "$(x_2,y_1), (x_2,y_2) \\in G$에 (F2)를 쓰면",
     "note": "(F2')이 성립한다."
    },
    {
     "t": "h",
     "text": "(2) 거짓: (F2') $\\Rightarrow$ (F2)는 반례가 있다"
    },
    {
     "t": "s",
     "claim": "$G = \\{(a,b),(a,c)\\}$, $b \\ne c$는 (F2)를 만족하지 않는다",
     "why": "$(a,b), (a,c) \\in G$인데 $b \\ne c$라 (F2)의 결론 $y_1 = y_2$가 깨지므로",
     "note": "$(a,b) \\in G$, $(a,c) \\in G$인데 $b \\ne c$이다."
    },
    {
     "t": "s",
     "claim": "$dom\\ G = \\{a\\}$이므로 (F2')의 사례는 $x_1=x_2=a$ 하나뿐이다",
     "why": "$dom\\ G$는 $(x,y) \\in G$인 $y$가 있는 $x$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "그 사례의 결론은 “$G(a)=G(a)$”이므로 참이다",
     "why": "$G(a)$의 값이 무엇이든 자기 자신과 같으므로",
     "note": "$G(a)$에 허용되는 값이 $b$, $c$ 둘이어도 양변은 같은 표현이다. 따라서 $G$는 (F2')을 만족한다."
    },
    {
     "t": "s",
     "claim": "$G$는 (F2')을 만족하지만 (F2)는 만족하지 않는다",
     "why": "⑤, ⑦을 이어 붙이면"
    }
   ],
   "added": true,
   "key": "(1)은 연습문제 4.11의 (⇒)와 같은 논증이다. (2)는 (F2)가 깨지는 가장 작은 그래프에서 (F2')이 자명하게 성립함을 보인다.",
   "answer": "(1) 참 ((F2) $\\Rightarrow$ (F2')). (2) 거짓 — 반례 $G = \\{(a,b),(a,c)\\}$, $b \\ne c$",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "(F2)가 없으면 $G(x)$가 유일한 값을 가리키지 못한다. 그러면 (F2')은 “같은 표현은 자기 자신과 같다”로 퇴화해 $G$에 대한 정보를 담지 못한다. 연습문제 4.11의 (⇐)가 성립하려면 $f$가 함수여야 한다는 점과 대비된다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "“증명하거나 반증하라”는 (1)은 증명, (2)는 반례로 답한다. 반례는 $G=\\{(a,b),(a,c)\\}$ 하나면 충분하다."
    }
   ]
  },
  {
   "num": "4.13",
   "badge": "THM 4.13",
   "kind": "thm",
   "title": "정의역과 공역이 같은 함수의 상등",
   "unit": "06",
   "href": "ch06.html#c4-13",
   "statement": "<p>$f : A \\to B$와 $g : A \\to B$를 함수라 하자. 그러면 $f = g$인 것과 모든 $x \\in A$에 대해 $f(x) = g(x)$인 것은 동치이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(⇒) $f=g$를 가정한다"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f \\iff (x,y) \\in g$",
     "why": "$f = g$이면 두 그래프는 같은 원소를 가지므로 외연공리에 의해"
    },
    {
     "t": "s",
     "claim": "$x \\in A$를 잡는다. $y_f = f(x)$, $y_g = g(x)$인 $y_f, y_g \\in B$가 있다",
     "why": "(F1)에 의해 $A$의 각 원소에 $f$와 $g$의 상이 있으므로"
    },
    {
     "t": "s",
     "claim": "$y_f = g(x)$",
     "why": "$y = f(x) \\iff (x,y) \\in f$이고 $f$와 $g$의 원소가 같으므로",
     "note": "$(x,y_f) \\in f$이므로 (4.4)에 의해 $(x,y_f) \\in g$이고, (4.2)에 의해 $y_f = g(x)$이다."
    },
    {
     "t": "s",
     "claim": "$g(x) = y_g = y_f = f(x)$",
     "why": "$g$가 (F2)를 만족하여 $g(x)$는 하나뿐이므로",
     "note": "$g(x)$의 두 읽기 $y_g$, $y_f$가 같다."
    },
    {
     "t": "h",
     "text": "(⇐) 모든 $x \\in A$에 대해 $f(x)=g(x)$를 가정한다"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f \\iff y=f(x) \\iff y=g(x) \\iff (x,y) \\in g$",
     "why": "$y = f(x) \\iff (x,y) \\in f$이고 $f(x) = g(x)$가 가정이므로",
     "note": "첫째와 셋째 동치는 (4.2), 가운데 동치는 가정이다."
    },
    {
     "t": "s",
     "claim": "$f=g$",
     "why": "같은 원소를 가진 두 그래프는 외연공리에 의해 같으므로"
    }
   ],
   "added": true,
   "key": "그래프 $f$, $g$가 같다는 것은 외연공리로 $(x,y) \\in f \\iff (x,y) \\in g$이다. 표기 (4.2)가 이 소속 관계를 “$y=f(x)$”로 번역해 주므로 양쪽 방향이 모두 동치 사슬로 이어진다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "연습문제 4.23(확장의 비유일성), 연습문제 4.38, 따름정리 4.42, 정리 4.47·4.65에서 두 함수가 같음을 보일 때 쓴다. 함수의 상등은 점마다 값이 같은 것을 확인하면 된다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "정의역과 공역이 모두 같은 두 함수일 때의 정리이다. 표기 4.3의 (4.1)대로 함수가 같으려면 정의역·공역·그래프가 모두 같아야 한다."
    }
   ]
  },
  {
   "num": "4.16",
   "badge": "EX 4.16",
   "kind": "ex",
   "title": "모든 그래프는 자신의 치역으로 전사이다",
   "unit": "06",
   "href": "ch06.html#c4-16",
   "statement": "<p>임의의 그래프 $G$가 $ran\\ G$로 전사임을 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$y \\in ran\\ G$를 잡는다"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in G$인 $x$가 있다",
     "why": "치역의 원소 $y$에는 $(x,y) \\in G$인 $x$가 있으므로"
    },
    {
     "t": "s",
     "claim": "$x \\in dom\\ G$",
     "why": "$(x,y) \\in G$인 $y$가 있으면 $x \\in dom\\ G$이므로",
     "note": "$(x,y) \\in G$인 $y$가 있으므로."
    },
    {
     "t": "s",
     "claim": "$y = G(x)$",
     "why": "$y = G(x) \\iff (x,y) \\in G$이므로"
    },
    {
     "t": "s",
     "claim": "$G$는 $ran\\ G$로 전사",
     "why": "모든 $y \\in ran\\ G$에 $y = G(x)$인 $x \\in dom\\ G$가 있으면 $ran\\ G$로 전사이므로",
     "note": "$y$가 임의였으므로 모든 $y \\in ran\\ G$에 원상이 있다."
    }
   ],
   "key": "주의 4.15의 정의: 그래프 $G$가 모임 $B$로 전사 $\\iff$ 모든 $y \\in B$에 대해 $y = G(x)$인 $x \\in dom\\ G$가 있다. 그런데 $ran\\ G$는 정의부터가 “누군가의 둘째 성분”들의 모임이라서, 원상이 있다는 사실이 정의에서 바로 나온다. 표기 (4.3): $G(x) = y \\iff (x,y) \\in G$.",
   "boxes": [
    {
     "t": "b",
     "label": "의미",
     "text": "함수 $f : A \\to B$에 대해 (SURJ) $\\iff B = ran\\ f$ (주의 4.15). 그래서 “전사인가?”는 사실 <b>공역을 무엇으로 잡느냐</b>의 문제다. 공역을 치역으로 줄이면 항상 전사가 된다. 따름정리 4.9(공역 키우기)와 같이 보면, 공역은 $ran\\ f$를 포함하기만 하면 자유롭게 바꿀 수 있고, 그때 달라지는 건 전사성뿐이다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "$G$가 함수가 아니어도 된다. (4.3)의 $G(x)$ 읽기만 쓴다."
    }
   ]
  },
  {
   "num": "4.23",
   "badge": "EX 4.23",
   "kind": "ex",
   "title": "확장의 존재성과 비유일성",
   "unit": "06",
   "href": "ch06.html#c4-23",
   "statement": "<p>$f : A \\to B$를 함수라 하고, $C$를 $A \\subsetneq C$를 만족하는 모임이라 하자. 다음을 증명하라.</p>\n        <ol class=\"paren\">\n          <li>$f : A \\to B$의 $C$로의 확장이 존재한다</li>\n          <li>$f : A \\to B$의 $C$로의 확장은 유일하지 않다. 즉, $f : A \\to B$의 $C$로의 서로 다른 확장이 적어도 두 개 존재한다.</li>\n        </ol>",
   "label": "풀이",
   "body": [
    {
     "t": "h",
     "text": "(1) 존재: $g = f \\cup K$가 확장이다"
    },
    {
     "t": "p",
     "text": "$B \\ne \\varnothing$이므로 $b \\in B$를 하나 고른다."
    },
    {
     "t": "s",
     "claim": "$g \\subset C \\times B$",
     "why": "$f \\subset A \\times B \\subset C \\times B$이고 $K \\subset (C - A) \\times \\{b\\}$이므로",
     "note": "$(x,y) \\in f$이면 $(x,y) \\in A \\times B \\subset C \\times B$. $(x,y) \\in K$이면 $x \\in C - A \\subset C$, $y = b \\in B$. 따라서 $g$는 그래프다."
    },
    {
     "t": "s",
     "claim": "$g$는 (F2)를 만족",
     "why": "$f$와 $K$가 각각 (F2)를 만족하고 정의역 $A$, $C - A$가 서로소이므로",
     "note": "$(x,y_1),(x,y_2) \\in g$라 하자. $dom\\ f = A$와 $dom\\ K = C - A$는 서로소이므로 $x$는 둘 중 한 곳에만 있다.<br>• $x \\in A$: 두 쌍 모두 $K$가 아니라 $f$의 원소 $\\Rightarrow$ $f$의 (F2)로 $y_1 = y_2$.<br>• $x \\in C - A$: 두 쌍 모두 $K$의 원소 $\\Rightarrow y_1 = y_2 = b$."
    },
    {
     "t": "s",
     "claim": "$dom\\ g = C$",
     "why": "합집합의 정의역은 정의역들의 합집합이므로",
     "note": "$dom\\ g = dom\\ f \\cup dom\\ K = A \\cup (C - A) = C$. 마지막 등호는 $A \\subset C$이기 때문."
    },
    {
     "t": "s",
     "claim": "$ran\\ g \\subset B$",
     "why": "합집합의 치역은 치역들의 합집합이고 $ran\\ f \\subset B$, $ran\\ K = \\{b\\}$이므로",
     "note": "$ran\\ g = ran\\ f \\cup ran\\ K \\subset B \\cup \\{b\\} = B$."
    },
    {
     "t": "s",
     "claim": "$g : C \\to B$는 함수",
     "why": "그래프 $g$가 (F2)를 만족하고 $dom\\ g = C$, $ran\\ g \\subset B$이므로"
    },
    {
     "t": "s",
     "claim": "$A$ 위에서 $g = f$",
     "why": "$y = g(x) \\iff (x,y) \\in g$이고 $f \\subset g$이므로",
     "note": "$x \\in A$이면 $(x,f(x)) \\in f \\subset g$이고, $g$가 함수이므로 $g(x) = f(x)$."
    },
    {
     "t": "h",
     "text": "(2) 비유일성: 두 확장이 다르다"
    },
    {
     "t": "p",
     "text": "$b \\ne b'$인 $b,b' \\in B$를 잡는다."
    },
    {
     "t": "s",
     "claim": "$g = f \\cup K$, $g' = f \\cup K'$ 둘 다 확장",
     "why": "존재 증명과 같은 방법으로 $b'$에 대해서도 확장이 만들어지므로",
     "note": "$K' = \\{(x,b') : x \\in C - A\\}$. (1)의 논증을 $b'$로 그대로 반복하면 된다."
    },
    {
     "t": "s",
     "claim": "$x_0 \\in C - A$가 있다",
     "why": "$A$가 $C$의 진부분모임이므로"
    },
    {
     "t": "s",
     "claim": "$g(x_0) = b \\ne b' = g'(x_0)$",
     "why": "$(x_0,b) \\in K \\subset g$이고 $(x_0,b') \\in K' \\subset g'$이므로"
    },
    {
     "t": "s",
     "claim": "$g \\ne g'$",
     "why": "정의역과 공역이 같은 두 함수는 어떤 점에서 값이 다르면 서로 다르므로",
     "note": "정의역과 공역이 같은 두 함수가 같으려면 모든 점에서 값이 같아야 하는데, $x_0$에서 다르다."
    }
   ],
   "key": "원래 자리 $A$에서는 $f$를 그대로 쓰고, <b>새로 생긴 자리 $C - A$에는 상수 $b$를 붙인다</b>: $g = f \\cup K$, $K = \\{(x,b) : x \\in C - A\\}$. $g$가 함수임은 정리 4.8로 확인한다. 비유일성은 $b$ 자리에 다른 값 $b'$를 넣으면 바로 나온다.",
   "boxes": [
    {
     "t": "b",
     "label": "기법",
     "text": "②의 “정의역이 서로소이니 경우를 나눈다”는 두 함수를 붙이는 표준 논법이다(보조정리 4.24)."
    },
    {
     "t": "b",
     "label": "진부분집합 조건",
     "text": "(1)은 $A = C$여도 성립한다(확장 = $f$ 자신). $A \\subsetneq C$가 진짜로 필요한 곳은 ⑧, 즉 값을 바꿀 새 자리 $x_0$가 있어야 할 때다."
    },
    {
     "t": "b",
     "label": "역주의 조건",
     "text": "$B = \\varnothing$이면 (F1) 때문에 공집합 아닌 $C$에서 $B$로 가는 함수가 없다. $B = \\{b\\}$이면 $C \\to B$ 함수는 상수함수 하나뿐이라 확장도 유일하다."
    }
   ]
  },
  {
   "num": "4.24",
   "badge": "LEM 4.24",
   "kind": "thm",
   "title": "서로소 정의역 위의 두 함수 붙이기",
   "unit": "07",
   "href": "ch07.html#c4-24",
   "statement": "<p>$f_1 : B \\to A$와 $f_2 : C \\to A$가 함수이고 $B \\cap C = \\emptyset$이라 하자. $f = f_1 \\cup f_2$라 정의하자. 그러면 다음이 성립한다.</p>\n        <ol class=\"paren\">\n          <li>$(x,y) \\in f$이고 $x \\in B$인 것은 $(x,y) \\in f_1$인 것과 동치이다</li>\n          <li>$(x,y) \\in f$이고 $x \\in C$인 것은 $(x,y) \\in f_2$인 것과 동치이다</li>\n          <li>$dom\\ f = B \\cup C$이고 $ran\\ f = (ran\\ f_1) \\cup (ran\\ f_2) \\subset A$이다</li>\n          <li>$x \\in B$이면 $f(x) = f_1(x)$이고, $x \\in C$이면 $f(x) = f_2(x)$이다</li>\n          <li>$f$는 (F2)를 만족한다.</li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) $(x,y) \\in f$이고 $x \\in B$ $\\iff$ $(x,y) \\in f_1$"
    },
    {
     "t": "h",
     "text": "(⇐)"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f_1$이면 $(x,y) \\in f$",
     "why": "$f_1 \\subset f_1 \\cup f_2 = f$이므로"
    },
    {
     "t": "s",
     "claim": "$x \\in B$",
     "why": "$(x,y) \\in f_1$이면 $x \\in dom\\ f_1$이고, 함수 $f_1 : B \\to A$의 정의역은 $B$이므로",
     "note": "$(x,y) \\in f_1$이면 $x \\in dom\\ f_1$이고, $f_1 : B \\to A$가 함수이므로 $dom\\ f_1 = B$이다."
    },
    {
     "t": "h",
     "text": "(⇒)"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f$, $x \\in B$라 하면 $(x,y) \\in f_1$ 또는 $(x,y) \\in f_2$",
     "why": "$f = f_1 \\cup f_2$의 원소는 $f_1$ 또는 $f_2$에 속하므로"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f_2$는 불가능하다",
     "why": "$(x,y) \\in f_2$이면 $x \\in dom\\ f_2 = C$인데 $B \\cap C = \\emptyset$이므로 귀류법에 의해",
     "note": "$(x,y) \\in f_2$라 하면 $x \\in dom\\ f_2 = C$인데, $C \\cap B = \\emptyset$이므로 $x \\notin B$가 되어 $x \\in B$에 모순이다."
    },
    {
     "t": "s",
     "claim": "따라서 $(x,y) \\in f_1$",
     "why": "③에서 $f_1$ 또는 $f_2$에 속하고 ④에서 $f_2$는 불가능하므로"
    },
    {
     "t": "h",
     "text": "(2) $(x,y) \\in f$이고 $x \\in C$ $\\iff$ $(x,y) \\in f_2$"
    },
    {
     "t": "p",
     "text": "(1)에서 $B$와 $C$, $f_1$과 $f_2$의 역할만 바꾸면 된다. 노트도 “유사하므로 생략”한다."
    },
    {
     "t": "h",
     "text": "(3) 정의역과 치역"
    },
    {
     "t": "s",
     "claim": "$dom\\ f = (dom\\ f_1) \\cup (dom\\ f_2) = B \\cup C$",
     "why": "합집합의 정의역은 정의역들의 합집합이고, 함수 $f_1, f_2$의 정의역은 각각 $B$, $C$이므로",
     "note": "합집합의 정의역은 정의역의 합집합이고, 각각 $dom\\ f_1 = B$, $dom\\ f_2 = C$이다."
    },
    {
     "t": "s",
     "claim": "$ran\\ f = (ran\\ f_1) \\cup (ran\\ f_2) \\subset A \\cup A = A$",
     "why": "합집합의 치역은 치역들의 합집합이고, $ran\\ f_1, ran\\ f_2 \\subset A$이므로"
    },
    {
     "t": "h",
     "text": "(4) 함숫값"
    },
    {
     "t": "s",
     "claim": "$x \\in B$이면 $(x, f_1(x)) \\in f_1 \\subset f$",
     "why": "$f_1$이 함수라 $x \\in B$이면 $(x, f_1(x)) \\in f_1$이고 $f_1 \\subset f$이므로"
    },
    {
     "t": "s",
     "claim": "$f(x) = f_1(x)$",
     "why": "그래프에서 $G(x) = y \\iff (x,y) \\in G$이고 ⑧에서 $(x, f_1(x)) \\in f$이므로",
     "note": "$x \\in C$이면 같은 논법으로 $f(x) = f_2(x)$이다."
    },
    {
     "t": "h",
     "text": "(5) $f$는 (F2)를 만족한다"
    },
    {
     "t": "s",
     "claim": "$(x,y_1) \\in f$, $(x,y_2) \\in f$라 하면 네 경우가 있다",
     "why": "$f = f_1 \\cup f_2$라 $(x,y_1)$, $(x,y_2)$가 각각 $f_1$ 또는 $f_2$에 속하므로",
     "note": "경우 1: $f_1, f_2$ / 경우 2: $f_2, f_1$ / 경우 3: $f_1, f_1$ / 경우 4: $f_2, f_2$ (각각 $(x,y_1)$, $(x,y_2)$가 속하는 함수)."
    },
    {
     "t": "s",
     "claim": "경우 1, 2는 일어날 수 없다",
     "why": "함수 $f_1, f_2$의 정의역은 각각 $B$, $C$이고 $B \\cap C = \\emptyset$이므로",
     "note": "$x$가 $dom\\ f_1$과 $dom\\ f_2$에 동시에 있어야 하는데, $x \\in B$이면서 $x \\in C$일 수는 없다."
    },
    {
     "t": "s",
     "claim": "경우 3: $y_1 = y_2$",
     "why": "$f_1$이 함수이면 같은 $x$에 대응하는 값은 하나뿐이므로"
    },
    {
     "t": "s",
     "claim": "경우 4: $y_1 = y_2$",
     "why": "$f_2$가 함수이면 같은 $x$에 대응하는 값은 하나뿐이므로"
    }
   ],
   "added": true,
   "key": "$B \\cap C = \\emptyset$이므로 $f_1$과 $f_2$의 순서쌍은 첫째 성분이 겹치지 않는다. 그래서 $f = f_1 \\cup f_2$의 순서쌍은 첫째 성분이 $B$에 있으면 $f_1$ 소속, $C$에 있으면 $f_2$ 소속이다. (1)·(2)는 이 사실을 풀어 쓴 것이고, (3)·(4)는 정리 3.77과 $f_1, f_2 \\subset f$에서 바로 나온다. (5)는 경우를 나누어 각 경우에 $f_1$ 또는 $f_2$의 (F2)로 닫는다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "정리 4.26(1)이 (3), (5)를 그대로 쓴다. 정리 4.47에서 $f^{-1}$과 상수함수 $K_a$를 붙일 때와, (4)가 $g(f(x)) = f^{-1}(f(x))$ 계산에 쓰인다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "(5)의 경우 1, 2를 “서로소” 한 줄로 지우는 것이 핵심이다. 서로소 가정은 (1)·(2)의 (⇒)와 (5)에서 쓰인다. (3)·(4)에는 필요 없다."
    }
   ]
  },
  {
   "num": "4.25",
   "badge": "EX 4.25",
   "kind": "ex",
   "title": "보조정리 4.24(5) 없이 (F2’) 확인하기",
   "unit": "07",
   "href": "ch07.html#c4-25",
   "statement": "<p>보조정리 4.24의 상황에서, 보조정리 4.24(5)를 사용하지 않고 $f$에 대해 (F2’)이 성립함을 증명하라.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$x_1, x_2 \\in dom\\ f$, $x_1 = x_2 =: x$라 두면 $x \\in B \\cup C$",
     "why": "$dom\\ f = B \\cup C$이므로",
     "note": "그러므로 $x \\in B$이거나 $x \\in C$이다."
    },
    {
     "t": "h",
     "text": "경우 $x \\in B$"
    },
    {
     "t": "s",
     "claim": "$f(x_1) = f(x) = f_1(x)$이고 $f(x_2) = f(x) = f_1(x)$",
     "why": "$x \\in B$이면 $f(x) = f_1(x)$이므로"
    },
    {
     "t": "s",
     "claim": "$f_1(x)$는 하나의 값으로 정해진다",
     "why": "$f_1 : B \\to A$가 함수이면 각 $x \\in B$에 값이 존재하고 하나뿐이므로"
    },
    {
     "t": "s",
     "claim": "$f(x_1) = f_1(x) = f(x_2)$",
     "why": "②와 ③에서 $f_1(x)$가 하나의 값이므로"
    },
    {
     "t": "h",
     "text": "경우 $x \\in C$"
    },
    {
     "t": "s",
     "claim": "$f(x_1) = f_2(x) = f(x_2)$",
     "why": "$x \\in C$이면 $f(x) = f_2(x)$이고, 함수 $f_2 : C \\to A$의 값은 하나뿐이므로",
     "note": "경우 $x \\in B$와 똑같이 $f_2$로 바꿔 쓴다."
    },
    {
     "t": "s",
     "claim": "어느 경우든 $f(x_1) = f(x_2)$이므로 $f$는 (F2’)을 만족한다",
     "why": "$B \\cap C = \\emptyset$이어서 두 경우 중 정확히 하나만 일어나므로",
     "note": "$x \\in B$와 $x \\in C$가 동시에 성립할 수 없어, 어느 쪽 공식을 쓸지 헷갈릴 일이 없다."
    }
   ],
   "added": true,
   "key": "(F2’)는 “같은 점에서 같은 값”이다. $x \\in B \\cup C$이므로 $x$는 $B$ 아니면 $C$에 있고, 각각 보조정리 4.24(4)로 $f_1$ 또는 $f_2$의 값으로 바꿔 읽는다. $B \\cap C = \\emptyset$ 덕분에 어느 쪽이 쓰이는지 모호하지 않다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "이 풀이가 보조정리 4.24(5)를 대신하지는 못한다. (F2)와 (F2’)의 동치(연습문제 4.11)는 $f$가 이미 함수일 때의 이야기이고, 일반 그래프에서는 (F2’)이 (F2)를 주지 않는다(연습문제 4.12(2)). $f$가 함수임은 4.24(5)와 정리 4.8로 확인한다."
    }
   ]
  },
  {
   "num": "4.26",
   "badge": "THM 4.26",
   "kind": "thm",
   "title": "붙인 함수는 공통 확장",
   "unit": "07",
   "href": "ch07.html#c4-26",
   "statement": "<p>$f_1 : B \\to A$와 $f_2 : C \\to A$가 함수이고 $B \\cap C = \\emptyset$이라 하자. $f = f_1 \\cup f_2$라 정의하자. 그러면 다음이 성립한다.</p>\n        <ol class=\"paren\">\n          <li>$f : B \\cup C \\to A$는 함수이다</li>\n          <li>$f_1 = f_{[B]}$이고 $f_2 = f_{[C]}$이다</li>\n          <li>$f : B \\cup C \\to A$는 $f_1$을 $B \\cup C$로 확장한 것이다</li>\n          <li>$f : B \\cup C \\to A$는 $f_2$를 $B \\cup C$로 확장한 것이다.</li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) $f : B \\cup C \\to A$는 함수이다"
    },
    {
     "t": "s",
     "claim": "$dom\\ f = B \\cup C$이고 $ran\\ f \\subset A$",
     "why": "합집합의 정의역·치역은 각각의 합집합이고 $f_1$, $f_2$가 $B$, $C$에서 $A$로 가는 함수이므로"
    },
    {
     "t": "s",
     "claim": "$f$는 (F2)를 만족한다",
     "why": "$f_1$, $f_2$가 (F2)를 만족하고 정의역 $B$, $C$가 서로소이므로"
    },
    {
     "t": "s",
     "claim": "$f : B \\cup C \\to A$는 함수이다",
     "why": "①, ②에서 그래프 $f$가 (F2)를 만족하고 정의역이 $B \\cup C$, 치역이 $A$에 포함되므로"
    },
    {
     "t": "h",
     "text": "(2) $f_1 = f_{[B]}$이고 $f_2 = f_{[C]}$"
    },
    {
     "t": "s",
     "claim": "$f_1(x) = f(x)\\ \\ \\forall x \\in B$ 이고 $f_2(x) = f(x)\\ \\ \\forall x \\in C$ (4.7)",
     "why": "$f$가 함수이고 $x \\in B$이면 $f(x) = f_1(x)$, $x \\in C$이면 $f(x) = f_2(x)$이므로"
    },
    {
     "t": "s",
     "claim": "$f_1 = f_{[B]}$, $f_2 = f_{[C]}$",
     "why": "제한 $f_{[B]}$는 $B$ 위에서 $f$와 값이 같은 함수이고 ④가 성립하므로",
     "note": "$B \\subset B \\cup C$이므로 $f_{[B]}$가 정의되고, (4.5)가 ④와 같은 식이다."
    },
    {
     "t": "h",
     "text": "(3), (4) 확장"
    },
    {
     "t": "s",
     "claim": "$f : B \\cup C \\to A$는 $f_1$을 $B \\cup C$로 확장한 것이다",
     "why": "$B \\subset B \\cup C$이고 ④에서 $B$ 위의 값이 $f_1$과 같으므로",
     "note": "$B \\subset B \\cup C$에서 $f(x) = f_1(x)\\ \\ \\forall x \\in B$이다. (4)는 $f_2$, $C$로 똑같다 (노트에서 생략)."
    }
   ],
   "added": true,
   "key": "보조정리 4.24가 (F2), 정의역, 치역을 이미 확인해 놓았다. (1)은 정리 4.8에 끼워 맞추면 끝이고, (2)–(4)는 4.24(4)의 “$f = f_1$ on $B$”를 제한·확장의 정의에 대입한 것이다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "정리 4.47에서 $g = f^{-1} \\cup K_a$가 $B$ 전체에서 함수임을 보일 때 (1)이 쓰인다."
    }
   ]
  },
  {
   "num": "4.27",
   "badge": "THM 4.27",
   "kind": "thm",
   "title": "합성함수는 함수이다",
   "unit": "07",
   "href": "ch07.html#c4-27",
   "statement": "<p>$f : A \\to B$와 $g : B \\to C$가 함수라 하자. 그러면 $g \\circ f : A \\to C$는 함수이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$ran(g \\circ f) \\subset ran\\ g \\subset C$",
     "why": "합성의 치역은 $g$의 치역에 포함되고, $g : B \\to C$의 치역은 $C$에 포함되므로",
     "note": "합성의 값은 결국 $g$가 내놓는 값이다."
    },
    {
     "t": "s",
     "claim": "$ran\\ f \\subset B = dom\\ g$",
     "why": "$f : A \\to B$의 치역은 $B$에 포함되고, $g : B \\to C$의 정의역은 $B$이므로",
     "note": "$f$의 값이 모두 $g$의 정의역 안에 떨어진다."
    },
    {
     "t": "s",
     "claim": "$dom(g \\circ f) = dom\\ f = A$",
     "why": "$ran\\ f \\subset dom\\ g$이면 $dom(g \\circ f) = dom\\ f$이고, $f$의 정의역은 $A$이므로",
     "note": "②가 성립하면 합성해도 정의역이 줄지 않는다."
    },
    {
     "t": "s",
     "claim": "(F2): $(x,y_1),(x,y_2) \\in g \\circ f$이면 $z_1, z_2$가 있다",
     "why": "합성의 원소 $(x,y)$는 $(x,z) \\in f$, $(z,y) \\in g$인 $z$가 있는 것이므로",
     "note": "$(x,z_1) \\in f,\\ (z_1,y_1) \\in g$ 그리고 $(x,z_2) \\in f,\\ (z_2,y_2) \\in g$."
    },
    {
     "t": "s",
     "claim": "$z_1 = z_2$",
     "why": "$f$는 (F2)를 만족하므로"
    },
    {
     "t": "s",
     "claim": "$y_1 = y_2$",
     "why": "$g$는 (F2)를 만족하므로",
     "note": "$(z_1,y_1) \\in g$이고 $(z_1,y_2) = (z_2,y_2) \\in g$이므로."
    },
    {
     "t": "s",
     "claim": "$g \\circ f : A \\to C$는 함수",
     "why": "그래프 $g \\circ f$가 (F2)를 만족하고 $dom(g \\circ f) = A$, $ran(g \\circ f) \\subset C$이므로"
    }
   ],
   "key": "정리 4.8의 세 조건을 확인한다. (F2)는 $x \\xrightarrow{f} z \\xrightarrow{g} y$에서 <b>두 정거장이 각각 유일</b>하기 때문에 성립한다. $g \\circ f$는 정의 3.61에 의해 처음부터 그래프다.",
   "boxes": [
    {
     "t": "b",
     "label": "왜 ②가 중요?",
     "text": "일반 그래프에서는 $dom(G \\circ H) \\subset dom\\ H$만 성립한다(정리 3.64(3)). $H$의 값이 $G$의 정의역 밖으로 나가면 거기서 합성이 끊기기 때문이다. ②는 “끊기지 않는다”를 보장한다."
    },
    {
     "t": "b",
     "label": "후속",
     "text": "이 정리 덕분에 EX 4.29: $(g \\circ f)(x) = g(f(x))$를 쓸 수 있다."
    }
   ]
  },
  {
   "num": "4.28",
   "badge": "EX 4.28",
   "kind": "ex",
   "title": "합성에 대한 화살표 표기",
   "unit": "07",
   "href": "ch07.html#c4-28",
   "statement": "<p>$f : A \\to B$와 $g : B \\to C$가 함수라 하자. 다음을 증명하라.</p>\n        <div class=\"math-display\">$$x \\overset{g \\circ f}{\\longmapsto} y \\iff \\exists z \\ni x \\overset{f}{\\mapsto} z \\text{ and } z \\overset{g}{\\mapsto} y.$$</div>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$x \\overset{g \\circ f}{\\longmapsto} y \\iff (x,y) \\in g \\circ f$",
     "why": "함수 $h$에서 $x \\overset{h}{\\mapsto} y$는 $(x,y) \\in h$를 뜻하므로"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in g \\circ f \\iff \\exists z \\ni (x,z) \\in f$ and $(z,y) \\in g$",
     "why": "$g \\circ f$는 $(x,z) \\in f$, $(z,y) \\in g$인 $z$가 있는 $(x,y)$들의 모임이므로",
     "note": "$f$가 먼저, $g$가 나중이다."
    },
    {
     "t": "s",
     "claim": "$(x,z) \\in f \\iff x \\overset{f}{\\mapsto} z$ 이고 $(z,y) \\in g \\iff z \\overset{g}{\\mapsto} y$",
     "why": "①의 화살표 표기를 함수 $f$와 $g$에 각각 쓰면"
    },
    {
     "t": "s",
     "claim": "$x \\overset{g \\circ f}{\\longmapsto} y \\iff \\exists z \\ni x \\overset{f}{\\mapsto} z$ and $z \\overset{g}{\\mapsto} y$",
     "why": "①, ②, ③을 이어 붙이면"
    }
   ],
   "added": true,
   "key": "$x \\overset{h}{\\mapsto} y$는 $(x,y) \\in h$의 다른 표기일 뿐이다. 정의 4.7(3)을 세 번 쓰고, 가운데에 합성의 정의 3.61을 끼워 넣는다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "연습문제 4.29는 같은 정의 3.61에 (4.2)를 더해 $g \\circ f(x) = g(f(x))$를 얻는다. 이 연습문제는 정의 3.61을 “$x \\mapsto z \\mapsto y$” 화살표 두 개로 읽는 눈이다."
    }
   ]
  },
  {
   "num": "4.29",
   "badge": "EX 4.29",
   "kind": "ex",
   "title": "합성의 점별 공식",
   "unit": "07",
   "href": "ch07.html#c4-29",
   "statement": "<p>$f : A \\to B$와 $g : B \\to C$가 함수라 하자. 다음을 증명하라.</p>\n        <div class=\"math-display\">$$g \\circ f(x) = g(f(x)) \\qquad \\forall x \\in A.$$</div>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$x \\in dom\\ g \\circ f$",
     "why": "합성 $g \\circ f : A \\to C$는 함수라 정의역이 $A$이고 $x \\in A$이므로"
    },
    {
     "t": "s",
     "claim": "$(x, f(x)) \\in f$",
     "why": "$f : A \\to B$가 함수이고 $x \\in A$이면 $(x, f(x)) \\in f$이므로"
    },
    {
     "t": "s",
     "claim": "$(f(x), g(f(x))) \\in g$",
     "why": "$f(x) \\in B = dom\\ g$이고 $g$가 함수이므로",
     "note": "$f(x) \\in B$이므로 $g$의 정의역 안에 있고, 그래서 $g(f(x))$가 정의된다."
    },
    {
     "t": "s",
     "claim": "$(x, g(f(x))) \\in g \\circ f$",
     "why": "$(x, f(x)) \\in f$, $(f(x), g(f(x))) \\in g$인 $z = f(x)$가 있으면 $(x, g(f(x))) \\in g \\circ f$이므로"
    },
    {
     "t": "s",
     "claim": "$g \\circ f(x) = g(f(x))$",
     "why": "$g \\circ f$가 함수라 $y = g \\circ f(x) \\iff (x,y) \\in g \\circ f$이고 ④가 성립하므로"
    }
   ],
   "added": true,
   "key": "$(x, g(f(x)))$가 $g \\circ f$의 원소임을 직접 보이고, $g \\circ f$가 함수이므로 (4.2)로 값 읽기를 확정한다. 중간 정거장은 $z = f(x)$이다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "EX 4.38, 4.40, 4.41, COR 4.42 등 이 단원의 거의 모든 증명이 이 식으로 합성을 값으로 바꿔 쓴다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "③에서 “$f(x)$가 $dom\\ g$ 안에 있다”는 점을 반드시 적는다. $f(x) \\in ran\\ f \\subset B$이고 $dom\\ g = B$이어서(정리 4.8) $g(f(x))$가 정의된다."
    }
   ]
  },
  {
   "num": "4.31",
   "badge": "LEM 4.31",
   "kind": "thm",
   "title": "역함수의 값 읽어내기",
   "unit": "07",
   "href": "ch07.html#c4-31",
   "statement": "<p>$f : A \\to B$가 가역함수라 하자. 그러면</p>\n        <div class=\"math-display\">$$y = f(x) \\iff x = f^{-1}(y).$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$y = f(x) \\iff (x,y) \\in f$",
     "why": "$f$가 함수이면 $y = f(x)$와 $(x,y) \\in f$는 같은 말이므로"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f \\iff (y,x) \\in f^{-1}$",
     "why": "$f^{-1}$은 $f$의 순서쌍마다 두 성분을 뒤바꾼 그래프이므로"
    },
    {
     "t": "s",
     "claim": "$(y,x) \\in f^{-1} \\iff x = f^{-1}(y)$",
     "why": "$f$가 가역이라 $f^{-1}$이 함수이고, 함수 $h$에서는 $x = h(y) \\iff (y,x) \\in h$이므로",
     "note": "가역성(정의 4.30)은 오직 이 마지막 동치에서만 쓰인다."
    },
    {
     "t": "s",
     "claim": "$y = f(x) \\iff x = f^{-1}(y)$",
     "why": "①, ②, ③을 이어 붙이면"
    }
   ],
   "added": true,
   "key": "세 번의 동치로 “함수 읽기”와 “그래프 읽기”를 오간다. (4.2)로 함수 표기를 그래프 소속으로 바꾸고, 역그래프의 정의로 순서쌍을 뒤집은 뒤, 다시 (4.2)를 $f^{-1}$에 쓴다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "가역이 아니면 ③이 깨진다. $f^{-1}$이 (F2)를 어기면 $f^{-1}(y)$가 하나의 값을 가리키지 못하기 때문이다 (EX 4.32의 반례)."
    },
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "THM 4.37, EX 4.38, COR 4.42의 증명에서 $f$와 $f^{-1}$의 값을 번갈아 읽을 때 쓴다."
    }
   ]
  },
  {
   "num": "4.32",
   "badge": "EX 4.32",
   "kind": "ex",
   "title": "가역성 없이 증명 또는 반증하기",
   "unit": "07",
   "href": "ch07.html#c4-32",
   "statement": "<p>$f : A \\to B$가 함수라 하자. 다음을 증명하거나 반증하라.</p>\n        <div class=\"math-display\">$$y = f(x) \\iff x = f^{-1}(y).$$</div>",
   "label": "반증",
   "body": [
    {
     "t": "s",
     "claim": "반례: $A = \\{a_1,a_2\\}$ ($a_1 \\ne a_2$), $B = \\{b\\}$, $f = \\{(a_1,b),(a_2,b)\\}$",
     "why": "$a_1 \\ne a_2$를 같은 $b$로 보내는 상수함수라 단사가 아니므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1} = \\{(b,a_1),(b,a_2)\\}$",
     "why": "역그래프는 순서쌍의 두 성분을 뒤바꾼 것이므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1}$은 함수가 아니고, $f$는 가역이 아니다",
     "why": "$b$에 서로 다른 $a_1, a_2$가 대응하여 (F2)가 깨지고, 역그래프가 함수가 아니면 가역이 아니므로",
     "note": "$b$ 하나에 $a_1, a_2$ 두 값이 붙어 있다."
    },
    {
     "t": "s",
     "claim": "동치가 성립한다고 하면 모순",
     "why": "$b = f(a_1)$이면 $a_1 = f^{-1}(b)$이고 $b = f(a_2)$이면 $a_2 = f^{-1}(b)$이므로",
     "note": "$b = f(a_1)$에서 $a_1 = f^{-1}(b)$, $b = f(a_2)$에서 $a_2 = f^{-1}(b)$. 따라서 $a_1 = a_2$인데, 이는 가정에 모순이다."
    },
    {
     "t": "s",
     "claim": "$f^{-1}(b)$를 어느 값으로 해도 실패",
     "note": "$f^{-1}(b) = a_1$로 읽으면 $x = a_2$에서 “$b = f(a_2)$”는 참인데 “$a_2 = f^{-1}(b)$”는 거짓이다. $a_2$로 읽으면 $x = a_1$에서 같은 일이 생긴다."
    }
   ],
   "key": "$f$가 단사가 아니면 $f^{-1}$은 (F2)를 어겨서 $f^{-1}(y)$가 값 하나로 정해지지 않는다. 그러면 “$x = f^{-1}(y)$”라는 식이 모든 $x$에 대해 참일 수 없다. 단사를 깨는 가장 작은 예로 반증한다.",
   "answer": "일반적으로 거짓이다.",
   "boxes": [
    {
     "t": "b",
     "label": "가역이면 성립하는 이유 (보조정리 4.31)",
     "text": "$y = f(x) \\iff (x,y) \\in f \\iff (y,x) \\in f^{-1} \\iff x = f^{-1}(y)$. 마지막 $\\iff$에서 “$(y,x) \\in f^{-1}$이면 $f^{-1}(y)$는 곧 $x$”라고 읽으려면 $f^{-1}$이 (F2)를 만족해야, 즉 함수여야 한다. 위 반례는 정확히 이 자리를 깬다."
    },
    {
     "t": "b",
     "label": "연결",
     "text": "EX 4.12와 같은 교훈이다. (F2)가 없으면 $G(x)$ 표기가 여러 값으로 읽혀서 의미가 없어진다."
    }
   ]
  },
  {
   "num": "4.33",
   "badge": "LEM 4.33",
   "kind": "thm",
   "title": "전단사함수의 역은 함수이다",
   "unit": "07",
   "href": "ch07.html#c4-33",
   "statement": "<p>$f : A \\to B$가 전단사함수라 하자. 그러면 $f^{-1} : B \\to A$는 함수이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "$dom\\ f^{-1} = B$"
    },
    {
     "t": "s",
     "claim": "$dom\\ f^{-1} \\subset B$",
     "why": "$(y,x) \\in f^{-1}$이면 $(x,y) \\in f$이고 $ran\\ f \\subset B$이므로",
     "note": "$y \\in dom\\ f^{-1} \\Rightarrow (y,x) \\in f^{-1}$인 $x$가 있다 $\\Rightarrow (x,y) \\in f \\Rightarrow y \\in ran\\ f \\subset B$."
    },
    {
     "t": "s",
     "claim": "$B \\subset dom\\ f^{-1}$",
     "why": "$f$가 전사이면 모든 $y \\in B$에 $(x,y) \\in f$인 $x$가 있으므로",
     "note": "$y \\in B \\Rightarrow (x,y) \\in f$인 $x \\in A$가 있다 $\\Rightarrow (y,x) \\in f^{-1} \\Rightarrow y \\in dom\\ f^{-1}$."
    },
    {
     "t": "h",
     "text": "$ran\\ f^{-1} \\subset A$"
    },
    {
     "t": "s",
     "claim": "$x \\in ran\\ f^{-1}$이면 $x \\in A$",
     "why": "$(y,x) \\in f^{-1}$이면 $(x,y) \\in f$이고, $f$의 정의역은 $A$이므로",
     "note": "$(y,x) \\in f^{-1} \\Rightarrow (x,y) \\in f \\Rightarrow x \\in dom\\ f = A$."
    },
    {
     "t": "h",
     "text": "(F2)"
    },
    {
     "t": "s",
     "claim": "$(y,x_1),(y,x_2) \\in f^{-1}$이면 $x_1 = x_2$",
     "why": "$f$가 단사이면 같은 $y$로 가는 $x$는 하나뿐이므로",
     "note": "$(x_1,y),(x_2,y) \\in f$이므로 단사성에 의해 $x_1 = x_2$. (교재는 문자를 $(x,y_1),(x,y_2) \\in f^{-1}$로 쓴다. 이때 $x$가 $B$의 원소 역할이다.)"
    },
    {
     "t": "s",
     "claim": "$f^{-1} : B \\to A$는 함수",
     "why": "그래프 $f^{-1}$이 (F2)를 만족하고 $dom\\ f^{-1} = B$, $ran\\ f^{-1} \\subset A$이므로"
    }
   ],
   "key": "정리 4.8의 세 조건을 $f^{-1}$에 대해 확인한다. <b>전사는 “$dom\\ f^{-1} = B$”를, 단사는 $f^{-1}$의 (F2)를</b> 준다. $f^{-1}$은 정의 3.60에 의해 그래프다.",
   "boxes": [
    {
     "t": "b",
     "label": "4.33–4.35를 한 번에: 역을 취하면 성질이 자리를 바꾼다",
     "text": "<table><tr><th>$f$의 성질</th><th>$f^{-1}$에서 하는 일</th><th>쓰이는 곳</th></tr><tr><td>(SURJ) 전사</td><td>$dom\\ f^{-1} = B$, 즉 $f^{-1}$의 (F1)</td><td>4.33 ②, 4.35</td></tr><tr><td>(INJ) 단사</td><td>$f^{-1}$의 (F2)</td><td>4.33 ④, 4.35</td></tr><tr><td>(F1)</td><td>$f^{-1}$의 (SURJ)</td><td>4.34</td></tr><tr><td>(F2)</td><td>$f^{-1}$의 (INJ)</td><td>4.34</td></tr></table>4.33은 위 두 줄을 왼쪽→오른쪽으로, 4.35는 오른쪽→왼쪽으로, 4.34는 아래 두 줄을 읽는 것뿐이다."
    }
   ]
  },
  {
   "num": "4.34",
   "badge": "THM 4.34",
   "kind": "thm",
   "title": "전단사함수의 역은 전단사이다",
   "unit": "07",
   "href": "ch07.html#c4-34",
   "statement": "<p>$f : A \\to B$가 전단사함수라 하자. 그러면 $f^{-1} : B \\to A$는 전단사함수이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$f^{-1} : B \\to A$는 함수",
     "why": "전단사함수의 역그래프는 함수이므로"
    },
    {
     "t": "s",
     "claim": "전사: $x \\in A$이면 $f^{-1}(y) = x$인 $y \\in B$가 있다",
     "why": "$f$는 모든 $x \\in A$에 대해 $(x,y) \\in f$인 $y$가 있고, 역그래프는 두 성분을 뒤바꾼 것이므로",
     "note": "$f$의 (F1)로 $(x,y) \\in f$인 $y \\in B$가 있고, $(y,x) \\in f^{-1}$이므로 $f^{-1}(y) = x$."
    },
    {
     "t": "s",
     "claim": "단사: $(y_1,x),(y_2,x) \\in f^{-1}$이면 $y_1 = y_2$",
     "why": "$f$가 (F2)를 만족하므로",
     "note": "$(x,y_1),(x,y_2) \\in f$이므로 $f$의 (F2)에 의해 $y_1 = y_2$."
    }
   ],
   "key": "$f^{-1}$이 함수라는 건 4.33이 해결했다. 남은 전사·단사에는 $f$가 <b>함수라는 사실</b>((F1), (F2))이 쓰인다.",
   "boxes": [
    {
     "t": "b",
     "label": "문자 주의",
     "text": "교재는 단사 부분을 $(x_1,y),(x_2,y) \\in f^{-1}$로 쓴다. 이때 $x_1, x_2$는 $B$의 원소, $y$는 $A$의 원소다. 역함수 문제에서는 문자가 어느 집합에 사는지 먼저 확인하자."
    }
   ]
  },
  {
   "num": "4.35",
   "badge": "THM 4.35",
   "kind": "thm",
   "title": "가역이면 전단사이다",
   "unit": "07",
   "href": "ch07.html#c4-35",
   "statement": "<p>$f : A \\to B$가 가역함수라 하자. 그러면 $f : A \\to B$는 전단사이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$f^{-1} : B \\to A$는 함수",
     "why": "가역함수는 역그래프가 함수인 함수이므로"
    },
    {
     "t": "s",
     "claim": "$dom\\ f^{-1} = B$",
     "why": "$f^{-1} : B \\to A$의 정의역은 $B$이므로"
    },
    {
     "t": "s",
     "claim": "$ran\\ f = dom\\ f^{-1} = B$",
     "why": "역그래프의 정의역은 원래 그래프의 치역이므로"
    },
    {
     "t": "s",
     "claim": "$f$는 전사",
     "why": "$ran\\ f = B$이면 $f$는 전사이므로"
    },
    {
     "t": "s",
     "claim": "단사: $(x_1,y),(x_2,y) \\in f$이면 $x_1 = x_2$",
     "why": "$f^{-1}$이 (F2)를 만족하므로",
     "note": "$(y,x_1),(y,x_2) \\in f^{-1}$이고 $f^{-1}$이 함수이므로."
    }
   ],
   "key": "4.33의 표를 거꾸로 읽는다. $f^{-1}$의 (F1)에서 $f$의 전사가, $f^{-1}$의 (F2)에서 $f$의 단사가 나온다.",
   "boxes": [
    {
     "t": "b",
     "label": "정리",
     "text": "4.33과 4.35를 합치면 따름정리 4.36: <b>가역 $\\iff$ 전단사</b>."
    }
   ]
  },
  {
   "num": "4.36",
   "badge": "COR 4.36",
   "kind": "thm",
   "title": "가역과 전단사의 동치",
   "unit": "07",
   "href": "ch07.html#c4-36",
   "statement": "<p>$f : A \\to B$가 함수라 하자. 그러면 $f : A \\to B$가 가역인 것과 $f$가 전단사인 것은 동치이다. 또한 $f : A \\to B$가 가역이면 $f^{-1} : B \\to A$는 전단사함수이다.</p>",
   "label": "증명 (노트에 없음 — 앞 정리로부터)",
   "body": [
    {
     "t": "h",
     "text": "(⇐) $f$가 전단사이면 가역"
    },
    {
     "t": "s",
     "claim": "$f^{-1} : B \\to A$는 함수이다",
     "why": "$f$가 전단사이면 $f^{-1}$이 함수이므로",
     "note": "이것이 정의 4.30이 요구하는 조건 그대로이므로 $f$는 가역이다."
    },
    {
     "t": "h",
     "text": "(⇒) $f$가 가역이면 전단사"
    },
    {
     "t": "s",
     "claim": "$f$는 전단사이다",
     "why": "가역함수는 전단사이므로"
    },
    {
     "t": "h",
     "text": "마지막 주장"
    },
    {
     "t": "s",
     "claim": "$f$가 가역이면 $f^{-1} : B \\to A$는 전단사이다",
     "why": "$f$가 가역이면 $f$가 전단사이고, 전단사의 역은 다시 전단사이므로"
    }
   ],
   "added": true,
   "key": "노트는 증명을 적지 않았다. 4.33–4.35를 합치면 바로 나온다. 전단사 $\\Rightarrow$ 가역은 보조정리 4.33이 $f^{-1}$이 함수임을 주고, 가역 $\\Rightarrow$ 전단사는 정리 4.35이다. $f^{-1}$이 전단사라는 마지막 주장은 정리 4.34이다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "THM 4.37(1), COR 4.42, THM 4.47에서 “가역”과 “전단사”를 오갈 때 인용한다. COR 4.50의 이 카드 증명도 이 동치로 오간다."
    }
   ]
  },
  {
   "num": "4.37",
   "badge": "THM 4.37",
   "kind": "thm",
   "title": "역함수와의 합성은 항등함수",
   "unit": "07",
   "href": "ch07.html#c4-37",
   "statement": "<p>$f : A \\to B$가 가역함수라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>$f^{-1} \\circ f = I_A$이다</li>\n          <li>$f \\circ f^{-1} = I_B$이다.</li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) $f^{-1} \\circ f \\subset I_A$"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f^{-1} \\circ f$이면 $(x,z) \\in f$, $(z,y) \\in f^{-1}$인 $z$가 있다",
     "why": "$f^{-1} \\circ f$의 원소 $(x,y)$에는 $(x,z) \\in f$, $(z,y) \\in f^{-1}$인 $z$가 있으므로"
    },
    {
     "t": "s",
     "claim": "$(y,z) \\in f$",
     "why": "$(z,y) \\in f^{-1}$이면 $(y,z) \\in f$이므로"
    },
    {
     "t": "s",
     "claim": "$x = y$",
     "why": "$f$가 가역이면 단사이고, $(x,z), (y,z) \\in f$이면 $f(x) = z = f(y)$이므로"
    },
    {
     "t": "s",
     "claim": "$x \\in dom\\ f = A$이므로 $(x,y) = (x,x) \\in I_A$",
     "why": "함수 $f : A \\to B$의 정의역은 $A$이고, $I_A$는 $(x,x)$ 꼴 순서쌍들의 모임이므로"
    },
    {
     "t": "h",
     "text": "(1) $I_A \\subset f^{-1} \\circ f$"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in I_A$이면 $x = y \\in A$이므로 $(x,x) \\in f^{-1} \\circ f$를 보이면 충분하다",
     "why": "$I_A$는 $(x,x)$ 꼴 순서쌍들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$f(x) = z$, 즉 $(x,z) \\in f$인 $z$가 있다",
     "why": "$f$가 함수이고 $x \\in A$이면 $(x, f(x)) \\in f$이므로"
    },
    {
     "t": "s",
     "claim": "$(z,x) \\in f^{-1}$",
     "why": "$f$가 가역이면 $z = f(x)$일 때 $x = f^{-1}(z)$이므로",
     "note": "노트를 따라 보조정리 4.31(가역 가정)을 인용했지만, 이 줄은 역그래프의 정의 3.60만으로도 나온다: $(x,z) \\in f \\Rightarrow (z,x) \\in f^{-1}$."
    },
    {
     "t": "s",
     "claim": "$(x,x) \\in f^{-1} \\circ f$",
     "why": "$(x,z) \\in f$, $(z,x) \\in f^{-1}$인 $z$가 있으면 $(x,x) \\in f^{-1} \\circ f$이므로"
    },
    {
     "t": "h",
     "text": "(2) $f \\circ f^{-1} = I_B$"
    },
    {
     "t": "s",
     "claim": "(1)과 같은 순서로 두 포함을 보인다. $f \\circ f^{-1} \\subset I_B$: $(x,y) \\in f \\circ f^{-1}$이면 $(x,z) \\in f^{-1}$, $(z,y) \\in f$인 $z$가 있고, $(z,x) \\in f$이다",
     "why": "합성의 원소에는 중간 정거장 $z$가 있고, $(x,z) \\in f^{-1}$이면 $(z,x) \\in f$이므로",
     "note": "노트는 “(1)과 매우 유사하므로 생략”이라 적었다. 이 단계와 다음 두 단계는 (1)을 거울에 비춘 것이다."
    },
    {
     "t": "s",
     "claim": "$x = y$이고 $x \\in dom\\ f^{-1} = B$이므로 $(x,y) \\in I_B$",
     "why": "$(z,x), (z,y) \\in f$에 $f$의 (F2)를 쓰고, 함수 $f^{-1} : B \\to A$의 정의역은 $B$이므로"
    },
    {
     "t": "s",
     "claim": "$I_B \\subset f \\circ f^{-1}$: $(x,x) \\in I_B$($x \\in B$)이면 $z := f^{-1}(x)$로 $(x,z) \\in f^{-1}$이고 $x = f(z)$, 즉 $(z,x) \\in f$이므로 $(x,x) \\in f \\circ f^{-1}$",
     "why": "$f^{-1}$이 함수라 $z = f^{-1}(x)$가 있고, 가역이면 $z = f^{-1}(x) \\iff x = f(z)$이므로"
    }
   ],
   "added": true,
   "key": "집합 등식을 두 포함으로 나눠 그래프 수준에서 확인한다. (1)은 $f$의 단사성으로 $x = y$를 얻어 $I_A$ 안으로 들어가고, 거꾸로는 보조정리 4.31로 $(z,x) \\in f^{-1}$을 만들어 합성에 넣는다. (2)는 (1)과 역할만 바뀐다. 바뀌는 곳은 (INJ) 대신 $f$의 (F2)를 쓰는 것뿐이다.",
   "boxes": [
    {
     "t": "b",
     "label": "대안",
     "text": "연습문제 4.38은 같은 결론을 정리 4.13(함수의 상등)과 연습문제 4.29, 보조정리 4.31로 점별 증명한다."
    },
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "연습문제 4.44의 (⇒) 방향이 이 정리이다."
    }
   ]
  },
  {
   "num": "4.38",
   "badge": "EX 4.38",
   "kind": "ex",
   "title": "정리 4.13을 이용한 정리 4.37",
   "unit": "07",
   "href": "ch07.html#c4-38",
   "statement": "<p>정리 4.13을 이용하여 정리 4.37을 증명하라.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$f^{-1} : B \\to A$는 함수",
     "why": "$f$가 가역이면 $f^{-1}$이 $B$에서 $A$로 가는 함수이므로"
    },
    {
     "t": "h",
     "text": "(1) $f^{-1} \\circ f = I_A$"
    },
    {
     "t": "s",
     "claim": "$f^{-1} \\circ f : A \\to A$와 $I_A : A \\to A$가 모두 함수이다",
     "why": "함수의 합성은 함수이고, 항등함수 $I_A$도 $A$에서 $A$로 가는 함수이므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1} \\circ f(x) = I_A(x)\\ \\ \\forall x \\in A$를 보이면 충분하다",
     "why": "정의역과 공역이 같은 두 함수는 모든 점에서 값이 같으면 같으므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1} \\circ f(x) = f^{-1}(f(x))$",
     "why": "합성함수의 값은 $g \\circ f(x) = g(f(x))$이므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1}(f(x)) = x$",
     "why": "$f$가 가역이면 $y = f(x)$일 때 $x = f^{-1}(y)$이므로 $y = f(x)$를 대입하면"
    },
    {
     "t": "s",
     "claim": "$f^{-1} \\circ f(x) = x = I_A(x)$이므로 $f^{-1} \\circ f = I_A$",
     "why": "$I_A(x) = x$이고 두 함수의 값이 모든 점에서 같으면 두 함수가 같으므로"
    },
    {
     "t": "h",
     "text": "(2) $f \\circ f^{-1} = I_B$"
    },
    {
     "t": "s",
     "claim": "$f \\circ f^{-1} : B \\to B$와 $I_B : B \\to B$가 함수이고, $f \\circ f^{-1}(y) = I_B(y)\\ \\ \\forall y \\in B$를 보이면 충분하다",
     "why": "합성은 함수이고, 정의역·공역이 같은 두 함수는 값이 모두 같으면 같으므로"
    },
    {
     "t": "s",
     "claim": "$y \\in B$에 대해 $x := f^{-1}(y) \\in A$",
     "why": "$f^{-1}$이 $B$에서 $A$로 가는 함수이므로"
    },
    {
     "t": "s",
     "claim": "$f \\circ f^{-1}(y) = f(f^{-1}(y)) = f(x) = y$",
     "why": "합성함수의 값은 $g \\circ f(x) = g(f(x))$이고, $f$가 가역이면 $x = f^{-1}(y)$일 때 $y = f(x)$이므로"
    },
    {
     "t": "s",
     "claim": "$f \\circ f^{-1}(y) = y = I_B(y)$이므로 $f \\circ f^{-1} = I_B$",
     "why": "$I_B(y) = y$이고 두 함수의 값이 모든 점에서 같으면 두 함수가 같으므로"
    }
   ],
   "added": true,
   "key": "두 함수가 같음은 정리 4.13으로 “모든 점에서 값이 같음”으로 바뀐다. 값은 연습문제 4.29로 합성을 풀고, 보조정리 4.31로 $f^{-1}(f(x)) = x$를 얻는다.",
   "boxes": [
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "합성 등식은 “정리 4.27로 함수임을 확인 → 정리 4.13으로 점별 비교 → 연습문제 4.29로 풀기” 세 줄 틀로 쓴다."
    }
   ]
  },
  {
   "num": "4.39",
   "badge": "THM 4.39",
   "kind": "thm",
   "title": "양쪽 역이 있으면 전단사이다",
   "unit": "07",
   "href": "ch07.html#c4-39",
   "statement": "<p>$f : A \\to B$와 $g : B \\to A$가 함수라 하자. $g \\circ f = I_A$이고 $f \\circ g = I_B$라 가정하자. 그러면 $f : A \\to B$는 전단사이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "단사"
    },
    {
     "t": "s",
     "claim": "$(x_1,y),(x_2,y) \\in f$를 잡는다"
    },
    {
     "t": "s",
     "claim": "$(y,g(y)) \\in g$",
     "why": "$g$가 함수이고 $y \\in B$이면 $(y,g(y)) \\in g$이므로",
     "note": "$y \\in ran\\ f \\subset B = dom\\ g$이므로."
    },
    {
     "t": "s",
     "claim": "$(x_1,g(y)),(x_2,g(y)) \\in g \\circ f$",
     "why": "합성의 원소는 $(x,z) \\in f$, $(z,y) \\in g$인 $z$가 있는 것이므로",
     "note": "중간 정거장 $z = y$를 쓴다."
    },
    {
     "t": "s",
     "claim": "$(x_1,g(y)),(x_2,g(y)) \\in I_A$",
     "why": "$g \\circ f = I_A$이므로"
    },
    {
     "t": "s",
     "claim": "$x_1 = g(y) = x_2$",
     "why": "$I_A$의 원소는 $(t,t)$ 꼴이어서 두 성분이 같고, 순서쌍이 같으면 성분이 같으므로",
     "note": "$I_A$의 원소는 $(t,t)$ 꼴이라 두 성분이 같다."
    },
    {
     "t": "h",
     "text": "전사"
    },
    {
     "t": "s",
     "claim": "$y \\in B$이면 $(y,y) \\in I_B = f \\circ g$",
     "why": "$I_B$는 $(y,y)$ 꼴 순서쌍들의 모임이고 $f \\circ g = I_B$이므로"
    },
    {
     "t": "s",
     "claim": "$(y,z) \\in g,\\ (z,y) \\in f$인 $z$가 있다",
     "why": "합성의 원소는 $(y,z) \\in g$, $(z,y) \\in f$인 $z$가 있는 것이므로",
     "note": "$z \\in ran\\ g \\subset A$."
    },
    {
     "t": "s",
     "claim": "$y = f(z)$이고 $z \\in A \\Rightarrow$ 전사",
     "why": "$y = f(z) \\iff (z,y) \\in f$이고, 모든 $y \\in B$에 대해 이런 $z \\in A$가 있으므로"
    }
   ],
   "key": "<b>단사</b>는 $g \\circ f = I_A$에서: $x_1, x_2$가 같은 $y$로 가면, $g$로 되돌릴 때 둘 다 $g(y)$로 가는데 $g \\circ f = I_A$라서 각자 제자리로 와야 한다. 그러니 $x_1 = g(y) = x_2$. <b>전사</b>는 $f \\circ g = I_B$에서: $y$를 $g$로 보냈다가 $f$로 가져오면 $y$이므로 $g(y)$가 $y$의 원상이다.",
   "boxes": [
    {
     "t": "b",
     "label": "더 정확히",
     "text": "단사에는 왼쪽 역($g \\circ f = I_A$)만, 전사에는 오른쪽 역($f \\circ g = I_B$)만 필요하다(EX 4.40, 4.41). 역방향은 정리 4.47(단사와 왼쪽 역)과 정리 4.65(전사와 오른쪽 역, <b>선택공리 사용</b>)."
    }
   ]
  },
  {
   "num": "4.40",
   "badge": "EX 4.40",
   "kind": "ex",
   "title": "왼쪽 역이 있으면 단사이다",
   "unit": "07",
   "href": "ch07.html#c4-40",
   "statement": "<p>$f : A \\to B$와 $g : B \\to A$가 함수라 하자. $g \\circ f = I_A$라 가정하자. 그러면 $f$는 단사이다.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$f(x_1) = f(x_2)$라 하면 $g(f(x_1)) = g(f(x_2))$",
     "why": "$g$가 $B$에서 $A$로 가는 함수이면 같은 값에 $g$를 취하면 같은 값이므로",
     "note": "$f(x_i) \\in B = dom\\ g$이므로 $g$를 적용할 수 있다."
    },
    {
     "t": "s",
     "claim": "$g \\circ f(x_1) = g \\circ f(x_2)$",
     "why": "합성함수의 값은 $g \\circ f(x) = g(f(x))$이므로"
    },
    {
     "t": "s",
     "claim": "$I_A(x_1) = I_A(x_2)$",
     "why": "가정에서 $g \\circ f = I_A$이므로"
    },
    {
     "t": "s",
     "claim": "$x_1 = x_2$",
     "why": "$I_A(x) = x$이므로"
    },
    {
     "t": "s",
     "claim": "$f$는 단사이다",
     "why": "$f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$가 성립하면 단사이므로"
    }
   ],
   "added": true,
   "key": "(INJ)의 “$f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$” 꼴을 확인한다. 양변에 $g$를 씌우면 $g \\circ f$가 나오고, $g \\circ f = I_A$가 $x_i$를 도로 꺼내 준다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "정리 4.47의 (⇐) 방향이 이 연습문제이다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "왼쪽 역은 단사만 주고 전사는 주지 않는다. 전사는 오른쪽 역(EX 4.41)의 몫이다."
    }
   ]
  },
  {
   "num": "4.41",
   "badge": "EX 4.41",
   "kind": "ex",
   "title": "오른쪽 역이 있으면 전사이다",
   "unit": "07",
   "href": "ch07.html#c4-41",
   "statement": "<p>$f : A \\to B$와 $g : B \\to A$가 함수라 하자. $f \\circ g = I_B$라 가정하자. 그러면 $f$는 전사이다.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$y \\in B$를 잡으면 $y = I_B(y) = f \\circ g(y)$",
     "why": "$I_B(y) = y$이고 가정에서 $f \\circ g = I_B$이므로"
    },
    {
     "t": "s",
     "claim": "$f \\circ g(y) = f(g(y))$",
     "why": "합성함수의 값은 $f \\circ g(y) = f(g(y))$이므로",
     "note": "따라서 $y = f(g(y))$이다."
    },
    {
     "t": "s",
     "claim": "$g(y) \\in A$",
     "why": "$g$가 $B$에서 $A$로 가는 함수이므로"
    },
    {
     "t": "s",
     "claim": "$y$는 $A$의 원소 $g(y)$의 상이다",
     "why": "①, ②, ③을 합치면"
    },
    {
     "t": "s",
     "claim": "$f$는 전사이다",
     "why": "$y \\in B$가 임의이고 각각 원상 $g(y)$를 가지므로 전사의 정의에 의해",
     "note": "$g(y)$가 원상을 구체적으로 만들어 주므로 선택공리가 필요 없다."
    }
   ],
   "added": true,
   "key": "(SURJ)는 “모든 $y \\in B$의 원상이 있다”이다. $f \\circ g = I_B$로 $y = f(g(y))$를 얻으면, $g(y)$ 자체가 $y$의 원상이다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "REM 4.48, 정리 4.65의 (⇐). 역방향(전사 $\\Rightarrow$ 오른쪽 역 존재)은 선택공리가 필요해서 정리 4.65에서 다룬다."
    }
   ]
  },
  {
   "num": "4.42",
   "badge": "COR 4.42",
   "kind": "thm",
   "title": "양쪽 역은 역함수이다",
   "unit": "07",
   "href": "ch07.html#c4-42",
   "statement": "<p>$f : A \\to B$와 $g : B \\to A$가 함수라 하자. $g \\circ f = I_A$이고 $f \\circ g = I_B$이면, $f$는 가역이고 $f^{-1} = g$이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$f$는 전단사이다",
     "why": "$g \\circ f = I_A$, $f \\circ g = I_B$이면 $f$가 단사이면서 전사이므로"
    },
    {
     "t": "s",
     "claim": "$f$는 가역이고 $f^{-1} : B \\to A$는 (전단사) 함수이다",
     "why": "전단사함수는 가역이고 그 역함수도 전단사이므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1}(y) = g(y)\\ \\ \\forall y \\in B$를 보이면 충분하다",
     "why": "$f^{-1}$, $g$가 모두 $B \\to A$이고, 정의역과 공역이 같은 두 함수는 값이 모두 같으면 같으므로",
     "note": "이제 $f^{-1} = g$만 남았다."
    },
    {
     "t": "s",
     "claim": "$y \\in B$에 대해 $x_1 := f^{-1}(y)$, $x_2 := g(y)$",
     "why": "$f^{-1}$과 $g$가 모두 $B$에서 $A$로 가는 함수이므로"
    },
    {
     "t": "s",
     "claim": "$y = f(x_1)$",
     "why": "$f$가 가역이면 $x_1 = f^{-1}(y)$일 때 $y = f(x_1)$이므로"
    },
    {
     "t": "s",
     "claim": "$g(y) = g \\circ f(x_1) = I_A(x_1) = x_1$",
     "why": "⑤와 $g \\circ f(x) = g(f(x))$, 그리고 $g \\circ f = I_A$, $I_A(x) = x$이므로"
    },
    {
     "t": "s",
     "claim": "$x_1 = x_2$, 즉 $f^{-1}(y) = g(y)$",
     "why": "⑥에서 $g(y) = x_1$이고 $x_2 = g(y)$이므로"
    }
   ],
   "added": true,
   "key": "정리 4.39와 따름정리 4.36이 “$f$는 가역”까지 해 준다. 남는 것은 $f^{-1} = g$인데, 두 함수가 같다는 것은 정리 4.13으로 점별 비교로 바꾼다. $y = f(x_1)$에 $g$를 씌우면 $x_1$이 도로 나와 $g(y) = f^{-1}(y)$이다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "역함수는 유일하다는 뜻이기도 하다. 연습문제 4.44에서 바로 쓰인다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "$g \\circ f = I_A$를 그래프 등식이 아니라 “$g(f(x)) = x$”로 점별 해석해서 쓴다 (정리 4.13 + 연습문제 4.29)."
    }
   ]
  },
  {
   "num": "4.43·4.44",
   "badge": "COR / EX 4.43 · 4.44",
   "kind": "thm",
   "title": "가역성의 특징화",
   "unit": "07",
   "href": "ch07.html#c4-43",
   "statement": "<div class=\"fc-sub\"><span class=\"fc-sub-tag\">COR 4.43</span><p>$f : A \\to B$가 함수라 하자. 그러면 $f : A \\to B$가 가역인 것은, $g \\circ f = I_A$이고 $f \\circ g = I_B$를 만족하는 함수 $g : B \\to A$가 존재하는 것과 동치이다. 또한 이때 $g = f^{-1}$이다.</p></div><div class=\"fc-sub\"><span class=\"fc-sub-tag\">EX 4.44</span><p>따름정리 4.43을 증명하라.</p></div>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(⇒) $f$가 가역이면 그러한 $g$가 있다"
    },
    {
     "t": "s",
     "claim": "$g := f^{-1}$로 두면 $g : B \\to A$는 함수이다",
     "why": "$f$가 가역이면 $f^{-1}$이 $B$에서 $A$로 가는 함수이므로"
    },
    {
     "t": "s",
     "claim": "$g \\circ f = f^{-1} \\circ f = I_A$이고 $f \\circ g = f \\circ f^{-1} = I_B$",
     "why": "$f$가 가역이면 $f^{-1} \\circ f = I_A$이고 $f \\circ f^{-1} = I_B$이므로"
    },
    {
     "t": "s",
     "claim": "그러한 $g$가 존재하고 $g = f^{-1}$이다",
     "why": "①과 ②를 합치면"
    },
    {
     "t": "h",
     "text": "(⇐) 그러한 $g$가 있으면 $f$는 가역"
    },
    {
     "t": "s",
     "claim": "$f$는 가역이고 $f^{-1} = g$이다",
     "why": "$g \\circ f = I_A$, $f \\circ g = I_B$이면 $f$가 가역이고 $f^{-1} = g$이므로"
    }
   ],
   "added": true,
   "key": "따름정리 4.43의 증명이 연습문제 4.44이다. (⇒)는 $g = f^{-1}$으로 잡고 정리 4.37을 읽으면 되고, (⇐)는 따름정리 4.42 그대로이다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "역함수가 “$g \\circ f = I_A$이고 $f \\circ g = I_B$인 $g$”로 특징지어진다는 뜻이다. 후보 $g$를 찾아 두 합성만 확인하면 가역성과 $f^{-1} = g$가 함께 나온다. 정리 4.47의 (4.8)도 이 따름정리를 인용한다."
    }
   ]
  },
  {
   "num": "4.45",
   "badge": "EX 4.45",
   "kind": "ex",
   "title": "역함수 자체도 가역이다",
   "unit": "07",
   "href": "ch07.html#c4-45",
   "statement": "<p>$f : A \\to B$가 가역함수라 하자. 그러면 $f^{-1} : B \\to A$는 함수이다. $f^{-1} : B \\to A$가 가역임을 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$f^{-1} : B \\to A$는 함수",
     "why": "$f$가 가역이면 역그래프가 함수이므로"
    },
    {
     "t": "s",
     "claim": "보일 것: $(f^{-1})^{-1} : A \\to B$가 함수",
     "why": "$f^{-1}$이 가역이려면 그 역그래프가 함수여야 하므로",
     "note": "정의역·공역 자리가 바뀐다는 점에 주의: $f^{-1} : B \\to A$의 역은 $A \\to B$다."
    },
    {
     "t": "s",
     "claim": "$(f^{-1})^{-1} = f$",
     "why": "역그래프의 역그래프는 원래 그래프이므로"
    },
    {
     "t": "s",
     "claim": "$f : A \\to B$는 함수이므로 $f^{-1}$은 가역",
     "why": "$(f^{-1})^{-1} : A \\to B$가 함수이면 $f^{-1}$은 가역이고, ③에서 그것은 $f$이므로"
    }
   ],
   "key": "정의 4.30을 $f$ 대신 $f^{-1}$에 적용한다: “$f^{-1}$이 가역 $\\iff (f^{-1})^{-1} : A \\to B$가 함수”. 그리고 $(f^{-1})^{-1} = f$.",
   "boxes": [
    {
     "t": "b",
     "label": "다른 풀이",
     "text": "4.35로 $f$가 전단사 $\\to$ 4.34로 $f^{-1}$이 전단사 $\\to$ 4.33을 $f^{-1}$에 적용하면 $(f^{-1})^{-1}$이 함수 $\\to$ $f^{-1}$은 가역. 교재 풀이가 훨씬 짧다."
    }
   ]
  },
  {
   "num": "4.47",
   "badge": "THM 4.47",
   "kind": "thm",
   "title": "단사성과 왼쪽 역함수",
   "unit": "07",
   "href": "ch07.html#c4-47",
   "statement": "<p>$f : A \\to B$가 함수이고 $A \\neq \\emptyset$이라 가정하자. 그러면 $f : A \\to B$가 단사인 것은 $f : A \\to B$의 왼쪽 역함수가 존재하는 것, 즉 $g \\circ f = I_A$를 만족하는 함수 $g : B \\to A$가 존재하는 것과 동치이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(⇐) 왼쪽 역함수가 있으면 단사"
    },
    {
     "t": "s",
     "claim": "$g \\circ f = I_A$인 $g : B \\to A$가 있으면 $f$는 단사이다",
     "why": "왼쪽 역함수가 있는 함수는 단사이므로"
    },
    {
     "t": "h",
     "text": "(⇒) 단사이면 왼쪽 역함수가 있다: 준비"
    },
    {
     "t": "s",
     "claim": "$C := ran\\ f$라 하면 $f : A \\to C$는 함수이다",
     "why": "치역을 포함하는 모임으로 공역을 바꿔도 함수이고 $ran\\ f \\subset C$이므로"
    },
    {
     "t": "s",
     "claim": "$f : A \\to C$는 전단사이다",
     "why": "단사가 가정이고, 공역이 치역과 같으면 전사이므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1} : C \\to A$는 전단사 함수이다",
     "why": "전단사함수의 역은 전단사함수이므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1}(f(x)) = I_A(x)\\ \\ \\forall x \\in A$ (4.8)",
     "why": "가역이면 $f^{-1} \\circ f = I_A$이고 $f^{-1} \\circ f(x) = f^{-1}(f(x))$이므로"
    },
    {
     "t": "h",
     "text": "$g$를 만든다"
    },
    {
     "t": "s",
     "claim": "$a \\in A$를 하나 잡고 상수함수 $K_a : B - C \\to A$를 만든다",
     "why": "$A \\neq \\emptyset$이면 $a \\in A$를 잡을 수 있고, 상수함수는 $B - C$의 모든 원소를 $a$로 보내므로",
     "note": "$K_a = \\{(x,a) : x \\in B - C\\}$이다."
    },
    {
     "t": "s",
     "claim": "$g := f^{-1} \\cup K_a$는 함수 $g : B \\to A$이다",
     "why": "정의역이 서로소인 두 함수의 합집합은 함수이고 $C \\cup (B - C) = B$이므로",
     "note": "$f^{-1} : C \\to A$와 $K_a : B - C \\to A$의 정의역이 서로소이므로 붙일 수 있다."
    },
    {
     "t": "h",
     "text": "$g \\circ f = I_A$를 확인한다"
    },
    {
     "t": "s",
     "claim": "$g \\circ f(x) = I_A(x)\\ \\ \\forall x \\in A$를 보이면 충분하다",
     "why": "정의역과 공역이 같은 두 함수는 모든 점에서 값이 같으면 같으므로",
     "note": "$g \\circ f : A \\to A$는 정리 4.27로 함수이다."
    },
    {
     "t": "s",
     "claim": "$g \\circ f(x) = g(f(x))$",
     "why": "합성함수의 값은 $g \\circ f(x) = g(f(x))$이므로"
    },
    {
     "t": "s",
     "claim": "$g(f(x)) = f^{-1}(f(x))$",
     "why": "$f(x) \\in ran\\ f = C$이면 $g$의 값은 $f^{-1}$의 값과 같으므로"
    },
    {
     "t": "s",
     "claim": "$f^{-1}(f(x)) = I_A(x)$",
     "why": "⑤에서 $f^{-1}(f(x)) = I_A(x)$를 보였으므로"
    }
   ],
   "added": true,
   "key": "단사 함수는 치역 $C = ran\\ f$로 가는 전단사이므로 $C$ 위에서는 역이 있다. $B - C$ 쪽은 상수함수 $K_a$로 아무 값이나 채워 $B$ 전체의 함수 $g$를 만든다. 비어 있지 않은 $A$가 필요한 곳은 $a \\in A$ 하나를 잡는 이 대목뿐이다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "$A \\neq \\emptyset$가 꼭 필요하다. $A = \\emptyset$이고 $B \\neq \\emptyset$이면 $g : B \\to \\emptyset$인 함수가 없어 왼쪽 역이 존재할 수 없는데, 공집합에서 출발하는 $f$는 자동으로 단사이다."
    },
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "REM 4.48의 짝: 전사 $\\Rightarrow$ 오른쪽 역은 같은 구성으로는 안 되고 선택공리가 필요하다."
    }
   ]
  },
  {
   "num": "4.49",
   "badge": "THM 4.49",
   "kind": "thm",
   "title": "합성은 단사성·전사성을 보존한다",
   "unit": "07",
   "href": "ch07.html#c4-49",
   "statement": "<p>$f : A \\to B$와 $g : B \\to C$가 함수라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>$f$와 $g$가 단사이면 $g \\circ f$는 단사이다</li>\n          <li>$f$와 $g$가 전사이면 $g \\circ f$는 전사이다</li>\n          <li>$f$와 $g$가 전단사이면 $g \\circ f$는 전단사이다.</li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "p",
     "text": "먼저 정리 4.27에 의해 $g \\circ f : A \\to C$는 함수다."
    },
    {
     "t": "h",
     "text": "(1) 단사"
    },
    {
     "t": "s",
     "claim": "$(x_1,y),(x_2,y) \\in g \\circ f$이면 $z_1, z_2$가 있다",
     "why": "합성의 원소는 $(x,z) \\in f$, $(z,y) \\in g$인 $z$가 있는 것이므로",
     "note": "$(x_1,z_1) \\in f,\\ (z_1,y) \\in g$ 그리고 $(x_2,z_2) \\in f,\\ (z_2,y) \\in g$."
    },
    {
     "t": "s",
     "claim": "$z_1 = z_2$",
     "why": "$g$가 단사이면 같은 $y$로 가는 원소는 하나뿐이므로",
     "note": "$(z_1,y),(z_2,y) \\in g$로 같은 $y$에 도착하므로."
    },
    {
     "t": "s",
     "claim": "$x_1 = x_2$",
     "why": "$f$가 단사이면 같은 $z$로 가는 원소는 하나뿐이므로",
     "note": "$(x_1,z_1) \\in f$이고 $(x_2,z_1) = (x_2,z_2) \\in f$이므로."
    },
    {
     "t": "h",
     "text": "(2) 전사"
    },
    {
     "t": "s",
     "claim": "$z \\in C$이면 $(y,z) \\in g$인 $y \\in B$가 있다",
     "why": "$g$가 전사이면 모든 $z \\in C$에 $(y,z) \\in g$인 $y$가 있으므로"
    },
    {
     "t": "s",
     "claim": "$(x,y) \\in f$인 $x \\in A$가 있다",
     "why": "$f$가 전사이면 모든 $y \\in B$에 $(x,y) \\in f$인 $x$가 있으므로"
    },
    {
     "t": "s",
     "claim": "$(x,z) \\in g \\circ f \\Rightarrow$ 전사",
     "why": "합성의 원소는 $(x,y) \\in f$, $(y,z) \\in g$인 $y$가 있는 것이므로"
    },
    {
     "t": "h",
     "text": "(3)"
    },
    {
     "t": "p",
     "text": "(1)과 (2)를 합친다."
    }
   ],
   "key": "두 경우 모두 <b>바깥 함수 $g$부터 거꾸로</b> 처리한다. 단사는 $g$의 단사로 중간 정거장을 맞추고, 그다음 $f$의 단사로 출발점을 맞춘다. 전사는 $C$에서 출발해 $g$, $f$ 순서로 원상을 찾아 내려온다.",
   "boxes": [
    {
     "t": "b",
     "label": "자주 나오는 역방향 질문",
     "text": "• $g \\circ f$ 단사 $\\Rightarrow f$ 단사: $f(x_1) = f(x_2)$이면 $g(f(x_1)) = g(f(x_2))$이므로 $x_1 = x_2$. ($g$는 단사가 아닐 수 있다.)<br>• $g \\circ f$ 전사 $\\Rightarrow g$ 전사: $z = g(f(x))$이고 $f(x) \\in B$. ($f$는 전사가 아닐 수 있다.)<br>• 반례 하나로 둘 다: $A = C = \\{1\\}$, $B = \\{1,2\\}$, $f(1) = 1$, $g(1) = g(2) = 1$. $g \\circ f = I_{\\{1\\}}$은 전단사지만 $g$는 단사가 아니고 $f$는 전사가 아니다."
    }
   ]
  },
  {
   "num": "4.50",
   "badge": "COR 4.50",
   "kind": "thm",
   "title": "가역함수의 합성",
   "unit": "07",
   "href": "ch07.html#c4-50",
   "statement": "<p>$f : A \\to B$와 $g : B \\to C$가 가역함수라 하자. 그러면 $g \\circ f : A \\to C$는 가역함수이다.</p>",
   "label": "증명 (노트에 없음 — 앞 결과로부터)",
   "body": [
    {
     "t": "s",
     "claim": "$f$와 $g$는 전단사이다",
     "why": "가역이면 전단사이므로"
    },
    {
     "t": "s",
     "claim": "$g \\circ f : A \\to C$는 전단사이다",
     "why": "전단사함수의 합성은 전단사이므로",
     "note": "정리 4.49 앞머리에서 $g \\circ f$가 함수임은 정리 4.27로 이미 확인되어 있다."
    },
    {
     "t": "s",
     "claim": "$g \\circ f$는 가역이다",
     "why": "전단사이면 가역이므로"
    }
   ],
   "added": true,
   "key": "노트는 증명을 적지 않았다. 가역을 전단사로 바꾸고(4.36), 전단사의 합성이 전단사임(4.49)을 쓴 뒤, 다시 가역으로 돌아온다(4.36).",
   "boxes": [
    {
     "t": "b",
     "label": "더 짧은 길",
     "text": "정리 3.62(3)에 의해 $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$이다. $g^{-1} : C \\to B$와 $f^{-1} : B \\to A$가 함수이므로 정리 4.27로 $f^{-1} \\circ g^{-1} : C \\to A$는 함수이고, 정의 4.30에 의해 $g \\circ f$는 가역이다. 노트에 없는 길이며 참고용이다."
    }
   ]
  },
  {
   "num": "4.54",
   "badge": "THM 4.54",
   "kind": "thm",
   "title": "상등한 모임의 상",
   "unit": "08",
   "href": "ch08.html#c4-54",
   "statement": "<p>$f : A \\to B$를 함수라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>$C \\subset A$이고 $D \\subset A$이면,\n            <div class=\"math-display\">$$C = D \\implies \\hat{f}(C) = \\hat{f}(D)$$</div>\n          </li>\n          <li>$C \\subset B$이고 $D \\subset B$이면,\n            <div class=\"math-display\">$$C = D \\implies \\check{f}(C) = \\check{f}(D).$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "p",
     "text": "(2)는 (1)과 같은 방식(역상의 정의를 쓴다)이므로 (1)만 증명한다."
    },
    {
     "t": "s",
     "claim": "$C = D$이면 모든 $x$에 대해 $x \\in C \\iff x \\in D$",
     "why": "외연공리에 의해",
     "note": "가정 $C = D$를 “원소가 같다”는 말로 풀어 쓴다."
    },
    {
     "t": "s",
     "claim": "$y \\in \\hat{f}(C) \\iff \\exists x \\in C \\ni y = f(x)$",
     "why": "직상 $\\hat{f}(C)$는 $C$의 원소들의 상의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff \\exists x \\in D \\ni y = f(x)$",
     "why": "①에서 $x \\in C \\iff x \\in D$이므로",
     "note": "“$\\exists x \\in C$”는 “$\\exists x\\,(x \\in C$ 이고 …$)$”이므로 $x \\in C \\iff x \\in D$를 그대로 대입할 수 있다."
    },
    {
     "t": "s",
     "claim": "$\\iff y \\in \\hat{f}(D)$",
     "why": "$\\hat{f}(D)$는 $D$의 원소들의 상의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$\\hat{f}(C) = \\hat{f}(D)$",
     "why": "모든 $y$에 대해 $y \\in \\hat{f}(C) \\iff y \\in \\hat{f}(D)$이므로 외연공리에 의해",
     "note": "모든 $y$에 대해 $y \\in \\hat{f}(C) \\iff y \\in \\hat{f}(D)$이므로 두 모임은 같다."
    }
   ],
   "added": true,
   "key": "$C = D$이면 외연공리로 “$x \\in C \\iff x \\in D$”이다. 직상의 정의 속 “$\\exists x \\in C$”에서 $C$를 $D$로 바꿔 쓰기만 하면 된다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "정리 4.57에서 $\\hat{f}$가 (F2)를 만족함을 보일 때 쓴다. $C_1 = C_2 \\Rightarrow \\hat{f}(C_1) = \\hat{f}(C_2)$가 바로 “같은 입력은 같은 출력”이다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "역방향은 성립하지 않는다 (주의 4.55, 연습문제 4.56)."
    }
   ]
  },
  {
   "num": "4.56",
   "badge": "EX 4.56",
   "kind": "ex",
   "title": "정리 4.54의 역",
   "unit": "08",
   "href": "ch08.html#c4-56",
   "statement": "<p>$f : A \\to B$를 함수라 하자. 그러면 다음 명제들을 증명하거나 반증하라:</p>\n        <ol class=\"paren\">\n          <li>$C \\subset A$이고 $D \\subset A$이면,\n            <div class=\"math-display\">$$\\hat{f}(C) = \\hat{f}(D) \\implies C = D$$</div>\n          </li>\n          <li>$C \\subset B$이고 $D \\subset B$이면,\n            <div class=\"math-display\">$$\\check{f}(C) = \\check{f}(D) \\implies C = D.$$</div>\n          </li>\n        </ol>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$A = \\{1,2\\}$, $B = \\{3,4\\}$, $f = \\{(1,3),(2,3)\\} : A \\to B$를 잡는다",
     "why": "$f$는 $A$의 모든 원소를 $3$으로 보내는 함수이므로",
     "note": "상수함수이므로 $ran\\ f = \\{3\\}$이다. 이 하나로 (1), (2) 두 반례를 모두 만든다."
    },
    {
     "t": "h",
     "text": "(1) $\\hat{f}(C) = \\hat{f}(D) \\Rightarrow C = D$는 거짓"
    },
    {
     "t": "s",
     "claim": "$C = \\{1\\}$, $D = \\{2\\}$는 $A$의 부분모임이다",
     "why": "$1, 2 \\in A$이므로"
    },
    {
     "t": "s",
     "claim": "$\\hat{f}(C) = \\{f(1)\\} = \\{3\\} = \\{f(2)\\} = \\hat{f}(D)$",
     "why": "직상은 각 원소의 상들의 모임이므로",
     "note": "두 원소가 같은 값 3으로 간다."
    },
    {
     "t": "s",
     "claim": "그러나 $C = \\{1\\} \\neq \\{2\\} = D$",
     "why": "$1 \\in C$이지만 $1 \\notin D$이므로 외연공리에 의해"
    },
    {
     "t": "h",
     "text": "(2) $\\check{f}(C) = \\check{f}(D) \\Rightarrow C = D$는 거짓"
    },
    {
     "t": "s",
     "claim": "$C = \\{4\\}$, $D = \\emptyset$는 $B$의 부분모임이다",
     "why": "$4 \\in B$이고 공집합은 모든 모임의 부분모임이므로"
    },
    {
     "t": "s",
     "claim": "$4 \\notin ran\\ f = \\{3\\}$이므로 $\\check{f}(C) = \\check{f}(\\{4\\}) = \\emptyset$",
     "why": "$\\check{f}(C)$는 상이 $C$에 속하는 $x \\in A$들의 모임이고 $4$는 $f$의 값이 아니므로",
     "note": "$f(x) = 4$인 $x \\in A$가 없으므로 원상이 비어 있다."
    },
    {
     "t": "s",
     "claim": "$\\check{f}(D) = \\check{f}(\\emptyset) = \\emptyset$",
     "why": "$\\check{f}(\\emptyset)$은 상이 $\\emptyset$에 속하는 $x$들의 모임이고 $\\emptyset$에는 원소가 없으므로",
     "note": "공집합에는 $y$로 잡을 원소가 없으므로 공허하게 $\\emptyset$이다."
    },
    {
     "t": "s",
     "claim": "$\\check{f}(C) = \\emptyset = \\check{f}(D)$이지만 $C = \\{4\\} \\neq \\emptyset = D$",
     "why": "$4 \\in \\{4\\}$이고 $4 \\notin \\emptyset$이므로"
    }
   ],
   "added": true,
   "key": "(1)은 서로 다른 두 원소를 같은 곳으로 보내고, (2)는 치역 밖의 원소와 공집합이 모두 역상이 $\\emptyset$이 되는 상수함수를 쓴다.",
   "answer": "두 명제 모두 거짓 — 상수함수 $f = \\{(1,3),(2,3)\\}$ 하나로 두 반례를 만든다",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "주의 4.55 (“상은 모임을 결정하지 않는다”)의 구체적 확인이다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "(1)의 반례는 단사가 아닌 함수, (2)의 반례는 전사가 아닌 함수가 필요하다. 상수함수 하나가 둘 다 해결한다."
    }
   ]
  },
  {
   "num": "4.57",
   "badge": "THM 4.57",
   "kind": "thm",
   "title": "멱집합 사이의 함수로서의 상",
   "unit": "08",
   "href": "ch08.html#c4-57",
   "statement": "<p>$A$와 $B$를 집합이라 하고 $f : A \\to B$를 함수라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>$\\hat{f} : \\mathcal{P}(A) \\to \\mathcal{P}(B)$는 함수이다</li>\n          <li>$\\check{f} : \\mathcal{P}(B) \\to \\mathcal{P}(A)$는 함수이다.</li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "p",
     "text": "(2)는 비슷하므로 (1)만 증명한다. $\\hat{f} := \\{(C, \\hat{f}(C)) : C \\subset A\\}$임을 상기한다."
    },
    {
     "t": "h",
     "text": "$\\hat{f}$는 그래프이다"
    },
    {
     "t": "s",
     "claim": "$A$의 모든 부분모임 $C$는 집합이다",
     "why": "집합 $A$의 부분모임은 부분집합 공리에 의해 집합이므로",
     "note": "$A$가 집합이므로 그 부분모임도 집합이다."
    },
    {
     "t": "s",
     "claim": "$\\hat{f}(C)$는 집합이다",
     "why": "$\\hat{f}(C) \\subset B$이고 $B$가 집합이므로 부분집합 공리에 의해"
    },
    {
     "t": "s",
     "claim": "$(C, \\hat{f}(C))$는 집합이고, 따라서 $\\hat{f}$는 그래프이다",
     "why": "①, ②에서 $C$, $\\hat{f}(C)$가 집합이고, 두 원소의 순서쌍은 집합이므로"
    },
    {
     "t": "h",
     "text": "$dom\\ \\hat{f} = \\mathcal{P}(A)$이고 $ran\\ \\hat{f} \\subset \\mathcal{P}(B)$"
    },
    {
     "t": "s",
     "claim": "$\\hat{f} = \\{(C, \\hat{f}(C)) : C \\in \\mathcal{P}(A)\\}$ (4.9)",
     "why": "$\\mathcal{P}(A)$는 $A$의 부분모임 전체의 집합이므로",
     "note": "$A$가 집합이므로 $\\mathcal{P}(A)$가 잘 정의되고, “$C \\subset A$”와 “$C \\in \\mathcal{P}(A)$”가 같은 말이다."
    },
    {
     "t": "s",
     "claim": "모든 $C \\in \\mathcal{P}(A)$에 대해 $\\hat{f}(C) \\in \\mathcal{P}(B)$",
     "why": "$\\hat{f}(C)$는 $B$의 부분모임이므로"
    },
    {
     "t": "s",
     "claim": "$dom\\ \\hat{f} = \\mathcal{P}(A)$이고 $ran\\ \\hat{f} \\subset \\mathcal{P}(B)$",
     "why": "④의 첫째 성분은 $\\mathcal{P}(A)$의 원소 전부이고, ⑤로 둘째 성분은 $\\mathcal{P}(B)$에 속하므로",
     "note": "$C \\in \\mathcal{P}(A)$이면 $(C, \\hat{f}(C)) \\in \\hat{f}$이므로 $C \\in dom\\ \\hat{f}$이다. 거꾸로 $(X, Y) \\in \\hat{f}$이면 (4.9)와 정리 3.54로 $X = C \\in \\mathcal{P}(A)$, $Y = \\hat{f}(C) \\in \\mathcal{P}(B)$인 $C$가 있다."
    },
    {
     "t": "h",
     "text": "(F2)"
    },
    {
     "t": "s",
     "claim": "$(x, y_1), (x, y_2) \\in \\hat{f}$라 하면 $(x, y_1) = (C_1, \\hat{f}(C_1))$, $(x, y_2) = (C_2, \\hat{f}(C_2))$인 $C_1, C_2 \\in \\mathcal{P}(A)$가 있다",
     "why": "$\\hat{f}$의 원소는 모두 $(C, \\hat{f}(C))$ 꼴이므로"
    },
    {
     "t": "s",
     "claim": "$C_1 = x = C_2$, $y_1 = \\hat{f}(C_1)$, $y_2 = \\hat{f}(C_2)$",
     "why": "두 순서쌍이 같으면 첫째 성분끼리, 둘째 성분끼리 같으므로"
    },
    {
     "t": "s",
     "claim": "$C_1 = C_2 \\Rightarrow \\hat{f}(C_1) = \\hat{f}(C_2)$이므로 $y_1 = y_2$",
     "why": "같은 모임의 직상은 같으므로",
     "note": "그래프, $dom\\ \\hat{f} = \\mathcal{P}(A)$, $ran\\ \\hat{f} \\subset \\mathcal{P}(B)$, (F2)가 모두 확인되었으므로 정리 4.8에 의해 $\\hat{f} : \\mathcal{P}(A) \\to \\mathcal{P}(B)$는 함수이다."
    }
   ],
   "added": true,
   "key": "$\\hat{f}$가 함수임을 정리 4.8의 세 조건으로 확인한다. 그래프이고, $dom\\ \\hat{f} = \\mathcal{P}(A)$, $ran\\ \\hat{f} \\subset \\mathcal{P}(B)$이며, (F2)는 정리 4.54(1)이 그대로 준다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "순서쌍 $(C, \\hat{f}(C))$는 $C$와 $\\hat{f}(C)$가 원소(집합)일 때만 만들어진다(정의 3.47, 정리 3.53). 그래서 $A$, $B$가 모임이 아니라 집합이어야 하고, 부분집합 공리로 $C$와 $\\hat{f}(C)$가 집합임을 얻는다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "(F2)의 핵심은 정리 4.54(1)이다. $C_1 = C_2$이면 $\\hat{f}(C_1) = \\hat{f}(C_2)$."
    }
   ]
  },
  {
   "num": "4.58",
   "badge": "THM 4.58",
   "kind": "thm",
   "title": "합모임·교모임의 역상",
   "unit": "08",
   "href": "ch08.html#c4-58",
   "statement": "<p>$f : A \\to B$를 함수라 하고 $\\{D_i\\}_{i \\in I}$를 $B$의 부분모임들의 족이라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>\n            <div class=\"math-display\">$$\\check{f}\\left(\\bigcup_{i \\in I} D_i\\right) = \\bigcup_{i \\in I} \\check{f}\\left(D_i\\right)$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\check{f}\\left(\\bigcap_{i \\in I} D_i\\right) = \\bigcap_{i \\in I} \\check{f}\\left(D_i\\right).$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) 합집합"
    },
    {
     "t": "p",
     "text": "$x \\in A$에 대해:"
    },
    {
     "t": "s",
     "claim": "$x \\in \\check{f}(\\bigcup D_i) \\iff f(x) \\in \\bigcup D_i$",
     "why": "역상은 $f(x)$가 그 모임에 들어 있는 $x$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 어떤 $i_0$에 대해 $f(x) \\in D_{i_0}$",
     "why": "합모임의 원소는 적어도 하나의 $D_i$의 원소이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 어떤 $i_0$에 대해 $x \\in \\check{f}(D_{i_0})$",
     "why": "역상은 $f(x)$가 그 모임에 들어 있는 $x$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcup \\check{f}(D_i)$",
     "why": "합모임의 원소는 적어도 하나의 $\\check{f}(D_i)$의 원소이므로"
    },
    {
     "t": "h",
     "text": "(2) 교집합"
    },
    {
     "t": "s",
     "claim": "$x \\in \\check{f}(\\bigcap D_i) \\iff f(x) \\in \\bigcap D_i$",
     "why": "역상은 $f(x)$가 그 모임에 들어 있는 $x$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 모든 $i$에 대해 $f(x) \\in D_i$",
     "why": "교모임의 원소는 모든 $D_i$의 원소이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 모든 $i$에 대해 $x \\in \\check{f}(D_i)$",
     "why": "역상은 $f(x)$가 그 모임에 들어 있는 $x$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x \\in \\bigcap \\check{f}(D_i)$",
     "why": "교모임의 원소는 모든 $\\check{f}(D_i)$의 원소이므로"
    }
   ],
   "key": "역상의 정의 $\\check{f}(D) = \\{x \\in A : \\exists y \\in D,\\ y = f(x)\\}$에서 $y$는 $f(x)$로 하나로 정해진다. 그래서 실제로는 $x \\in \\check{f}(D) \\iff f(x) \\in D\\quad (x \\in A)$이다. 이 번역을 반복하면 “적어도 하나”($\\cup$)와 “모두”($\\cap$)가 그대로 전달된다.",
   "boxes": [
    {
     "t": "b",
     "label": "교재가 말한 “유일하게 모호한 부분”",
     "text": "교재는 역상을 $\\exists y$ 꼴로 쓰기 때문에, ⑦에 해당하는 줄에서 다음 두 문장을 구별해야 한다.<br>(가) $\\exists y\\ \\forall i$: $y \\in D_i$이고 $y = f(x)$ — 공통 $y$ 하나<br>(나) $\\forall i\\ \\exists y_i$: $y_i \\in D_i$이고 $y_i = f(x)$ — $i$마다 각자의 $y_i$<br>(가)$\\Rightarrow$(나)는 당연하다. (나)$\\Rightarrow$(가): 모든 $y_i$가 $f(x)$와 같으므로 <b>(F2)에 의해</b> $y_i = y_j$다. 즉 처음부터 공통의 $y = f(x)$ 하나였다."
    },
    {
     "t": "b",
     "label": "비유",
     "text": "“모든 반에 $x$의 아버지가 담임으로 와 있다.” $x$의 아버지는 한 명이므로 “반마다 그런 사람이 있다”와 “한 사람이 모든 반에 있다”가 같다. $f(x)$가 그 아버지 역할이다."
    },
    {
     "t": "b",
     "label": "오타",
     "text": "교재 (2)의 마지막 줄 첨자 $\\bigcap_{i \\in D_i}$는 $\\bigcap_{i \\in I}$의 오타다."
    }
   ]
  },
  {
   "num": "4.59",
   "badge": "THM 4.59",
   "kind": "thm",
   "title": "합모임·교모임의 직상",
   "unit": "08",
   "href": "ch08.html#c4-59",
   "statement": "<p>$f : A \\to B$를 함수라 하고 $\\{C_i\\}_{i \\in I}$를 $A$의 부분모임들의 족이라 하자. 그러면</p>\n        <ol class=\"paren\">\n          <li>\n            <div class=\"math-display\">$$\\hat{f}\\left(\\bigcup_{i \\in I} C_i\\right) = \\bigcup_{i \\in I} \\hat{f}\\left(C_i\\right).$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\hat{f}\\left(\\bigcap_{i \\in I} C_i\\right) \\subset \\bigcap_{i \\in I} \\hat{f}\\left(C_i\\right).$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) 합집합"
    },
    {
     "t": "s",
     "claim": "$y \\in \\hat{f}(\\bigcup C_i) \\iff y = f(x)$인 $x \\in \\bigcup C_i$가 있다",
     "why": "직상은 $y = f(x)$인 $x$가 그 모임에 있는 $y$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff x$와 $i_0$가 있어 $x \\in C_{i_0},\\ y = f(x)$",
     "why": "합모임의 원소는 적어도 하나의 $C_i$의 원소이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff i_0$가 있고, $y = f(x)$인 $x \\in C_{i_0}$가 있다",
     "why": "존재 기호끼리는 순서를 바꿔도 같은 말이므로"
    },
    {
     "t": "s",
     "claim": "$\\iff$ 어떤 $i_0$에 대해 $y \\in \\hat{f}(C_{i_0}) \\iff y \\in \\bigcup \\hat{f}(C_i)$",
     "why": "직상은 $y = f(x)$인 $x$가 있는 $y$들의 모임이고, 합모임의 원소는 적어도 하나의 $\\hat{f}(C_i)$의 원소이므로"
    },
    {
     "t": "h",
     "text": "(2) 교집합 ($\\subset$)"
    },
    {
     "t": "s",
     "claim": "$y \\in \\hat{f}(\\bigcap C_i)$이면 $y = f(x)$인 $x \\in \\bigcap C_i$가 있다",
     "why": "직상의 원소 $y$에는 $y = f(x)$인 $x$가 있으므로"
    },
    {
     "t": "s",
     "claim": "이 $x$는 모든 $C_i$에 속한다",
     "why": "교모임의 원소는 모든 $C_i$의 원소이므로"
    },
    {
     "t": "s",
     "claim": "각 $i$마다 같은 $x$가 근거가 된다 $\\Rightarrow$ 모든 $i$에 대해 $y \\in \\hat{f}(C_i)$",
     "why": "$x \\in C_i$이고 $y = f(x)$이면 $y \\in \\hat{f}(C_i)$이므로",
     "note": "$\\exists x\\,\\forall i \\Rightarrow \\forall i\\,\\exists x$: 모두에게 통하는 $x$ 하나가 있으면 각자에게도 있다."
    },
    {
     "t": "s",
     "claim": "$y \\in \\bigcap \\hat{f}(C_i)$",
     "why": "모든 $i$에 대해 $y \\in \\hat{f}(C_i)$이면 교모임의 원소이므로"
    }
   ],
   "key": "직상은 $y \\in \\hat{f}(C) \\iff y = f(x)$인 $x \\in C$가 <b>있다</b>. 역상과 달리 여기의 “$\\exists x$”는 진짜다. $y$를 정해도 $x$가 하나로 정해지지 않기 때문이다. 이 $\\exists$가 $\\forall i$와 만나는 교집합에서만 한쪽 방향이 막힌다.",
   "boxes": [
    {
     "t": "b",
     "label": "역상과 비교",
     "text": "<table><tr><th></th><th>합쳐야 하는 근거</th><th>합쳐 주는 성질</th><th>교집합 결과</th></tr><tr><td>역상 (4.58)</td><td>$y_i = f(x)$들</td><td>(F2) — 모든 함수</td><td>항상 등호</td></tr><tr><td>직상 (4.59)</td><td>$f(x_i) = y$인 $x_i$들</td><td>(INJ) — 단사일 때만</td><td>$\\subset$ (단사면 등호)</td></tr></table>$\\supset$가 왜 안 되는지와 교재 증명의 오류는 4.60, 반례는 4.61."
    },
    {
     "t": "b",
     "label": "오타",
     "text": "교재 (2)의 마지막 줄 $\\bigcap_{i \\in C_i}$는 $\\bigcap_{i \\in I}$."
    }
   ]
  },
  {
   "num": "4.60",
   "badge": "EX 4.60",
   "kind": "ex",
   "title": "정리 4.59(2)의 증명에서 오류 찾기",
   "unit": "08",
   "href": "ch08.html#c4-60",
   "statement": "<p>정리 4.59(2)의 증명에서 오류를 찾아라. 나아가 그것을 옳게 만들 $f : A \\to B$에 대한 추가 조건을 찾아라.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "b",
     "label": "교재 증명을 한 줄씩 검사",
     "text": "<table><tr><th>줄</th><th>내용</th><th>판정</th></tr><tr><td>1</td><td>$y \\in \\hat{f}(\\bigcap C_i) \\iff \\exists x \\in \\bigcap C_i,\\ y = f(x)$</td><td>✓ 직상의 정의</td></tr><tr><td>2</td><td>$\\iff x \\in \\bigcap C_i$ and $y = f(x)$</td><td>✓ 그 $x$를 잡음</td></tr><tr><td>3</td><td>$\\iff x \\in C_i$ for all $i$ and $y = f(x)$</td><td>✓ 교모임의 정의</td></tr><tr><td>4</td><td>$\\iff x \\in C_i$ and $y = f(x)$ for all $i$</td><td>✓ $y = f(x)$는 $i$와 무관</td></tr><tr><td>5</td><td>$\\iff \\exists x \\in C_i,\\ y = f(x)$ for all $i$</td><td>× 여기 ($\\Leftarrow$ 실패)</td></tr><tr><td>6</td><td>$\\iff y \\in \\hat{f}(C_i)$ for all $i$</td><td>✓ 직상의 정의</td></tr><tr><td>7</td><td>$\\iff y \\in \\bigcap \\hat{f}(C_i)$</td><td>✓ 교모임의 정의</td></tr></table>"
    },
    {
     "t": "h",
     "text": "왜 4 $\\iff$ 5가 틀렸나"
    },
    {
     "t": "s",
     "claim": "두 줄의 의미가 다르다",
     "why": "$\\forall$와 $\\exists$의 순서가 다르면 뜻이 달라지므로",
     "note": "4줄: $x$ <b>하나</b>가 모든 $C_i$에 있고 $f(x) = y$ ($\\exists x\\,\\forall i$). 5줄: $i$마다 $C_i$ 안에 $f(x_i) = y$인 $x_i$가 있다 ($\\forall i\\,\\exists x_i$). “for all $i$”가 끝에 붙어서 두 가지로 읽히는 것이 모호함의 정체다."
    },
    {
     "t": "s",
     "claim": "($\\Rightarrow$)는 성립",
     "note": "4줄의 $x$ 하나를 각 $i$에서 그대로 쓰면 된다."
    },
    {
     "t": "s",
     "claim": "($\\Leftarrow$)는 실패",
     "note": "$x_i$들이 $i$마다 다를 수 있어서 $\\bigcap C_i$의 공통 원소가 나오지 않는다."
    },
    {
     "t": "h",
     "text": "반례"
    },
    {
     "t": "s",
     "claim": "$A = \\{1,2\\}$, $B = \\{3,4\\}$, $f = \\{(1,3),(2,3)\\}$, $C_1 = \\{1\\}$, $C_2 = \\{2\\}$",
     "note": "$y = 3$은 5줄을 만족한다($C_1$에서는 1이, $C_2$에서는 2가 근거). 하지만 4줄은 거짓이다(1과 2 둘 다에 속하는 $x$는 없다). 결과: $\\hat{f}(C_1 \\cap C_2) = \\hat{f}(\\varnothing) = \\varnothing \\ne \\{3\\} = \\hat{f}(C_1) \\cap \\hat{f}(C_2)$."
    },
    {
     "t": "h",
     "text": "고치는 조건: $f$가 단사"
    },
    {
     "t": "s",
     "claim": "$y \\in \\bigcap \\hat{f}(C_i)$이면 각 $i$마다 $f(x_i) = y$인 $x_i \\in C_i$가 있다",
     "why": "교모임의 원소는 모든 $\\hat{f}(C_i)$의 원소이고, 직상의 원소에는 $y = f(x)$인 $x$가 있으므로"
    },
    {
     "t": "s",
     "claim": "모든 $i,j$에 대해 $x_i = x_j$",
     "why": "$f$가 단사이면 같은 $y$로 가는 원소는 하나뿐이므로",
     "note": "같은 $y$로 가는 원소는 하나뿐이므로."
    },
    {
     "t": "s",
     "claim": "공통 $x \\in \\bigcap C_i$가 있고 $f(x) = y \\Rightarrow y \\in \\hat{f}(\\bigcap C_i)$",
     "why": "$x \\in \\bigcap C_i$이고 $y = f(x)$이면 $y \\in \\hat{f}(\\bigcap C_i)$이므로",
     "note": "이것으로 $\\supset$가 성립한다."
    },
    {
     "t": "s",
     "claim": "$\\subset$는 항상 성립하므로 단사이면 등호",
     "why": "⑦로 $\\supset$가 성립하고, 교모임의 직상은 직상들의 교모임에 늘 포함되므로"
    }
   ],
   "key": "정리의 결론은 $\\subset$인데 교재 증명은 <b>모든 줄을 $\\iff$로</b> 썼다. 끝까지 $\\iff$라면 등호를 증명한 셈인데, 등호에는 반례가 있다(4.61). 따라서 어느 $\\iff$ 하나는 거짓이어야 한다.",
   "answer": "5줄의 $\\Leftarrow$가 틀렸다 ($\\exists x\\,\\forall i$와 $\\forall i\\,\\exists x_i$를 혼동). $f$가 단사이면 고쳐진다.",
   "boxes": [
    {
     "t": "b",
     "label": "4.58과 같은 줄, 다른 결과",
     "text": "4.58(2)의 증명에도 똑같은 모양의 줄(“$\\exists y \\in D_i \\ni y = f(x)$ for all $i$”)이 있었지만 거기서는 맞았다. 거기서 합쳐야 할 것은 $y_i = f(x)$이고, 이건 (F2)가 합쳐 준다. 여기서 합쳐야 할 것은 $f(x_i) = y$이고, 이건 (INJ)가 있어야 합쳐진다."
    },
    {
     "t": "b",
     "label": "올바른 증명",
     "text": "교재 증명의 5줄의 $\\iff$를 $\\Rightarrow$로 바꾸면 정확히 정리가 말하는 $\\subset$가 나온다."
    }
   ]
  },
  {
   "num": "4.61",
   "badge": "EX 4.61",
   "kind": "ex",
   "title": "교모임의 직상에 대한 등식",
   "unit": "08",
   "href": "ch08.html#c4-61",
   "statement": "<p>$f : A \\to B$를 함수라 하고 $\\{C_i\\}_{i \\in I}$를 $A$의 부분모임들의 족이라 하자. 다음을 증명하거나 반증하라.</p>\n        <div class=\"math-display\">$$\\hat{f}\\left(\\bigcap_{i \\in I} C_i\\right) = \\bigcap_{i \\in I} \\hat{f}\\left(C_i\\right).$$</div>",
   "label": "반증",
   "body": [
    {
     "t": "s",
     "claim": "반례: $A = \\{1,2\\}$, $B = \\{3,4\\}$, $f = \\{(1,3),(2,3)\\}$, $I = \\{1,2\\}$, $C_1 = \\{1\\}$, $C_2 = \\{2\\}$",
     "why": "$f$가 $1$, $2$를 같은 $3$으로 보내고 $C_1$, $C_2$는 서로소이므로"
    },
    {
     "t": "s",
     "claim": "우변: $\\hat{f}(C_1) = \\{3\\} = \\hat{f}(C_2) \\Rightarrow \\bigcap \\hat{f}(C_i) = \\{3\\}$",
     "why": "$\\hat{f}(C_i)$는 $f$가 $C_i$의 원소들에서 갖는 값들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "좌변: $C_1 \\cap C_2 = \\varnothing \\Rightarrow \\hat{f}(\\varnothing) = \\varnothing$",
     "why": "$C_1 \\cap C_2$가 공집합이고, 공집합의 직상은 공집합이므로"
    },
    {
     "t": "s",
     "claim": "$\\varnothing \\ne \\{3\\}$이므로 등식은 거짓"
    }
   ],
   "key": "반례 만드는 레시피: (가) 서로 다른 두 원소를 같은 값으로 보내고(단사 깨기), (나) 그 둘을 서로 다른 $C_i$에 따로 넣는다(교집합 비우기).",
   "answer": "반증 — 반례: $A = \\{1,2\\}$, $B = \\{3,4\\}$, $f = \\{(1,3),(2,3)\\}$, $I = \\{1,2\\}$, $C_1 = \\{1\\}$, $C_2 = \\{2\\}$.",
   "boxes": [
    {
     "t": "b",
     "label": "같이 쓸 것",
     "text": "항상 $\\subset$는 성립한다(4.59(2)). 위 반례에서도 $\\varnothing \\subset \\{3\\}$이라 어긋나지 않는다. $f$가 단사이면 등호(4.60)."
    }
   ]
  },
  {
   "num": "4.65",
   "badge": "THM 4.65",
   "kind": "thm",
   "title": "전사성과 오른쪽 역함수",
   "unit": "08",
   "href": "ch08.html#c4-65",
   "statement": "<p>$f : A \\to B$를 함수라 하고 $A \\neq \\emptyset$이라 가정하자. 그러면 $f : A \\to B$가 전사인 것은 $f : A \\to B$의 오른쪽 역함수가 존재하는 것과 필요충분조건이다. 즉, $f \\circ g = I_B$를 만족하는 함수 $g : B \\to A$가 존재하는 것과 동치이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "p",
     "text": "(⇐)는 연습문제 4.41이므로 (⇒)만 증명한다. $f : A \\to B$가 전사라 가정한다."
    },
    {
     "t": "s",
     "claim": "모든 $y \\in B$에 대해 $\\check{f}(y) = \\check{f}(\\{y\\}) \\neq \\emptyset$",
     "why": "$f$가 전사이면 각 $y \\in B$에 $f(x) = y$인 $x$가 있고, $\\check{f}(y)$는 $\\check{f}(\\{y\\})$를 뜻하므로",
     "note": "$f$가 전사이므로 $y = f(x)$인 $x \\in A$가 있고, 이 $x$가 $\\check{f}(y)$의 원소이다."
    },
    {
     "t": "s",
     "claim": "$A$에 대한 선택함수 $r : \\mathcal{P}'(A) \\to A$가 존재한다",
     "why": "$A$가 집합이면 선택공리에 의해",
     "note": "선택공리와 선택함수(정의 4.62)는 집합에 대한 것이므로 여기서 $A$는 집합이어야 한다. 그러면 $\\check{f}(y) \\subset A$는 부분집합 공리로 집합이고, ①과 함께 $\\check{f}(y) \\in \\mathcal{P}'(A) = \\mathcal{P}(A) - \\{\\emptyset\\}$이므로 $r(\\check{f}(y))$를 쓸 수 있다."
    },
    {
     "t": "s",
     "claim": "$g := \\{(y, r(\\check{f}(y))) : y \\in B\\}$는 함수 $g : B \\to A$이다",
     "why": "각 $y \\in B$에 $\\check{f}(y) \\in \\mathcal{P}'(A)$를 대응시켜 $r$을 적용하면 $B$에서 $A$로 가는 함수가 되므로",
     "note": "$r$이 함수이므로 각 $y$에 값이 하나씩 정해진다."
    },
    {
     "t": "s",
     "claim": "$f \\circ g = I_B$이려면 $f \\circ g(y) = y\\ (\\forall y \\in B)$ (4.10)이면 충분하다",
     "why": "정의역과 공역이 같은 두 함수는 모든 점에서 값이 같으면 같으므로",
     "note": "$f \\circ g : B \\to B$와 $I_B : B \\to B$는 정의역·공역이 같으므로 모든 점에서 값이 같으면 같은 함수이다."
    },
    {
     "t": "s",
     "claim": "$g(y) = r(\\check{f}(y)) \\in \\check{f}(y)$",
     "why": "선택함수 $r$은 공집합 아닌 $S \\subset A$마다 $r(S) \\in S$이므로"
    },
    {
     "t": "s",
     "claim": "$f(g(y)) = y$",
     "why": "⑤에서 $g(y) \\in \\check{f}(\\{y\\})$이고, 그 원소 $x$는 $f(x) = y$를 만족하므로",
     "note": "$\\check{f}(y)$의 원소는 $f$로 보내면 $y$가 된다."
    },
    {
     "t": "s",
     "claim": "$f \\circ g(y) = f(g(y)) = y$이므로 (4.10)이 성립한다",
     "why": "합성함수의 값은 $f \\circ g(y) = f(g(y))$이고 ⑥이 성립하므로"
    }
   ],
   "added": true,
   "key": "$f$가 전사이므로 각 $y \\in B$의 원상 $\\check{f}(y)$는 비어 있지 않다. 선택함수 $r$로 각 원상에서 원소 하나씩을 뽑아 $g(y) := r(\\check{f}(y))$로 두면 $f(g(y)) = y$이다.",
   "boxes": [
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "선택공리가 필요한 이유: 각 $y$의 원상 $\\check{f}(y)$에서 원소를 한꺼번에 하나씩 고르는 규칙이 필요하다. 단사이면 원상이 한 점뿐이라 선택공리가 필요 없다."
    },
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "역방향 (⇐)는 연습문제 4.41이다. 같은 단원의 연습문제 4.66이 $g$가 함수임을 확인해 준다."
    },
    {
     "t": "b",
     "label": "주의",
     "text": "정리의 진술은 $A$를 모임으로만 두지만, 노트의 증명은 선택공리를 $A$에 바로 적용하므로 $A$가 집합인 경우의 증명이다. 답안에서는 이 가정을 밝혀 둔다."
    }
   ]
  },
  {
   "num": "4.66",
   "badge": "EX 4.66",
   "kind": "ex",
   "title": "선택함수로 만든 오른쪽 역함수",
   "unit": "08",
   "href": "ch08.html#c4-66",
   "statement": "<p>$f : A \\to B$를 전사함수라 하고 $r$을 $A$에 대한 선택함수라 하자. 다음과 같이 정의하자.</p>\n        <div class=\"math-display\">$$g = \\{\\left(y, r(\\check{f}(y))\\right) : y \\in B\\}.$$</div>\n        <p>$g : B \\to A$가 함수임을 증명하라.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "p",
     "text": "표기법 4.53(1)에 의해 $\\check{f}(y) = \\check{f}(\\{y\\})$이다. 정리 4.8에 의해 $g$가 그래프이고 (F2)를 만족하며 $dom\\ g = B$, $ran\\ g \\subset A$임을 보이면 충분하다."
    },
    {
     "t": "h",
     "text": "$g \\subset B \\times A$ (그래프)"
    },
    {
     "t": "s",
     "claim": "$y \\in B$이면 $\\check{f}(\\{y\\}) \\neq \\emptyset$",
     "why": "$f$가 전사이면 $y = f(x)$인 $x \\in A$가 있으므로",
     "note": "$f$가 전사이므로 $y = f(x)$인 $x \\in A$가 있고, $x \\in \\check{f}(\\{y\\})$이다."
    },
    {
     "t": "s",
     "claim": "$\\check{f}(\\{y\\})$는 $A$의 부분모임이고 집합이다",
     "why": "역상은 $A$의 부분모임이고, 집합 $A$의 부분모임은 부분집합 공리에 의해 집합이므로",
     "note": "$r$이 $A$에 대한 선택함수이므로 $A$는 집합이다."
    },
    {
     "t": "s",
     "claim": "$\\check{f}(\\{y\\}) \\in \\mathcal{P}(A) - \\{\\emptyset\\} = \\mathcal{P}'(A)$",
     "why": "②에서 $A$의 부분집합이고 ①에서 공집합이 아니므로"
    },
    {
     "t": "s",
     "claim": "$r(\\check{f}(\\{y\\})) \\in \\check{f}(\\{y\\}) \\subset A$",
     "why": "선택함수 $r$은 공집합 아닌 $S \\subset A$마다 $r(S) \\in S$이므로"
    },
    {
     "t": "s",
     "claim": "$g$의 각 원소 $(y, r(\\check{f}(\\{y\\})))$는 $y \\in B$, $r(\\check{f}(\\{y\\})) \\in A$이므로 $g \\subset B \\times A$, 특히 $g$는 그래프",
     "why": "①–④를 이어 붙이면"
    },
    {
     "t": "h",
     "text": "정리 4.8의 세 조건"
    },
    {
     "t": "s",
     "claim": "$dom\\ g = B$",
     "why": "$g$는 모든 $y \\in B$에 대해 $(y, r(\\check{f}(\\{y\\})))$를 원소로 가지므로",
     "note": "모든 $y \\in B$에 대해 $(y, r(\\check{f}(\\{y\\}))) \\in g$이다."
    },
    {
     "t": "s",
     "claim": "$ran\\ g \\subset A$",
     "why": "④에서 $g$의 값은 $A$의 원소이므로"
    },
    {
     "t": "s",
     "claim": "(F2): $(y, a_1), (y, a_2) \\in g$이면 $a_1 = a_2$",
     "why": "$g$의 원소는 $(y, r(\\check{f}(\\{y\\})))$ 꼴이고 함수 $r$의 값은 하나뿐이므로",
     "note": "$a_1 = r(\\check{f}(\\{y\\})) = a_2$. $r$은 함수이므로 $\\check{f}(\\{y\\})$에서의 값이 하나뿐이다."
    },
    {
     "t": "s",
     "claim": "$g : B \\to A$는 함수이다",
     "why": "그래프가 (F2)를 만족하고 정의역이 $B$, 치역이 $A$에 포함되면 함수 $B \\to A$이므로"
    }
   ],
   "added": true,
   "key": "$g$가 그래프임을 보인 뒤, 정리 4.8의 세 조건((F2), $dom\\ g = B$, $ran\\ g \\subset A$)으로 $g : B \\to A$가 함수임을 확인한다. 핵심은 $\\check{f}(\\{y\\}) \\in \\mathcal{P}'(A)$라서 $r$을 적용할 수 있다는 점이다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "정리 4.65 (전사성과 오른쪽 역함수)의 증명에서 $g$가 함수라는 사실로 쓰인다."
    }
   ]
  },
  {
   "num": "4.69",
   "badge": "EX 4.69",
   "kind": "ex",
   "title": "데카르트 곱으로의 전단사함수",
   "unit": "08",
   "href": "ch08.html#c4-69",
   "statement": "<p>$I = \\{1, 2\\}$, $A_1 = \\{a, b\\}$, $A_2 = \\{c, d\\}$라 하자. $\\prod_{i \\in I} A_i$에서 $A_1 \\times A_2$로 가는 전단사함수를 찾아라.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$\\gamma : \\prod_{i \\in I} A_i \\to A_1 \\times A_2$를 $\\gamma(f) = (f(1), f(2))$로 정의한다",
     "why": "$f \\in \\prod A_i$이면 $f(1) \\in A_1$, $f(2) \\in A_2$이므로",
     "note": "$f \\in \\prod A_i$이면 $f(1) \\in A_1$, $f(2) \\in A_2$이다."
    },
    {
     "t": "s",
     "claim": "$\\prod_{i \\in I} A_i = \\{f_1, f_2, f_3, f_4\\}$, 여기서 $f_1 = \\{(1,a),(2,c)\\}$, $f_2 = \\{(1,a),(2,d)\\}$, $f_3 = \\{(1,b),(2,c)\\}$, $f_4 = \\{(1,b),(2,d)\\}$",
     "why": "$\\prod A_i$는 $f(1) \\in A_1$, $f(2) \\in A_2$인 함수 전체이므로"
    },
    {
     "t": "s",
     "claim": "$\\gamma(f_1) = (a,c)$, $\\gamma(f_2) = (a,d)$, $\\gamma(f_3) = (b,c)$, $\\gamma(f_4) = (b,d)$",
     "why": "$\\gamma(f) = (f(1), f(2))$이므로",
     "note": "이 네 쌍은 서로 다르고, $A_1 \\times A_2 = \\{(a,c),(a,d),(b,c),(b,d)\\}$의 원소 전부이다."
    },
    {
     "t": "s",
     "claim": "$\\gamma$는 단사이다",
     "why": "같은 상을 갖는 두 원소는 같아야 하는데 네 상이 모두 다르므로",
     "note": "정의역의 네 원소가 서로 다른 네 개의 상으로 간다."
    },
    {
     "t": "s",
     "claim": "$\\gamma$는 전사이다",
     "why": "$A_1 \\times A_2$의 모든 원소가 어떤 $\\gamma(f)$이므로",
     "note": "네 개의 상이 $A_1 \\times A_2$의 원소 전부이다."
    },
    {
     "t": "s",
     "claim": "$\\gamma$는 전단사함수이다",
     "why": "단사이면서 전사인 함수는 전단사함수이므로"
    }
   ],
   "added": true,
   "key": "곱 $\\prod A_i$의 네 원소를 예제 4.68로 열거하고 $\\gamma$를 계산해 값이 서로 다른 네 쌍이면서 $A_1 \\times A_2$ 전체임을 보인다.",
   "answer": "$\\gamma(f) = (f(1), f(2))$",
   "boxes": [
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "유한한 작은 예에서는 열거해서 상을 모두 적는 것이 풀이의 전부이다. 단사는 값이 겹치지 않음, 전사는 공역이 다 채워짐으로 확인한다."
    }
   ]
  },
  {
   "num": "4.71",
   "badge": "EX 4.71",
   "kind": "ex",
   "title": "사영은 함수이다",
   "unit": "08",
   "href": "ch08.html#c4-71",
   "statement": "<p>$j \\in I$라 하자. $p_j : \\prod_{i \\in I} A_i \\to A_j$가 함수임을 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$p_j \\subset \\left(\\prod A_i\\right) \\times A_j$",
     "why": "$a \\in \\prod A_i$이면 $a(j) \\in A_j$이고, $p_j$의 원소는 $(a, a_j)$ 꼴이므로",
     "note": "$a \\in \\prod A_i$이면 모든 $i$에 대해 $a(i) \\in A_i$이고, 특히 $a_j = a(j) \\in A_j$. 따라서 $(a,a_j) \\in \\prod A_i \\times A_j$. 이로써 $p_j$는 그래프이고, 덤으로 $ran\\ p_j \\subset A_j$."
    },
    {
     "t": "s",
     "claim": "$dom\\ p_j = \\prod A_i$",
     "why": "모든 $a \\in \\prod A_i$에 대해 $(a,a_j) \\in p_j$이므로",
     "note": "$\\prod A_i$의 모든 원소 $a$에 대해 $(a,a_j) \\in p_j$이고, ①에서 첫째 성분은 모두 $\\prod A_i$에 있다."
    },
    {
     "t": "s",
     "claim": "$ran\\ p_j \\subset A_j$",
     "why": "$p_j$의 순서쌍의 둘째 성분은 $a_j \\in A_j$이므로"
    },
    {
     "t": "s",
     "claim": "(F2): $(a,y_1),(a,y_2) \\in p_j$이면 $(a,y_1) = (a',a_j')$, $(a,y_2) = (a'',a_j'')$",
     "why": "$p_j$의 원소는 $(a, a_j)$ 꼴이므로",
     "note": "$a', a'' \\in \\prod A_i$. 첨자 $a_j$와 헷갈리지 않도록 원소 이름을 $a', a''$로 쓴다."
    },
    {
     "t": "s",
     "claim": "$a' = a = a'',\\quad y_1 = a_j',\\quad y_2 = a_j''$",
     "why": "순서쌍이 같으면 첫째 성분끼리, 둘째 성분끼리 같으므로"
    },
    {
     "t": "s",
     "claim": "$y_1 = a'(j) = a''(j) = y_2$",
     "why": "$a' = a''$이고, 같은 함수는 $j$에서 같은 값을 가지므로",
     "note": "같은 함수에 같은 $j$를 넣으면 같은 값이 나온다."
    },
    {
     "t": "s",
     "claim": "$p_j$는 함수",
     "why": "그래프 $p_j$가 (F2)를 만족하고 $dom\\ p_j = \\prod A_i$, $ran\\ p_j \\subset A_j$이므로"
    }
   ],
   "key": "EX 4.66과 같은 구조: <b>$\\{($입력, 입력으로 정해지는 값$)\\}$</b> 꼴이다. 정리 4.8을 쓴다. 값 $a_j$가 $A_j$에 있다는 건 곱의 정의에서, (F2)는 “$a$가 같으면 $a(j)$도 같다”에서 나온다.",
   "boxes": [
    {
     "t": "b",
     "label": "4.66과 나란히",
     "text": "<table><tr><th></th><th>4.66의 $g$</th><th>4.71의 $p_j$</th></tr><tr><td>정의</td><td>$\\{(y,\\ r(\\check{f}(y))) : y \\in B\\}$</td><td>$\\{(a,\\ a(j)) : a \\in \\prod A_i\\}$</td></tr><tr><td>값이 공역에 있는 이유</td><td>선택함수: $r(S) \\in S \\subset A$</td><td>곱의 조건: $a(j) \\in A_j$</td></tr><tr><td>(F2)의 근거</td><td>$r$이 함수</td><td>$a$가 함수</td></tr></table>"
    }
   ]
  },
  {
   "num": "4.73",
   "badge": "THM 4.73",
   "kind": "thm",
   "title": "특성함수와 멱집합",
   "unit": "08",
   "href": "ch08.html#c4-73",
   "statement": "<p>$A$를 집합이라 하고, 2를 서로 다른 두 원소 0과 1로 이루어진 모임이라 하자. 그러면 $2^A$와 $\\mathcal{P}(A)$는 일대일대응 관계에 있다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "$\\gamma$의 정의"
    },
    {
     "t": "s",
     "claim": "각 $B \\in \\mathcal{P}(A)$에 대해 $C_B : A \\to 2$, 즉 $C_B \\in 2^A$",
     "why": "$B \\subset A$의 특성함수 $C_B$는 $A$에서 $2 = \\{0,1\\}$로 가는 함수이므로"
    },
    {
     "t": "s",
     "claim": "$\\gamma = \\{(B,C_B) : B \\in \\mathcal{P}(A)\\} : \\mathcal{P}(A) \\to 2^A$는 함수",
     "why": "$B$마다 $C_B$가 하나로 정해지고 정의역이 $\\mathcal{P}(A)$, ①로 치역이 $2^A$에 포함되므로",
     "note": "$B$마다 $C_B$가 하나로 정해지므로 (F2)가 성립한다. 4.66, 4.71과 같은 $\\{($입력, 입력으로 정해지는 값$)\\}$ 구조다."
    },
    {
     "t": "h",
     "text": "단사"
    },
    {
     "t": "s",
     "claim": "$\\gamma(B) = \\gamma(D)$이면 $C_B = C_D$",
     "why": "$\\gamma(B) = C_B$이고 $\\gamma(D) = C_D$이므로"
    },
    {
     "t": "s",
     "claim": "$\\{(x,1) : x \\in B\\} = \\{(x,1) : x \\in D\\}$",
     "why": "$C_B = C_D$이고, $1 \\ne 0$이라 $(x,1)$은 $(x',0)$ 꼴의 순서쌍과 같을 수 없으므로",
     "note": "$(x,1) \\in C_D$가 0-부분에 있다면 $(x,1) = (x',0)$이 되어 $1 = 0$(정리 3.54)인데, 이는 $0 \\ne 1$에 모순이다. 그래서 $(x,1)$은 1-부분에 있고 $x \\in D$. 반대 방향도 같다."
    },
    {
     "t": "s",
     "claim": "$B = D$",
     "why": "④에서 두 모임이 같고, $(x,1) = (x',1)$이면 $x = x'$이므로",
     "note": "$x \\in B \\iff (x,1) \\in$ 좌변 $\\iff (x,1) \\in$ 우변 $\\iff x \\in D$."
    },
    {
     "t": "p",
     "text": "짧은 길: $x \\in B \\iff C_B(x) = 1 \\iff C_D(x) = 1 \\iff x \\in D$. 여기서도 “$x \\notin B$이면 $C_B(x) = 0 \\ne 1$”이라 $0 \\ne 1$이 필요하다."
    },
    {
     "t": "h",
     "text": "전사"
    },
    {
     "t": "s",
     "claim": "$f \\in 2^A$를 잡고 $B := \\check{f}(\\{1\\}) = \\{x \\in A : f(x) = 1\\}$로 둔다",
     "why": "역상은 $f(x) \\in \\{1\\}$인 $x$들의 모임이므로"
    },
    {
     "t": "s",
     "claim": "$B \\in \\mathcal{P}(A)$",
     "why": "$B$는 집합 $A$의 부분모임이고, 집합의 부분모임은 집합이므로",
     "note": "$B \\subset A$이고 $A$가 집합이므로 $B$도 집합이다."
    },
    {
     "t": "s",
     "claim": "$f = C_B$",
     "why": "$f$의 값은 0 또는 1이고, 정의역·공역이 같은 두 함수는 값이 모두 같으면 같으므로",
     "note": "$x \\in B$이면 $f(x) = 1 = C_B(x)$. $x \\in A - B$이면 $f(x) \\ne 1$이고 $f(x) \\in \\{0,1\\}$이므로 $f(x) = 0 = C_B(x)$. 모든 점에서 값이 같다."
    },
    {
     "t": "s",
     "claim": "$\\gamma(B) = f \\Rightarrow$ 전사"
    }
   ],
   "key": "부분집합 $B \\longleftrightarrow$ “각 원소에 ‘$B$에 속하나?’ 예(1)/아니오(0) 스위치를 붙이는 것”. $\\gamma(B) = C_B$가 전단사임을 보인다.",
   "boxes": [
    {
     "t": "b",
     "label": "가정이 쓰이는 곳",
     "text": "“$A$가 집합”은 ⑦에서 $B$가 $\\mathcal{P}(A)$의 원소가 되기 위해(멱집합에는 집합만 들어간다), “$0 \\ne 1$”은 ④에서 쓰인다."
    },
    {
     "t": "b",
     "label": "이름의 유래",
     "text": "$A$가 원소 $n$개인 유한집합이면 스위치 $n$개를 켜고 끄는 방법이 $2^n$가지라서 $|\\mathcal{P}(A)| = 2^n$이다. 그래서 $2^A$라고 쓴다. 멱집합을 2로 가는 함수와 동일시하는 이야기는 주의 4.75 참고."
    }
   ]
  },
  {
   "num": "4.74",
   "badge": "EX 4.74",
   "kind": "ex",
   "title": "(4.11)에서 (4.12)로",
   "unit": "08",
   "href": "ch08.html#c4-74",
   "statement": "<p>(4.11)이 (4.12)를 함의함을 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "p",
     "text": "$C_B := \\{(x,1) : x \\in B\\} \\cup \\{(x,0) : x \\notin B \\text{ and } x \\in A\\}$, $C_D$도 같은 식으로 쓴다. (4.11)은 $C_B = C_D$이고, 보일 것은 $\\{(x,1) : x \\in B\\} = \\{(x,1) : x \\in D\\}$이다."
    },
    {
     "t": "h",
     "text": "(⊂) $\\{(x,1) : x \\in B\\} \\subset \\{(x,1) : x \\in D\\}$"
    },
    {
     "t": "s",
     "claim": "$(x,1) \\in \\{(x,1) : x \\in B\\}$라 하면 $(x,1) \\in C_B = C_D$",
     "why": "$\\{(x,1) : x \\in B\\} \\subset C_B$이고 $C_B = C_D$이므로",
     "note": "따라서 $(x,1)$은 $C_D$의 첫째 조각 또는 둘째 조각에 속한다."
    },
    {
     "t": "s",
     "claim": "$(x,1)$이 둘째 조각 $\\{(x',0) : x' \\notin D, x' \\in A\\}$에 속하면 $(x,1) = (x',0)$인 $x'$가 있다",
     "why": "둘째 조각의 원소는 모두 $(x',0)$ 꼴이므로"
    },
    {
     "t": "s",
     "claim": "$1 = 0$이 되어 모순이다",
     "why": "순서쌍이 같으면 둘째 성분이 같아야 하는데 $0 \\neq 1$이므로",
     "note": "2는 서로 다른 두 원소 $0$과 $1$로 이루어진 모임이다."
    },
    {
     "t": "s",
     "claim": "$(x,1)$은 첫째 조각에 속하므로 $(x,1) = (x',1)$인 $x' \\in D$가 있고 $x = x' \\in D$",
     "why": "둘째 조각은 ②, ③으로 불가능하고, 순서쌍이 같으면 성분이 같으므로",
     "note": "그러므로 $(x,1) \\in \\{(x,1) : x \\in D\\}$이다."
    },
    {
     "t": "h",
     "text": "(⊃) $\\{(x,1) : x \\in D\\} \\subset \\{(x,1) : x \\in B\\}$"
    },
    {
     "t": "s",
     "claim": "$C_D = C_B$이므로 $B$와 $D$의 역할을 바꿔 ①–④와 똑같이 논증한다",
     "why": "$C_B = C_D$는 $B$와 $D$에 대해 대칭인 조건이므로"
    },
    {
     "t": "s",
     "claim": "$\\{(x,1) : x \\in B\\} = \\{(x,1) : x \\in D\\}$ (4.12)",
     "why": "두 포함 관계가 성립하면 외연공리에 의해 두 모임은 같으므로"
    }
   ],
   "added": true,
   "key": "$C_B = C_D$의 첫째 조각 $\\{(x,1) : x \\in B\\}$가 $C_D$ 안에 들어가고, 둘째 조각 $\\{(x,0) : \\ldots\\}$에 속할 수 없음($1 \\neq 0$)을 보인다. $B$와 $D$를 바꿔 반대 포함을 얻는다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "정리 4.73에서 $\\gamma : \\mathcal{P}(A) \\to 2^A$가 단사임을 보이는 부분이다. (4.12) 다음에 정리 3.54로 $B = D$가 된다."
    },
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "“$(x,1) = (x',0)$이면 $1 = 0$”이 모순의 전부이다. 정리 4.73의 가정 $0 \\neq 1$이 여기서 쓰인다."
    }
   ]
  },
  {
   "num": "4.77",
   "badge": "THM 4.77",
   "kind": "thm",
   "title": "첨수족은 집합이다",
   "unit": "08",
   "href": "ch08.html#c4-77",
   "statement": "<p>$\\{A_i\\}_{i \\in I}$를 집합들의 첨수족이라 하자. $I$가 집합이라 가정하자. 그러면 $\\{A_i : i \\in I\\}$는 집합이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\phi := \\{(i, A_i) : i \\in I\\}$는 그래프이다",
     "why": "$i$와 $A_i$가 모두 집합이면 순서쌍 $(i, A_i)$도 집합이므로",
     "note": "각 $A_i$가 집합(원소)이므로 $(i, A_i)$는 순서쌍이다."
    },
    {
     "t": "s",
     "claim": "$dom\\ \\phi = I$이고 $ran\\ \\phi \\subset \\{A_i : i \\in I\\}$",
     "why": "$\\phi$의 원소는 $(i, A_i)$ 꼴이라 첫째 성분은 $I$ 전체, 둘째 성분은 어떤 $A_i$이므로",
     "note": "모든 $i \\in I$에 대해 $(i, A_i) \\in \\phi$이고, $\\phi$의 원소의 둘째 성분은 어떤 $A_i$이다."
    },
    {
     "t": "s",
     "claim": "$\\phi$는 (F2)를 만족한다",
     "why": "$(i,y) \\in \\phi$이면 순서쌍의 상등에 의해 $y = A_i$이므로",
     "note": "$(i, Y_1), (i, Y_2) \\in \\phi$이면 $(i, Y_1) = (j, A_j)$, $(i, Y_2) = (k, A_k)$인 $j, k \\in I$가 있고, $j = i = k$이므로 $Y_1 = A_i = Y_2$이다."
    },
    {
     "t": "s",
     "claim": "$\\phi : I \\to \\{A_i : i \\in I\\}$는 함수이다",
     "why": "①–③에서 그래프가 (F2)를 만족하고 정의역이 $I$, 치역이 $\\{A_i : i \\in I\\}$에 포함되므로"
    },
    {
     "t": "s",
     "claim": "$\\phi$는 전사이다",
     "why": "$\\{A_i : i \\in I\\}$의 모든 원소가 어떤 $\\phi(i)$이므로",
     "note": "$\\{A_i : i \\in I\\}$의 모든 원소는 어떤 $i \\in I$에 대해 $A_i = \\phi(i)$ 꼴이다."
    },
    {
     "t": "s",
     "claim": "$\\{A_i : i \\in I\\}$는 집합이다",
     "why": "$I$가 집합이고 $\\phi$가 전사함수이면 치환공리에 의해 공역도 집합이므로",
     "note": "치환공리는 “$A$가 집합이고 $f : A \\to B$가 전사함수이면 $B$는 집합”이다."
    }
   ],
   "added": true,
   "key": "$\\phi = \\{(i, A_i) : i \\in I\\}$는 $I$에서 모임 $\\{A_i : i \\in I\\}$로 가는 전사함수이다. $I$가 집합이므로 치환공리(“집합에서의 전사 상은 집합”)가 적용된다.",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "가정 “$I$가 집합”이 치환공리의 “$A$가 집합”에 대응한다. $I$가 고유모임이면 결론은 보장되지 않는다. 또 “집합들의” 첨수족이어야 $(i, A_i)$가 순서쌍으로 만들어진다."
    }
   ]
  }
 ],
 "tools": [
  {
   "title": "자주 쓰는 도구",
   "rows": [
    {
     "name": "순서쌍 (정의 3.47)",
     "content": "$(a,b) = \\{\\{a\\},\\{a,b\\}\\}$",
     "where": "3.86, 3.89"
    },
    {
     "name": "순서쌍의 상등 (정리 3.54)",
     "content": "$(a,b) = (c,d) \\Rightarrow a = c,\\ b = d$",
     "where": "4.39, 4.71, 4.73"
    },
    {
     "name": "정의역·치역 (정의 3.63)",
     "content": "$dom\\ G = \\{x : \\exists y,\\ (x,y) \\in G\\},\\quad ran\\ G = \\{y : \\exists x,\\ (x,y) \\in G\\}$",
     "where": "거의 전부"
    },
    {
     "name": "역그래프 (정의 3.60)",
     "content": "$G^{-1} = \\{(x,y) : (y,x) \\in G\\}$",
     "where": "4.32–4.35, 4.45"
    },
    {
     "name": "합성 (정의 3.61)",
     "content": "$G \\circ H = \\{(x,y) : \\exists z,\\ (x,z) \\in H \\text{ and } (z,y) \\in G\\}$ (오른쪽 $H$가 먼저)",
     "where": "4.27, 4.39, 4.49"
    },
    {
     "name": "함수 (정의 4.2)",
     "content": "$f \\subset A \\times B$이고 (F1) $\\forall x \\in A\\ \\exists y \\in B,\\ (x,y) \\in f$, (F2) $(x,y_1),(x,y_2) \\in f \\Rightarrow y_1 = y_2$"
    },
    {
     "name": "정리 4.8",
     "content": "그래프 $f$에 대해: $f : A \\to B$가 함수 $\\iff$ (F2), $dom\\ f = A$, $ran\\ f \\subset B$",
     "where": "4.23, 4.27, 4.33, 4.71, 4.73"
    },
    {
     "name": "표기 (4.2)",
     "content": "$y = f(x) \\iff (x,y) \\in f$"
    },
    {
     "name": "(INJ), (SURJ) (정의 4.14)",
     "content": "(INJ) $(x_1,y),(x_2,y) \\in f \\Rightarrow x_1 = x_2$ $\\quad$ (SURJ) $\\forall y \\in B\\ \\exists x \\in A,\\ y = f(x)$"
    },
    {
     "name": "정리 4.13",
     "content": "$f,g : A \\to B$에 대해 $f = g \\iff$ 모든 $x \\in A$에서 $f(x) = g(x)$",
     "where": "4.23, 4.73"
    },
    {
     "name": "공리",
     "content": "부분집합 3.51 (집합의 부분모임은 집합), 짝 3.49, 합집합 3.81, 멱집합 3.85",
     "where": "3.86, 3.89"
    }
   ],
   "head": [
    "이름",
    "내용",
    "주로 쓰는 곳"
   ]
  },
  {
   "title": "양화사 순서 바꾸기 — 이 범위의 절반이 이것",
   "rows": [
    {
     "name": "$\\exists x\\,\\exists y \\iff \\exists y\\,\\exists x$",
     "content": "항상",
     "where": "3.77, 4.58(1), 4.59(1) — 합집합은 등호"
    },
    {
     "name": "$\\exists x\\,\\forall i \\Rightarrow \\forall i\\,\\exists x$",
     "content": "항상",
     "where": "4.59(2)의 $\\subset$ 방향"
    },
    {
     "name": "$\\forall i\\,\\exists x \\Rightarrow \\exists x\\,\\forall i$",
     "content": "근거가 유일할 때만",
     "where": "4.58(2)는 (F2)로 성립, 4.60은 (INJ)가 있어야 성립"
    }
   ],
   "note": "비유: “모든 반에 각자 담임이 있다”($\\forall\\exists$)와 “모든 반을 맡은 한 사람이 있다”($\\exists\\forall$)는 다르다. 단, 담임이 “$x$의 아버지”처럼 한 명으로 정해져 있으면 둘은 같아진다.",
   "head": [
    "바꾸기",
    "참인가",
    "등장하는 곳"
   ]
  }
 ]
};
