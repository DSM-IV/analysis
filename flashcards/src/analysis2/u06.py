# 해석학2 증명 해설 PDF p.20–27 전사 — 단원 06 (2.45–2.65)
from fc import Card, S, H, P, B, Tools, Row

TOOLS = [
    Tools(r"정의 2.44 복습", rows=[
        Row(r"$I(x)$", r"$I(x)=0\ (x\le 0)$, $I(x)=1\ (x\gt 0)$"),
        Row(r"$I(x-s)$", r"$s$ <b>오른쪽</b>에서 1이 되는 계단"),
        Row(r"$I(b-x)-I(a-x)$", r"$=I_{[a,b)}(x)$"),
    ]),
]

CARDS = [
    Card("2.45", badge="THM 2.45", title=r"단일 단위계단에 대한 적분",
         unit="06", ids=["c2-45"],
         key=r"$\alpha$는 $s$에서 한 번 1만큼 뛰고 나머지에서는 평평하다. 그래서 상합·하합에서 <b>$s$가 든 구간 하나만 살아남고</b>, 그 구간을 작게 하면 $f$의 연속성으로 $M_k, m_k$가 둘 다 $f(s)$에 붙는다.",
         body=[
             S(r"등분할 $P_n$에서 $s \in [x_{k-1},x_k)$인 $k$가 하나 있다", why=r"$s \in (a,b)$이므로"),
             S(r"$\Delta\alpha_k = 1$, 나머지 $\Delta\alpha_i = 0$", why=r"$\Delta\alpha_i=I_{[x_{i-1},x_i)}(s)$이고 $s$는 한 구간에만 있으므로"),
             S(r"$U(P_n) = M_k$, $L(P_n) = m_k$", why=r"$\Delta\alpha_k$ 하나만 1이라 상합·하합에 $M_k$, $m_k$ 한 항만 남으므로"),
             S(r"$|x-s| \lt \delta \Rightarrow |f(x)-f(s)| \lt \varepsilon/3$", why=r"$f$가 $s$에서 연속이므로"),
             S(r"$(b-a)/n_0 \lt \delta$이면 $[x_{k_0-1},x_{k_0}] \subset (s-\delta, s+\delta)$"),
             S(r"$M_{k_0} - m_{k_0} \le 2\varepsilon/3 \lt \varepsilon \Rightarrow$ 적분가능", why=r"⑤의 구간에서 ④와 삼각부등식을 쓰고, 모든 $\varepsilon$에 대해 $U-L\lt\varepsilon$이면 적분가능이므로"),
             S(r"$f(s)-\varepsilon \lt L \le \int f\,d\alpha \le U \lt f(s)+\varepsilon \Rightarrow \int f\,d\alpha = f(s)$",
               why=r"$M_{k_0} \lt f(s)+\varepsilon$, $m_{k_0} \gt f(s)-\varepsilon$이고 $\varepsilon \gt 0$이 임의이므로"),
         ],
         boxes=[B("의미", r"적분자가 계단이면 적분은 <b>점프 위치에서의 함숫값 $\times$ 점프 크기</b>다. 리만-스틸체스 적분이 “가중합”까지 포함한다는 예다. 2.47에서 무한 합으로 확장된다.")]),

    Card("2.46", badge="EX 2.46", title=r"비교판정법에 의한 절대수렴",
         unit="06", ids=["c2-46"],
         body=[
             S(r"$S_k = \sum_{n\le k} |b_n|$은 단조증가", why=r"$S_{k+1}-S_k = |b_{k+1}| \ge 0$이므로"),
             S(r"$S_k \le T_k \le A = \sum a_n$", why=r"$|b_n| \le a_n$이고 $T_k$는 증가하며 $A$로 수렴하므로"),
             S(r"$S := \sup_k S_k$가 존재", why=r"위로 유계인 비어 있지 않은 실수 집합은 상한을 가지므로"),
             S(r"$S - \varepsilon \lt S_K \le S_k \le S\ (k \ge K) \Rightarrow S_k \to S$", why=r"sup보다 $\varepsilon$ 작은 값보다 큰 원소가 있고 $S_k$가 단조증가이므로"),
         ],
         boxes=[B("쓰이는 곳", r"2.47에서 $\alpha$가 잘 정의되는지, $\sum c_n f(s_n)$이 수렴하는지 확인할 때 쓰인다. ③–④는 단조수렴정리를 sup으로 직접 증명한 것이다.")]),

    Card("2.47", badge="THM 2.47", title=r"단위계단들의 급수에 대한 적분",
         unit="06", ids=["c2-47"],
         key=r"<b>앞부분 유한개 + 꼬리</b>로 쪼갠다. 유한 부분은 2.45와 선형성으로 정확히 계산하고, 꼬리는 $\sum_{n>N} c_n \lt \varepsilon$이라 작다.",
         body=[
             H(r"준비"),
             S(r"$\alpha$는 잘 정의되고 단조증가, $\sum c_n f(s_n)$은 절대수렴",
               why=r"$0\le c_nI\le c_n$, $|c_nf(s_n)|\le Mc_n$에 비교판정법을 쓰면",
               note=r"$M = \sup|f| \lt \infty$는 연속함수가 콤팩트 집합에서 유계라서다."),
             S(r"$f$는 $\alpha$에 관하여 적분가능", why=r"연속함수는 단조증가 적분자에 관하여 적분가능하므로"),
             S(r"$\sum_{n>N} c_n \lt \varepsilon$인 $N$", why=r"$\sum c_n$이 수렴하면 꼬리 $\sum_{n>N} c_n$이 0으로 가므로"),
             H(r"쪼개기"),
             S(r"$\alpha = \alpha_1 + \alpha_2,\quad \alpha_1 = \sum_{n\le N},\quad \alpha_2 = \sum_{n>N}$", why=r"$\alpha_1$, $\alpha_2$가 단조증가이고 연속함수는 단조증가 적분자에 관하여 적분가능하므로"),
             S(r"$\left|\int f\,d\alpha_2\right| \le M(\alpha_2(b)-\alpha_2(a)) \lt M\varepsilon$", why=r"적분의 절댓값은 $\sup|f|\times$(적분자 증가량) 이하이고, $\alpha_2$의 증가량은 ③의 꼬리이므로"),
             S(r"$\int f\,d\alpha_1 = \sum_{n\le N} c_n f(s_n)$", why=r"적분자의 합과 상수배에 대해 적분이 선형이고, 단일 단위계단에 대한 적분은 $f(s_n)$이므로"),
             S(r"$\left|\int f\,d\alpha - \sum c_n f(s_n)\right| = \left|\int f\,d\alpha_2 - \sum_{n>N} c_n f(s_n)\right| \le 2M\varepsilon$", why=r"적분자에 대해 적분이 더해지므로 ⑥을 빼고, ⑤와 삼각부등식을 쓰면"),
             S(r"$\varepsilon$ 임의 $\Rightarrow$ 등식"),
         ]),

    Card("2.48", badge="LEM 2.48", title=r"세분에 대한 하한으로서의 상적분",
         unit="06", ids=["c2-48"],
         key=r"상적분을 계산할 때 <b>어떤 분할 $P$에서 시작해 그 세분만 봐도 된다</b>. 어떤 분할이든 $P$와 합치면 상합이 더 작아지기 때문이다.",
         body=[
             S(r"$\overline{\int_a^b} \le \inf_{P^*\supset P} U(P^*)$", why=r"부분집합 위의 inf는 전체 위의 inf 이상이므로"),
             S(r"임의의 $P_1$: $\inf_{P^*\supset P} U(P^*) \le U(P_1 \cup P) \le U(P_1)$", why=r"$P_1 \cup P \supset P$이고, 세분하면 상합이 작아지므로"),
             S(r"$P_1$에 대해 inf $\Rightarrow \inf_{P^*\supset P} U(P^*) \le \overline{\int_a^b}$", why=r"inf는 하계 중 가장 큰 값이므로"),
         ]),

    Card("2.49", badge="LEM 2.49", title=r"미분가능한 적분자에 대한 상·하적분",
         unit="06", ids=["c2-49"], label=r"(i) 증명",
         key=r"평균값 정리로 $\Delta\alpha_i = \alpha'(t_i)\Delta x_i$. 그러면 $f(s_i)\Delta\alpha_i$와 $f(s_i)\alpha'(s_i)\Delta x_i$의 차이는 $\alpha'(t_i)$와 $\alpha'(s_i)$의 차이뿐이고, $\alpha'$이 적분가능해서 그 합이 작다(2.20(ii)). 여기서 $f$는 적분가능하지 않아도 된다.",
         body=[
             S(r"$U(P,\alpha') - L(P,\alpha') \lt \varepsilon$인 $P$", why=r"$\alpha'$이 리만적분가능이면 $U-L \lt \varepsilon$인 분할이 있으므로"),
             S(r"$\Delta\alpha_i = \alpha'(t_i)\Delta x_i$, $t_i \in [x_{i-1},x_i]$", why=r"평균값 정리에 의해"),
             S(r"모든 $s_i$에 대해 $\sum|\alpha'(s_i)-\alpha'(t_i)|\Delta x_i \lt \varepsilon$", why=r"같은 구간의 두 함숫값의 차는 $M_i-m_i$ 이하라 합이 ①의 $U-L$ 이하이므로"),
             S(r"$\left|\sum f(s_i)\Delta\alpha_i - \sum f(s_i)\alpha'(s_i)\Delta x_i\right| \lt M\varepsilon$", why=r"$|f(s_i)| \le M$이고 $\sum|\alpha'(t_i)-\alpha'(s_i)|\Delta x_i \lt \varepsilon$이므로"),
             S(r"$\sum f(s_i)\Delta\alpha_i \le U(P,f\alpha') + M\varepsilon$ (모든 선택 $s_i$)", why=r"$\sum f(s_i)\alpha'(s_i)\Delta x_i \le U(P,f\alpha')$이고 ④에서 두 합의 차가 $\lt M\varepsilon$이므로"),
             S(r"$U(P,f,\alpha) \le U(P,f\alpha') + M\varepsilon$ 그리고 $U(P,f\alpha') \le U(P,f,\alpha) + M\varepsilon$", why=r"구간마다 $f$ 또는 $f\alpha'$의 sup에 가까운 점을 골라 ⑤, ④에 넣으면"),
             S(r"$P$의 모든 세분 $P^*$에서도 ⑥이 성립", why=r"$P$에서 $U-L \lt \varepsilon$이면 그 세분에서도 $U-L \lt \varepsilon$이므로"),
             S(r"세분에 대해 inf $\Rightarrow \overline{\int_a^b} f\,d\alpha \le \overline{\int_a^b} f\alpha' + M\varepsilon$, 반대도 같다", why=r"상적분은 $P$의 세분들에 대한 상합의 inf와 같으므로"),
             S(r"$\varepsilon$ 임의 $\Rightarrow$ (i)"),
         ],
         boxes=[B("2.48이 필요한 이유", r"⑥은 $P$와 그 세분에서만 성립한다. 상적분은 모든 분할에 대한 inf인데, 2.48 덕분에 “$P$의 세분들에 대한 inf”로 바꿔 계산할 수 있다.")]),

    Card("2.50", badge="EX 2.50", title=r"보조정리 2.49 (ii)의 증명",
         unit="06", ids=["c2-50"], label="증명",
         body=[
             H(r"2.49(i)에서 바뀌는 부분"),
             S(r"하적분판 2.48: $\underline{\int_a^b} = \sup\{L(P^*) : P^* \supset P\}$", why=r"세분하면 하합이 커져서 $P$의 세분들만 봐도 sup이 같으므로",
               note=r"$\sup_{P^*\supset P} L(P^*) \le \underline{\int_a^b}$는 자명하고, 임의의 $P_1$에 대해 $L(P_1) \le L(P_1\cup P) \le \sup_{P^*\supset P} L(P^*)$."),
             S(r"$\sum f(s_i)\Delta\alpha_i \ge \sum f(s_i)\alpha'(s_i)\Delta x_i - M\varepsilon \ge L(P,f\alpha') - M\varepsilon$", why=r"두 합의 차가 $M\varepsilon$ 미만이고 리만합은 하합 이상이므로"),
             S(r"$s_i$에 대해 inf $\Rightarrow L(P,f,\alpha) \ge L(P,f\alpha') - M\varepsilon$, 대칭으로 $L(P,f\alpha') \ge L(P,f,\alpha) - M\varepsilon$",
               why=r"$\Delta\alpha_i \ge 0$이라 각 항을 따로 inf로 낮출 수 있으므로"),
             S(r"세분에 대해 sup, $\varepsilon \to 0$", why=r"①에서 하적분이 세분들의 하합의 sup과 같으므로"),
         ]),

    Card("2.51", badge="EX 2.51", title=r"(2.53)에서 (2.54)로",
         unit="06", ids=["c2-51"],
         key=r"기법 E. 각 구간에서 $f$의 sup에 충분히 가까운 점을 <b>따로따로</b> 고르면 $\sum f(s_i^*)\Delta\alpha_i$가 $U(P,f,\alpha)$에 얼마든지 가까워진다. 구간마다 선택이 독립이라 가능하다.",
         body=[
             S(r"$\varepsilon' \gt 0$을 잡는다. $\Delta\alpha_i \gt 0$인 구간에서 $f(s_i^*) \gt M_i - \dfrac{\varepsilon'}{n\Delta\alpha_i}$인 $s_i^*$", why=r"$M_i$보다 작은 수보다 큰 $f$의 값이 구간 안에 있으므로",
               note=r"그러면 $f(s_i^*)\Delta\alpha_i \gt M_i\Delta\alpha_i - \varepsilon'/n$. $\Delta\alpha_i = 0$이면 아무 점이나 골라도 이 부등식이 성립한다."),
             S(r"더하면 $\sum f(s_i^*)\Delta\alpha_i \gt U(P,f,\alpha) - \varepsilon'$"),
             S(r"(2.53)과 합치면 $U(P,f,\alpha) \lt U(P,f\alpha') + M\varepsilon + \varepsilon'$"),
             S(r"$\varepsilon' \to 0 \Rightarrow$ (2.54)", why=r"$\varepsilon' \gt 0$이 임의이므로"),
         ],
         boxes=[B(r"왜 $\frac{\varepsilon'}{n\Delta\alpha_i}$?", r"곱하면 $\varepsilon'/n$이 되고, $n$개를 더하면 정확히 $\varepsilon'$이 된다. 오차를 구간 수로 나눠 배분하는 표준 기법이다.")]),

    Card("2.52", badge="EX 2.52", title=r"(2.52)를 이용한 (2.55)의 증명",
         unit="06", ids=["c2-52"], label="증명",
         body=[
             S(r"$\sum f(s_i)\alpha'(s_i)\Delta x_i \le \sum f(s_i)\Delta\alpha_i + M\varepsilon$", why=r"두 합의 차의 절댓값이 $M\varepsilon$ 미만이므로"),
             S(r"$\sum f(s_i)\Delta\alpha_i \le \sum M_i\Delta\alpha_i = U(P,f,\alpha)$", why=r"$f(s_i) \le M_i$이고 $\Delta\alpha_i \ge 0$이므로"),
             S(r"모든 선택에 대해 $\sum f(s_i)\alpha'(s_i)\Delta x_i \le U(P,f,\alpha) + M\varepsilon$"),
             S(r"EX 2.51과 같은 방법으로 $f\alpha'$의 sup에 가까운 점을 고르면 (2.55)", why=r"$f\alpha'$의 sup에 충분히 가까운 점을 구간마다 따로 고를 수 있으므로"),
         ]),

    Card("2.53·2.55", badge="THM / EX 2.53 · 2.55", title=r"미분가능한 적분자에 대한 적분가능성 판정",
         unit="06", ids=["c2-53", "c2-55"], label=r"증명 (EX 2.55)",
         body=[
             S(r"$\overline{\int} f\,d\alpha = \overline{\int} f\alpha'$, $\underline{\int} f\,d\alpha = \underline{\int} f\alpha'$", why=r"미분가능한 적분자에 대해 $f\,d\alpha$의 상·하적분은 $f\alpha'$의 상·하적분과 같으므로"),
             S(r"$f\alpha'$은 유계, 네 값 모두 $\mathbb{R}$에 존재", why=r"$\alpha'$이 리만 적분가능하면 유계이고, 유계함수의 상·하적분은 실수이므로"),
             S(r"$f$가 $\alpha$에 관하여 적분가능 $\iff \overline{\int} f\,d\alpha = \underline{\int} f\,d\alpha \iff \overline{\int} f\alpha' = \underline{\int} f\alpha' \iff f\alpha'$ 리만 적분가능",
               why=r"두 적분가능성 모두 상·하적분이 같다는 뜻이고 ①이 성립하므로"),
         ]),

    Card("2.54·2.56", badge="COR / EX 2.54 · 2.56", title=r"적분자의 도함수를 통한 계산",
         unit="06", ids=["c2-54", "c2-56"], label=r"증명 (EX 2.56)",
         body=[
             S(r"양쪽 모두 적분가능", why=r"$f$가 $\alpha$에 관하여 적분가능한 것은 $f\alpha'$이 리만 적분가능한 것과 같으므로"),
             S(r"$\int f\,d\alpha = \overline{\int} f\,d\alpha = \overline{\int} f\alpha'\,dx = \int f\alpha'\,dx$", why=r"적분가능하면 적분값은 상적분이고 $f\,d\alpha$와 $f\alpha'$의 상적분이 같으므로"),
         ],
         boxes=[B("계산 예", r"$\int_0^1 x\,d(x^2) = \int_0^1 x\cdot 2x\,dx = \frac{2}{3}$. “$d\alpha = \alpha'(x)dx$로 바꿔 써도 된다”는 것의 정당화가 이 따름정리다.")]),

    Card("2.57", badge="THM 2.57", title=r"순증가 연속 치환에 대한 불변성",
         unit="06", ids=["c2-57"],
         key=r"$\varphi$가 분할을 <b>일대일로 옮기고</b>, 대응하는 구간에서 $\Delta\alpha$와 sup·inf가 그대로 보존된다. 그러면 모든 상합·하합이 짝지어 같아진다.",
         body=[
             S(r"$\varphi$는 전단사, 역함수 $\varphi^{-1}$ 존재", why=r"순증가라 단사이고, $[A,B]$를 $[a,b]$ 위로 보내 전사이므로"),
             S(r"$[a,b]$의 분할 $P \leftrightarrow [A,B]$의 분할 $Q$, $y_i = \varphi^{-1}(x_i)$", why=r"$\varphi$가 순증가 전단사라 분할점을 순서대로 옮기므로"),
             S(r"$\Delta\alpha_i = \alpha(\varphi(y_i)) - \alpha(\varphi(y_{i-1})) = \Delta\beta_i$", why=r"$\beta = \alpha \circ \varphi$이므로"),
             S(r"$M_i^f = M_i^g$, $m_i^f = m_i^g$", why=r"$\varphi$가 $[y_{i-1},y_i]$를 $[x_{i-1},x_i]$ 위로 보내므로",
               note=r"두 구간에서 함숫값들의 집합 $\{g(y)\}$와 $\{f(x)\}$가 같다."),
             S(r"$U(P,f,\alpha) = U(Q,g,\beta)$, $L(P,f,\alpha) = L(Q,g,\beta)$"),
             S(r"$U-L \lt \varepsilon$이 그대로 옮겨짐 $\Rightarrow$ $g$ 적분가능, inf도 같음 $\Rightarrow$ 값이 같다", why=r"대응이 전단사라 분할이 짝지어지고, $U-L \lt \varepsilon$인 분할이 있으면 적분가능이므로"),
         ]),

    Card("2.58", badge="COR 2.58", title=r"변수변환",
         unit="06", ids=["c2-58"],
         body=[
             S(r"$\alpha(x) = x$로 두면 $\beta = \varphi$, $g = f\circ\varphi$", why=r"$\varphi$가 미분가능하면 연속이라 순증가 연속 치환의 가정을 충족하므로"),
             S(r"$\int_A^B g\,d\varphi = \int_a^b f\,dx$", why=r"순증가 연속 치환에 대해 적분값이 보존되므로"),
             S(r"$\int_A^B g\,d\varphi = \int_A^B g\varphi'\,dy$", why=r"도함수가 적분가능한 증가 미분가능 적분자는 $d\varphi$를 $\varphi'\,dy$로 바꿀 수 있으므로"),
         ],
         boxes=[B("오타", r"교재 증명의 “$(y \in [a,b])$”는 $(y \in [A,B])$가 맞다."),
                B("구조", r"고등학교 치환적분을 “치환 불변성(2.57) + $d\varphi = \varphi'dy$(2.54)” 두 단계로 쪼갠 것이다.")]),

    Card("2.59", badge="THM 2.59", title=r"부정적분의 연속성",
         unit="06", ids=["c2-59"],
         body=[
             S(r"$|f| \le M\ (M \gt 0)$", why=r"리만 적분가능한 함수는 유계이므로"),
             S(r"$|F(y)-F(x)| = \left|\int_x^y f\right| \le M(y-x)$", why=r"적분은 구간에 대해 더해지고, $|f|\le M$이면 $|\int f|\le M\times$(길이)이므로"),
             S(r"$\delta = \varepsilon/M$이면 $|x-y| \lt \delta \Rightarrow |F(x)-F(y)| \lt \varepsilon$",
               note=r"$\delta$가 점에 의존하지 않으므로 균등연속이고, 따라서 연속이다."),
         ],
         boxes=[B("포인트", r"실은 <b>립시츠 연속</b>이다. $f$가 불연속이어도 $F$는 연속이다. “적분은 함수를 매끄럽게 만든다.”")]),

    Card("2.60", badge="EX 2.60", title=r"리만-스틸체스 적분가능 함수의 유계성",
         unit="06", ids=["c2-60"], label="반례",
         answer=r"아니다 (역주의 관례 아래)",
         key=r"EX 2.10의 논증(“sup이 $\infty$인 구간 때문에 상합이 발산”)은 그 구간의 $\Delta\alpha_i \gt 0$일 때만 통한다. <b>$\alpha$가 평평하면</b> $f$가 아무리 커도 기여가 0이다.",
         body=[
             S(r"$[0,1]$, $\alpha \equiv 0$ (단조증가), $f(x) = 1/x\ (x \gt 0)$, $f(0) = 0$"),
             S(r"$f$는 유계가 아니다", why=r"$f(1/k) = k \to \infty$이므로"),
             S(r"모든 $\Delta\alpha_i = 0 \Rightarrow U(P) = L(P) = 0$", why=r"$\infty\cdot 0 := 0$으로 약속했으므로"),
             S(r"상적분 = 하적분 $= 0 \Rightarrow$ 적분가능, $\int f\,d\alpha = 0$", why=r"상적분과 하적분이 같으면 적분가능이므로"),
         ],
         boxes=[B("해석 주의", r"정의 2.11은 “$f$ 유계”를 전제로 상합을 정의하므로, 엄격히 읽으면 주장은 자명하게 참이다. 시험에서는 <b>어떤 해석인지 먼저 밝히고</b> 쓰는 게 안전하다.")]),

    Card("2.61", badge="THM 2.61", title=r"연속점에서의 부정적분의 미분가능성",
         unit="06", ids=["c2-61"], label=r"증명 (오른쪽)",
         key=r"차분몫은 $[x_0,y]$에서 $f$의 <b>평균</b>이다. 평균과 $f(x_0)$의 차는 $f(t)-f(x_0)$의 평균이고, 연속성으로 그 차가 작다.",
         body=[
             S(r"$|t-x_0| \lt \delta \Rightarrow |f(t)-f(x_0)| \lt \varepsilon/2$", why=r"$f$가 $x_0$에서 연속이므로"),
             S(r"$f(x_0) = \dfrac{1}{y-x_0}\int_{x_0}^y f(x_0)\,dt$", why=r"상수 $c$에 대해 $\int_{x_0}^y c\,dt = c(y-x_0)$이므로"),
             S(r"$\dfrac{F(y)-F(x_0)}{y-x_0} - f(x_0) = \dfrac{1}{y-x_0}\int_{x_0}^y \big(f(t)-f(x_0)\big)\,dt$", why=r"적분은 구간에 대해 더해지고 선형이므로"),
             S(r"$|\cdot| \le \dfrac{1}{y-x_0}\cdot\dfrac{\varepsilon}{2}(y-x_0) = \dfrac{\varepsilon}{2} \lt \varepsilon$", why=r"$[x_0,y]$에서 ①이 성립하고, $|g|\le M$이면 $|\int g|\le M\times$(길이)이므로"),
             H(r"왼쪽 — EX 2.62"),
             S(r"$x \lt x_0$: $\dfrac{F(x)-F(x_0)}{x-x_0} = \dfrac{F(x_0)-F(x)}{x_0-x} = \dfrac{1}{x_0-x}\int_x^{x_0} f$", why=r"적분은 구간에 대해 더해지므로"),
             S(r"같은 방법으로 $\left|\cdot - f(x_0)\right| \le \varepsilon/2 \lt \varepsilon \Rightarrow F'(x_0) = f(x_0)$", why=r"$[x,x_0]$에서도 ①이 성립하고, $|g|\le M$이면 $|\int g|\le M\times$(길이)이므로"),
         ]),

    Card("2.62", badge="EX 2.62", title=r"(2.58)의 증명",
         unit="06", ids=["c2-62"], label="요점",
         body=[
             S(r"$t \in [x,x_0]$이면 $t \in (x_0-\delta, x_0+\delta) \Rightarrow |f(t)-f(x_0)| \lt \varepsilon/2$", why=r"$x$가 $x_0$에서 $\delta$ 안에 있으면 $|f(x)-f(x_0)| \lt \varepsilon/2$이도록 $\delta$를 잡았으므로"),
             S(r"2.37(iv)를 구간 $[x,x_0]$, 적분자 $t$, $M = \varepsilon/2$로 적용",
               note=r"$\left|\int_x^{x_0}(f(t)-f(x_0))dt\right| \le \frac{\varepsilon}{2}(x_0-x)$. $x_0-x$로 나누면 끝."),
         ]),

    Card("2.63", badge="EX 2.63", title=r"연속함수의 원시함수의 존재성",
         unit="06", ids=["c2-63"], label="증명",
         answer=r"존재한다.",
         body=[
             S(r"$F(x) := \int_a^x f(t)\,dt$는 잘 정의된다", why=r"연속함수는 적분가능하고 $\alpha(t) = t$이면 리만-스틸체스 적분은 리만 적분이므로",
               note=r"$f$는 각 $[a,x]$에서 연속이므로 리만 적분가능하다."),
             S(r"모든 $x_0$에서 $F'(x_0) = f(x_0)$", why=r"$f$가 $x_0$에서 연속이면 $F'(x_0) = f(x_0)$이므로",
               note=r"$f$가 모든 점에서 연속이므로. 끝점에서는 한쪽 미분계수다(2.61 증명이 이미 한쪽 구간에서 논증한다)."),
         ]),

    Card("2.64", badge="THM 2.64", title=r"미적분학의 기본정리",
         unit="06", ids=["c2-64"],
         key=r"평균값 정리로 $F(b)-F(a)$를 <b>특별한 리만합</b>으로 쓴다. 리만합은 어느 점을 고르든 적분에 $\varepsilon$만큼 가깝다(2.20(iii)).",
         body=[
             S(r"$U(P,f)-L(P,f) \lt \varepsilon$인 $P$", why=r"$f$가 적분가능이면 $U-L \lt \varepsilon$인 분할이 있으므로"),
             S(r"$F(x_i)-F(x_{i-1}) = f(\tilde t_i)\Delta x_i$, $\tilde t_i \in [x_{i-1},x_i]$", why=r"$F' = f$이고 평균값 정리에 의해"),
             S(r"$\sum f(\tilde t_i)\Delta x_i = F(b)-F(a)$", why=r"차들의 합은 처음과 끝의 차로 줄어들므로"),
             S(r"$\left|\sum f(t_i)\Delta x_i - \int_a^b f\right| \lt \varepsilon$ (모든 $t_i$)", why=r"$U-L \lt \varepsilon$인 분할에서는 어느 점을 골라도 리만합이 적분에 $\varepsilon$ 이내이므로"),
             S(r"$t_i = \tilde t_i$로 두면 $\left|F(b)-F(a)-\int_a^b f\right| \lt \varepsilon \Rightarrow$ 등식", why=r"$\varepsilon \gt 0$이 임의이므로"),
         ],
         boxes=[B("2.63과의 차이", r"2.63은 “$f$ 연속 $\Rightarrow$ 원시함수 존재”이고, 2.64는 “원시함수가 있고 $f$가 적분가능 $\Rightarrow$ 계산 공식”이다. 2.64에는 $f$ 연속 가정이 없는 대신 <b>$f$의 적분가능성을 따로 가정</b>한다.")]),

    Card("2.65", badge="THM 2.65", title=r"부분적분",
         unit="06", ids=["c2-65"],
         body=[
             S(r"$H = FG,\quad H' = F'G + FG'$", why=r"곱의 미분법에 의해"),
             S(r"$F$, $G$는 리만 적분가능", why=r"미분가능하면 연속이고, 연속함수는 적분가능하므로"),
             S(r"$F'G$, $FG'$, $H'$은 리만 적분가능", why=r"적분가능한 함수끼리의 곱과 합은 적분가능이므로"),
             S(r"$\int_a^b (F'G + FG')\,dx = H(b)-H(a)$", why=r"미적분학의 기본정리에 의해"),
             S(r"선형성으로 정리", why=r"적분의 합과 상수배에 대한 선형성에 의해"),
         ],
         boxes=[B("가정 체크", r"FTC를 쓰려면 $H'$이 <b>적분가능</b>해야 한다. 그걸 보장하려고 $F', G'$의 적분가능성을 가정하고 2.42를 쓴다.")]),
]
