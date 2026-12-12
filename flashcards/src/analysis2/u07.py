# 해석학2 증명 해설 PDF p.28–30 전사 — 단원 07 (3.2–3.9)
from fc import Card, S, H, P, B, Tools, Row

TOOLS = [
    Tools(r"정의 3.1 복습 · 물음", rows=[
        Row(r"정의 3.1 복습", r"각 $x\in E$에서 $f_n(x)\to f(x)$이면 $f_n$은 $f$로 <b>점별수렴</b>한다."),
        Row(r"물음 (NOTE)", r"점별극한은 연속성·미분가능성·적분을 보존하는가? 즉 $\lim_x\lim_n=\lim_n\lim_x$, $f'=\lim f_n'$, $\int\lim f_n=\lim\int f_n$인가? <b>답: 모두 아니다.</b> 아래가 반례들이다."),
    ]),
    Tools(r"반례 한눈에 보기", head=["번호", r"$f_n$ → 점별극한 $f$", "깨지는 것"], rows=[
        Row(r"EXAM 3.2", r"$\frac{1}{1+nx}\ (x\ne-\frac{1}{n}),\ 0\ (x=-\frac{1}{n})$<br>$\to\ 0\ (x\ne 0),\ 1\ (x=0)$",
            r"연속성, 미분가능성, 극한 교환"),
        Row(r"EXAM 3.3", r"$\frac{\sin nx}{\sqrt{n}}$ on $\mathbb{R}$<br>$\to\ 0$",
            r"$f_n'(0)=\sqrt{n}\to\infty\ne 0=f'(0)$"),
        Row(r"EX 3.4", r"$\frac{x}{1+nx^2}$ on $(-1,1)$<br>$\to\ 0$",
            r"$f_n'(0)=1\to 1\ne 0=f'(0)$"),
        Row(r"EXAM 3.5", r"$n^2x(1-x^2)^n$ on $[0,1]$<br>$\to\ 0$",
            r"$\int f_n=\frac{n^2}{2n+2}\to\infty$"),
        Row(r"EXAM 3.6", r"$nx(1-x^2)^n$ on $[0,1]$<br>$\to\ 0$",
            r"$\int f_n=\frac{n}{2n+2}\to\frac{1}{2}\ne 0$"),
    ]),
]

