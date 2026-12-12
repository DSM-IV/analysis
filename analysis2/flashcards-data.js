/* 자동 생성 — flashcards/build.py. 직접 고치지 말고 flashcards/src/ 원고를 고친 뒤 다시 빌드할 것. */
window.FLASH_DATA = {
 "subject": "analysis2",
 "title": "해석학2",
 "scope": "기말범위 · 단원 04–07 (2.4–3.9)",
 "cards": [
  {
   "num": "2.4",
   "badge": "THM 2.4",
   "kind": "thm",
   "title": "하리만적분은 상리만적분을 넘지 않는다",
   "unit": "04",
   "href": "ch04.html#c2-4",
   "statement": "<p>$f$를 $[a,b]$ 위의 실숫값 함수라 하자. $\\overline{\\int_a^b} f dx$와 $\\underline{\\int_a^b} f dx$가 $\\mathbb{R}$에 존재한다고 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\underline{\\int_a^b} f dx \\le \\overline{\\int_a^b} f dx.$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$U(P_0,f) \\lt \\overline{\\int_a^b} f\\,dx + \\varepsilon$인 $P_0$가 있다",
     "why": "상적분은 상합들의 inf라서 그보다 $\\varepsilon$ 큰 값보다 작은 상합이 있으므로",
     "note": "상적분은 모든 상합의 하한(inf)이므로 그보다 $\\varepsilon$ 큰 값 아래로 내려오는 상합이 있다."
    },
    {
     "t": "s",
     "claim": "$\\underline{\\int_a^b} f\\,dx - \\varepsilon \\lt L(P_1,f)$인 $P_1$이 있다",
     "why": "하적분은 하합들의 sup이라서 그보다 $\\varepsilon$ 작은 값보다 큰 하합이 있으므로"
    },
    {
     "t": "s",
     "claim": "$L(P_1,f) \\le L(P_0\\cup P_1,f) \\le U(P_0\\cup P_1,f) \\le U(P_0,f)$",
     "why": "분할을 세분하면 하합은 커지고 상합은 작아지므로",
     "note": "공통 세분에서 하합은 커지고 상합은 작아진다. 이 부등식의 엄밀한 증명이 뒤의 2.15, 2.16이다."
    },
    {
     "t": "s",
     "claim": "$\\underline{\\int_a^b} f\\,dx - \\varepsilon \\lt \\overline{\\int_a^b} f\\,dx + \\varepsilon$",
     "why": "①–③을 이어 붙이면"
    },
    {
     "t": "s",
     "claim": "$\\underline{\\int_a^b} f\\,dx \\le \\overline{\\int_a^b} f\\,dx$",
     "why": "$\\varepsilon > 0$이 임의이므로",
     "note": "모든 $\\varepsilon > 0$에 대해 $x \\lt y + 2\\varepsilon$이면 $x \\le y$이다."
    }
   ],
   "key": "상적분에 $\\varepsilon$만큼 가까운 상합 하나, 하적분에 $\\varepsilon$만큼 가까운 하합 하나를 잡는다. 두 분할을 합친 공통 세분에서 “하합 $\\le$ 상합”이 성립하니, $\\varepsilon$의 여유를 빼면 결론이 나온다.",
   "boxes": [
    {
     "t": "b",
     "label": "따름정리 2.5",
     "text": "임의의 분할 $P$에 대해 $L(P,f) \\le \\underline{\\int_a^b} \\le \\overline{\\int_a^b} \\le U(P,f)$. 가운데는 이 정리, 양 끝은 sup·inf의 정의다."
    }
   ]
  },
  {
   "num": "2.7",
   "badge": "EXAM 2.7",
   "kind": "exam",
   "title": "리만 적분가능하지 않은 유계함수",
   "unit": "04",
   "href": "ch04.html#c2-7",
   "statement": "<p>다음과 같이 정의하자.</p>\n        <div class=\"math-display\">$$f(x) := \\begin{cases} 1 &amp; \\text{if } x \\text{ is a irrational number} \\\\ 0 &amp; \\text{if } x \\text{ is a rational number} \\end{cases}$$</div>\n        <p>그리고 $P = \\{x_0, x_1, \\ldots, x_n\\}$을 $[a,b]$의 분할이라 하자. 그러면</p>\n        <div class=\"math-display\">$$U(P,f) = \\sum_{i=1}^{n} M_i \\Delta x_i = \\sum_{i=1}^{n} \\Delta x_i = x_n - x_0 = b - a,$$</div>\n        <p>그리고</p>\n        <div class=\"math-display\">$$L(P,f) = \\sum_{i=1}^{n} m_i \\Delta x_i = \\sum_{i=1}^{n} 0 \\cdot \\Delta x_i = 0.$$</div>\n        <p>따라서 $f$는 유계임에도 불구하고 리만 적분가능하지 않다.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "모든 구간에서 $M_i = 1$, $m_i = 0$",
     "why": "길이가 양수인 구간에는 유리수와 무리수가 모두 있으므로",
     "note": "길이가 양수인 구간에는 유리수와 무리수가 모두 들어 있다. 길이가 0인 구간은 $\\Delta x_i = 0$이라 합에 영향이 없다."
    },
    {
     "t": "s",
     "claim": "$U(P,f) = \\sum \\Delta x_i = b-a,\\quad L(P,f) = 0$",
     "why": "①이고, $\\Delta x_i$들의 합은 처음과 끝의 차 $b-a$이므로"
    },
    {
     "t": "s",
     "claim": "$\\overline{\\int_a^b} = b-a \\ne 0 = \\underline{\\int_a^b} \\Rightarrow$ 적분불가능",
     "why": "상적분과 하적분이 다르면 적분가능하지 않으므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "EX 2.43의 반례(유계 함수와의 곱)에서 다시 쓰인다."
    }
   ]
  },
  {
   "num": "2.8",
   "badge": "EXAM 2.8",
   "kind": "exam",
   "title": "비유계함수와 리만 적분가능성",
   "unit": "04",
   "href": "ch04.html#c2-8",
   "statement": "<p>다음과 같이 정의하자.</p>\n        <div class=\"math-display\">$$f(x) := \\begin{cases} \\frac{1}{x^2} &amp; \\text{if } x > 0 \\\\ 0 &amp; \\text{if } x = 0. \\end{cases}$$</div>\n        <p>그리고 $P = \\{x_0, x_1, \\ldots, x_n\\}$을 $[0,1]$의 분할이라 하자. 그러면 다음을 만족하는 $i_0 \\in \\{1, \\ldots, n\\}$이 존재한다.</p>\n        <div class=\"math-display\">$$x_{i_0-1} \\le 0 \\lt x_{i_0}.$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$U(P,f) = \\sum_{i=1}^{n} M_i \\Delta x_i \\ge M_{i_0} \\Delta x_{i_0} = \\infty.$$</div>\n        <p>이고 이는 $\\overline{\\int_a^b} f dx$가 $\\mathbb{R}$에 존재하지 않음을 의미한다. 그러나 $f$는 임의의 $\\delta > 0$에 대해 $[\\delta, 1+\\delta]$에서 리만 적분가능하다. 이를 보이기 위해 $\\delta > 0$을 고정하자. 각 $n \\in \\mathbb{N}$에 대해 다음과 같이 정의한다.</p>\n        <div class=\"math-display\">$$P_n := \\left\\{ \\delta + \\frac{k}{n} : k = 0, 1, \\ldots, n \\right\\}.$$</div>\n        <p>그러면 $P_n$은 $[\\delta, 1+\\delta]$의 분할이다. 각 $n$에 대해 다음을 관찰하자.</p>\n        <div class=\"math-display\">$$U(P_n,f) = \\sum_{i=1}^{n} M_i \\Delta x_i = \\sum_{i=1}^{n} \\left( \\delta + \\frac{i-1}{n} \\right)^{-2} \\frac{1}{n} = \\sum_{i=1}^{n} \\left( \\frac{n}{n\\delta + i - 1} \\right)^{2} \\frac{1}{n}$$</div>\n        <p>그리고</p>\n        <div class=\"math-display\">$$L(P_n,f) = \\sum_{i=1}^{n} m_i \\Delta x_i = \\sum_{i=1}^{n} \\left( \\delta + \\frac{i}{n} \\right)^{-2} \\frac{1}{n} = \\sum_{i=1}^{n} \\left( \\frac{n}{n\\delta + i} \\right)^{2} \\frac{1}{n}.$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$\\begin{aligned}\n          U(P_n,f) - L(P_n,f) &amp;= \\frac{1}{n} \\sum_{i=1}^{n} \\left( \\left( \\frac{n}{n\\delta + i - 1} \\right)^{2} - \\left( \\frac{n}{n\\delta + i} \\right)^{2} \\right) \\\\\n          &amp;= \\frac{1}{n} \\sum_{i=1}^{n} \\left( \\frac{n}{n\\delta + i - 1} - \\frac{n}{n\\delta + i} \\right) \\left( \\frac{n}{n\\delta + i - 1} + \\frac{n}{n\\delta + i} \\right) \\\\\n          &amp;= \\frac{1}{n} \\sum_{i=1}^{n} \\left( \\frac{n}{(n\\delta + i - 1)(n\\delta + i)} \\right) \\left( \\frac{n}{n\\delta + i - 1} + \\frac{n}{n\\delta + i} \\right) \\\\\n          &amp;\\le \\frac{1}{n} \\sum_{i=1}^{n} \\left( \\frac{n}{(n\\delta)(n\\delta)} \\right) \\left( \\frac{n}{n\\delta} + \\frac{n}{n\\delta} \\right) \\\\\n          &amp;= \\frac{2}{\\delta^3} \\frac{1}{n}.\n        \\end{aligned}$$</div>\n        <p>더욱이 (2.6)에 의해</p>\n        <div class=\"math-display\">$$\\left| \\overline{\\int_\\delta^{\\delta+1}} f dx - \\underline{\\int_\\delta^{\\delta+1}} f dx \\right| = \\overline{\\int_\\delta^{\\delta+1}} f dx - \\underline{\\int_\\delta^{\\delta+1}} f dx \\le U(P_n,f) - L(P_n,f) \\le \\frac{2}{\\delta^3} \\frac{1}{n}$$</div>\n        <p>이 모든 $n \\in \\mathbb{N}$에 대해 성립한다. 마지막으로 위 부등식에서 $n \\to \\infty$를 취하면 다음을 얻는다.</p>\n        <div class=\"math-display\">$$\\overline{\\int_\\delta^{\\delta+1}} f dx = \\underline{\\int_\\delta^{\\delta+1}} f dx$$</div>\n        <p>따라서 $f$는 $[\\delta, 1+\\delta]$에서 리만 적분가능하다.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$[0,1]$: 0을 포함하는 구간의 $M_{i_0}=\\infty \\Rightarrow U(P,f)=\\infty$",
     "why": "$x\\to 0^+$일 때 $f(x)\\to\\infty$이므로",
     "note": "따라서 $\\overline{\\int_0^1} f\\,dx$가 $\\mathbb{R}$에 없어서 적분불가능하다."
    },
    {
     "t": "s",
     "claim": "$[\\delta,1+\\delta]$: 등분할 $P_n$을 잡는다",
     "why": "분점 $x_k=\\delta+k/n$이 $\\delta$에서 $1+\\delta$까지 증가하므로",
     "note": "$f$가 감소하므로 $M_i=f(x_{i-1})$, $m_i=f(x_i)$다."
    },
    {
     "t": "s",
     "claim": "$U(P_n)-L(P_n) \\le \\dfrac{2}{\\delta^3}\\cdot\\dfrac{1}{n}$",
     "why": "제곱의 차를 인수분해하고 분모를 모두 $n\\delta$로 줄여 위로 누르면",
     "note": "교재는 $\\frac{n}{n\\delta+i-1}$ 꼴 항들을 $\\frac{1}{\\delta}$ 꼴로 위에서 누른다."
    },
    {
     "t": "s",
     "claim": "$0 \\le \\overline{\\int} - \\underline{\\int} \\le U(P_n)-L(P_n) \\to 0 \\Rightarrow$ 적분가능",
     "why": "$L(P_n)\\le\\underline{\\int}\\le\\overline{\\int}\\le U(P_n)$이고 ③의 상계가 0으로 가므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "더 짧은 길",
     "text": "$f$가 감소하므로 망원합으로 $U(P_n)-L(P_n)=\\frac{1}{n}\\big(f(\\delta)-f(1+\\delta)\\big)\\le\\frac{1}{n\\delta^2}$. 단조함수는 $U-L$이 항상 망원합이 된다(2.27과 같은 아이디어)."
    }
   ]
  },
  {
   "num": "2.9",
   "badge": "EX 2.9",
   "kind": "ex",
   "title": "역제곱근함수의 적분가능성",
   "unit": "04",
   "href": "ch04.html#c2-9",
   "statement": "<p>다음과 같이 정의하자.</p>\n        <div class=\"math-display\">$$f(x) := \\begin{cases} \\frac{1}{\\sqrt{x}} &amp; \\text{if } x > 0 \\\\ 0 &amp; \\text{if } x = 0. \\end{cases}$$</div>\n        <p>$f$가 $[0,1]$에서 리만 적분가능한지 증명하거나 반증하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "임의의 분할에서 $x_{i_0-1}=0\\lt x_{i_0}$인 첫 구간 $[0,x_{i_0}]$이 있다",
     "why": "분점이 $x_0=0$에서 시작해 $x_n=1\\gt 0$까지 증가하므로"
    },
    {
     "t": "s",
     "claim": "$M_{i_0}=\\infty$",
     "why": "$f(1/k^2)=k$이므로",
     "note": "$k\\ge 1/\\sqrt{x_{i_0}}$이면 $1/k^2\\in(0,x_{i_0}]$이고 $f(1/k^2)=k$. 그래서 $M_{i_0}\\ge k$가 모든 큰 $k$에서 성립한다."
    },
    {
     "t": "s",
     "claim": "$U(P,f)\\ge M_{i_0}\\Delta x_{i_0}=\\infty$",
     "why": "$f\\ge 0$이라 다른 항은 모두 $\\ge 0$이므로"
    },
    {
     "t": "s",
     "claim": "$\\overline{\\int_0^1} f\\,dx=\\infty\\notin\\mathbb{R}\\Rightarrow$ 적분불가능",
     "why": "상적분이 실수가 아니면 적분가능하지 않으므로"
    }
   ],
   "answer": "적분불가능",
   "boxes": [
    {
     "t": "b",
     "label": "주의",
     "text": "이상적분으로는 $\\int_0^1 x^{-1/2}dx=2$로 유한하다. 하지만 리만적분(상·하합으로 정의)은 비유계 함수를 다루지 못한다. 그 일반형이 바로 다음 EX 2.10이다."
    }
   ]
  },
  {
   "num": "2.10",
   "badge": "EX 2.10",
   "kind": "ex",
   "title": "비유계함수는 리만 적분가능하지 않다",
   "unit": "04",
   "href": "ch04.html#c2-10",
   "statement": "<p>$f$를 $[a,b]$ 위의 실숫값 함수라 하자. $f$가 $[a,b]$에서 유계가 아니라고, 즉 다음을 만족하는 $M > 0$이 존재하지 않는다고 가정하자.</p>\n        <div class=\"math-display\">$$|f(x)| \\lt M \\qquad \\forall x \\in [a,b].$$</div>\n        <p>$f$가 $[a,b]$에서 리만 적분가능하지 않음을 보여라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "위로 비유계이거나 아래로 비유계이다",
     "why": "위아래로 모두 유계이면 $|f|\\lt M$인 $M$이 생겨 가정에 어긋나므로",
     "note": "둘 다 유계이면($M_2\\le f\\le M_1$) $M:=\\max\\{|M_1|,|M_2|\\}+1$로 $|f|\\lt M$이 되어 가정에 모순이다."
    },
    {
     "t": "s",
     "claim": "(경우 1) 어떤 $i_0$에서 $M_{i_0}=\\infty$",
     "why": "모든 $M_i$가 유한이면 그 최댓값이 $f$의 상계가 되어 모순이므로",
     "note": "모든 $M_i\\lt\\infty$이면 $[a,b]=\\bigcup[x_{i-1},x_i]$이므로 $\\max M_i$가 $f$의 상계가 된다. 모순이다."
    },
    {
     "t": "s",
     "claim": "그 구간의 길이는 양수",
     "note": "길이 0이면 한 점이라 $M_{i_0}=f(x_{i_0})\\in\\mathbb{R}$이 되어 모순이다."
    },
    {
     "t": "s",
     "claim": "$U(P,f)\\ge M_{i_0}\\Delta x_{i_0}=\\infty$, 따라서 $\\overline{\\int_a^b} f\\,dx=\\infty$",
     "note": "분할이 임의였으므로 상적분이 $\\mathbb{R}$에 없다."
    },
    {
     "t": "s",
     "claim": "(경우 2) 아래로 비유계이면 대칭적으로 $L(P,f)=-\\infty$"
    }
   ],
   "key": "비유계이면 어떤 분할을 잡아도 <b>sup이 $\\infty$인 구간</b>(또는 inf가 $-\\infty$인 구간)이 반드시 생긴다. 그 한 구간 때문에 상합이 $\\infty$가 된다.",
   "boxes": [
    {
     "t": "b",
     "label": "대우",
     "text": "<b>리만 적분가능 $\\Rightarrow$ 유계.</b> 그래서 정의 2.11부터 $f$ 유계를 전제한다. 2.53, 2.59에서 “적분가능하니 유계”로 인용된다. (EX 2.60은 이 논증이 $\\Delta\\alpha_i=0$이면 통하지 않는다는 점을 짚는다.)"
    }
   ]
  },
  {
   "num": "2.15",
   "badge": "THM 2.15",
   "kind": "thm",
   "title": "세분은 하합을 증가시킨다",
   "unit": "04",
   "href": "ch04.html#c2-15",
   "statement": "<p>$f$를 $[a,b]$ 위의 유계함수, $P$를 $[a,b]$의 분할, $P^*$를 $P$의 세분이라 하자. 그러면</p>\n        <div class=\"math-display\">$$L(P,f,\\alpha) \\le L(P^*,f,\\alpha) \\tag{2.10}$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "경우 1: 점 $x^*$ 하나 추가 ($x_{i_0-1}\\le x^*\\le x_{i_0}$)"
    },
    {
     "t": "s",
     "claim": "바뀌는 건 $i_0$번째 항뿐이다",
     "note": "$m_{i_0}\\Delta\\alpha_{i_0}=m_{i_0}\\big(\\alpha(x_{i_0})-\\alpha(x^*)\\big)+m_{i_0}\\big(\\alpha(x^*)-\\alpha(x_{i_0-1})\\big)$로 $\\Delta\\alpha$를 둘로 쪼갠다."
    },
    {
     "t": "s",
     "claim": "$w_1=\\inf_{[x_{i_0-1},x^*]} f\\ge m_{i_0}$, $w_2=\\inf_{[x^*,x_{i_0}]} f\\ge m_{i_0}$",
     "why": "부분집합의 inf는 원래 집합의 inf 이상이므로"
    },
    {
     "t": "s",
     "claim": "$m_{i_0}\\times(\\text{조각})\\le w\\times(\\text{조각})$",
     "why": "$\\alpha$가 단조증가라 $\\Delta\\alpha$ 조각이 $\\ge 0$이므로",
     "note": "$\\Delta\\alpha$ 조각이 음수가 아니라서 부등호 방향이 유지된다. 이 증명에서 $\\alpha$의 단조성이 쓰이는 유일한 곳이다."
    },
    {
     "t": "s",
     "claim": "$L(P,f,\\alpha)\\le L(P^*,f,\\alpha)$",
     "why": "①처럼 $i_0$번째 항만 바뀌고 ③에서 그 항이 줄지 않으므로"
    },
    {
     "t": "h",
     "text": "경우 2: 점 $k$개 추가"
    },
    {
     "t": "s",
     "claim": "$P=P_0^*\\subset P_1^*\\subset\\cdots\\subset P_k^*=P^*$, 각 단계는 점 하나 추가",
     "note": "경우 1을 $k$번 적용하면 $L(P)\\le L(P_1^*)\\le\\cdots\\le L(P^*)$."
    }
   ],
   "key": "점 하나를 추가하면 구간 하나가 둘로 쪼개진다. <b>작은 집합의 inf는 큰 집합의 inf 이상</b>이므로 하합이 커진다. 점이 여러 개면 하나씩 추가하면 된다."
  },
  {
   "num": "2.16·2.17",
   "badge": "COR / EX 2.16 · 2.17",
   "kind": "thm",
   "title": "세분은 상합을 감소시킨다",
   "unit": "04",
   "href": "ch04.html#c2-16",
   "statement": "<div class=\"fc-sub\"><span class=\"fc-sub-tag\">COR 2.16</span><p>$f$를 $[a,b]$ 위의 유계함수, $P$를 $[a,b]$의 분할, $P^*$를 $P$의 세분이라 하자. 그러면</p>\n        <div class=\"math-display\">$$U(P^*,f,\\alpha) \\le U(P,f,\\alpha). \\tag{2.13}$$</div></div><div class=\"fc-sub\"><span class=\"fc-sub-tag\">EX 2.17</span><p>따름정리 2.16을 증명하라.</p></div>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "2.15에서 바뀌는 부분"
    },
    {
     "t": "s",
     "claim": "$W_1=\\sup_{[x_{i_0-1},x^*]} f\\le M_{i_0}$, $W_2=\\sup_{[x^*,x_{i_0}]} f\\le M_{i_0}$",
     "why": "부분집합의 sup은 원래 집합의 sup 이하이므로"
    },
    {
     "t": "s",
     "claim": "$M_{i_0}\\Delta\\alpha_{i_0}\\ge W_2\\big(\\alpha(x_{i_0})-\\alpha(x^*)\\big)+W_1\\big(\\alpha(x^*)-\\alpha(x_{i_0-1})\\big)$",
     "why": "①이고 $\\Delta\\alpha$ 조각이 $\\ge 0$이므로",
     "note": "따라서 점 하나 추가하면 $U(P^*)\\le U(P)$."
    },
    {
     "t": "s",
     "claim": "점 $k$개: 사슬 $P_0^*\\subset\\cdots\\subset P_k^*$로 반복",
     "why": "점을 하나씩 추가할 때마다 상합이 줄어들므로"
    }
   ],
   "key": "2.15의 거울상이다. 달라지는 곳은 한 군데뿐이다: <b>작은 집합의 sup은 큰 집합의 sup 이하</b>."
  },
  {
   "num": "2.18",
   "badge": "COR 2.18",
   "kind": "thm",
   "title": "상·하 리만-스틸체스 적분의 비교",
   "unit": "04",
   "href": "ch04.html#c2-18",
   "statement": "<p>$f$를 $[a,b]$ 위의 유계함수라 하자. 그러면</p>\n        <div class=\"math-display\">$$\\underline{\\int_a^b} f d\\alpha \\le \\overline{\\int_a^b} f d\\alpha \\tag{2.14}$$</div>\n        <p>그리고 $[a,b]$의 임의의 분할 $P$에 대해,</p>\n        <div class=\"math-display\">$$L(P,f,\\alpha) \\le \\underline{\\int_a^b} f d\\alpha \\le \\overline{\\int_a^b} f d\\alpha \\le U(P,f,\\alpha). \\tag{2.15}$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$L(P)\\le\\underline{\\int_a^b},\\ \\overline{\\int_a^b}\\le U(P)$",
     "why": "sup은 상계이고 inf는 하계이므로",
     "note": "그래서 (2.14)만 보이면 된다."
    },
    {
     "t": "s",
     "claim": "임의의 $P_1,P_2$에 대해 $L(P_1)\\le U(P_2)$",
     "why": "공통 세분에서 하합은 커지고 상합은 작아지며 하합은 상합 이하이므로",
     "note": "$L(P_1)\\le L(P^*)\\le U(P^*)\\le U(P_2)$. 이것이 (2.16)이다."
    },
    {
     "t": "s",
     "claim": "$P_2$를 고정하고 $P_1$에 대해 sup: $\\underline{\\int_a^b}\\le U(P_2)$",
     "why": "sup은 최소상계이므로",
     "note": "$U(P_2)$가 모든 하합의 상계이므로."
    },
    {
     "t": "s",
     "claim": "$P_2$에 대해 inf: $\\underline{\\int_a^b}\\le\\overline{\\int_a^b}$",
     "why": "inf는 최대하계이므로",
     "note": "$\\underline{\\int_a^b}$가 모든 상합의 하계이므로."
    }
   ],
   "key": "2.4와 같은 결론을 $\\varepsilon$ 없이 얻는다. 핵심은 <b>“모든 하합 $\\le$ 모든 상합”</b> 하나다. 그다음은 sup은 최소상계, inf는 최대하계라는 성질로 끝난다."
  },
  {
   "num": "2.19",
   "badge": "THM 2.19",
   "kind": "thm",
   "title": "적분가능성 판정",
   "unit": "04",
   "href": "ch04.html#c2-19",
   "statement": "<p>$f$를 $[a,b]$ 위의 유계인 실숫값 함수라 하자. 그러면 $f$가 $[a,b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능할 필요충분조건은 임의의 $\\varepsilon > 0$에 대해 다음을 만족하는 $[a,b]$의 분할 $P$가 존재하는 것이다.</p>\n        <div class=\"math-display\">$$U(P,f,\\alpha) - L(P,f,\\alpha) \\lt \\varepsilon. \\tag{2.18}$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "($\\Leftarrow$)"
    },
    {
     "t": "s",
     "claim": "$U(P)-L(P)\\lt\\varepsilon$인 $P$를 잡는다",
     "why": "가정에서 그런 분할이 존재하므로"
    },
    {
     "t": "s",
     "claim": "$0\\le\\overline{\\int_a^b}-\\underline{\\int_a^b}\\le U(P)-L(P)\\lt\\varepsilon$",
     "why": "하적분은 상적분 이하이고 둘 다 $L(P)$와 $U(P)$ 사이에 있으므로"
    },
    {
     "t": "s",
     "claim": "$\\varepsilon$ 임의 $\\Rightarrow$ 두 적분이 같다"
    },
    {
     "t": "h",
     "text": "($\\Rightarrow$)"
    },
    {
     "t": "s",
     "claim": "$\\int f\\,d\\alpha=\\overline{\\int_a^b}=\\underline{\\int_a^b}$",
     "why": "상적분과 하적분이 같을 때 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "$U(P_2)\\lt\\int f\\,d\\alpha+\\frac{\\varepsilon}{2}$, $\\int f\\,d\\alpha-\\frac{\\varepsilon}{2}\\lt L(P_1)$인 $P_1,P_2$",
     "why": "상합들의 inf, 하합들의 sup에 $\\varepsilon/2$ 이내로 다가가는 상합·하합이 있으므로"
    },
    {
     "t": "s",
     "claim": "$P=P_1\\cup P_2$에서 $U(P)\\le U(P_2)\\lt\\int+\\frac{\\varepsilon}{2}\\lt L(P_1)+\\varepsilon\\le L(P)+\\varepsilon$",
     "why": "공통 세분에서는 상합이 작아지고 하합이 커지므로"
    }
   ],
   "key": "상적분과 하적분은 항상 $L(P)$와 $U(P)$ 사이에 끼어 있다. 그래서 <b>$U-L$을 작게 만들 수 있는 것</b>과 <b>두 적분이 같은 것</b>은 같은 말이다.",
   "boxes": [
    {
     "t": "b",
     "label": "시험 포인트",
     "text": "이 범위에서 “적분가능함을 보여라”의 90%는 <b>$U-L\\lt\\varepsilon$인 분할 하나 찾기</b>다. 2.26, 2.27, 2.32, 2.35, 2.37, 2.41이 모두 이 틀이다."
    }
   ]
  },
  {
   "num": "2.20",
   "badge": "THM 2.20",
   "kind": "thm",
   "title": "적분가능성 판정의 따름 결과",
   "unit": "04",
   "href": "ch04.html#c2-20",
   "statement": "<p>$f$를 $[a,b]$ 위의 실숫값 함수라 하자.</p>\n        <ul style=\"list-style:none;\">\n          <li>(i) 어떤 $\\varepsilon > 0$에 대해 다음을 만족하는 분할 $P$가 존재한다면\n            <div class=\"math-display\">$$U(P,f,\\alpha) - L(P,f,\\alpha) \\lt \\varepsilon, \\tag{2.21}$$</div>\n            <p>$P$의 임의의 세분 $P^*$에 대해 다음이 성립한다.</p>\n            <div class=\"math-display\">$$U(P^*,f,\\alpha) - L(P^*,f,\\alpha) \\lt \\varepsilon.$$</div>\n          </li>\n          <li>(ii) 다음을 만족하는 분할 $P = \\{x_0, \\ldots, x_n\\}$이 존재한다고 가정하자.\n            <div class=\"math-display\">$$U(P,f,\\alpha) - L(P,f,\\alpha) \\lt \\varepsilon. \\tag{2.22}$$</div>\n            <p>그러면 모든 $s_i, t_i \\in [x_{i-1}, x_i]$ $(i = 1, \\ldots, n)$에 대해</p>\n            <div class=\"math-display\">$$\\sum_{i=1}^{n} |f(s_i) - f(t_i)| \\Delta\\alpha_i \\lt \\varepsilon.$$</div>\n          </li>\n          <li>(iii) $f$가 $[a,b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고 다음을 만족하는 분할 $P = \\{x_0, \\ldots, x_n\\}$이 존재한다고 가정하자.\n            <div class=\"math-display\">$$U(P,f,\\alpha) - L(P,f,\\alpha) \\lt \\varepsilon.$$</div>\n            <p>그러면 모든 $t_i \\in [x_{i-1}, x_i]$ $(i = 1, \\ldots, n)$에 대해</p>\n            <div class=\"math-display\">$$\\left| \\sum_{i=1}^{n} f(t_i) \\Delta\\alpha_i - \\int_a^b f d\\alpha \\right| \\lt \\varepsilon. \\tag{2.23}$$</div>\n          </li>\n        </ul>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "(i) $L(P)\\le L(P^*)\\le U(P^*)\\le U(P)$",
     "why": "세분하면 하합은 커지고 상합은 작아지며 하합은 상합 이하이므로",
     "note": "그래서 $U(P^*)-L(P^*)\\le U(P)-L(P)\\lt\\varepsilon$."
    },
    {
     "t": "s",
     "claim": "(ii) $|f(s_i)-f(t_i)|\\le M_i-m_i$",
     "why": "$f(s_i)$, $f(t_i)$가 모두 $[m_i,M_i]$ 안에 있으므로",
     "note": "같은 구간 $[m_i,M_i]$ 안의 두 수의 차는 그 구간의 길이 이하다. 더하면 $\\le U-L\\lt\\varepsilon$."
    },
    {
     "t": "s",
     "claim": "(iii) $\\sum f(t_i)\\Delta\\alpha_i$와 $\\int f\\,d\\alpha$가 둘 다 $[L(P),U(P)]$ 안에 있다",
     "why": "$m_i\\le f(t_i)\\le M_i$이고 적분값은 항상 $L(P)$와 $U(P)$ 사이에 있으므로",
     "note": "같은 구간 안의 두 수의 차는 구간 길이 $U-L\\lt\\varepsilon$ 이하다."
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "(i)은 “분할을 더 잘게 해도 손해 없음”(2.37, 2.38), (ii)는 2.49, (iii)은 미적분학의 기본정리 2.64에서 쓰인다."
    }
   ]
  },
  {
   "num": "2.22",
   "badge": "EX 2.22",
   "kind": "ex",
   "title": "연속과 균등연속의 비교",
   "unit": "04",
   "href": "ch04.html#c2-22",
   "statement": "<p>$f$를 $D \\subset \\mathbb{R}$ 위에서 정의된 실숫값 함수라 하자. 다음 두 명제를 증명하거나 반증하라.</p>\n        <ul style=\"list-style:none;\">\n          <li>(1) $f$가 $D$에서 연속이면 $f$는 $D$에서 균등연속이다.</li>\n          <li>(2) $f$가 $D$에서 균등연속이면 $f$는 $D$에서 연속이다.</li>\n        </ul>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(1) 반례: $D=(0,1]$, $f(x)=1/x$"
    },
    {
     "t": "s",
     "claim": "연속: $\\delta=\\min\\{c/2,\\ \\varepsilon c^2/2\\}$",
     "note": "$|x-c|\\lt\\delta$이면 $x\\gt c/2$이므로 $xc\\gt c^2/2$이고, $|1/x-1/c|=|x-c|/(xc)\\lt\\delta/(c^2/2)\\le\\varepsilon$."
    },
    {
     "t": "s",
     "claim": "균등연속 아님: $\\varepsilon=1$, 어떤 $\\delta$를 줘도 실패",
     "note": "$x=\\min\\{\\delta,1\\}/2$, $y=x/2$로 두면 $|x-y|=x/2\\lt\\delta$인데 $|f(x)-f(y)|=1/x\\ge 2\\gt 1$."
    },
    {
     "t": "h",
     "text": "(2)"
    },
    {
     "t": "s",
     "claim": "균등연속의 정의에서 $y=c$로 고정하면 연속의 정의"
    }
   ],
   "answer": "(1) 거짓, (2) 참",
   "boxes": [
    {
     "t": "b",
     "label": "본질",
     "text": "(1)에서 $\\delta=\\min\\{c/2,\\varepsilon c^2/2\\}$는 $c\\to 0$이면 0으로 간다. <b>모든 점에 공통인 $\\delta$가 없다</b>는 것이 균등연속 실패의 정체다(0장의 양화사 표)."
    }
   ]
  },
  {
   "num": "2.24",
   "badge": "THM 2.24",
   "kind": "thm",
   "title": "닫힌 구간에서의 연속과 균등연속",
   "unit": "04",
   "href": "ch04.html#c2-24",
   "statement": "<p>$f$를 닫힌 구간 $[a,b]$ 위에서 정의된 실숫값 함수라 하자. 그러면 $f$가 $[a,b]$에서 연속일 필요충분조건은 $f$가 $[a,b]$에서 균등연속인 것이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "($\\Leftarrow$)"
    },
    {
     "t": "p",
     "text": "EX 2.22(2)와 같다."
    },
    {
     "t": "h",
     "text": "($\\Rightarrow$)"
    },
    {
     "t": "s",
     "claim": "각 $c$마다 $\\delta_c$: $|x-c|\\lt\\delta_c\\Rightarrow|f(x)-f(c)|\\lt\\varepsilon/2$",
     "why": "$f$가 $c$에서 연속이므로"
    },
    {
     "t": "s",
     "claim": "반지름을 절반으로 줄인 구간들 $(c-\\delta_c/2,\\ c+\\delta_c/2)$이 $[a,b]$를 덮는다",
     "why": "각 $c$가 자기 구간의 중심이라 그 구간에 속하므로"
    },
    {
     "t": "s",
     "claim": "유한개 $c_1,\\dots,c_n$으로 덮인다",
     "why": "$[a,b]$는 콤팩트라 열린 덮개가 유한 부분덮개를 가지므로"
    },
    {
     "t": "s",
     "claim": "$\\delta:=\\frac{1}{2}\\min\\{\\delta_{c_1},\\dots,\\delta_{c_n}\\}\\gt 0$",
     "why": "유한개의 양수 중 최솟값은 양수이므로"
    },
    {
     "t": "s",
     "claim": "$|x-y|\\lt\\delta$이면 $x,y$가 같은 $c_{i_0}$의 $\\delta_{c_{i_0}}$-근방에 있다",
     "why": "③과, 삼각부등식에 의해",
     "note": "$x$는 어떤 $c_{i_0}$의 $\\delta_{c_{i_0}}/2$ 안에 있고, $|y-c_{i_0}|\\le|y-x|+|x-c_{i_0}|\\lt\\delta_{c_{i_0}}/2+\\delta_{c_{i_0}}/2=\\delta_{c_{i_0}}$."
    },
    {
     "t": "s",
     "claim": "$|f(x)-f(y)|\\le|f(x)-f(c_{i_0})|+|f(c_{i_0})-f(y)|\\lt\\varepsilon$",
     "why": "①과, 삼각부등식에 의해"
    }
   ],
   "key": "점마다 $\\delta_c$가 있다(연속). 그 구간들로 $[a,b]$를 덮고 <b>유한개만 골라</b> 최솟값을 취하면 공통의 $\\delta$가 된다. 유한개라서 최솟값이 양수다.",
   "boxes": [
    {
     "t": "b",
     "label": "왜 반지름을 절반으로?",
     "text": "$x$는 중심에서 $\\delta/2$ 안, $y$는 $x$에서 $\\delta/2$ 안이므로 $y$도 중심에서 $\\delta$ 안에 들어온다. 두 점 모두 ①이 성립하는 영역에 넣기 위해서다."
    },
    {
     "t": "b",
     "label": "왜 유한개?",
     "text": "무한개의 $\\delta_c$의 inf는 0일 수 있다. 콤팩트성이 “유한개만 보면 된다”를 보장한다."
    }
   ]
  },
  {
   "num": "2.25",
   "badge": "EX 2.25",
   "kind": "ex",
   "title": "콤팩트집합 위에서의 균등연속",
   "unit": "04",
   "href": "ch04.html#c2-25",
   "statement": "<p>$f$를 콤팩트집합 $K \\subset \\mathbb{R}$ 위에서 정의된 실숫값 함수라 하자. $f$가 $K$에서 연속이라고 가정하자. $f$가 $K$에서 균등연속임을 보여라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "2.24에서 바뀌는 부분"
    },
    {
     "t": "s",
     "claim": "덮개 $\\{(c-\\delta_c/2,\\ c+\\delta_c/2):c\\in K\\}$",
     "why": "각 $c\\in K$가 자기 구간에 속하므로"
    },
    {
     "t": "s",
     "claim": "유한 부분덮개",
     "why": "콤팩트집합의 모든 열린 덮개는 유한 부분덮개를 가지므로"
    },
    {
     "t": "s",
     "claim": "나머지(④–⑥)는 동일. 단, $x,y\\in K$이므로 $|f(x)-f(c_{i_0})|$ 평가가 $K$ 안에서 성립"
    }
   ],
   "key": "2.24의 증명에서 $[a,b]$에 대해 쓴 사실은 “<b>모든 열린 덮개가 유한 부분덮개를 가진다</b>” 뿐이다. 그래서 $[a,b]$를 $K$로 바꿔 그대로 반복하면 된다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "2.32에서 불연속점 근방을 뺀 콤팩트집합 $K$ 위에서 $f$를 균등연속으로 만들 때 쓰인다."
    }
   ]
  },
  {
   "num": "2.26",
   "badge": "THM 2.26",
   "kind": "thm",
   "title": "연속함수의 리만-스틸체스 적분가능성",
   "unit": "05",
   "href": "ch05.html#c2-26",
   "statement": "<p>$f$가 $[a, b]$에서 연속함수이고 $\\alpha$가 $[a, b]$에서 단조증가함수라 하자. 그러면 $f$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$(\\alpha(b)-\\alpha(a))\\eta \\lt \\varepsilon$인 $\\eta>0$을 잡는다",
     "why": "$\\eta=\\varepsilon/(\\alpha(b)-\\alpha(a)+1)$로 두면 되므로"
    },
    {
     "t": "s",
     "claim": "$|x-y| \\lt \\delta \\Rightarrow |f(x)-f(y)| \\lt \\eta$",
     "why": "닫힌 구간 위의 연속함수는 균등연속이므로"
    },
    {
     "t": "s",
     "claim": "$(b-a)/n \\lt \\delta$인 등분할 $P$"
    },
    {
     "t": "s",
     "claim": "모든 $i$에서 $M_i-m_i \\le \\eta$",
     "why": "②와, 각 구간의 길이가 $\\delta$보다 작으므로",
     "note": "구간 안의 두 점 차가 항상 $\\lt \\eta$이면 sup에서 inf를 뺀 값은 $\\le \\eta$다(엄격한 부등호는 sup을 취하면 $\\le$가 된다)."
    },
    {
     "t": "s",
     "claim": "$U-L=\\sum (M_i-m_i)\\Delta\\alpha_i \\le \\eta\\sum\\Delta\\alpha_i=\\eta(\\alpha(b)-\\alpha(a)) \\lt \\varepsilon$",
     "why": "④와 ①, 그리고 $\\Delta\\alpha_i$들의 합이 처음과 끝의 차이므로"
    },
    {
     "t": "s",
     "claim": "적분가능",
     "why": "모든 $\\varepsilon$에 대해 $U-L\\lt\\varepsilon$인 분할이 있으면 적분가능이므로"
    }
   ],
   "key": "균등연속이라서 $x$축을 충분히 잘게 등분하면 <b>모든 구간에서 진동 $M_i-m_i$가 동시에 작아진다</b>. 그러면 $U-L \\le (\\text{진동}) \\times \\sum \\Delta\\alpha_i$이고, 뒤의 합은 망원합 $\\alpha(b)-\\alpha(a)$다."
  },
  {
   "num": "2.27",
   "badge": "THM 2.27",
   "kind": "thm",
   "title": "연속인 적분자에 대한 단조함수의 적분가능성",
   "unit": "05",
   "href": "ch05.html#c2-27",
   "statement": "<p>$f$와 $\\alpha$가 $[a, b]$에서 단조증가함수라 하자. $\\alpha$가 $[a, b]$에서 연속이라고 가정하자. 그러면 $f$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\alpha(b)=\\alpha(a)$이면 자명",
     "why": "모든 $\\Delta\\alpha_i=0$이라 $U=L=0$이므로"
    },
    {
     "t": "s",
     "claim": "$\\alpha(x_i)=\\alpha(a)+i\\cdot\\frac{\\alpha(b)-\\alpha(a)}{n}$인 $x_i$를 고른다",
     "why": "연속함수는 중간값 정리에 의해 모든 중간값을 가지므로",
     "note": "$\\alpha$값이 순증가하고 $\\alpha$가 단조증가이므로 $x_0 \\lt x_1 \\lt \\cdots \\lt x_n$ 순서가 자동으로 맞는다."
    },
    {
     "t": "s",
     "claim": "모든 $\\Delta\\alpha_i=\\frac{\\alpha(b)-\\alpha(a)}{n}$"
    },
    {
     "t": "s",
     "claim": "$M_i=f(x_i),\\quad m_i=f(x_{i-1})$",
     "why": "$f$가 단조증가이면 구간에서 sup은 오른쪽 끝값, inf는 왼쪽 끝값이므로"
    },
    {
     "t": "s",
     "claim": "$U-L=\\frac{\\alpha(b)-\\alpha(a)}{n}\\sum\\bigl(f(x_i)-f(x_{i-1})\\bigr)=\\frac{(\\alpha(b)-\\alpha(a))(f(b)-f(a))}{n}$",
     "why": "$f(x_i)-f(x_{i-1})$들의 합은 처음과 끝의 차로 줄어들므로"
    },
    {
     "t": "s",
     "claim": "$n$을 크게 하면 $\\lt \\varepsilon \\Rightarrow$ 적분가능",
     "why": "모든 $\\varepsilon$에 대해 $U-L\\lt\\varepsilon$인 분할이 있으면 적분가능이므로"
    }
   ],
   "key": "2.26은 $x$축을 등분했다. 여기서는 <b>$\\alpha$의 값을 등분</b>해서 모든 $\\Delta\\alpha_i$를 같게 만든다. 그러면 $f$의 단조성으로 $U-L$이 망원합이 된다.",
   "boxes": [
    {
     "t": "b",
     "label": "비교",
     "text": "2.26은 $f$의 연속성을, 2.27은 $f$의 단조성과 $\\alpha$의 연속성을 쓴다. $f$는 불연속이어도 된다. “무엇을 등분할지” 고르는 감각이 포인트다."
    }
   ]
  },
  {
   "num": "2.28",
   "badge": "EX 2.28",
   "kind": "ex",
   "title": "부호를 바꾼 함수의 적분가능성",
   "unit": "05",
   "href": "ch05.html#c2-28",
   "statement": "<p>$f$가 $[a, b]$에서 실숫값 함수이고 $\\alpha$가 $[a, b]$에서 단조증가함수라 하자. $f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하다고 가정하자. 함수 $-f$ 또한 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능함을 보여라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$U(P,f)-L(P,f) \\lt \\varepsilon$인 $P$",
     "why": "적분가능이면 $U-L \\lt \\varepsilon$인 분할이 있으므로"
    },
    {
     "t": "s",
     "claim": "$\\sup(-f)=-m_i,\\quad \\inf(-f)=-M_i$ (각 구간)",
     "why": "부호를 바꾸면 상계와 하계가 서로 뒤바뀌므로",
     "note": "$-m_i$는 상계이고($f \\ge m_i \\Rightarrow -f \\le -m_i$), $f(y) \\lt m_i+\\varepsilon'$인 $y$가 있으니 $-f(y) \\gt -m_i-\\varepsilon'$. EX 2.36(iii)에서 $d=-1$인 경우와 같다."
    },
    {
     "t": "s",
     "claim": "$U(P,-f)=-L(P,f),\\quad L(P,-f)=-U(P,f)$",
     "why": "②에서 $\\sup(-f)=-m_i$, $\\inf(-f)=-M_i$이므로"
    },
    {
     "t": "s",
     "claim": "$U(P,-f)-L(P,-f)=U(P,f)-L(P,f) \\lt \\varepsilon \\Rightarrow$ 적분가능",
     "why": "$U-L \\lt \\varepsilon$인 분할이 있으면 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "$\\int(-f)=\\inf_P U(P,-f)=\\inf_P(-L(P,f))=-\\sup_P L(P,f)=-\\int f$",
     "why": "$\\inf(-A)=-\\sup A$이므로"
    }
   ],
   "key": "부호를 바꾸면 <b>sup과 inf가 자리를 바꾼다</b>. 그래서 $U$와 $L$이 자리를 바꾸고, $U-L$은 그대로다."
  },
  {
   "num": "2.29·2.30",
   "badge": "COR / EX 2.29 · 2.30",
   "kind": "thm",
   "title": "단조감소함수의 적분가능성",
   "unit": "05",
   "href": "ch05.html#c2-29",
   "statement": "<div class=\"fc-sub\"><span class=\"fc-sub-tag\">COR 2.29</span><p>$f$가 $[a, b]$에서 단조감소함수이고 $\\alpha$가 $[a, b]$에서 단조증가함수라 하자. $\\alpha$가 $[a, b]$에서 연속이라고 가정하자. 그러면 $f$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하다.</p></div><div class=\"fc-sub\"><span class=\"fc-sub-tag\">EX 2.30</span><p>따름정리 2.29를 증명하라.</p></div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$g:=-f$는 단조증가",
     "why": "$f$가 단조감소이면 $-f$는 단조증가이므로",
     "note": "$x \\lt y \\Rightarrow f(x) \\ge f(y) \\Rightarrow g(x) \\le g(y)$."
    },
    {
     "t": "s",
     "claim": "$g$는 적분가능",
     "why": "연속인 적분자에 대해 단조증가함수는 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "$f=-g$는 적분가능",
     "why": "적분가능 함수의 부호를 바꾼 함수도 적분가능이므로"
    }
   ]
  },
  {
   "num": "2.31",
   "badge": "LEM 2.31",
   "kind": "thm",
   "title": "열린 구간 안의 점들에 대한 합의 평가",
   "unit": "05",
   "href": "ch05.html#c2-31",
   "statement": "<p>$f$가 $[a, b]$에서 유계함수이고 $\\alpha$가 $[a, b]$에서 단조증가함수라 하자. 열린 구간 $(c, d)$와 점 $a_0, a_1, \\ldots, a_n$이 존재하여 $a_0, a_1, \\ldots, a_n \\in [a, b] \\cap (c, d)$이고</p>\n        <div class=\"math-display\">$$a_0 \\le a_1 \\le \\cdots \\le a_n.$$</div>\n        <p>이라고 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\sum_{i=1}^{n} (M_i - m_i)\\Delta\\alpha_i \\le (M - m)(\\alpha(b \\wedge d) - \\alpha(a \\vee c)),$$</div>\n        <p>여기서</p>\n        <div class=\"math-display\">$$b \\wedge d := \\min\\{b, d\\}, \\quad a \\vee c := \\max\\{a, c\\}, \\quad \\Delta\\alpha_i = \\alpha(a_i) - \\alpha(a_{i-1}),$$</div>\n        <div class=\"math-display\">$$M_i = \\sup_{a_{i-1} \\le x \\le a_i} f(x), \\quad m_i = \\inf_{a_{i-1} \\le x \\le a_i} f(x), \\quad (i = 1, \\ldots, n),$$</div>\n        <div class=\"math-display\">$$M = \\sup_{a \\vee c \\le x \\le b \\wedge d} f(x), \\quad m = \\inf_{a \\vee c \\le x \\le b \\wedge d} f(x).$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$M_i-m_i \\le M-m$",
     "why": "$[a_{i-1},a_i]$가 $[a\\vee c,\\,b\\wedge d]$에 포함되므로",
     "note": "작은 구간의 진동은 큰 구간의 진동 이하다."
    },
    {
     "t": "s",
     "claim": "$\\sum\\Delta\\alpha_i=\\alpha(a_n)-\\alpha(a_0) \\le \\alpha(b\\wedge d)-\\alpha(a\\vee c)$",
     "why": "차들의 합은 처음과 끝의 차로 줄어들고 $\\alpha$가 단조증가이므로"
    },
    {
     "t": "s",
     "claim": "곱해서 결론",
     "why": "①에 $\\Delta\\alpha_i\\ge 0$을 곱해 더하고 ②를 쓰면"
    }
   ],
   "key": "여러 작은 구간을 <b>큰 구간 하나로 덮어서 한꺼번에</b> 누른다. 2.32에서 불연속점 근처의 “나쁜 구간들”을 처리하는 도구다."
  },
  {
   "num": "2.32",
   "badge": "THM 2.32",
   "kind": "thm",
   "title": "유한개의 불연속점을 갖는 함수의 적분가능성",
   "unit": "05",
   "href": "ch05.html#c2-32",
   "statement": "<p>$f$가 $[a, b]$에서 유계함수이고 $\\alpha$가 $[a, b]$에서 단조증가함수라 하자. $f$가 $[a, b]$에서 유한개의 불연속점만을 가지고, $\\alpha$가 $f$의 모든 불연속점에서 연속이라고 가정하자. 즉, 점 $c_1, \\ldots, c_k \\in [a, b]$가 존재하여</p>\n        <div class=\"math-display\">$$c_1 \\le \\cdots \\le c_k,$$</div>\n        <p>이고 모든 $c \\in [a, b] \\setminus \\{c_1, \\ldots, c_k\\}$에 대해 $f$가 $c$에서 연속이며, 모든 $i = 1, \\ldots, k$에 대해 $\\alpha$가 $c_i$에서 연속이다. 그러면 $f$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "준비"
    },
    {
     "t": "s",
     "claim": "$|x-c_j| \\le \\delta_j \\Rightarrow |\\alpha(x)-\\alpha(c_j)| \\lt \\varepsilon$",
     "why": "$\\alpha$가 $c_j$에서 연속이므로"
    },
    {
     "t": "s",
     "claim": "$K:=[a,b]\\setminus\\bigcup_j(c_j-\\delta_j/2,\\ c_j+\\delta_j/2)$는 콤팩트, $f$는 $K$에서 균등연속",
     "why": "$K$는 닫힌 유계집합이라 콤팩트이고, 콤팩트집합 위의 연속함수는 균등연속이므로",
     "note": "$|x-y| \\lt \\delta\\ (x,y\\in K)$이면 $|f(x)-f(y)| \\lt \\varepsilon$."
    },
    {
     "t": "s",
     "claim": "$\\frac{b-a}{n} \\lt \\min\\{\\delta,\\delta_1/2,\\dots,\\delta_k/2\\}$인 등분점에 $c_j$들을 더한 분할 $P=\\{z_0,\\dots,z_{n+k}\\}$",
     "why": "$n$을 크게 잡을 수 있고, 점을 더하면 구간이 짧아지기만 하므로"
    },
    {
     "t": "h",
     "text": "좋은 구간 $B_1=\\{i:[z_{i-1},z_i]\\subset K\\}$"
    },
    {
     "t": "s",
     "claim": "$M_i-m_i \\le \\varepsilon$",
     "why": "②와, 각 구간의 길이가 $\\delta$보다 작으므로"
    },
    {
     "t": "h",
     "text": "나쁜 구간 $B_2=$ 나머지"
    },
    {
     "t": "s",
     "claim": "어떤 $j$에 대해 $[z_{i-1},z_i] \\subset (c_j-\\delta_j,\\ c_j+\\delta_j)$",
     "why": "어떤 $c_j$의 $\\delta_j/2$-근방과 만나고 길이가 $\\delta_j/2$ 미만이므로",
     "note": "구간이 $(c_j-\\delta_j/2,\\ c_j+\\delta_j/2)$와 만나고 길이가 $\\delta_j/2$보다 짧기 때문이다."
    },
    {
     "t": "s",
     "claim": "$c_j$별로 묶으면 기여 $\\le (M_{c_j}-m_{c_j})\\Delta\\alpha_{c_j} \\le 2M\\cdot 2\\varepsilon$",
     "why": "작은 구간들의 합을 $c_j$의 $\\delta_j$-근방 전체의 진동$\\times\\Delta\\alpha$로 누르고 ①을 쓰면",
     "note": "$M:=\\sup|f|$이므로 진동 $\\le 2M$. ①에서 $c_j$ 좌우로 각각 $\\alpha$ 변화 $\\lt \\varepsilon$이라 $\\Delta\\alpha_{c_j} \\lt 2\\varepsilon$."
    },
    {
     "t": "h",
     "text": "합치기"
    },
    {
     "t": "s",
     "claim": "$U-L \\le \\varepsilon\\sum_{B_1}\\Delta\\alpha_i+4kM\\varepsilon \\le \\varepsilon\\bigl(\\alpha(b)-\\alpha(a)+4kM\\bigr)$",
     "why": "$B_1$은 ④, $B_2$는 ⑥으로 누르고 $\\sum_{B_1}\\Delta\\alpha_i\\le\\alpha(b)-\\alpha(a)$이므로"
    },
    {
     "t": "s",
     "claim": "괄호 안은 $\\varepsilon$과 무관한 상수 $\\Rightarrow$ 적분가능",
     "why": "$C$가 $\\varepsilon$과 무관하면 $\\varepsilon$ 대신 $\\varepsilon/(C+1)$로 시작해 $U-L\\lt\\varepsilon$을 얻으므로"
    }
   ],
   "key": "<b>기법 C</b>(좋은/나쁜 구간). 불연속점 근처에서는 $f$의 진동이 커도 $\\alpha$가 거의 변하지 않으니($\\alpha$ 연속) 기여가 작다. 나머지 영역 $K$에서는 $f$가 균등연속이라 진동이 작다.",
   "boxes": [
    {
     "t": "b",
     "label": "가정의 역할",
     "text": "“$\\alpha$가 $c_j$에서 연속”은 ⑥에서 $\\Delta\\alpha_{c_j}$를 작게 만드는 데만 쓰인다. 불연속점이 <b>유한개</b>라는 것은 ⑦의 $4kM\\varepsilon$에서 $k$가 유한해야 하기 때문이다."
    }
   ]
  },
  {
   "num": "2.33",
   "badge": "EX 2.33",
   "kind": "ex",
   "title": "임의의 양의 상수가 증명을 완성하는 이유",
   "unit": "05",
   "href": "ch05.html#c2-33",
   "statement": "<p>(2.31)에서 $\\varepsilon$이 임의의 양의 상수임을 상기하라. (2.31)이 어떻게 증명을 완성하는지 설명하라.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$C:=\\alpha(b)-\\alpha(a)+4kM \\ge 0$은 $f,\\alpha,k$에만 의존",
     "why": "$\\alpha(b)\\ge\\alpha(a)$이고 $k$, $M$은 $\\varepsilon$, $P$보다 먼저 정해지므로"
    },
    {
     "t": "s",
     "claim": "목표 $\\varepsilon'>0$이 주어지면 $\\varepsilon:=\\varepsilon'/(C+1)$로 증명을 실행",
     "why": "$C+1>0$이라 $C=0$이어도 나눌 수 있으므로"
    },
    {
     "t": "s",
     "claim": "$U-L \\le \\varepsilon C=\\frac{C}{C+1}\\varepsilon' \\lt \\varepsilon'$",
     "why": "$\\frac{C}{C+1} \\lt 1$이므로"
    },
    {
     "t": "s",
     "claim": "판정법 2.19의 조건 충족"
    }
   ],
   "key": "<b>기법 D</b>. “$U-L \\le C\\varepsilon$”에서 $C$가 $\\varepsilon$에 의존하지 않으면, 목표 오차 $\\varepsilon'$에서 $\\varepsilon$을 역산할 수 있다.",
   "boxes": [
    {
     "t": "b",
     "label": "답안 팁",
     "text": "처음부터 “$\\varepsilon$ 대신 $\\varepsilon/(C+1)$로 시작한다”고 써도 된다. 2.34, 2.35도 같은 마무리다."
    }
   ]
  },
  {
   "num": "2.34",
   "badge": "EX 2.34",
   "kind": "ex",
   "title": "극한점이 하나뿐인 가산 불연속점 집합",
   "unit": "05",
   "href": "ch05.html#c2-34",
   "statement": "<p>$f$가 $[a, b]$에서 유계함수이고, $\\alpha$가 $[a, b]$에서 단조증가함수이며, $A$가 $[a, b]$의 가산 부분집합이라 하자. $A$가 $[a, b]$ 안에 극한점을 오직 하나만 가지고, $f$가 $[a, b] \\setminus A$에서 연속이며, $\\alpha$가 $A$에서 연속이라고 가정하자. $f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능함을 보여라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "$p$ 근처 구간 $I=[p-\\eta,\\,p+\\eta]\\cap[a,b]$"
    },
    {
     "t": "s",
     "claim": "$M:=\\sup|f|$. $M=0$이면 자명",
     "why": "$M=0$이면 $f\\equiv 0$이므로"
    },
    {
     "t": "s",
     "claim": "(a) $p\\notin A$: $M_I-m_I \\le \\varepsilon$",
     "why": "$f$가 $p$에서 연속이면 $p$ 근처에서 진동이 작으므로"
    },
    {
     "t": "s",
     "claim": "(b) $p\\in A$: $\\Delta\\alpha_I \\lt \\varepsilon$",
     "why": "$\\alpha$가 $p$에서 연속이면 $p$ 근처에서 $\\alpha$의 변화가 작으므로"
    },
    {
     "t": "s",
     "claim": "어느 경우든 $(M_I-m_I)\\Delta\\alpha_I \\le \\varepsilon(\\alpha(b)-\\alpha(a)+2M)$",
     "why": "경우 a에서는 $\\Delta\\alpha_I \\le \\alpha(b)-\\alpha(a)$이고, 경우 b에서는 진동이 $2M$ 이하이므로"
    },
    {
     "t": "h",
     "text": "$I$ 바깥은 불연속점이 유한개"
    },
    {
     "t": "s",
     "claim": "$K'=[a,b]\\setminus(p-\\eta,p+\\eta)$는 콤팩트",
     "why": "닫힌 유계집합은 하이네-보렐 정리에 의해 콤팩트이므로"
    },
    {
     "t": "s",
     "claim": "각 $q\\in K'$는 $A$의 극한점이 아니므로 $V_q\\cap A\\subset\\{q\\}$인 열린 구간 $V_q$가 있다",
     "why": "$A$의 극한점이 $p$ 하나뿐이므로"
    },
    {
     "t": "s",
     "claim": "유한 부분덮개 $\\Rightarrow A\\cap K'\\subset\\{q_1,\\dots,q_m\\}$",
     "why": "$K'$의 열린 덮개 $\\{V_q\\}$는 유한 부분덮개를 가지므로"
    },
    {
     "t": "h",
     "text": "조립"
    },
    {
     "t": "s",
     "claim": "$J_1=[a,p-\\eta],\\ J_2=[p+\\eta,b]$에서 $U-L \\lt \\varepsilon$인 분할 $P_1,P_2$",
     "why": "⑦과, 불연속점이 유한개이고 거기서 $\\alpha$가 연속이면 적분가능하므로"
    },
    {
     "t": "s",
     "claim": "$P=P_1\\cup\\{I\\text{의 끝점}\\}\\cup P_2$: $U-L \\lt \\varepsilon+\\varepsilon(\\alpha(b)-\\alpha(a)+2M)+\\varepsilon$",
     "why": "$U-L$은 $J_1,I,J_2$ 위의 합으로 쪼개지므로"
    },
    {
     "t": "s",
     "claim": "$=\\varepsilon C,\\quad C=2+\\alpha(b)-\\alpha(a)+2M \\Rightarrow$ 적분가능",
     "why": "$C$가 $\\varepsilon$과 무관하면 $\\varepsilon$ 대신 $\\varepsilon/(C+1)$로 시작해 $U-L\\lt\\varepsilon$을 얻으므로"
    }
   ],
   "key": "극한점 $p$ 근처를 작은 구간 $I$ 하나로 막는다. $I$ 바깥에는 불연속점이 <b>유한개</b>뿐이라서 2.32를 쓸 수 있다.",
   "boxes": [
    {
     "t": "b",
     "label": "가정이 쓰인 곳",
     "text": "“극한점이 하나뿐”은 ⑥에서 쓰인다. $p$에서 떨어진 곳의 점은 극한점이 아니라서 주변에 $A$의 점이 자기 하나뿐이고, 콤팩트성으로 유한개만 남는다."
    }
   ]
  },
  {
   "num": "2.35",
   "badge": "THM 2.35",
   "kind": "thm",
   "title": "연속함수와의 합성",
   "unit": "05",
   "href": "ch05.html#c2-35",
   "statement": "<p>$f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한 함수라 하자. 다음을 만족하는 $m \\le M$과</p>\n        <div class=\"math-display\">$$m \\le f(x) \\le M \\qquad \\forall x \\in [a, b] \\tag{2.32}$$</div>\n        <p>$[m, M]$에서 연속함수 $\\phi$가 존재한다고 가정하자. 그러면 합성함수 $h(x) := \\phi(f(x))$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\delta \\lt \\varepsilon$이고 $|s-t| \\lt \\delta \\Rightarrow |\\phi(s)-\\phi(t)| \\lt \\varepsilon$",
     "why": "$\\phi$는 닫힌 구간 위의 연속함수라 균등연속이므로"
    },
    {
     "t": "s",
     "claim": "$U(P,f)-L(P,f) \\lt \\delta^2$인 $P$",
     "why": "적분가능하면 어떤 양수보다도 $U-L$이 작은 분할이 있으므로"
    },
    {
     "t": "s",
     "claim": "$B_1=\\{i: M_i^f-m_i^f \\lt \\delta\\}$에서 $M_i^h-m_i^h \\le \\varepsilon$",
     "why": "구간 안 두 점의 $f$ 값 차가 $\\delta$ 미만이라 ①이 적용되므로"
    },
    {
     "t": "s",
     "claim": "$B_2$에서 $\\delta\\sum_{B_2}\\Delta\\alpha_i \\le \\sum_{B_2}(M_i^f-m_i^f)\\Delta\\alpha_i \\lt \\delta^2 \\Rightarrow \\sum_{B_2}\\Delta\\alpha_i \\lt \\delta$",
     "why": "②에서 $U-L \\lt \\delta^2$이므로"
    },
    {
     "t": "s",
     "claim": "$K:=\\sup|\\phi|$이면 $M_i^h-m_i^h \\le 2K$"
    },
    {
     "t": "s",
     "claim": "$U(P,h)-L(P,h) \\le \\varepsilon\\sum_{B_1}\\Delta\\alpha_i+2K\\sum_{B_2}\\Delta\\alpha_i \\le \\varepsilon(\\alpha(b)-\\alpha(a)+2K)$",
     "why": "③–⑤를 합치고 $\\delta \\lt \\varepsilon$이므로"
    },
    {
     "t": "s",
     "claim": "적분가능",
     "why": "$C$가 $\\varepsilon$과 무관하면 $\\varepsilon$ 대신 $\\varepsilon/(C+1)$로 시작해 $U-L\\lt\\varepsilon$을 얻으므로"
    }
   ],
   "key": "<b>기법 C</b>. $f$의 진동이 작은 구간($B_1$)에서는 $\\phi$의 균등연속성으로 $h$의 진동도 작다. $f$의 진동이 큰 구간($B_2$)은 <b>$\\Delta\\alpha$의 총합이 작다</b>. 진동 $\\ge\\delta$인 구간들이 $U-L \\lt \\delta^2$에 기여하니, 그 $\\Delta\\alpha$ 합은 $\\delta$보다 작을 수밖에 없다.",
   "boxes": [
    {
     "t": "b",
     "label": "왜 $\\delta^2$?",
     "text": "“진동 $\\ge\\delta$” $\\times$ “$\\Delta\\alpha$ 합” $\\lt \\delta^2$이어야 “$\\Delta\\alpha$ 합 $\\lt \\delta$”가 나온다. 마르코프 부등식과 같은 아이디어다."
    },
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "2.42: $\\phi(t)=t^2,\\ \\phi(t)=|t|$."
    }
   ]
  },
  {
   "num": "2.36",
   "badge": "EX 2.36",
   "kind": "ex",
   "title": "평행이동과 스칼라배에 대한 상한과 하한",
   "unit": "05",
   "href": "ch05.html#c2-36",
   "statement": "<p>$A \\subset \\mathbb{R}$, $b \\in \\mathbb{R}$, $c > 0$, $d < 0$이라 하자. 다음을 증명하라.</p>\n        <ol class=\"roman\">\n          <li>\n            <div class=\"math-display\">$$\\sup(A + b) = \\sup A + b,$$</div>\n            <p>여기서 $A + b := \\{a + b : a \\in A\\}$이다.</p>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\sup(cA) = c \\sup A,$$</div>\n            <p>여기서 $cA := \\{ca : a \\in A\\}$이다.</p>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\sup(dA) = d \\inf A.$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\inf(A + b) = \\inf A + b.$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\inf(cA) = c \\inf A.$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\inf(dA) = d \\sup A.$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(i) 증명"
    },
    {
     "t": "p",
     "text": "$s=\\sup A$."
    },
    {
     "t": "s",
     "claim": "$s+b$는 $A+b$의 상계",
     "why": "$a \\le s$이면 $a+b \\le s+b$이므로"
    },
    {
     "t": "s",
     "claim": "$s-\\varepsilon \\lt y\\in A \\Rightarrow (s+b)-\\varepsilon \\lt y+b\\in A+b$",
     "why": "$s$보다 $\\varepsilon$ 작은 값보다 큰 원소가 $A$에 있으므로"
    },
    {
     "t": "s",
     "claim": "$\\sup(A+b)=s+b$",
     "why": "$s+b$는 상계이고 그보다 $\\varepsilon$ 작은 값보다 큰 원소가 있으므로"
    },
    {
     "t": "h",
     "text": "(iii) 증명"
    },
    {
     "t": "p",
     "text": "$m=\\inf A,\\ d \\lt 0$."
    },
    {
     "t": "s",
     "claim": "$dm$은 $dA$의 상계",
     "why": "$a \\ge m$이면 음수 $d$를 곱할 때 부등호가 반대가 되어 $da \\le dm$이므로"
    },
    {
     "t": "s",
     "claim": "$y \\lt m+\\frac{\\varepsilon}{-d}$인 $y\\in A \\Rightarrow dy \\gt dm-\\varepsilon$",
     "why": "inf보다 $\\varepsilon/(-d)$ 큰 값보다 작은 원소가 있으므로"
    },
    {
     "t": "s",
     "claim": "$\\sup(dA)=dm$"
    },
    {
     "t": "h",
     "text": "나머지"
    },
    {
     "t": "p",
     "text": "<table>\n<tr><th></th><th>상계/하계</th><th>가까운 원소</th></tr>\n<tr><td>(ii)</td><td>$cs$가 상계</td><td>$s-\\varepsilon/c \\lt y \\Rightarrow cs-\\varepsilon \\lt cy$</td></tr>\n<tr><td>(iv)</td><td>$m+b$가 하계</td><td>$y \\lt m+\\varepsilon \\Rightarrow y+b \\lt (m+b)+\\varepsilon$</td></tr>\n<tr><td>(v)</td><td>$cm$이 하계</td><td>$y \\lt m+\\varepsilon/c \\Rightarrow cy \\lt cm+\\varepsilon$</td></tr>\n<tr><td>(vi)</td><td>$ds$가 하계</td><td>$s-\\varepsilon/(-d) \\lt y \\Rightarrow dy \\lt ds+\\varepsilon$</td></tr>\n</table>"
    }
   ],
   "key": "여섯 개 모두 <b>기법 E</b>: ① 상계(하계)임을 확인 ② $\\varepsilon$만큼 가까운 원소를 찾는다. 음수를 곱하면 부등호가 뒤집혀 sup↔inf가 바뀌고, 배수가 있으면 $\\varepsilon$을 $|c|$로 나눠서 쓴다.",
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "2.28($d=-1$), 2.37(ii) 스칼라배, 2.41(ii) 적분자 스칼라배."
    }
   ]
  },
  {
   "num": "2.37",
   "badge": "THM 2.37",
   "kind": "thm",
   "title": "리만-스틸체스 적분의 연산 성질",
   "unit": "05",
   "href": "ch05.html#c2-37",
   "statement": "<p>$f$, $f_1$, $f_2$가 $[a, b]$에서 유계함수이고 $\\alpha$가 $[a, b]$에서 단조증가함수라 하자.</p>\n        <ol class=\"roman\">\n          <li>\n            <p>$f_1$과 $f_2$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하면, $f_1 + f_2$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고</p>\n            <div class=\"math-display\">$$\\int_a^b (f_1 + f_2) d\\alpha = \\int_a^b f_1 d\\alpha + \\int_a^b f_2 d\\alpha. \\tag{2.38}$$</div>\n          </li>\n          <li>\n            <p>$f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하면, 임의의 상수 $c \\in \\mathbb{R}$에 대해 $cf$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고</p>\n            <div class=\"math-display\">$$\\int_a^b cf d\\alpha = c \\int_a^b f d\\alpha.$$</div>\n          </li>\n          <li>\n            <p>$f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고 $c \\in (a, b)$이면, $f$는 $[a, c]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고, $[c, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하며,</p>\n            <div class=\"math-display\">$$\\int_a^c f d\\alpha + \\int_c^b f d\\alpha = \\int_a^b f d\\alpha.$$</div>\n          </li>\n          <li>\n            <p>$f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고 어떤 양의 상수 $M > 0$에 대해 $\\sup_{x \\in [a,b]} |f(x)| \\le M$이면,</p>\n            <div class=\"math-display\">$$\\left| \\int_a^b f d\\alpha \\right| \\le M[\\alpha(b) - \\alpha(a)].$$</div>\n          </li>\n          <li>\n            <p>$f_1$과 $f_2$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고 모든 $x \\in [a, b]$에 대해 $f_1(x) \\le f_2(x)$이면,</p>\n            <div class=\"math-display\">$$\\int_a^b f_1 d\\alpha \\le \\int_a^b f_2 d\\alpha.$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(i) 합"
    },
    {
     "t": "s",
     "claim": "$f_1,f_2$ 각각 $U-L \\lt \\varepsilon/2$인 $P_1,P_2$",
     "why": "적분가능하면 모든 $\\varepsilon$에 대해 $U-L\\lt\\varepsilon$인 분할이 있으므로"
    },
    {
     "t": "s",
     "claim": "공통 세분 $P^*$에서도 둘 다 $\\lt\\varepsilon/2$",
     "why": "$U-L \\lt \\varepsilon/2$인 분할을 세분해도 $U-L$은 $\\varepsilon/2$보다 작으므로"
    },
    {
     "t": "s",
     "claim": "$M_i^{f_1+f_2} \\le M_i^{f_1}+M_i^{f_2},\\quad m_i^{f_1}+m_i^{f_2} \\le m_i^{f_1+f_2}$",
     "why": "합의 sup은 sup의 합 이하이고 합의 inf는 inf의 합 이상이므로",
     "note": "합의 sup은 sup의 합 이하다(두 함수가 같은 점에서 최대가 된다는 보장이 없다)."
    },
    {
     "t": "s",
     "claim": "$U(P^*,f_1+f_2)-L(P^*,f_1+f_2) \\le (f_1\\text{의 차})+(f_2\\text{의 차}) \\lt \\varepsilon \\Rightarrow$ 적분가능",
     "why": "모든 $\\varepsilon$에 대해 $U-L\\lt\\varepsilon$인 분할이 있으면 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "값: $\\int(f_1+f_2) \\le U(P^*,f_1+f_2) \\le U(P_1,f_1)+U(P_2,f_2)$",
     "why": "③에서 합의 상합이 상합의 합 이하이고, 세분하면 상합이 작아지므로",
     "note": "우변은 $P_1$과 $P_2$에 대해 따로 inf를 취할 수 있다. 그러면 $\\le \\int f_1+\\int f_2$. 하합으로 같은 일을 하면 $\\ge$. 따라서 등호."
    },
    {
     "t": "h",
     "text": "(ii) 스칼라배"
    },
    {
     "t": "s",
     "claim": "$c>0$: $U(P,cf)=cU(P,f),\\ L(P,cf)=cL(P,f) \\Rightarrow \\overline{\\int}cf=c\\overline{\\int}f,\\ \\underline{\\int}cf=c\\underline{\\int}f$",
     "why": "$c>0$이면 곱한 집합의 sup과 inf는 각각 $c$배이므로"
    },
    {
     "t": "s",
     "claim": "$c \\lt 0$: $U(P,cf)=cL(P,f) \\Rightarrow \\overline{\\int}cf=c\\underline{\\int}f,\\ \\underline{\\int}cf=c\\overline{\\int}f$",
     "why": "$c \\lt 0$이면 곱할 때 sup과 inf가 서로 바뀌므로",
     "note": "$U$와 $L$이 자리를 바꾸지만 $f$가 적분가능하므로 둘이 같아서 결과는 $c\\int f$."
    }
   ]
  },
  {
   "num": "2.38",
   "badge": "EX 2.38",
   "kind": "ex",
   "title": "정리 2.37 (iii)–(v)의 증명",
   "unit": "05",
   "href": "ch05.html#c2-38",
   "statement": "<p>정리 2.37의 (iii)-(v)를 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(iii) 구간 가산성"
    },
    {
     "t": "s",
     "claim": "$U-L \\lt \\varepsilon$인 $P$에 $c$를 추가한 $P'=P\\cup\\{c\\}$",
     "why": "점을 더한 분할은 세분이라 $U-L$이 여전히 $\\varepsilon$보다 작으므로"
    },
    {
     "t": "s",
     "claim": "$P_1=P'\\cap[a,c],\\ P_2=P'\\cap[c,b]$: $U(P')=U(P_1)+U(P_2)$, $L$도 같음",
     "why": "상합과 하합은 $[a,c]$와 $[c,b]$ 위의 합으로 쪼개지므로"
    },
    {
     "t": "s",
     "claim": "$[U(P_1)-L(P_1)]+[U(P_2)-L(P_2)] \\lt \\varepsilon$, 각 항 $\\ge 0 \\Rightarrow$ 각각 $\\lt \\varepsilon$",
     "why": "상합은 하합 이상이므로",
     "note": "따라서 $[a,c]$, $[c,b]$에서 각각 적분가능하다(판정법)."
    },
    {
     "t": "s",
     "claim": "$\\int_a^c+\\int_c^b$와 $\\int_a^b$가 모두 $[L(P'),U(P')]$ 안에 있다 $\\Rightarrow$ 차 $\\lt \\varepsilon$",
     "why": "적분값은 항상 하합과 상합 사이에 있으므로"
    },
    {
     "t": "h",
     "text": "(v) 단조성 — (iv)에서 쓰므로 먼저"
    },
    {
     "t": "s",
     "claim": "$f_1 \\le f_2 \\Rightarrow m_i^{f_1} \\le m_i^{f_2} \\Rightarrow L(P,f_1) \\le L(P,f_2)$",
     "why": "$f_1 \\le f_2$이면 구간의 inf도 $m_i^{f_1} \\le m_i^{f_2}$이고 $\\Delta\\alpha_i \\ge 0$이므로",
     "note": "sup을 취하면 $\\underline{\\int}f_1 \\le \\underline{\\int}f_2$. 둘 다 적분가능이니 $\\int f_1 \\le \\int f_2$."
    },
    {
     "t": "h",
     "text": "(iv) 크기 평가"
    },
    {
     "t": "s",
     "claim": "$\\int_a^b M\\,d\\alpha=M(\\alpha(b)-\\alpha(a))$",
     "why": "상수함수에서는 $U=L=M\\sum\\Delta\\alpha_i$이고 합은 처음과 끝의 차로 줄어들므로"
    },
    {
     "t": "s",
     "claim": "$-M \\le f \\le M$에 (v) 적용 $\\Rightarrow |\\int f\\,d\\alpha| \\le M(\\alpha(b)-\\alpha(a))$"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "(iii)과 (iv)는 2.47, 2.59, 2.61에서 계속 쓰인다. 특히 (iv)는 “적분의 크기 = (최대 높이) $\\times$ (적분자 증가량)” 이하라는 감각이다."
    }
   ]
  },
  {
   "num": "2.39",
   "badge": "EX 2.39",
   "kind": "ex",
   "title": "리만-스틸체스 적분의 선형성",
   "unit": "05",
   "href": "ch05.html#c2-39",
   "statement": "<p>$f_1$과 $f_2$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한 함수이고 $c_1, c_2 \\in \\mathbb{R}$이라 하자. 함수 $c_1 f_1 + c_2 f_2$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하고 다음이 성립함을 보여라.</p>\n        <div class=\"math-display\">$$\\int_a^b (c_1 f_1 + c_2 f_2) d\\alpha = c_1 \\int_a^b f_1 d\\alpha + c_2 \\int_a^b f_2 d\\alpha.$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$c_1f_1,\\ c_2f_2$ 적분가능, $\\int c_jf_j=c_j\\int f_j$",
     "why": "스칼라배 함수도 적분가능이고 값이 $c$배가 되므로"
    },
    {
     "t": "s",
     "claim": "합 $c_1f_1+c_2f_2$ 적분가능, 값은 두 적분의 합",
     "why": "적분가능 함수의 합도 적분가능이고 값이 두 적분의 합이 되므로"
    }
   ]
  },
  {
   "num": "2.40·2.41",
   "badge": "THM / EX 2.40 · 2.41",
   "kind": "thm",
   "title": "적분자의 덧셈성과 스칼라배",
   "unit": "05",
   "href": "ch05.html#c2-40",
   "statement": "<div class=\"fc-sub\"><span class=\"fc-sub-tag\">THM 2.40</span><p>$f$가 $[a, b]$에서 유계함수이고 $\\alpha, \\alpha_1, \\alpha_2$가 $[a, b]$에서 단조증가함수라 하자.</p>\n        <ol class=\"roman\">\n          <li>\n            <p>$f$가 $[a, b]$에서 $\\alpha_1$에 관하여 리만-스틸체스 적분가능하고 $f$가 $[a, b]$에서 $\\alpha_2$에 관하여 리만-스틸체스 적분가능하면, $f$는 $[a, b]$에서 $\\alpha_1 + \\alpha_2$에 관하여 리만-스틸체스 적분가능하고</p>\n            <div class=\"math-display\">$$\\int_a^b f d(\\alpha_1 + \\alpha_2) = \\int_a^b f d\\alpha_1 + \\int_a^b f d\\alpha_2.$$</div>\n          </li>\n          <li>\n            <p>$f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하면, 임의의 양의 상수 $c$에 대해 $f$는 $[a, b]$에서 $c\\alpha$에 관하여 리만-스틸체스 적분가능하고</p>\n            <div class=\"math-display\">$$\\int_a^b f d(c\\alpha) = c \\int_a^b f d\\alpha.$$</div>\n          </li>\n        </ol></div><div class=\"fc-sub\"><span class=\"fc-sub-tag\">EX 2.41</span><p>정리 2.40을 증명하라.</p></div>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(i)"
    },
    {
     "t": "s",
     "claim": "$\\alpha_1+\\alpha_2$는 단조증가"
    },
    {
     "t": "s",
     "claim": "$U(P,f,\\alpha_1+\\alpha_2)=U(P,f,\\alpha_1)+U(P,f,\\alpha_2)$, $L$도 같다",
     "why": "$\\Delta(\\alpha_1+\\alpha_2)_i=\\Delta\\alpha_{1,i}+\\Delta\\alpha_{2,i}$이므로"
    },
    {
     "t": "s",
     "claim": "$P_1,P_2$ ($U-L \\lt \\varepsilon/2$)의 공통 세분 $P^*$에서 $U-L \\lt \\varepsilon$",
     "why": "②로 $U-L$이 두 적분자의 $U-L$의 합이고, 세분해도 각각 $\\varepsilon/2$ 미만이므로"
    },
    {
     "t": "s",
     "claim": "값은 2.37(i)의 ⑤와 같은 방식",
     "why": "$P_1,P_2$에 대해 따로 inf와 sup을 취할 수 있으므로"
    },
    {
     "t": "h",
     "text": "(ii)"
    },
    {
     "t": "s",
     "claim": "$U(P,f,c\\alpha)=cU(P,f,\\alpha)$, $L$도 같음",
     "why": "$\\Delta(c\\alpha)_i=c\\Delta\\alpha_i$이므로"
    },
    {
     "t": "s",
     "claim": "$U-L \\lt \\varepsilon/c$인 $P$를 잡으면 $c\\alpha$에 대해 $U-L \\lt \\varepsilon$",
     "why": "$f$가 $\\alpha$에 관하여 적분가능하고 ⑤로 $U-L$이 $c$배가 되므로"
    },
    {
     "t": "s",
     "claim": "값: $\\inf_P cU(P,f,\\alpha)=c\\inf_P U(P,f,\\alpha)$",
     "why": "양수 $c$를 곱한 집합의 inf는 inf의 $c$배이므로"
    }
   ],
   "key": "2.37이 $f$에 대한 선형성이었다면 이건 $\\alpha$에 대한 선형성이다. 오히려 더 쉽다. $M_i,m_i$가 <b>$\\alpha$와 무관</b>해서 상합이 부등식 없이 등식으로 바로 쪼개진다."
  },
  {
   "num": "2.42",
   "badge": "THM 2.42",
   "kind": "thm",
   "title": "적분가능 함수의 곱과 절댓값",
   "unit": "05",
   "href": "ch05.html#c2-42",
   "statement": "<p>$f$와 $g$가 $[a, b]$에서 유계함수라 하자. $f$와 $g$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한 함수라고 가정하자. 그러면</p>\n        <ol class=\"roman\">\n          <li>\n            <p>$fg$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한 함수이다.</p>\n          </li>\n          <li>\n            <p>$|f|$는 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한 함수이고</p>\n            <div class=\"math-display\">$$\\left| \\int_a^b f d\\alpha \\right| \\le \\int_a^b |f| d\\alpha. \\tag{2.42}$$</div>\n          </li>\n        </ol>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(i)"
    },
    {
     "t": "s",
     "claim": "$f+g,\\ f-g$ 적분가능",
     "why": "적분가능 함수의 합과 스칼라배는 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "$(f\\pm g)^2$ 적분가능",
     "why": "적분가능 함수에 연속함수 $t^2$를 합성하면 적분가능이므로",
     "note": "$f\\pm g$가 유계이므로 어떤 $[m,M]$ 안에 값이 있고, $t^2$은 거기서 연속이다."
    },
    {
     "t": "s",
     "claim": "$fg=\\frac14[(f+g)^2-(f-g)^2]$ 적분가능",
     "why": "적분가능 함수의 합과 스칼라배는 적분가능이므로"
    },
    {
     "t": "h",
     "text": "(ii)"
    },
    {
     "t": "s",
     "claim": "$|f|=\\phi\\circ f,\\ \\phi(t)=|t|$ 적분가능",
     "why": "적분가능 함수에 연속함수 $|t|$를 합성하면 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "$c\\int f=|\\int f|$가 되도록 $c=\\pm1$을 고른다",
     "why": "$\\int f \\ge 0$이면 $c=1$, 아니면 $c=-1$로 두면 되므로"
    },
    {
     "t": "s",
     "claim": "$|\\int f|=c\\int f=\\int cf \\le \\int|f|$",
     "why": "스칼라배는 적분 안으로 들어가고 $cf \\le |f|$이면 적분도 $\\le$이므로"
    }
   ],
   "key": "곱을 직접 다루지 않고 <b>제곱의 차로 바꾼다</b>: $fg=\\frac14[(f+g)^2-(f-g)^2]$. 제곱과 절댓값은 연속함수 $\\phi$와의 합성이라 2.35가 해결한다."
  },
  {
   "num": "2.43",
   "badge": "EX 2.43",
   "kind": "ex",
   "title": "유계이기만 한 함수와의 곱",
   "unit": "05",
   "href": "ch05.html#c2-43",
   "statement": "<p>$f$와 $g$가 $[a, b]$에서 유계함수라 하자. $f$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하다고 가정하자. $fg$가 $[a, b]$에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한지 증명하거나 반증하라.</p>",
   "label": "반례",
   "body": [
    {
     "t": "s",
     "claim": "$[0,1],\\ \\alpha(x)=x,\\ f\\equiv1$: 적분가능",
     "why": "모든 분할에서 $U=L=1$이므로"
    },
    {
     "t": "s",
     "claim": "$g=$ 예제 2.7의 함수(무리수 1, 유리수 0): 유계, 적분불가능",
     "why": "모든 분할에서 $U-L=1$이라 $U-L\\lt\\varepsilon$을 만들 수 없으므로",
     "note": "모든 분할에서 $U(P,g)-L(P,g)=1$이라 $\\varepsilon \\lt 1$을 만족시킬 수 없다."
    },
    {
     "t": "s",
     "claim": "$fg=g \\Rightarrow$ 적분불가능"
    }
   ],
   "answer": "아니다.",
   "boxes": [
    {
     "t": "b",
     "label": "교훈",
     "text": "2.42(i)에는 <b>둘 다 적분가능</b>이라는 가정이 필요하다."
    }
   ]
  },
  {
   "num": "2.45",
   "badge": "THM 2.45",
   "kind": "thm",
   "title": "단일 단위계단에 대한 적분",
   "unit": "06",
   "href": "ch06.html#c2-45",
   "statement": "<p>$a \\lt s \\lt b$이고 $f$가 $[a, b]$ 위의 유계함수이며 $\\alpha(x) = I(x - s)$라 하자. $f$가 $s$에서 연속이라 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\int_a^b f d\\alpha = f(s).$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "등분할 $P_n$에서 $s \\in [x_{k-1},x_k)$인 $k$가 하나 있다",
     "why": "$s \\in (a,b)$이므로"
    },
    {
     "t": "s",
     "claim": "$\\Delta\\alpha_k = 1$, 나머지 $\\Delta\\alpha_i = 0$",
     "why": "$\\Delta\\alpha_i=I_{[x_{i-1},x_i)}(s)$이고 $s$는 한 구간에만 있으므로"
    },
    {
     "t": "s",
     "claim": "$U(P_n) = M_k$, $L(P_n) = m_k$",
     "why": "$\\Delta\\alpha_k$ 하나만 1이라 상합·하합에 $M_k$, $m_k$ 한 항만 남으므로"
    },
    {
     "t": "s",
     "claim": "$|x-s| \\lt \\delta \\Rightarrow |f(x)-f(s)| \\lt \\varepsilon/3$",
     "why": "$f$가 $s$에서 연속이므로"
    },
    {
     "t": "s",
     "claim": "$(b-a)/n_0 \\lt \\delta$이면 $[x_{k_0-1},x_{k_0}] \\subset (s-\\delta, s+\\delta)$"
    },
    {
     "t": "s",
     "claim": "$M_{k_0} - m_{k_0} \\le 2\\varepsilon/3 \\lt \\varepsilon \\Rightarrow$ 적분가능",
     "why": "⑤의 구간에서 ④와 삼각부등식을 쓰고, 모든 $\\varepsilon$에 대해 $U-L\\lt\\varepsilon$이면 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "$f(s)-\\varepsilon \\lt L \\le \\int f\\,d\\alpha \\le U \\lt f(s)+\\varepsilon \\Rightarrow \\int f\\,d\\alpha = f(s)$",
     "why": "$M_{k_0} \\lt f(s)+\\varepsilon$, $m_{k_0} \\gt f(s)-\\varepsilon$이고 $\\varepsilon \\gt 0$이 임의이므로"
    }
   ],
   "key": "$\\alpha$는 $s$에서 한 번 1만큼 뛰고 나머지에서는 평평하다. 그래서 상합·하합에서 <b>$s$가 든 구간 하나만 살아남고</b>, 그 구간을 작게 하면 $f$의 연속성으로 $M_k, m_k$가 둘 다 $f(s)$에 붙는다.",
   "boxes": [
    {
     "t": "b",
     "label": "의미",
     "text": "적분자가 계단이면 적분은 <b>점프 위치에서의 함숫값 $\\times$ 점프 크기</b>다. 리만-스틸체스 적분이 “가중합”까지 포함한다는 예다. 2.47에서 무한 합으로 확장된다."
    }
   ]
  },
  {
   "num": "2.46",
   "badge": "EX 2.46",
   "kind": "ex",
   "title": "비교판정법에 의한 절대수렴",
   "unit": "06",
   "href": "ch06.html#c2-46",
   "statement": "<p>$a_n$과 $b_n$을 $\\mathbb{R}$의 수열이라 하자.</p>\n        <div class=\"math-display\">$$a_n \\ge 0, \\quad |b_n| \\le a_n \\qquad \\forall n \\in \\mathbb{N},$$</div>\n        <p>이고 $\\sum_{n=1}^{\\infty} a_n$이 수렴한다고 가정하자. 급수 $\\sum_{n=1}^{\\infty} b_n$이 절대수렴함을, 즉 수열 $\\sum_{n=1}^{k} |b_n|$이 $k \\to \\infty$일 때 실수로 수렴함을 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$S_k = \\sum_{n\\le k} |b_n|$은 단조증가",
     "why": "$S_{k+1}-S_k = |b_{k+1}| \\ge 0$이므로"
    },
    {
     "t": "s",
     "claim": "$S_k \\le T_k \\le A = \\sum a_n$",
     "why": "$|b_n| \\le a_n$이고 $T_k$는 증가하며 $A$로 수렴하므로"
    },
    {
     "t": "s",
     "claim": "$S := \\sup_k S_k$가 존재",
     "why": "위로 유계인 비어 있지 않은 실수 집합은 상한을 가지므로"
    },
    {
     "t": "s",
     "claim": "$S - \\varepsilon \\lt S_K \\le S_k \\le S\\ (k \\ge K) \\Rightarrow S_k \\to S$",
     "why": "sup보다 $\\varepsilon$ 작은 값보다 큰 원소가 있고 $S_k$가 단조증가이므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "쓰이는 곳",
     "text": "2.47에서 $\\alpha$가 잘 정의되는지, $\\sum c_n f(s_n)$이 수렴하는지 확인할 때 쓰인다. ③–④는 단조수렴정리를 sup으로 직접 증명한 것이다."
    }
   ]
  },
  {
   "num": "2.47",
   "badge": "THM 2.47",
   "kind": "thm",
   "title": "단위계단들의 급수에 대한 적분",
   "unit": "06",
   "href": "ch06.html#c2-47",
   "statement": "<p>$c_n$을 음이 아닌 수열, $s_n$을 $(a, b)$ 안의 서로 다른 점들로 이루어진 수열이라 하고,</p>\n        <div class=\"math-display\">$$\\alpha(x) = \\sum_{n=1}^{\\infty} c_n I(x - s_n),$$</div>\n        <p>즉 모든 $n \\in \\mathbb{N}$에 대해 $c_n \\ge 0$, $s_n \\in (a, b)$이고 모든 $j \\ne k$에 대해 $s_j \\ne s_k$라 하자. $f$가 $[a, b]$ 위에서 연속이고 $\\sum_{n=1}^{\\infty} c_n$이 수렴한다고 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\int_a^b f d\\alpha = \\sum_{n=1}^{\\infty} c_n f(s_n).$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "준비"
    },
    {
     "t": "s",
     "claim": "$\\alpha$는 잘 정의되고 단조증가, $\\sum c_n f(s_n)$은 절대수렴",
     "why": "$0\\le c_nI\\le c_n$, $|c_nf(s_n)|\\le Mc_n$에 비교판정법을 쓰면",
     "note": "$M = \\sup|f| \\lt \\infty$는 연속함수가 콤팩트 집합에서 유계라서다."
    },
    {
     "t": "s",
     "claim": "$f$는 $\\alpha$에 관하여 적분가능",
     "why": "연속함수는 단조증가 적분자에 관하여 적분가능하므로"
    },
    {
     "t": "s",
     "claim": "$\\sum_{n>N} c_n \\lt \\varepsilon$인 $N$",
     "why": "$\\sum c_n$이 수렴하면 꼬리 $\\sum_{n>N} c_n$이 0으로 가므로"
    },
    {
     "t": "h",
     "text": "쪼개기"
    },
    {
     "t": "s",
     "claim": "$\\alpha = \\alpha_1 + \\alpha_2,\\quad \\alpha_1 = \\sum_{n\\le N},\\quad \\alpha_2 = \\sum_{n>N}$",
     "why": "$\\alpha_1$, $\\alpha_2$가 단조증가이고 연속함수는 단조증가 적분자에 관하여 적분가능하므로"
    },
    {
     "t": "s",
     "claim": "$\\left|\\int f\\,d\\alpha_2\\right| \\le M(\\alpha_2(b)-\\alpha_2(a)) \\lt M\\varepsilon$",
     "why": "적분의 절댓값은 $\\sup|f|\\times$(적분자 증가량) 이하이고, $\\alpha_2$의 증가량은 ③의 꼬리이므로"
    },
    {
     "t": "s",
     "claim": "$\\int f\\,d\\alpha_1 = \\sum_{n\\le N} c_n f(s_n)$",
     "why": "적분자의 합과 상수배에 대해 적분이 선형이고, 단일 단위계단에 대한 적분은 $f(s_n)$이므로"
    },
    {
     "t": "s",
     "claim": "$\\left|\\int f\\,d\\alpha - \\sum c_n f(s_n)\\right| = \\left|\\int f\\,d\\alpha_2 - \\sum_{n>N} c_n f(s_n)\\right| \\le 2M\\varepsilon$",
     "why": "적분자에 대해 적분이 더해지므로 ⑥을 빼고, ⑤와 삼각부등식을 쓰면"
    },
    {
     "t": "s",
     "claim": "$\\varepsilon$ 임의 $\\Rightarrow$ 등식"
    }
   ],
   "key": "<b>앞부분 유한개 + 꼬리</b>로 쪼갠다. 유한 부분은 2.45와 선형성으로 정확히 계산하고, 꼬리는 $\\sum_{n>N} c_n \\lt \\varepsilon$이라 작다."
  },
  {
   "num": "2.48",
   "badge": "LEM 2.48",
   "kind": "thm",
   "title": "세분에 대한 하한으로서의 상적분",
   "unit": "06",
   "href": "ch06.html#c2-48",
   "statement": "<p>$f$가 $[a, b]$ 위의 유계함수, $\\alpha$가 단조증가함수, $P$가 $[a, b]$의 분할이라 하자. 그러면</p>\n        <div class=\"math-display\">$$\\overline{\\int_a^b} f d\\alpha = \\inf_{P^* \\supset P} U(P^*, f, \\alpha) := \\inf\\{U(P^*, f, \\alpha) : P^* \\text{ is a refinement of } P\\}.$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\overline{\\int_a^b} \\le \\inf_{P^*\\supset P} U(P^*)$",
     "why": "부분집합 위의 inf는 전체 위의 inf 이상이므로"
    },
    {
     "t": "s",
     "claim": "임의의 $P_1$: $\\inf_{P^*\\supset P} U(P^*) \\le U(P_1 \\cup P) \\le U(P_1)$",
     "why": "$P_1 \\cup P \\supset P$이고, 세분하면 상합이 작아지므로"
    },
    {
     "t": "s",
     "claim": "$P_1$에 대해 inf $\\Rightarrow \\inf_{P^*\\supset P} U(P^*) \\le \\overline{\\int_a^b}$",
     "why": "inf는 하계 중 가장 큰 값이므로"
    }
   ],
   "key": "상적분을 계산할 때 <b>어떤 분할 $P$에서 시작해 그 세분만 봐도 된다</b>. 어떤 분할이든 $P$와 합치면 상합이 더 작아지기 때문이다."
  },
  {
   "num": "2.49",
   "badge": "LEM 2.49",
   "kind": "thm",
   "title": "미분가능한 적분자에 대한 상·하적분",
   "unit": "06",
   "href": "ch06.html#c2-49",
   "statement": "<p>$f$가 $[a, b]$ 위의 유계함수이고 $\\alpha$가 단조증가함수라 하자. $\\alpha$가 $[a, b]$ 위에서 미분가능하고 그 도함수 $\\alpha'$이 $[a, b]$ 위에서 리만 적분가능하다고 가정하자. 그러면</p>\n        <ol class=\"roman\">\n          <li>\n            <div class=\"math-display\">$$\\overline{\\int_a^b} f d\\alpha = \\overline{\\int_a^b} f\\alpha' dx$$</div>\n          </li>\n          <li>\n            <div class=\"math-display\">$$\\underline{\\int_a^b} f d\\alpha = \\underline{\\int_a^b} f\\alpha' dx.$$</div>\n          </li>\n        </ol>",
   "label": "(i) 증명",
   "body": [
    {
     "t": "s",
     "claim": "$U(P,\\alpha') - L(P,\\alpha') \\lt \\varepsilon$인 $P$",
     "why": "$\\alpha'$이 리만적분가능이면 $U-L \\lt \\varepsilon$인 분할이 있으므로"
    },
    {
     "t": "s",
     "claim": "$\\Delta\\alpha_i = \\alpha'(t_i)\\Delta x_i$, $t_i \\in [x_{i-1},x_i]$",
     "why": "평균값 정리에 의해"
    },
    {
     "t": "s",
     "claim": "모든 $s_i$에 대해 $\\sum|\\alpha'(s_i)-\\alpha'(t_i)|\\Delta x_i \\lt \\varepsilon$",
     "why": "같은 구간의 두 함숫값의 차는 $M_i-m_i$ 이하라 합이 ①의 $U-L$ 이하이므로"
    },
    {
     "t": "s",
     "claim": "$\\left|\\sum f(s_i)\\Delta\\alpha_i - \\sum f(s_i)\\alpha'(s_i)\\Delta x_i\\right| \\lt M\\varepsilon$",
     "why": "$|f(s_i)| \\le M$이고 $\\sum|\\alpha'(t_i)-\\alpha'(s_i)|\\Delta x_i \\lt \\varepsilon$이므로"
    },
    {
     "t": "s",
     "claim": "$\\sum f(s_i)\\Delta\\alpha_i \\le U(P,f\\alpha') + M\\varepsilon$ (모든 선택 $s_i$)",
     "why": "$\\sum f(s_i)\\alpha'(s_i)\\Delta x_i \\le U(P,f\\alpha')$이고 ④에서 두 합의 차가 $\\lt M\\varepsilon$이므로"
    },
    {
     "t": "s",
     "claim": "$U(P,f,\\alpha) \\le U(P,f\\alpha') + M\\varepsilon$ 그리고 $U(P,f\\alpha') \\le U(P,f,\\alpha) + M\\varepsilon$",
     "why": "구간마다 $f$ 또는 $f\\alpha'$의 sup에 가까운 점을 골라 ⑤, ④에 넣으면"
    },
    {
     "t": "s",
     "claim": "$P$의 모든 세분 $P^*$에서도 ⑥이 성립",
     "why": "$P$에서 $U-L \\lt \\varepsilon$이면 그 세분에서도 $U-L \\lt \\varepsilon$이므로"
    },
    {
     "t": "s",
     "claim": "세분에 대해 inf $\\Rightarrow \\overline{\\int_a^b} f\\,d\\alpha \\le \\overline{\\int_a^b} f\\alpha' + M\\varepsilon$, 반대도 같다",
     "why": "상적분은 $P$의 세분들에 대한 상합의 inf와 같으므로"
    },
    {
     "t": "s",
     "claim": "$\\varepsilon$ 임의 $\\Rightarrow$ (i)"
    }
   ],
   "key": "평균값 정리로 $\\Delta\\alpha_i = \\alpha'(t_i)\\Delta x_i$. 그러면 $f(s_i)\\Delta\\alpha_i$와 $f(s_i)\\alpha'(s_i)\\Delta x_i$의 차이는 $\\alpha'(t_i)$와 $\\alpha'(s_i)$의 차이뿐이고, $\\alpha'$이 적분가능해서 그 합이 작다(2.20(ii)). 여기서 $f$는 적분가능하지 않아도 된다.",
   "boxes": [
    {
     "t": "b",
     "label": "2.48이 필요한 이유",
     "text": "⑥은 $P$와 그 세분에서만 성립한다. 상적분은 모든 분할에 대한 inf인데, 2.48 덕분에 “$P$의 세분들에 대한 inf”로 바꿔 계산할 수 있다."
    }
   ]
  },
  {
   "num": "2.50",
   "badge": "EX 2.50",
   "kind": "ex",
   "title": "보조정리 2.49 (ii)의 증명",
   "unit": "06",
   "href": "ch06.html#c2-50",
   "statement": "<p>보조정리 2.49의 (ii)를 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "2.49(i)에서 바뀌는 부분"
    },
    {
     "t": "s",
     "claim": "하적분판 2.48: $\\underline{\\int_a^b} = \\sup\\{L(P^*) : P^* \\supset P\\}$",
     "why": "세분하면 하합이 커져서 $P$의 세분들만 봐도 sup이 같으므로",
     "note": "$\\sup_{P^*\\supset P} L(P^*) \\le \\underline{\\int_a^b}$는 자명하고, 임의의 $P_1$에 대해 $L(P_1) \\le L(P_1\\cup P) \\le \\sup_{P^*\\supset P} L(P^*)$."
    },
    {
     "t": "s",
     "claim": "$\\sum f(s_i)\\Delta\\alpha_i \\ge \\sum f(s_i)\\alpha'(s_i)\\Delta x_i - M\\varepsilon \\ge L(P,f\\alpha') - M\\varepsilon$",
     "why": "두 합의 차가 $M\\varepsilon$ 미만이고 리만합은 하합 이상이므로"
    },
    {
     "t": "s",
     "claim": "$s_i$에 대해 inf $\\Rightarrow L(P,f,\\alpha) \\ge L(P,f\\alpha') - M\\varepsilon$, 대칭으로 $L(P,f\\alpha') \\ge L(P,f,\\alpha) - M\\varepsilon$",
     "why": "$\\Delta\\alpha_i \\ge 0$이라 각 항을 따로 inf로 낮출 수 있으므로"
    },
    {
     "t": "s",
     "claim": "세분에 대해 sup, $\\varepsilon \\to 0$",
     "why": "①에서 하적분이 세분들의 하합의 sup과 같으므로"
    }
   ]
  },
  {
   "num": "2.51",
   "badge": "EX 2.51",
   "kind": "ex",
   "title": "(2.53)에서 (2.54)로",
   "unit": "06",
   "href": "ch06.html#c2-51",
   "statement": "<p>(2.53)이 (2.54)를 함의함을 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\varepsilon' \\gt 0$을 잡는다. $\\Delta\\alpha_i \\gt 0$인 구간에서 $f(s_i^*) \\gt M_i - \\dfrac{\\varepsilon'}{n\\Delta\\alpha_i}$인 $s_i^*$",
     "why": "$M_i$보다 작은 수보다 큰 $f$의 값이 구간 안에 있으므로",
     "note": "그러면 $f(s_i^*)\\Delta\\alpha_i \\gt M_i\\Delta\\alpha_i - \\varepsilon'/n$. $\\Delta\\alpha_i = 0$이면 아무 점이나 골라도 이 부등식이 성립한다."
    },
    {
     "t": "s",
     "claim": "더하면 $\\sum f(s_i^*)\\Delta\\alpha_i \\gt U(P,f,\\alpha) - \\varepsilon'$"
    },
    {
     "t": "s",
     "claim": "(2.53)과 합치면 $U(P,f,\\alpha) \\lt U(P,f\\alpha') + M\\varepsilon + \\varepsilon'$"
    },
    {
     "t": "s",
     "claim": "$\\varepsilon' \\to 0 \\Rightarrow$ (2.54)",
     "why": "$\\varepsilon' \\gt 0$이 임의이므로"
    }
   ],
   "key": "기법 E. 각 구간에서 $f$의 sup에 충분히 가까운 점을 <b>따로따로</b> 고르면 $\\sum f(s_i^*)\\Delta\\alpha_i$가 $U(P,f,\\alpha)$에 얼마든지 가까워진다. 구간마다 선택이 독립이라 가능하다.",
   "boxes": [
    {
     "t": "b",
     "label": "왜 $\\frac{\\varepsilon'}{n\\Delta\\alpha_i}$?",
     "text": "곱하면 $\\varepsilon'/n$이 되고, $n$개를 더하면 정확히 $\\varepsilon'$이 된다. 오차를 구간 수로 나눠 배분하는 표준 기법이다."
    }
   ]
  },
  {
   "num": "2.52",
   "badge": "EX 2.52",
   "kind": "ex",
   "title": "(2.52)를 이용한 (2.55)의 증명",
   "unit": "06",
   "href": "ch06.html#c2-52",
   "statement": "<p>(2.52)를 이용하여 (2.55)를 증명하라.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\sum f(s_i)\\alpha'(s_i)\\Delta x_i \\le \\sum f(s_i)\\Delta\\alpha_i + M\\varepsilon$",
     "why": "두 합의 차의 절댓값이 $M\\varepsilon$ 미만이므로"
    },
    {
     "t": "s",
     "claim": "$\\sum f(s_i)\\Delta\\alpha_i \\le \\sum M_i\\Delta\\alpha_i = U(P,f,\\alpha)$",
     "why": "$f(s_i) \\le M_i$이고 $\\Delta\\alpha_i \\ge 0$이므로"
    },
    {
     "t": "s",
     "claim": "모든 선택에 대해 $\\sum f(s_i)\\alpha'(s_i)\\Delta x_i \\le U(P,f,\\alpha) + M\\varepsilon$"
    },
    {
     "t": "s",
     "claim": "EX 2.51과 같은 방법으로 $f\\alpha'$의 sup에 가까운 점을 고르면 (2.55)",
     "why": "$f\\alpha'$의 sup에 충분히 가까운 점을 구간마다 따로 고를 수 있으므로"
    }
   ]
  },
  {
   "num": "2.53·2.55",
   "badge": "THM / EX 2.53 · 2.55",
   "kind": "thm",
   "title": "미분가능한 적분자에 대한 적분가능성 판정",
   "unit": "06",
   "href": "ch06.html#c2-53",
   "statement": "<div class=\"fc-sub\"><span class=\"fc-sub-tag\">THM 2.53</span><p>$f$가 $[a, b]$ 위의 유계함수이고 $\\alpha$가 단조증가함수라 하자. $\\alpha$가 $[a, b]$ 위에서 미분가능하고 그 도함수 $\\alpha'$이 $[a, b]$ 위에서 리만 적분가능하다고 가정하자. 그러면 $f$가 $[a, b]$ 위에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한 것과 $f\\alpha'$이 $[a, b]$ 위에서 리만 적분가능한 것은 동치이다.</p></div><div class=\"fc-sub\"><span class=\"fc-sub-tag\">EX 2.55</span><p>정리 2.53을 증명하라.</p></div>",
   "label": "증명 (EX 2.55)",
   "body": [
    {
     "t": "s",
     "claim": "$\\overline{\\int} f\\,d\\alpha = \\overline{\\int} f\\alpha'$, $\\underline{\\int} f\\,d\\alpha = \\underline{\\int} f\\alpha'$",
     "why": "미분가능한 적분자에 대해 $f\\,d\\alpha$의 상·하적분은 $f\\alpha'$의 상·하적분과 같으므로"
    },
    {
     "t": "s",
     "claim": "$f\\alpha'$은 유계, 네 값 모두 $\\mathbb{R}$에 존재",
     "why": "$\\alpha'$이 리만 적분가능하면 유계이고, 유계함수의 상·하적분은 실수이므로"
    },
    {
     "t": "s",
     "claim": "$f$가 $\\alpha$에 관하여 적분가능 $\\iff \\overline{\\int} f\\,d\\alpha = \\underline{\\int} f\\,d\\alpha \\iff \\overline{\\int} f\\alpha' = \\underline{\\int} f\\alpha' \\iff f\\alpha'$ 리만 적분가능",
     "why": "두 적분가능성 모두 상·하적분이 같다는 뜻이고 ①이 성립하므로"
    }
   ]
  },
  {
   "num": "2.54·2.56",
   "badge": "COR / EX 2.54 · 2.56",
   "kind": "thm",
   "title": "적분자의 도함수를 통한 계산",
   "unit": "06",
   "href": "ch06.html#c2-54",
   "statement": "<div class=\"fc-sub\"><span class=\"fc-sub-tag\">COR 2.54</span><p>$f$가 $[a, b]$ 위의 유계함수이고 $\\alpha$가 $[a, b]$ 위에서 단조증가하며 미분가능한 함수로서 그 도함수 $\\alpha'$이 $[a, b]$ 위에서 리만 적분가능하다고 하자. $f$가 $[a, b]$ 위에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하거나 $f\\alpha'$이 $[a, b]$ 위에서 리만 적분가능하다고 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\int_a^b f d\\alpha = \\int_a^b f\\alpha' dx =: \\int_a^b f(x)\\alpha'(x)dx.$$</div></div><div class=\"fc-sub\"><span class=\"fc-sub-tag\">EX 2.56</span><p>따름정리 2.54를 증명하라.</p></div>",
   "label": "증명 (EX 2.56)",
   "body": [
    {
     "t": "s",
     "claim": "양쪽 모두 적분가능",
     "why": "$f$가 $\\alpha$에 관하여 적분가능한 것은 $f\\alpha'$이 리만 적분가능한 것과 같으므로"
    },
    {
     "t": "s",
     "claim": "$\\int f\\,d\\alpha = \\overline{\\int} f\\,d\\alpha = \\overline{\\int} f\\alpha'\\,dx = \\int f\\alpha'\\,dx$",
     "why": "적분가능하면 적분값은 상적분이고 $f\\,d\\alpha$와 $f\\alpha'$의 상적분이 같으므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "계산 예",
     "text": "$\\int_0^1 x\\,d(x^2) = \\int_0^1 x\\cdot 2x\\,dx = \\frac{2}{3}$. “$d\\alpha = \\alpha'(x)dx$로 바꿔 써도 된다”는 것의 정당화가 이 따름정리다."
    }
   ]
  },
  {
   "num": "2.57",
   "badge": "THM 2.57",
   "kind": "thm",
   "title": "순증가 연속 치환에 대한 불변성",
   "unit": "06",
   "href": "ch06.html#c2-57",
   "statement": "<p>$\\varphi$가 구간 $[A, B]$를 $[a, b]$ 위로 대응시키는 순증가 연속함수이고, $\\alpha$가 $[a, b]$ 위의 단조증가함수이며, $f$가 $[a, b]$ 위에서 $\\alpha$에 관하여 리만-스틸체스 적분가능한 함수라 하자.</p>\n        <div class=\"math-display\">$$\\beta(y) = \\alpha(\\varphi(y)) \\quad \\text{and} \\quad g(y) = f(\\varphi(y)) \\qquad (y \\in [A, B]).$$</div>\n        <p>라 정의하자. 그러면 $g$는 $[A, B]$ 위에서 $\\beta$에 관하여 리만-스틸체스 적분가능하고</p>\n        <div class=\"math-display\">$$\\int_A^B g d\\beta = \\int_a^b f d\\alpha.$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\varphi$는 전단사, 역함수 $\\varphi^{-1}$ 존재",
     "why": "순증가라 단사이고, $[A,B]$를 $[a,b]$ 위로 보내 전사이므로"
    },
    {
     "t": "s",
     "claim": "$[a,b]$의 분할 $P \\leftrightarrow [A,B]$의 분할 $Q$, $y_i = \\varphi^{-1}(x_i)$",
     "why": "$\\varphi$가 순증가 전단사라 분할점을 순서대로 옮기므로"
    },
    {
     "t": "s",
     "claim": "$\\Delta\\alpha_i = \\alpha(\\varphi(y_i)) - \\alpha(\\varphi(y_{i-1})) = \\Delta\\beta_i$",
     "why": "$\\beta = \\alpha \\circ \\varphi$이므로"
    },
    {
     "t": "s",
     "claim": "$M_i^f = M_i^g$, $m_i^f = m_i^g$",
     "why": "$\\varphi$가 $[y_{i-1},y_i]$를 $[x_{i-1},x_i]$ 위로 보내므로",
     "note": "두 구간에서 함숫값들의 집합 $\\{g(y)\\}$와 $\\{f(x)\\}$가 같다."
    },
    {
     "t": "s",
     "claim": "$U(P,f,\\alpha) = U(Q,g,\\beta)$, $L(P,f,\\alpha) = L(Q,g,\\beta)$"
    },
    {
     "t": "s",
     "claim": "$U-L \\lt \\varepsilon$이 그대로 옮겨짐 $\\Rightarrow$ $g$ 적분가능, inf도 같음 $\\Rightarrow$ 값이 같다",
     "why": "대응이 전단사라 분할이 짝지어지고, $U-L \\lt \\varepsilon$인 분할이 있으면 적분가능이므로"
    }
   ],
   "key": "$\\varphi$가 분할을 <b>일대일로 옮기고</b>, 대응하는 구간에서 $\\Delta\\alpha$와 sup·inf가 그대로 보존된다. 그러면 모든 상합·하합이 짝지어 같아진다."
  },
  {
   "num": "2.58",
   "badge": "COR 2.58",
   "kind": "thm",
   "title": "변수변환",
   "unit": "06",
   "href": "ch06.html#c2-58",
   "statement": "<p>$\\varphi$가 구간 $[A, B]$를 $[a, b]$ 위로 대응시키는 순증가 미분가능함수이고, $f$가 $[a, b]$ 위의 리만 적분가능함수라 하자. $\\varphi'$이 $[A, B]$ 위에서 리만 적분가능하다고 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\int_a^b f(x)dx = \\int_A^B f(\\varphi(y))\\varphi'(y)dy.$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$\\alpha(x) = x$로 두면 $\\beta = \\varphi$, $g = f\\circ\\varphi$",
     "why": "$\\varphi$가 미분가능하면 연속이라 순증가 연속 치환의 가정을 충족하므로"
    },
    {
     "t": "s",
     "claim": "$\\int_A^B g\\,d\\varphi = \\int_a^b f\\,dx$",
     "why": "순증가 연속 치환에 대해 적분값이 보존되므로"
    },
    {
     "t": "s",
     "claim": "$\\int_A^B g\\,d\\varphi = \\int_A^B g\\varphi'\\,dy$",
     "why": "도함수가 적분가능한 증가 미분가능 적분자는 $d\\varphi$를 $\\varphi'\\,dy$로 바꿀 수 있으므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "오타",
     "text": "교재 증명의 “$(y \\in [a,b])$”는 $(y \\in [A,B])$가 맞다."
    },
    {
     "t": "b",
     "label": "구조",
     "text": "고등학교 치환적분을 “치환 불변성(2.57) + $d\\varphi = \\varphi'dy$(2.54)” 두 단계로 쪼갠 것이다."
    }
   ]
  },
  {
   "num": "2.59",
   "badge": "THM 2.59",
   "kind": "thm",
   "title": "부정적분의 연속성",
   "unit": "06",
   "href": "ch06.html#c2-59",
   "statement": "<p>$f$가 $[a, b]$ 위의 리만 적분가능함수라 하자.</p>\n        <div class=\"math-display\">$$F(x) = \\int_a^x f(t)dt \\qquad (a \\le x \\le b).$$</div>\n        <p>라 정의하자. 그러면 $F$는 $[a, b]$ 위에서 연속이다.</p>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$|f| \\le M\\ (M \\gt 0)$",
     "why": "리만 적분가능한 함수는 유계이므로"
    },
    {
     "t": "s",
     "claim": "$|F(y)-F(x)| = \\left|\\int_x^y f\\right| \\le M(y-x)$",
     "why": "적분은 구간에 대해 더해지고, $|f|\\le M$이면 $|\\int f|\\le M\\times$(길이)이므로"
    },
    {
     "t": "s",
     "claim": "$\\delta = \\varepsilon/M$이면 $|x-y| \\lt \\delta \\Rightarrow |F(x)-F(y)| \\lt \\varepsilon$",
     "note": "$\\delta$가 점에 의존하지 않으므로 균등연속이고, 따라서 연속이다."
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "포인트",
     "text": "실은 <b>립시츠 연속</b>이다. $f$가 불연속이어도 $F$는 연속이다. “적분은 함수를 매끄럽게 만든다.”"
    }
   ]
  },
  {
   "num": "2.60",
   "badge": "EX 2.60",
   "kind": "ex",
   "title": "리만-스틸체스 적분가능 함수의 유계성",
   "unit": "06",
   "href": "ch06.html#c2-60",
   "statement": "<p>연습문제 2.10에 의해, $f$가 $[a, b]$ 위에서 리만 적분가능하면 $f$는 유계이다. $f$가 $[a, b]$ 위에서 $\\alpha$에 관하여 리만-스틸체스 적분가능하면 $f$가 유계임을 증명하거나 반증하라.</p>",
   "label": "반례",
   "body": [
    {
     "t": "s",
     "claim": "$[0,1]$, $\\alpha \\equiv 0$ (단조증가), $f(x) = 1/x\\ (x \\gt 0)$, $f(0) = 0$"
    },
    {
     "t": "s",
     "claim": "$f$는 유계가 아니다",
     "why": "$f(1/k) = k \\to \\infty$이므로"
    },
    {
     "t": "s",
     "claim": "모든 $\\Delta\\alpha_i = 0 \\Rightarrow U(P) = L(P) = 0$",
     "why": "$\\infty\\cdot 0 := 0$으로 약속했으므로"
    },
    {
     "t": "s",
     "claim": "상적분 = 하적분 $= 0 \\Rightarrow$ 적분가능, $\\int f\\,d\\alpha = 0$",
     "why": "상적분과 하적분이 같으면 적분가능이므로"
    }
   ],
   "key": "EX 2.10의 논증(“sup이 $\\infty$인 구간 때문에 상합이 발산”)은 그 구간의 $\\Delta\\alpha_i \\gt 0$일 때만 통한다. <b>$\\alpha$가 평평하면</b> $f$가 아무리 커도 기여가 0이다.",
   "answer": "아니다 (역주의 관례 아래)",
   "boxes": [
    {
     "t": "b",
     "label": "해석 주의",
     "text": "정의 2.11은 “$f$ 유계”를 전제로 상합을 정의하므로, 엄격히 읽으면 주장은 자명하게 참이다. 시험에서는 <b>어떤 해석인지 먼저 밝히고</b> 쓰는 게 안전하다."
    }
   ]
  },
  {
   "num": "2.61",
   "badge": "THM 2.61",
   "kind": "thm",
   "title": "연속점에서의 부정적분의 미분가능성",
   "unit": "06",
   "href": "ch06.html#c2-61",
   "statement": "<p>$f$가 $[a, b]$ 위의 리만 적분가능함수라 하자.</p>\n        <div class=\"math-display\">$$F(x) = \\int_a^x f(t)dt \\qquad (a \\le x \\le b).$$</div>\n        <p>라 정의하자. $f$가 $x_0 \\in [a, b]$에서 연속이라 가정하자. 그러면 $F$는 $x_0$에서 미분가능하고</p>\n        <div class=\"math-display\">$$F'(x_0) = f(x_0).$$</div>",
   "label": "증명 (오른쪽)",
   "body": [
    {
     "t": "s",
     "claim": "$|t-x_0| \\lt \\delta \\Rightarrow |f(t)-f(x_0)| \\lt \\varepsilon/2$",
     "why": "$f$가 $x_0$에서 연속이므로"
    },
    {
     "t": "s",
     "claim": "$f(x_0) = \\dfrac{1}{y-x_0}\\int_{x_0}^y f(x_0)\\,dt$",
     "why": "상수 $c$에 대해 $\\int_{x_0}^y c\\,dt = c(y-x_0)$이므로"
    },
    {
     "t": "s",
     "claim": "$\\dfrac{F(y)-F(x_0)}{y-x_0} - f(x_0) = \\dfrac{1}{y-x_0}\\int_{x_0}^y \\big(f(t)-f(x_0)\\big)\\,dt$",
     "why": "적분은 구간에 대해 더해지고 선형이므로"
    },
    {
     "t": "s",
     "claim": "$|\\cdot| \\le \\dfrac{1}{y-x_0}\\cdot\\dfrac{\\varepsilon}{2}(y-x_0) = \\dfrac{\\varepsilon}{2} \\lt \\varepsilon$",
     "why": "$[x_0,y]$에서 ①이 성립하고, $|g|\\le M$이면 $|\\int g|\\le M\\times$(길이)이므로"
    },
    {
     "t": "h",
     "text": "왼쪽 — EX 2.62"
    },
    {
     "t": "s",
     "claim": "$x \\lt x_0$: $\\dfrac{F(x)-F(x_0)}{x-x_0} = \\dfrac{F(x_0)-F(x)}{x_0-x} = \\dfrac{1}{x_0-x}\\int_x^{x_0} f$",
     "why": "적분은 구간에 대해 더해지므로"
    },
    {
     "t": "s",
     "claim": "같은 방법으로 $\\left|\\cdot - f(x_0)\\right| \\le \\varepsilon/2 \\lt \\varepsilon \\Rightarrow F'(x_0) = f(x_0)$",
     "why": "$[x,x_0]$에서도 ①이 성립하고, $|g|\\le M$이면 $|\\int g|\\le M\\times$(길이)이므로"
    }
   ],
   "key": "차분몫은 $[x_0,y]$에서 $f$의 <b>평균</b>이다. 평균과 $f(x_0)$의 차는 $f(t)-f(x_0)$의 평균이고, 연속성으로 그 차가 작다."
  },
  {
   "num": "2.62",
   "badge": "EX 2.62",
   "kind": "ex",
   "title": "(2.58)의 증명",
   "unit": "06",
   "href": "ch06.html#c2-62",
   "statement": "<p>(2.58)을 증명하라.</p>",
   "label": "요점",
   "body": [
    {
     "t": "s",
     "claim": "$t \\in [x,x_0]$이면 $t \\in (x_0-\\delta, x_0+\\delta) \\Rightarrow |f(t)-f(x_0)| \\lt \\varepsilon/2$",
     "why": "$x$가 $x_0$에서 $\\delta$ 안에 있으면 $|f(x)-f(x_0)| \\lt \\varepsilon/2$이도록 $\\delta$를 잡았으므로"
    },
    {
     "t": "s",
     "claim": "2.37(iv)를 구간 $[x,x_0]$, 적분자 $t$, $M = \\varepsilon/2$로 적용",
     "note": "$\\left|\\int_x^{x_0}(f(t)-f(x_0))dt\\right| \\le \\frac{\\varepsilon}{2}(x_0-x)$. $x_0-x$로 나누면 끝."
    }
   ]
  },
  {
   "num": "2.63",
   "badge": "EX 2.63",
   "kind": "ex",
   "title": "연속함수의 원시함수의 존재성",
   "unit": "06",
   "href": "ch06.html#c2-63",
   "statement": "<p>$f$가 $[a, b]$ 위의 연속함수라 하자. 다음을 만족하는 $[a, b]$ 위의 미분가능함수 $F$가 존재함을 증명하거나 반증하라.</p>\n        <div class=\"math-display\">$$F'(x) = f(x) \\qquad \\forall x \\in [a, b].$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$F(x) := \\int_a^x f(t)\\,dt$는 잘 정의된다",
     "why": "연속함수는 적분가능하고 $\\alpha(t) = t$이면 리만-스틸체스 적분은 리만 적분이므로",
     "note": "$f$는 각 $[a,x]$에서 연속이므로 리만 적분가능하다."
    },
    {
     "t": "s",
     "claim": "모든 $x_0$에서 $F'(x_0) = f(x_0)$",
     "why": "$f$가 $x_0$에서 연속이면 $F'(x_0) = f(x_0)$이므로",
     "note": "$f$가 모든 점에서 연속이므로. 끝점에서는 한쪽 미분계수다(2.61 증명이 이미 한쪽 구간에서 논증한다)."
    }
   ],
   "answer": "존재한다."
  },
  {
   "num": "2.64",
   "badge": "THM 2.64",
   "kind": "thm",
   "title": "미적분학의 기본정리",
   "unit": "06",
   "href": "ch06.html#c2-64",
   "statement": "<p>$f$가 $[a, b]$ 위의 리만 적분가능함수라 하자. 모든 $x \\in [a, b]$에 대해 $F'(x) = f(x)$를 만족하는 $[a, b]$ 위의 미분가능함수 $F$가 존재한다고 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\int_a^b f(x)dx = F(b) - F(a).$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$U(P,f)-L(P,f) \\lt \\varepsilon$인 $P$",
     "why": "$f$가 적분가능이면 $U-L \\lt \\varepsilon$인 분할이 있으므로"
    },
    {
     "t": "s",
     "claim": "$F(x_i)-F(x_{i-1}) = f(\\tilde t_i)\\Delta x_i$, $\\tilde t_i \\in [x_{i-1},x_i]$",
     "why": "$F' = f$이고 평균값 정리에 의해"
    },
    {
     "t": "s",
     "claim": "$\\sum f(\\tilde t_i)\\Delta x_i = F(b)-F(a)$",
     "why": "차들의 합은 처음과 끝의 차로 줄어들므로"
    },
    {
     "t": "s",
     "claim": "$\\left|\\sum f(t_i)\\Delta x_i - \\int_a^b f\\right| \\lt \\varepsilon$ (모든 $t_i$)",
     "why": "$U-L \\lt \\varepsilon$인 분할에서는 어느 점을 골라도 리만합이 적분에 $\\varepsilon$ 이내이므로"
    },
    {
     "t": "s",
     "claim": "$t_i = \\tilde t_i$로 두면 $\\left|F(b)-F(a)-\\int_a^b f\\right| \\lt \\varepsilon \\Rightarrow$ 등식",
     "why": "$\\varepsilon \\gt 0$이 임의이므로"
    }
   ],
   "key": "평균값 정리로 $F(b)-F(a)$를 <b>특별한 리만합</b>으로 쓴다. 리만합은 어느 점을 고르든 적분에 $\\varepsilon$만큼 가깝다(2.20(iii)).",
   "boxes": [
    {
     "t": "b",
     "label": "2.63과의 차이",
     "text": "2.63은 “$f$ 연속 $\\Rightarrow$ 원시함수 존재”이고, 2.64는 “원시함수가 있고 $f$가 적분가능 $\\Rightarrow$ 계산 공식”이다. 2.64에는 $f$ 연속 가정이 없는 대신 <b>$f$의 적분가능성을 따로 가정</b>한다."
    }
   ]
  },
  {
   "num": "2.65",
   "badge": "THM 2.65",
   "kind": "thm",
   "title": "부분적분",
   "unit": "06",
   "href": "ch06.html#c2-65",
   "statement": "<p>$F$와 $G$가 $[a, b]$ 위의 미분가능함수라 하자. $F'$과 $G'$이 $[a, b]$ 위에서 리만 적분가능하다고 가정하자. 그러면</p>\n        <div class=\"math-display\">$$\\int_a^b F(x)G'(x)dx = F(b)G(b) - F(a)G(a) - \\int_a^b F'(x)G(x)dx.$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$H = FG,\\quad H' = F'G + FG'$",
     "why": "곱의 미분법에 의해"
    },
    {
     "t": "s",
     "claim": "$F$, $G$는 리만 적분가능",
     "why": "미분가능하면 연속이고, 연속함수는 적분가능하므로"
    },
    {
     "t": "s",
     "claim": "$F'G$, $FG'$, $H'$은 리만 적분가능",
     "why": "적분가능한 함수끼리의 곱과 합은 적분가능이므로"
    },
    {
     "t": "s",
     "claim": "$\\int_a^b (F'G + FG')\\,dx = H(b)-H(a)$",
     "why": "미적분학의 기본정리에 의해"
    },
    {
     "t": "s",
     "claim": "선형성으로 정리",
     "why": "적분의 합과 상수배에 대한 선형성에 의해"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "가정 체크",
     "text": "FTC를 쓰려면 $H'$이 <b>적분가능</b>해야 한다. 그걸 보장하려고 $F', G'$의 적분가능성을 가정하고 2.42를 쓴다."
    }
   ]
  },
  {
   "num": "3.2",
   "badge": "EXAM 3.2",
   "kind": "exam",
   "title": "연속성을 잃는 점별극한",
   "unit": "07",
   "href": "ch07.html#c3-2",
   "statement": "<p>모든 $n \\in \\mathbb{N}$에 대하여 다음을 정의하자.</p>\n        <div class=\"math-display\">$$f_n(x) = \\begin{cases} \\frac{1}{1+nx} & \\left(x \\neq -\\frac{1}{n}\\right) \\\\ 0 & \\left(x = -\\frac{1}{n}\\right). \\end{cases}$$</div>\n        <p>그러면</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} f_n(x) = \\begin{cases} 0 & (x \\neq 0) \\\\ 1 & (x = 0). \\end{cases}$$</div>\n        <p>특히,</p>\n        <div class=\"math-display\">$$\\lim_{x \\to 0} \\lim_{n \\to \\infty} f_n(x) = 0.$$</div>\n        <p>한편, 각 $n$에 대하여 $f_n$이 $0$에서 연속이므로</p>\n        <div class=\"math-display\">$$1 = \\lim_{n \\to \\infty} f_n(0) = \\lim_{n \\to \\infty} \\lim_{x \\to 0} f_n(x).$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$\\lim_{x \\to 0} \\lim_{n \\to \\infty} f_n(x) \\neq \\lim_{n \\to \\infty} \\lim_{x \\to 0} f_n(x).$$</div>\n        <p>또한,</p>\n        <div class=\"math-display\">$$f(x) = \\lim_{n \\to \\infty} f_n(x)$$</div>\n        <p>는 모든 $n$에 대해 $f_n$이 $0$에서 미분가능함에도 불구하고 $0$에서 미분가능하지 않다.</p>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$x \\ne 0$이면 $f_n(x) \\to 0$, $x = 0$이면 $f_n(0) = 1$",
     "why": "$x \\ne 0$이면 $|1+nx| \\to \\infty$이므로"
    },
    {
     "t": "s",
     "claim": "$\\lim_{x\\to 0} f(x) = 0 \\ne 1 = f(0) \\Rightarrow f$는 0에서 불연속"
    },
    {
     "t": "s",
     "claim": "각 $f_n$은 0에서 연속 $\\Rightarrow \\lim_n \\lim_{x\\to 0} f_n(x) = 1 \\ne 0 = \\lim_{x\\to 0} \\lim_n f_n(x)$",
     "why": "$0$ 가까이에서는 $1+nx \\ne 0$이라 $f_n(x) = 1/(1+nx)$이고 이는 연속이므로"
    },
    {
     "t": "s",
     "claim": "$f$는 0에서 미분불가능, 각 $f_n$은 미분가능",
     "why": "미분가능하면 연속이므로"
    }
   ]
  },
  {
   "num": "3.3",
   "badge": "EXAM 3.3",
   "kind": "exam",
   "title": "극한의 도함수로 수렴하지 않는 도함수열",
   "unit": "07",
   "href": "ch07.html#c3-3",
   "statement": "<p>모든 $n \\in \\mathbb{N}$에 대하여 다음을 정의하자.</p>\n        <div class=\"math-display\">$$f_n(x) = \\frac{\\sin(nx)}{\\sqrt{n}} \\qquad (x \\in \\mathbb{R}).$$</div>\n        <p>그러면 모든 $x \\in \\mathbb{R}$에 대하여</p>\n        <div class=\"math-display\">$$f(x) := \\lim_{n \\to \\infty} f_n(x) = 0.$$</div>\n        <p>따라서 $f$는 $\\mathbb{R}$ 위에서 미분가능하고 모든 $x \\in \\mathbb{R}$에 대해 $f'(x) = 0$이다. 한편,</p>\n        <div class=\"math-display\">$$f'_n(x) = n\\frac{\\cos(nx)}{\\sqrt{n}} = \\sqrt{n}\\cos(nx)$$</div>\n        <p>이므로</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} f'_n(0) = \\lim_{n \\to \\infty} \\sqrt{n} = \\infty.$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$f'(0) \\neq \\lim_{n \\to \\infty} f'_n(0).$$</div>",
   "label": "풀이",
   "body": [
    {
     "t": "s",
     "claim": "$|f_n(x)| \\le 1/\\sqrt n \\to 0 \\Rightarrow f \\equiv 0,\\ f' \\equiv 0$",
     "why": "$|\\sin| \\le 1$이므로"
    },
    {
     "t": "s",
     "claim": "$f_n'(x) = \\sqrt n \\cos(nx) \\Rightarrow f_n'(0) = \\sqrt n \\to \\infty$"
    },
    {
     "t": "s",
     "claim": "$f'(0) = 0$인데 $\\lim f_n'(0)$은 존재하지도 않는다"
    }
   ]
  },
  {
   "num": "3.4",
   "badge": "EX 3.4",
   "kind": "ex",
   "title": "도함수와 극한의 교환에 대한 증명 또는 반증",
   "unit": "07",
   "href": "ch07.html#c3-4",
   "statement": "<p>$a \\lt b$이고 $f_n$을 $(a, b)$ 위에서 미분가능한 실숫값 함수열이라 하자. 다음이</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} f_n(x) \\quad \\text{and} \\quad \\lim_{n \\to \\infty} f'_n(x)$$</div>\n        <p>모든 $x \\in (a, b)$에 대하여 존재하고, 함수 $f(x) := \\lim_{n \\to \\infty} f_n(x)$가 $(a, b)$ 위에서 미분가능하다고 가정하자. 다음을 증명하거나 반증하라.</p>\n        <div class=\"math-display\">$$f'(x) = \\lim_{n \\to \\infty} f'_n(x) \\qquad \\forall x \\in (a, b).$$</div>",
   "label": "반례",
   "body": [
    {
     "t": "h",
     "text": "$f_n(x) = \\dfrac{x}{1+nx^2}$ on $(-1,1)$"
    },
    {
     "t": "s",
     "claim": "$f_n \\to 0$ (모든 $x$) $\\Rightarrow f \\equiv 0$, $f'(0) = 0$",
     "why": "$x \\ne 0$이면 분모가 $\\infty$로 가므로"
    },
    {
     "t": "s",
     "claim": "$f_n'(x) = \\dfrac{1-nx^2}{(1+nx^2)^2}$",
     "why": "몫의 미분법에 의해"
    },
    {
     "t": "s",
     "claim": "$x = 0$: $f_n'(0) = 1 \\to 1$;  $x \\ne 0$: $m = nx^2 \\to \\infty$라 $\\dfrac{1-m}{(1+m)^2} \\to 0$",
     "note": "모든 점에서 $\\lim f_n'$이 존재하므로 가정이 모두 충족된다."
    },
    {
     "t": "s",
     "claim": "$f'(0) = 0 \\ne 1 = \\lim f_n'(0)$"
    }
   ],
   "answer": "거짓.",
   "boxes": [
    {
     "t": "b",
     "label": "왜 3.3은 반례가 안 되나",
     "text": "3.3에서는 $\\lim f_n'(0) = \\infty$라서 “$\\lim f_n'(x)$가 존재한다”는 가정부터 만족하지 않는다. 가정을 다 만족하는 새 반례가 필요했다."
    }
   ]
  },
  {
   "num": "3.5·3.6",
   "badge": "EXAM 3.5 · 3.6",
   "kind": "exam",
   "title": "극한과 적분을 바꿀 수 없는 예",
   "unit": "07",
   "href": "ch07.html#c3-5",
   "statement": "<div class=\"fc-sub\"><span class=\"fc-sub-tag\">EXAM 3.5</span><p>모든 $n \\in \\mathbb{N}$에 대하여 다음을 정의하자.</p>\n        <div class=\"math-display\">$$f_n(x) = n^2x(1 - x^2)^n \\qquad (x \\in \\mathbb{R}).$$</div>\n        <p>각 $n$에 대하여 $f$가 $[0, 1]$ 위에서 연속이므로 $f_n$은 $[0, 1]$ 위에서 리만 적분가능하다. $a \\in (0, 1)$에 대하여, 로피탈 법칙에 의해</p>\n        <div class=\"math-display\">$$\\lim_{x \\to \\infty} x^2a^x = \\lim_{x \\to \\infty} \\frac{x^2}{a^{-x}} = \\lim_{x \\to \\infty} \\frac{2x}{-a^{-x}\\ln a} = \\lim_{x \\to \\infty} \\frac{2}{a^{-x}(\\ln a)^2} = \\lim_{x \\to \\infty} a^x \\frac{2}{(\\ln a)^2} = 0$$</div>\n        <p>이고 자명하게</p>\n        <div class=\"math-display\">$$\\lim_{x \\to \\infty} x^2 \\cdot 0^x = 0.$$</div>\n        <p>특히, 모든 $a \\in [0, 1)$에 대하여</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} n^2a^n = 0.$$</div>\n        <p>따라서 모든 $x \\in (0, 1]$에 대하여</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} f_n(x) = x \\lim_{n \\to \\infty} n^2(1 - x^2)^n = 0$$</div>\n        <p>이고 자명하게</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} f_n(0) = \\lim_{n \\to \\infty} 0 = 0.$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$f(x) := \\lim_{n \\to \\infty} f_n(x) = 0 \\qquad (x \\in [0, 1])$$</div>\n        <p>이고</p>\n        <div class=\"math-display\">$$\\int_0^1 f(x)dx = \\int_0^1 0dx = 0.$$</div>\n        <p>한편, 각 $n$에 대하여 변수변환 $1 - x^2 \\to x$에 의해</p>\n        <div class=\"math-display\">$$\\int_0^1 f_n(x)dx = n^2\\int_0^1 x(1 - x^2)^ndx = n^2\\int_0^1 x^n\\frac{1}{2}dx = n^2\\frac{1}{2}\\frac{1}{n+1} = \\frac{n^2}{2n+2}.$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} \\int_0^1 f_n(x)dx = \\infty \\neq 0 = \\int_0^1 \\lim_{n \\to \\infty} f_n(x)dx.$$</div></div><div class=\"fc-sub\"><span class=\"fc-sub-tag\">EXAM 3.6</span><p>모든 $n \\in \\mathbb{N}$에 대하여 다음을 정의하자.</p>\n        <div class=\"math-display\">$$f_n(x) = nx(1 - x^2)^n. \\qquad (x \\in \\mathbb{R})$$</div>\n        <p>각 $n$에 대하여 $f$가 $[a, b]$ 위에서 연속이므로 $f_n$은 $[0, 1]$ 위에서 리만 적분가능하다. $a \\in [0, 1)$에 대하여, 로피탈 법칙에 의해</p>\n        <div class=\"math-display\">$$\\lim_{x \\to \\infty} xa^x = \\lim_{x \\to \\infty} \\frac{x}{a^{-x}} = \\lim_{x \\to \\infty} \\frac{2}{-a^{-x}\\ln a} = -\\lim_{x \\to \\infty} a^x \\frac{2}{\\ln a} = 0.$$</div>\n        <p>이고</p>\n        <div class=\"math-display\">$$\\lim_{x \\to \\infty} x \\cdot 0^x = 0.$$</div>\n        <p>특히, 모든 $a \\in [0, 1)$에 대하여</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} na^n = 0.$$</div>\n        <p>따라서 모든 $x \\in (0, 1]$에 대하여</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} f_n(x) = x \\lim_{n \\to \\infty} n(1 - x^2)^n = 0$$</div>\n        <p>이고 자명하게</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} f_n(0) = \\lim_{n \\to \\infty} 0 = 0.$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$f(x) := \\lim_{n \\to \\infty} f_n(x) = 0 \\qquad (x \\in [0, 1])$$</div>\n        <p>이고</p>\n        <div class=\"math-display\">$$\\int_0^1 f(x)dx = \\int_0^1 0dx = 0.$$</div>\n        <p>한편, 각 $n$에 대하여</p>\n        <div class=\"math-display\">$$\\int_0^1 f_n(x)dx = n\\int_0^1 x(1 - x^2)^ndx = n\\int_0^1 x^n\\frac{1}{2}dx = n\\frac{1}{2}\\frac{1}{n+1} = \\frac{n}{2n+2}.$$</div>\n        <p>따라서</p>\n        <div class=\"math-display\">$$\\lim_{n \\to \\infty} \\int_0^1 f_n(x)dx = \\frac{1}{2} \\neq 0 = \\int_0^1 \\lim_{n \\to \\infty} f_n(x)dx.$$</div></div>",
   "label": "풀이",
   "body": [
    {
     "t": "h",
     "text": "3.5: $f_n = n^2 x(1-x^2)^n$"
    },
    {
     "t": "s",
     "claim": "$0 \\le a \\lt 1$이면 $n^2 a^n \\to 0$",
     "why": "$x^2/a^{-x}$에 로피탈의 정리를 두 번 쓰면 분자가 상수가 되므로"
    },
    {
     "t": "s",
     "claim": "$x \\in (0,1]$: $f_n(x) = x\\cdot n^2(1-x^2)^n \\to 0$,  $x = 0$: $f_n(0) = 0 \\Rightarrow f \\equiv 0$",
     "why": "$a = 1-x^2 \\in [0,1)$이므로"
    },
    {
     "t": "s",
     "claim": "$\\int_0^1 f_n = n^2\\int_0^1 x(1-x^2)^n\\,dx = \\dfrac{n^2}{2(n+1)}$",
     "why": "$u = 1-x^2$으로 치환하면 $\\int_0^1 x(1-x^2)^n\\,dx = \\dfrac{1}{2(n+1)}$이므로"
    },
    {
     "t": "s",
     "claim": "$\\lim \\int f_n = \\infty \\ne 0 = \\int \\lim f_n$"
    },
    {
     "t": "h",
     "text": "3.6: $f_n = nx(1-x^2)^n$"
    },
    {
     "t": "s",
     "claim": "같은 방법으로 $f \\equiv 0$, $\\int_0^1 f_n = \\dfrac{n}{2n+2} \\to \\dfrac{1}{2} \\ne 0$",
     "why": "$0 \\le a \\lt 1$이면 $na^n \\to 0$이므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "3.6의 의미",
     "text": "적분열의 극한이 유한해도 극한의 적분과 다를 수 있다. 문제는 발산이 아니라 <b>질량이 $x = 0$ 쪽으로 몰리는 것</b>이다. 그래서 점별수렴보다 강한 수렴이 필요하다 $\\to$ 균등수렴."
    }
   ]
  },
  {
   "num": "3.8",
   "badge": "EX 3.8",
   "kind": "ex",
   "title": "균등수렴과 점별수렴의 비교",
   "unit": "07",
   "href": "ch07.html#c3-8",
   "statement": "<p>$E \\subset \\mathbb{R}$이고 $\\{f_n : n \\in \\mathbb{N}\\}$을 $E$ 위의 실숫값 함수열이라 하자.</p>\n        <ul style=\"list-style:none;\">\n          <li>(i) $f_n$이 $E$ 위에서 $f$로 균등수렴하면 $f_n$이 $E$ 위에서 $f$로 점별수렴함을 보여라.</li>\n          <li>(ii) $f_n$이 $E$ 위에서 $f$로 점별수렴하면 $f_n$이 $E$ 위에서 $f$로 균등수렴한다는 것을 반증하라.</li>\n        </ul>",
   "label": "증명",
   "body": [
    {
     "t": "h",
     "text": "(i)"
    },
    {
     "t": "s",
     "claim": "$x \\in E$, $\\varepsilon \\gt 0$을 고정하고 $\\sup_E |f_n-f| \\lt \\varepsilon\\ (n \\ge N)$인 $N$을 잡는다",
     "why": "균등수렴은 $n \\ge N$에서 $\\sup_E |f_n-f| \\lt \\varepsilon$인 $N$이 있다는 뜻이므로"
    },
    {
     "t": "s",
     "claim": "$|f_n(x)-f(x)| \\le \\sup_E |f_n-f| \\lt \\varepsilon$",
     "why": "한 점에서의 값은 sup 이하이므로"
    },
    {
     "t": "h",
     "text": "(ii) 반례: $f_n(x) = x^n$ on $[0,1]$"
    },
    {
     "t": "s",
     "claim": "$f(x) = 0\\ (0 \\le x \\lt 1)$, $f(1) = 1$",
     "why": "$0 \\le x \\lt 1$이면 $x^n \\to 0$이므로"
    },
    {
     "t": "s",
     "claim": "$\\varepsilon = 1/2$, 임의의 $N$에 대해 $x_N = (1/2)^{1/N} \\in (0,1)$",
     "note": "$|f_N(x_N)-f(x_N)| = x_N^N = 1/2$이라 $\\lt 1/2$가 성립하지 않는다."
    },
    {
     "t": "s",
     "claim": "균등수렴 아님",
     "why": "균등수렴이면 한 $N$ 이후 모든 $x$에서 오차가 $\\varepsilon$ 미만이어야 하는데 ④가 이를 깨므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "양화사",
     "text": "점별수렴은 “$\\forall x\\,\\forall\\varepsilon\\,\\exists N$”($N$이 $x$에 의존), 균등수렴은 “$\\forall\\varepsilon\\,\\exists N\\,\\forall x$”($N$이 공통). $x^n$에서는 $x \\to 1$일수록 필요한 $N$이 끝없이 커진다. 연속 vs 균등연속과 똑같은 구조다."
    }
   ]
  },
  {
   "num": "3.9",
   "badge": "THM 3.9",
   "kind": "thm",
   "title": "균등수렴에 대한 점별 판정법",
   "unit": "07",
   "href": "ch07.html#c3-9",
   "statement": "<p>$E \\subset \\mathbb{R}$이고 $f_n$을 $E$ 위의 실숫값 함수열이라 하자. 그러면 $f_n$이 $E$ 위에서 $f$로 균등수렴하는 것은, 임의의 $\\varepsilon > 0$에 대하여 모든 $n \\geq N$과 $x \\in E$에서 다음을 만족하는 양의 정수 $N$이 존재하는 것과 동치이다.</p>\n        <div class=\"math-display\">$$|f_n(x) - f(x)| \\lt \\varepsilon.$$</div>",
   "label": "증명",
   "body": [
    {
     "t": "s",
     "claim": "$(\\Rightarrow)$ $|f_n(x)-f(x)| \\le \\sup_E |f_n-f| \\lt \\varepsilon$",
     "why": "한 점에서의 값은 sup 이하이므로"
    },
    {
     "t": "s",
     "claim": "$(\\Leftarrow)$ $\\varepsilon/2$로 적용: 모든 $x$에서 $|f_n(x)-f(x)| \\lt \\varepsilon/2$"
    },
    {
     "t": "s",
     "claim": "$\\sup_E |f_n-f| \\le \\varepsilon/2 \\lt \\varepsilon$",
     "why": "sup은 상계 중 가장 작은 값이므로"
    }
   ],
   "boxes": [
    {
     "t": "b",
     "label": "왜 $\\varepsilon/2$?",
     "text": "모든 점에서 $\\lt \\varepsilon$이어도 sup은 $= \\varepsilon$일 수 있다. sup을 취하면 엄격한 부등호가 $\\le$로 약해지기 때문이다(2.26 ④와 같은 이유). 그래서 한 단계 작은 $\\varepsilon/2$로 여유를 둔다."
    }
   ]
  }
 ],
 "tools": [
  {
   "title": "기본 정의 (정의 2.1, 2.11, 2.12, 2.14)",
   "rows": [
    {
     "name": "분할",
     "content": "$P=\\{x_0,\\dots,x_n\\}$, $a=x_0\\le\\cdots\\le x_n=b$, $\\Delta\\alpha_i=\\alpha(x_i)-\\alpha(x_{i-1})\\ge 0$ ($\\alpha$ 단조증가)"
    },
    {
     "name": "상합·하합",
     "content": "$M_i=\\sup_{[x_{i-1},x_i]} f$, $m_i=\\inf_{[x_{i-1},x_i]} f$, $U(P,f,\\alpha)=\\sum M_i\\Delta\\alpha_i$, $L(P,f,\\alpha)=\\sum m_i\\Delta\\alpha_i$"
    },
    {
     "name": "상·하적분",
     "content": "$\\overline{\\int_a^b} f\\,d\\alpha=\\inf_P U(P,f,\\alpha)$, $\\underline{\\int_a^b} f\\,d\\alpha=\\sup_P L(P,f,\\alpha)$"
    },
    {
     "name": "적분가능",
     "content": "두 값이 모두 $\\mathbb{R}$에 있고 같다. $\\alpha(x)=x$이면 리만 적분(주의 2.13)"
    },
    {
     "name": "세분",
     "content": "$P^*\\supset P$. 공통 세분은 $P_1\\cup P_2$"
    }
   ]
  },
  {
   "title": "계속 인용되는 결과",
   "rows": [
    {
     "name": "2.15 / 2.16",
     "content": "세분하면 $L$은 커지고 $U$는 작아진다 ($\\Rightarrow U-L$은 줄어든다)"
    },
    {
     "name": "2.18",
     "content": "$L(P)\\le\\underline{\\int_a^b}\\le\\overline{\\int_a^b}\\le U(P)$, 그리고 <b>모든 하합 $\\le$ 모든 상합</b>"
    },
    {
     "name": "2.19 판정법",
     "content": "적분가능 $\\iff$ 모든 $\\varepsilon>0$에 대해 $U(P,f,\\alpha)-L(P,f,\\alpha)\\lt\\varepsilon$인 분할 $P$가 있다"
    },
    {
     "name": "2.20",
     "content": "(i) 세분해도 $U-L\\lt\\varepsilon$ 유지 (ii) $\\sum|f(s_i)-f(t_i)|\\Delta\\alpha_i\\lt\\varepsilon$ (iii) $\\left|\\sum f(t_i)\\Delta\\alpha_i-\\int f\\,d\\alpha\\right|\\lt\\varepsilon$"
    },
    {
     "name": "2.24 / 2.25",
     "content": "닫힌 구간(콤팩트 집합) 위의 연속함수는 균등연속"
    },
    {
     "name": "주의 1.49",
     "content": "$s=\\sup A\\iff s$는 상계이고, 모든 $\\varepsilon>0$에 대해 $s-\\varepsilon\\lt y$인 $y\\in A$가 있다 (inf도 대칭)"
    }
   ]
  },
  {
   "title": "증명 기법 7가지",
   "rows": [
    {
     "name": "A. 판정법으로 가기",
     "content": "적분가능성은 “$U-L\\lt\\varepsilon$인 분할 하나”를 찾아서 보인다",
     "where": "거의 전부"
    },
    {
     "name": "B. 공통 세분",
     "content": "분할 두 개를 각각 얻으면 $P_1\\cup P_2$를 쓴다. 둘 다 좋아진다",
     "where": "2.4, 2.18, 2.19, 2.37, 2.41"
    },
    {
     "name": "C. 좋은 구간 / 나쁜 구간",
     "content": "진동이 작은 구간($B_1$)과 나머지($B_2$)로 합을 쪼개 따로 누른다",
     "where": "2.32, 2.34, 2.35"
    },
    {
     "name": "D. $\\varepsilon$ 대신 $C\\varepsilon$",
     "content": "$U-L\\le C\\varepsilon$ ($C$는 $\\varepsilon$과 무관)이면 충분하다",
     "where": "2.32–2.35"
    },
    {
     "name": "E. sup/inf의 $\\varepsilon$-특징",
     "content": "상계 확인 + “$\\varepsilon$만큼 가까운 원소” 찾기",
     "where": "2.28, 2.36, 2.51, 2.52"
    },
    {
     "name": "F. 망원합",
     "content": "$\\sum\\Delta\\alpha_i=\\alpha(b)-\\alpha(a)$, $\\sum(F(x_i)-F(x_{i-1}))=F(b)-F(a)$",
     "where": "2.26, 2.27, 2.64"
    },
    {
     "name": "G. 한 점씩 추가",
     "content": "점 하나 추가한 경우를 보이고 반복한다",
     "where": "2.15, 2.17"
    }
   ],
   "head": [
    "기법",
    "내용",
    "쓰이는 곳"
   ]
  },
  {
   "title": "양화사 순서 — 집합론에 이어 여기서도",
   "rows": [
    {
     "name": "연속 vs 균등연속",
     "content": "$\\forall c\\ \\forall\\varepsilon\\ \\exists\\delta$ ($\\delta$가 점 $c$에 의존) &nbsp;&nbsp; vs &nbsp;&nbsp; $\\forall\\varepsilon\\ \\exists\\delta\\ \\forall x,y$ ($\\delta$가 공통)"
    },
    {
     "name": "점별 vs 균등수렴",
     "content": "$\\forall x\\ \\forall\\varepsilon\\ \\exists N$ ($N$이 점 $x$에 의존) &nbsp;&nbsp; vs &nbsp;&nbsp; $\\forall\\varepsilon\\ \\exists N\\ \\forall x$ ($N$이 공통)"
    }
   ],
   "note": "“점마다 하나씩”을 “모두에게 공통인 하나”로 바꾸는 것이 균등성이다.",
   "head": [
    "",
    "",
    ""
   ]
  },
  {
   "title": "정의 2.44 복습",
   "rows": [
    {
     "name": "$I(x)$",
     "content": "$I(x)=0\\ (x\\le 0)$, $I(x)=1\\ (x\\gt 0)$"
    },
    {
     "name": "$I(x-s)$",
     "content": "$s$ <b>오른쪽</b>에서 1이 되는 계단"
    },
    {
     "name": "$I(b-x)-I(a-x)$",
     "content": "$=I_{[a,b)}(x)$"
    }
   ]
  },
  {
   "title": "정의 3.1 복습 · 물음",
   "rows": [
    {
     "name": "정의 3.1 복습",
     "content": "각 $x\\in E$에서 $f_n(x)\\to f(x)$이면 $f_n$은 $f$로 <b>점별수렴</b>한다."
    },
    {
     "name": "물음 (NOTE)",
     "content": "점별극한은 연속성·미분가능성·적분을 보존하는가? 즉 $\\lim_x\\lim_n=\\lim_n\\lim_x$, $f'=\\lim f_n'$, $\\int\\lim f_n=\\lim\\int f_n$인가? <b>답: 모두 아니다.</b> 아래가 반례들이다."
    }
   ]
  },
  {
   "title": "반례 한눈에 보기",
   "rows": [
    {
     "name": "EXAM 3.2",
     "content": "$\\frac{1}{1+nx}\\ (x\\ne-\\frac{1}{n}),\\ 0\\ (x=-\\frac{1}{n})$<br>$\\to\\ 0\\ (x\\ne 0),\\ 1\\ (x=0)$",
     "where": "연속성, 미분가능성, 극한 교환"
    },
    {
     "name": "EXAM 3.3",
     "content": "$\\frac{\\sin nx}{\\sqrt{n}}$ on $\\mathbb{R}$<br>$\\to\\ 0$",
     "where": "$f_n'(0)=\\sqrt{n}\\to\\infty\\ne 0=f'(0)$"
    },
    {
     "name": "EX 3.4",
     "content": "$\\frac{x}{1+nx^2}$ on $(-1,1)$<br>$\\to\\ 0$",
     "where": "$f_n'(0)=1\\to 1\\ne 0=f'(0)$"
    },
    {
     "name": "EXAM 3.5",
     "content": "$n^2x(1-x^2)^n$ on $[0,1]$<br>$\\to\\ 0$",
     "where": "$\\int f_n=\\frac{n^2}{2n+2}\\to\\infty$"
    },
    {
     "name": "EXAM 3.6",
     "content": "$nx(1-x^2)^n$ on $[0,1]$<br>$\\to\\ 0$",
     "where": "$\\int f_n=\\frac{n}{2n+2}\\to\\frac{1}{2}\\ne 0$"
    }
   ],
   "head": [
    "번호",
    "$f_n$ → 점별극한 $f$",
    "깨지는 것"
   ]
  }
 ]
};