CARDS = [
    Card("3.2", badge="EXAM 3.2", title=r"연속성을 잃는 점별극한",
         unit="07", ids=["c3-2"], label="풀이",
         body=[
             S(r"$x \ne 0$이면 $f_n(x) \to 0$, $x = 0$이면 $f_n(0) = 1$", why=r"$x \ne 0$이면 $|1+nx| \to \infty$이므로"),
             S(r"$\lim_{x\to 0} f(x) = 0 \ne 1 = f(0) \Rightarrow f$는 0에서 불연속"),
             S(r"각 $f_n$은 0에서 연속 $\Rightarrow \lim_n \lim_{x\to 0} f_n(x) = 1 \ne 0 = \lim_{x\to 0} \lim_n f_n(x)$", why=r"$0$ 가까이에서는 $1+nx \ne 0$이라 $f_n(x) = 1/(1+nx)$이고 이는 연속이므로"),
             S(r"$f$는 0에서 미분불가능, 각 $f_n$은 미분가능", why=r"미분가능하면 연속이므로"),
         ]),

    Card("3.3", badge="EXAM 3.3", title=r"극한의 도함수로 수렴하지 않는 도함수열",
         unit="07", ids=["c3-3"], label="풀이",
         body=[
             S(r"$|f_n(x)| \le 1/\sqrt n \to 0 \Rightarrow f \equiv 0,\ f' \equiv 0$", why=r"$|\sin| \le 1$이므로"),
             S(r"$f_n'(x) = \sqrt n \cos(nx) \Rightarrow f_n'(0) = \sqrt n \to \infty$"),
             S(r"$f'(0) = 0$인데 $\lim f_n'(0)$은 존재하지도 않는다"),
         ]),

    Card("3.4", badge="EX 3.4", title=r"도함수와 극한의 교환에 대한 증명 또는 반증",
         unit="07", ids=["c3-4"], label=r"반례",
         answer=r"거짓.",
         body=[
             H(r"$f_n(x) = \dfrac{x}{1+nx^2}$ on $(-1,1)$"),
             S(r"$f_n \to 0$ (모든 $x$) $\Rightarrow f \equiv 0$, $f'(0) = 0$", why=r"$x \ne 0$이면 분모가 $\infty$로 가므로"),
             S(r"$f_n'(x) = \dfrac{1-nx^2}{(1+nx^2)^2}$", why=r"몫의 미분법에 의해"),
             S(r"$x = 0$: $f_n'(0) = 1 \to 1$;  $x \ne 0$: $m = nx^2 \to \infty$라 $\dfrac{1-m}{(1+m)^2} \to 0$",
               note=r"모든 점에서 $\lim f_n'$이 존재하므로 가정이 모두 충족된다."),
             S(r"$f'(0) = 0 \ne 1 = \lim f_n'(0)$"),
         ],
         boxes=[B("왜 3.3은 반례가 안 되나", r"3.3에서는 $\lim f_n'(0) = \infty$라서 “$\lim f_n'(x)$가 존재한다”는 가정부터 만족하지 않는다. 가정을 다 만족하는 새 반례가 필요했다.")]),

    Card("3.5·3.6", badge="EXAM 3.5 · 3.6", title=r"극한과 적분을 바꿀 수 없는 예",
         unit="07", ids=["c3-5", "c3-6"], label="풀이",
         body=[
             H(r"3.5: $f_n = n^2 x(1-x^2)^n$"),
             S(r"$0 \le a \lt 1$이면 $n^2 a^n \to 0$", why=r"$x^2/a^{-x}$에 로피탈의 정리를 두 번 쓰면 분자가 상수가 되므로"),
             S(r"$x \in (0,1]$: $f_n(x) = x\cdot n^2(1-x^2)^n \to 0$,  $x = 0$: $f_n(0) = 0 \Rightarrow f \equiv 0$", why=r"$a = 1-x^2 \in [0,1)$이므로"),
             S(r"$\int_0^1 f_n = n^2\int_0^1 x(1-x^2)^n\,dx = \dfrac{n^2}{2(n+1)}$", why=r"$u = 1-x^2$으로 치환하면 $\int_0^1 x(1-x^2)^n\,dx = \dfrac{1}{2(n+1)}$이므로"),
             S(r"$\lim \int f_n = \infty \ne 0 = \int \lim f_n$"),
             H(r"3.6: $f_n = nx(1-x^2)^n$"),
             S(r"같은 방법으로 $f \equiv 0$, $\int_0^1 f_n = \dfrac{n}{2n+2} \to \dfrac{1}{2} \ne 0$", why=r"$0 \le a \lt 1$이면 $na^n \to 0$이므로"),
         ],
         boxes=[B("3.6의 의미", r"적분열의 극한이 유한해도 극한의 적분과 다를 수 있다. 문제는 발산이 아니라 <b>질량이 $x = 0$ 쪽으로 몰리는 것</b>이다. 그래서 점별수렴보다 강한 수렴이 필요하다 $\to$ 균등수렴.")]),

    Card("3.8", badge="EX 3.8", title=r"균등수렴과 점별수렴의 비교",
         unit="07", ids=["c3-8"], label="증명",
         body=[
             H(r"(i)"),
             S(r"$x \in E$, $\varepsilon \gt 0$을 고정하고 $\sup_E |f_n-f| \lt \varepsilon\ (n \ge N)$인 $N$을 잡는다", why=r"균등수렴은 $n \ge N$에서 $\sup_E |f_n-f| \lt \varepsilon$인 $N$이 있다는 뜻이므로"),
             S(r"$|f_n(x)-f(x)| \le \sup_E |f_n-f| \lt \varepsilon$", why=r"한 점에서의 값은 sup 이하이므로"),
             H(r"(ii) 반례: $f_n(x) = x^n$ on $[0,1]$"),
             S(r"$f(x) = 0\ (0 \le x \lt 1)$, $f(1) = 1$", why=r"$0 \le x \lt 1$이면 $x^n \to 0$이므로"),
             S(r"$\varepsilon = 1/2$, 임의의 $N$에 대해 $x_N = (1/2)^{1/N} \in (0,1)$",
               note=r"$|f_N(x_N)-f(x_N)| = x_N^N = 1/2$이라 $\lt 1/2$가 성립하지 않는다."),
             S(r"균등수렴 아님", why=r"균등수렴이면 한 $N$ 이후 모든 $x$에서 오차가 $\varepsilon$ 미만이어야 하는데 ④가 이를 깨므로"),
         ],
         boxes=[B("양화사", r"점별수렴은 “$\forall x\,\forall\varepsilon\,\exists N$”($N$이 $x$에 의존), 균등수렴은 “$\forall\varepsilon\,\exists N\,\forall x$”($N$이 공통). $x^n$에서는 $x \to 1$일수록 필요한 $N$이 끝없이 커진다. 연속 vs 균등연속과 똑같은 구조다.")]),

    Card("3.9", badge="THM 3.9", title=r"균등수렴에 대한 점별 판정법",
         unit="07", ids=["c3-9"],
         body=[
             S(r"$(\Rightarrow)$ $|f_n(x)-f(x)| \le \sup_E |f_n-f| \lt \varepsilon$", why=r"한 점에서의 값은 sup 이하이므로"),
             S(r"$(\Leftarrow)$ $\varepsilon/2$로 적용: 모든 $x$에서 $|f_n(x)-f(x)| \lt \varepsilon/2$"),
             S(r"$\sup_E |f_n-f| \le \varepsilon/2 \lt \varepsilon$", why=r"sup은 상계 중 가장 작은 값이므로"),
         ],
         boxes=[B(r"왜 $\varepsilon/2$?", r"모든 점에서 $\lt \varepsilon$이어도 sup은 $= \varepsilon$일 수 있다. sup을 취하면 엄격한 부등호가 $\le$로 약해지기 때문이다(2.26 ④와 같은 이유). 그래서 한 단계 작은 $\varepsilon/2$로 여유를 둔다.")]),
]
