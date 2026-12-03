# 선형대수학 2 SOURCE-MAP

소스: `la2/src/` (원본은 `~/Desktop/26-2/선형대수학2/`)
- `MATH222 Syllabus (2026 Fall).pdf` — 강의계획서 (Euisung Park, Korea Univ.; 교재 Friedberg–Insel–Spence 4e; 진도: Review → 5.1 → 5.2 → 5.4 → 6.1 → 6.2 → 6.3 → 6.4 → 6.5 → 6.6)
- `Lecture 1 - Preliminaries (9월 1일 화요일).pdf` — 24장 슬라이드 (영문)
- `Lecture 2 - Section 5.1  (9월 3일 목요일).pdf` — 14장 슬라이드 (영문)
- `Lecture 3 - Section 5.1 (9월 8일 화요일).pdf` — 17장 슬라이드 (영문, 9/8)
- `Lecture 4 - Section 5.2 (9월 10일 목요일).pdf` — 16장 슬라이드 (영문, 9/10)
- `Lecture 5 - Section 5.2 (9월 15일 화요일).pdf` — 16장 슬라이드 (영문, 9/15 강의분 — 9/10에 선게시; 원본 파일명 끝의 " (1)" 제거하고 복사)
- `5.1 Linear Algebra Solution.pdf` — §5.1 추천 연습문제(Friedberg) 풀이 9쪽 (문항: 1(a)–(k), 3(b)(d), 4(e)(g)(j), 11, 14, 15(a), 16(a), 17)
- `5.2 Linear Algebra Solution.pdf` — §5.2 추천 연습문제 풀이 6쪽 (문항: 1(a)–(h), 2(a)(d)(e), 3(a)(d)(e)(f), 7, 8, 9(a), 10, 11, 12, 18, 19)
- `Lecture 6,7 - Section 5.4 (9월 22일 화요일, 9월 29일 화요일).pdf` — 26장 슬라이드 (영문, Lecture 6·7 합본, 2026-10-01 반영)
- `Section 6.1.pdf` — 22장 슬라이드 (영문, 게시판 "Lecture Note (Section 6.1)", 9/30 게시; 강의일 표기 없음)
- `5.4 Linear Algebra Solution.pdf` — §5.4 추천 연습문제 풀이 6쪽 (문항: 1(a)–(g), 2(c)(e), 6(a)(d), 9(a)(d), 10(a)(d), 17, 18)
- `6.1 Linear Algebra Solution.pdf` — §6.1 추천 연습문제 풀이 8쪽 (문항: 1(a)–(h), 5, 8(a)–(c), 9(a)(b), 10, 11, 13, 15, 20) — LaTeX 문서
- `6.2 Linear Algebra Solution.pdf` — §6.2 추천 연습문제 풀이 5쪽 (문항: 1(a)–(g), 2(f)(g)(i), 4, 9, 10, 16(a)(b)) — LaTeX 문서. §6.2 강의 노트는 아직 없음(ch06은 연습문제 선공개)
- `2025 가을 Midterm Exam (Linear Algebra 2).pdf` — **2025년 가을 중간고사 기출**(2025-10-20 시행, 4쪽·5문항·300점, 영문, 공식 해설 없음; Desktop 2026-10-13 08:58 게시) → `la2/midterm.html`
- `선형대수2_TF2.pdf` — **TF 분반 추가문제 2차**(LaTeX 1쪽, Desktop 2026-10-14 02:04 게시; 풀이 없음): Friedberg §5.4 #13·#21, §6.1 #17·#18, §6.2 #7·#11·#15(a) — 7문항 모두 기존 추천문제와 겹치지 않음 → 각 단원 연습문제 섹션에 번호 순으로 끼워 넣음(e4-13·e4-21 / e5-17·e5-18 / e6-7·e6-11·e6-15), src-ref 끝에 ` · TF2` 표기. 풀이는 자체 작성(2026-10-15)
- `Section 6.3.pdf` — 38장 슬라이드 (영문, Desktop 원본 파일명 `Section 6.3-1.pdf`, 2026-10-29 15:28 게시; 강의일 표기 없음) → `la2/ch07.html` 신설
- `Section 6.4.pdf` — 19장 슬라이드 (영문, Desktop 2026-11-10 16:22 게시; 강의일 표기 없음) → `la2/ch08.html` 신설
- (사용 안 함) Desktop의 `2026 선대2 TF 분반.pdf` — TF 분반 강의실·학생 명단(개인정보) → 리포에 복사하지 않음

**소스가 영문 슬라이드** → en-formal = verbatim 전사, ko-formal = 번역. 컨벤션은 `analysis2/`와 동일(analysis2/ch01.html 규약 주석) + 아래 la2 고유 규칙.
**슬라이드 PDF는 텍스트 추출이 불가**(한글 워드프로세서 수식이 글리프 없는 문자로 나옴) → 반드시 Read 도구로 페이지를 **시각적으로** 읽어 전사한다.
**학기 중 갱신되는 자료** — 강의마다 슬라이드 1개가 추가된다. 단원 = 교재 절(section). 새 강의가 오면 해당 단원 파일 끝(연습문제 섹션 앞)에 카드를 이어 붙이고 아래 인벤토리를 갱신한다.

## la2 고유 규칙 (analysis2 규약에 추가)

1. **카드 id는 자체 순번** `c{단원}-{순번}`(슬라이드 등장 순, 앵커·인벤토리용). **배지는 강의 슬라이드의 번호를 그대로 따른다(2026-09-10 사용자 지시 "강의 자료에 있는 번호에 맞춰서")**: 슬라이드가 번호를 붙인 항목은 `TYPE {원문 번호}` (Example 1 → `EXAM 1`, Theorem 5.1 → `THM 5.1`, Definition 3 → `DEF 3`, Remark 1 → `REM 1`), 번호 없는 항목(Definition :, Remark :, Recall, Question, 번호 없는 Example)은 **유형 배지만** (`DEF`, `REM`, `RECALL`, `Q`, `EXAM`, `COR`, `LEM`). 따라서 `src-ref` pill은 연습문제(Friedberg §5.1 #3 …)에만 남는다. 본문에서 번호 없는 카드를 인용할 때는 자체 번호 대신 `<a href="#c2-10">주의 「제목」</a>`처럼 제목 링크로 쓴다. 순서는 슬라이드 등장 순 그대로(예: ch02는 Example 5가 Example 4보다 앞). 아래 인벤토리 표의 배지 열은 새 규칙으로 갱신됨.
2. rem-card 배지 변형: `REM`(Remark), `RECALL`(Recall), `Q`(Question/Answer, 대각화 문제 Q1·Q2). 모두 `.rem-num` 클래스.
3. thm-card 배지 변형: `THM`, `COR`(Corollary). 라이프니츠 공식은 `THM`.
4. **연습문제(Friedberg 추천문제)**는 각 단원 끝 `<div class="section-title"><h2>연습문제 · Exercises (Friedberg §5.1)</h2></div>` 아래 ex-card로. id는 `e{단원}-{교재 문항번호}` (예: `e2-3`), 배지 `EX 5.1-3`, src-ref `Friedberg §5.1 #3 (b), (d)`. 하위 문항은 교재 글자(a),(b)… 그대로 `<strong>(b)</strong>` 라벨로.
   - **문제 진술은 교재 문장을 그대로 베끼지 않고 우리 말로 다시 서술**한다(수학적 데이터 — 행렬·사상·공간 — 는 정확히 동일). 풀이도 우리가 새로 쓴다(공개된 풀이 PDF는 기준값·검산용).
   - ex-card는 빌드 단계에서 풀이 없이 `PROOF-KO`/`PROOF-EN` 주석 마커만 둔다(la/ch01.html pr-card 형태).
5. 슬라이드의 "Question"이 실제 풀 문제(ch01 차원 질문)면 ex-card(`EX 1.n`)로 두고 마커를 둔다.
6. 원문 증명이 있는 정리(Theorem 5.2)는 en verbatim 증명 토글(■ → `<div class="qed">□</div>`) + ko `[번역 예정]` 토글.
7. note-card id `note{단원 2자리}-{순번}` (예: `note02-3`). 목차 제외.
8. 슬라이드 1(제목 슬라이드)은 카드로 만들지 않는다. "Studying Contents"는 SOURCE-MAP에만 남긴다.
9. 색·밑줄 강조는 옮기지 않는다. 슬라이드 내 박스(det(A)≠0 ⇔ invertible, 3×3 전개식)는 `div.math-display`로.
10. 문자 표기: 슬라이드의 칼리그래피 $\mathcal{B}$는 `\mathcal{B}`, 풀이 PDF의 $\beta$는 `\beta`. Lecture 2가 체를 $\mathbb{F}$(blackboard)로 쓴 슬라이드(8–14)는 `\mathbb{F}`, $F$(이탤릭)로 쓴 슬라이드(2–7)는 `F` — 원문 그대로.

## 전체 구조 (2026-11-10 현재)

| 단원 | 제목 | 소스 | 카드 | note | 연습문제 카드 |
|---|---|---|---|---|---|
| ch01 | 예비 사항: 선형대수학 I 복습 | Lecture 1 (24장) | 29 (EX 1) | 4 | — |
| ch02 | 5.1 고유값과 고유벡터 | Lecture 2 (14장) + Lecture 3 (17장) + §5.1 풀이 | 33 | 3 | 8 |
| ch03 | 5.2 대각화가능성 | Lecture 4 (16장) + Lecture 5 (16장) + §5.2 풀이 | 26 | 1 | 11 |
| ch04 | 5.4 불변부분공간과 케일리-해밀턴 정리 | Lecture 6·7 (26장) + §5.4 풀이 + TF2 | 21 | 2 | 9 (추천 7 + TF2 2; + c4-8 자체 증명) |
| ch05 | 6.1 내적과 노름 | Section 6.1 노트 (22장) + §6.1 풀이 + TF2 | 28 | 4 | 11 (추천 9 + TF2 2) |
| ch06 | 6.2 그람-슈미트 과정과 직교여공간 | Section 6.2 노트 (28장) + §6.2 풀이 + TF2 | 33 (슬라이드 수록 EX #6·#13·#23 포함) | 3 | 9 (추천 6 + TF2 3) |
| ch07 | 6.3 선형연산자의 수반 | Section 6.3 노트 (38장) | 34 (슬라이드 수록 EX §6.2 #23·§6.3 #24 포함) | 3 | — |
| ch08 | 6.4 정규연산자와 자기수반연산자 | Section 6.4 노트 (19장) + 예제 변형 자작 7 | 18 | 3 | 7 (v8-1~7 예제 변형, 자체 풀이) |
| midterm | 2025 중간고사 기출 | 2025 Midterm Exam (4쪽) | — | 1 (notemt-1 시험 안내·채점 전략·대응표) | 5 (mt25-1~5, 자체 풀이) |
| 계 | | | **222** | **22** | **48** (추천 41 + TF2 7; + ch01 EX 1, 자체 증명 THM 2.25·THM 3.21·c4-8 = 풀이 대상 **52**) |

## ERRATA / 역주 후보 (en verbatim 유지, ko는 바른 뜻·풀이에서 역주)

1. L1 p8 Example: $P_n(F)$의 집합 표기에 `n ≥ 0` 조건이 $P(F)$ 정의에서 복사됨(차수 $\le n$ 고정이므로 불필요·부적절) — verbatim.
2. L1 p11 Example(3): "we define the trace of $A$, denoted by $tr(M)$, is defined to be" — $M$↔$A$ 불일치 + 문장 중복 — verbatim, ko는 $\operatorname{tr}(A)$.
3. L1 p19 Theorem 2.3: "the followings are true" — verbatim.
4. L1 p21 Remark: 문제 없음. L1 p24 Corollary: "det(A−tI) = (−1)ⁿtⁿ + lower terms" — 정리 진술로 전사.
5. L2 p9 Definition 1: "there exist an ordered basis" (exists) — verbatim.
6. L2 p7 Example: "reflection along the line y = 2x" (p8에서는 "about the line") — 원문 표기 각각 유지.
7. L2 p14 Theorem 5.2 증명: "nonzer vector" — verbatim.
8. §5.1 풀이 PDF #1(b): 풀이가 "Theorem 5.4"를 인용(교재 4e에서 해당 내용은 Thm 5.2 및 그 따름정리) — 우리 풀이는 정리 번호 대신 내용을 명시.
9. §5.2 풀이 PDF #1(f)·(g): "See Theorem 5.11" — 4e 기준 (f)의 판정 정리는 Thm 5.9(분해 + 중복도 = dim $E_\lambda$). 우리 풀이는 내용을 명시하고 필요 시 4e 번호를 괄호로.
10. §5.2 풀이 PDF #2(e): 특성다항식 $(x-1)(-x^2-1)$ — 부호 관례상 $-(t-1)(t^2+1)$; 기준값 GROUND-TRUTH 참조.
11. §5.1 풀이 PDF #4(e): $[T]_\gamma$의 기저 $\gamma=\{x^2,x,1\}$ 순서 — 우리 풀이는 표준순서기저 $\{1,x,x^2\}$를 써도 됨(답의 기저는 유일하지 않음, 고유값 0,2,4 동일).
13. L2 p5 Remark (4) 전개식: `a_1Au_1 + \cdots a_nAu_n = a_1\lambda_1u_1 + \cdots a_n\lambda_nu_n` — 마지막 항 앞 `+` 누락(두 군데) — verbatim, ko는 `+` 넣어 번역.
14. L2 p7 Example (5): `[T]_\beta = [[u]_\beta \; [-v]_\beta]` — 엄밀히는 `[[T(u)]_\beta \; [T(v)]_\beta]`(값은 같음) — verbatim.
15. L2 p5: 산문은 $\mathcal{B}$, 첨자는 $\beta$로 혼용 인쇄 — 원문 그대로 전사. L2 p8 Example: 기저를 $\{v_1,v_2\}$로 두고 행렬은 $[T]_{\mathcal{B}}$로 씀($\mathcal{B}$ 미도입) — verbatim.
16. L2 p14 Theorem 5.2 증명의 영벡터는 이중선 $\mathbb{O}$로 인쇄 — `\mathbb{O}`로 전사.
12. **§5.2 풀이 PDF #3(d) 오류(기준값으로 확정)**: $[T]_\beta=\begin{pmatrix}1&0&0\\1&1&1\\1&1&1\end{pmatrix}$의 $E_1$ 기저를 $(1,0,-1)$로 적었으나 $A(1,0,-1)^t=(1,0,0)^t\neq(1,0,-1)^t$ — 고유벡터가 아님. 올바른 $E_1$ 기저는 $(-1,1,1)$ (다항식 $-1+x+x^2$). 따라서 게시된 $Q$의 2열도 틀림. 우리 풀이는 GROUND-TRUTH 값을 쓴다. 나머지 기준값(§5.1 #3·#4·#17, §5.2 #2·#3(a)(e)(f)·#7)은 게시 풀이와 일치.
17. **L3 p7 Example 4 (1)–(3) 부호 오류(220 dpi 확인)**: 인쇄된 것은 $A-tI_2=\begin{pmatrix}1-t&-3\\-4&2-t\end{pmatrix}$, $A+2I_2=\begin{pmatrix}3&-3\\-4&4\end{pmatrix}$(→ $x-y=0$, $(1,1)$), $A-5I_2=\begin{pmatrix}-4&-3\\-4&-3\end{pmatrix}$(→ $4x+3y=0$, $(3,-4)$). 올바른 값은 $A-tI_2=\begin{pmatrix}1-t&3\\4&2-t\end{pmatrix}$, $A+2I_2=\begin{pmatrix}3&3\\4&4\end{pmatrix}$(→ $x+y=0$, $v_1=(1,-1)$), $A-5I_2=\begin{pmatrix}-4&3\\4&-3\end{pmatrix}$(→ $4x-3y=0$, $v_2=(3,4)$). 고유값 $-2,5$와 p8의 (4)(5)는 옳다. en은 verbatim 전사 + 말미 Note 로 정정, ko는 번역 단계에서 바른 값으로.
18. L3 p11 Remark Step 3: "$v$ is an eigenvalue corresponding to $\lambda$ … $\phi_{\mathcal{B}}(v)$ is an eigenvalue corresponding to $\lambda$" — 두 곳 모두 eigenvector 여야 한다 — en verbatim, ko는 고유벡터로 번역.
19. L3 p6 Theorem 5.3: 슬라이드에 "Proof : (1)" 만 있고 본문이 공란(수업 중 구두 증명) → 원문 증명 전사 불가. c2-25 에 `PROOF-KO`/`PROOF-EN` 마커만 두고 우리 증명을 나중에 작성한다(풀이 대상 21건에 포함).
20. L3 p4 Remark: 마지막 행렬식 줄에서 가운데 두 개의 "det"만 이탤릭으로 인쇄됨(`det Q × det(...) × det Q⁻¹`) — 전사에서는 모두 `\det`으로 통일.
21. **L4 p5 Example(번호 없음) 전개식 부호 오류(기준값 확정)**: 인쇄 $-(t^3-5t^2+34t-80)$ → 옳은 전개는 $-(t^3-5t^2-34t+80)$. 인수분해 $-(t-8)(t-2)(t+5)$와 고유값 $-5,2,8$은 옳다. en verbatim + Note, ko는 바른 식.
22. **L4 p14 Example 4 (3)**: 결론 줄 "$E_{\lambda_1} = \{c(0,1,0)+d(-1,0,1)\}$"의 첨자는 $E_{\lambda_2}$ 여야 함($\lambda_2=3$, 차원 2). en verbatim + Note, ko는 $E_{\lambda_2}$. (L5 p3 재수록에도 동일)
23. **L4 p15 Remark**: Example 4 항목의 결론 "In this case, T fails to be diagonalizable."는 "T is diagonalizable" 이어야 함(Example 4는 대각화가능 — 각 고유공간 차원 = 중복도). en verbatim + Note, ko는 바른 뜻. (L5 p4 재수록에도 동일; L5 p4 마지막 줄만 "This is indeed true, as we now show.")
24. L5 p8 Theorem 5.9: "a linear operator on an n-dimensional vector space V whose characteristic polynomial of T splits" — 어법 verbatim, ko는 "특성다항식이 분해되는 선형연산자".
25. L5 p12 Example 5: $M_{3\times 3}(R)$의 $R$이 일반 이탤릭으로 인쇄(L4 p14·L5 p14의 집합기호 안 $\in R^3$도 동일) — 수식편집기 글꼴 문제로 판단해 모두 `\mathbb{R}`로 정규화(검증 단계 결정).
26. L5 p10 "◎ Test for diagonalization": 슬라이드에 증명 없음 → c3-21에 자체 증명(정리 5.9 + $\dim E_\lambda = n - \operatorname{rank}(T-\lambda I)$). ◎ 기호는 옮기지 않음.
27. L5 p5 Lemma 진술 끝이 "then $v_1 = v_2 = \cdots = O_V$"로 $= v_k$가 빠짐 — p6 상단의 온전한 재수록판("$\cdots = v_k = O_V$")을 c3-18에 전사. L4 p7 (2) "Thus the property that a polynomial $f(t)\in P(F)$ depends heavily on the field $F$."는 "splits" 누락 비문 — en verbatim, ko는 바른 뜻. L4 p11 Theorem 5.7 증명은 상계만 다룸(하계 $1 \le \dim E_\lambda$는 고유벡터 존재로 자명) — verbatim.
28. L5 p11 Step 4 마지막 도식 "$Bu_i = \lambda u_i = [\lambda v_i]_\alpha$ … $T(v_i) = \lambda v_i$": $\lambda$에 첨자가 없음 — $u_i$마다 고유값이 다를 수 있으므로 $\lambda_i$가 정확. en·ko 모두 원문대로.
29. L4 p14 Example 4: (2)는 $E_{\lambda_1} = N(T-\lambda_1 I)$(연산자), (3)은 $E_{\lambda_2} = N([T]_\beta - \lambda_2 I)$(행렬)로 표기 혼용 — 값에 영향 없음, verbatim.
30. L6-7 p4 Definition and Remark (1): $W = \operatorname{span}(\{T^\ell(x) \mid \ell \ge 1\})$ — $x = T^0(x)$를 포함해야 하므로 $\ell \ge 0$ (p16 Theorem 5.22는 $\ell \ge 0$). en verbatim + Note, ko 바른 뜻.
31. L6-7 p10 Lemma 증명: k=1 줄 "det(A) = det(B₁)×det(B₂)" — 정리 5.21의 기호가 섞임, det(B)×det(D)여야 함. en verbatim + Note.
32. L6-7 p11 Example (1)(2): $V = P_n(\mathbb{R})$는 $n+1$차원이므로 특성다항식은 $(-1)^{n+1}t^{n+1}$, $(-1)^{n+1}t(t-1)\cdots(t-n)$ (슬라이드 $(-1)^n$); (2)의 "characteristic polynomial of T₁"은 T₂. p12–13 (3)(4): span 목록 첫 항 "x²+2x+1"은 $f(x) = x^2+x+1$ (나머지 항은 옳음). en verbatim + Note, ko 바른 값.
33. L6-7 p14 Example 5 (1): $T^2(v) = T(1,1,0,0) = (2,1,0,0) = 2T(v) - v$ — 슬라이드 "(2,2,0,0) = 2T(v)"는 계산 오류(결론 $T^2(v) \in \operatorname{span}(v, T(v))$는 성립). en verbatim + Note.
34. L6-7 p25 Example 8: $Q^{-1}$의 (1,3) 성분은 $-2$ (슬라이드 $2$; 다음 줄 $D^nQ^{-1}$ 계산에는 $-2$로 바르게 쓰임). p26 "For example" $A^9$의 (1,3) 성분은 $32$ (슬라이드 $16$; δ 닫힌 식에 n=9를 넣어도 32). en verbatim + Note.
35. L6-7 p24 소제목 "[A의 Diagonalization을 이용하는 방법]"은 슬라이드에 한국어로 인쇄 — en 패널에는 "[Method using the diagonalization of A]"로 옮기고 Note.
36. §6.1 p7 Remark (1): $\langle v,w\rangle = [v]_\beta^t A\,\overline{[w]_\beta}$ (켤레 누락; p9는 켤레 표기). (3)의 가역성 논증은 $F=\mathbb{R}$에서만 그대로 — $F=\mathbb{C}$이면 $[u]_\beta = \overline{[v]_\beta}$인 $u$로 고쳐 씀. en verbatim + Note.
37. §6.1 p10 Example 3 (a): 둘째 적분 "$\int_0^2 f_1(t)g(t)dt$" → "$\int_0^1 f_2(t)g(t)dt$". en verbatim + Note.
38. §6.1 p14 Example 5 (Continued): "$\langle E_{ij},E_{k\ell}\rangle = E^*_{k\ell}E_{ij} = E_{\ell k}E_{ij}$" — 대각합 tr 누락. en verbatim + Note.
39. **§6.1 p15 Example (수학적 오류)**: $C([-1,1])$ 위에서 $\langle f,g\rangle_1 = \int_0^1 f g\,dt$는 내적이 아니다((d) 위배 — $f(t)=\max(-t,0)$이면 $\langle f,f\rangle_1=0$). $\langle\cdot,\cdot\rangle_2$와 값 1/4, 0은 옳다. en verbatim + Note, ko 역주.
40. §6.1 p22 Example 9 (1): 원시함수 "$\left[\frac{1}{2\pi(m-n)}e^{i(m-n)t}\right]$"는 $\left[\frac{1}{2\pi i(n-m)}e^{i(n-m)t}\right]_0^{2\pi}$ (값 0은 옳음); 끝줄 $\delta_{ij}$는 $\delta_{nm}$. en verbatim + Note.
41. **§6.1 풀이 PDF #15(b) 오류**: "x = cy이면 ‖x+y‖ = ‖x‖+‖y‖"는 거짓(x = −y). 바른 결과는 "한 벡터가 다른 벡터의 **음이 아닌 실수배**". 우리 풀이는 바른 진술을 증명. 같은 PDF #5는 ⟨x,y⟩ 값을 계산하지 않음(바른 값 6+21i), #13 (4) "If x > 0"은 x ≠ 0의 오타, #10 마지막 줄 제곱 누락.
42. L6-7 p14 Example 5 (1): "(∵) One can directly show that T(w) ⊂ W" — ∈의 오기. en verbatim + Note, ko는 ∈.
43. L6-7 p18 Theorem 5.22 Proof of (2): "a_{j−1}T^{k−1}(v)" 등 j/k 혼용 — (1)에서 j=k이므로 표기 문제. en verbatim + Note, ko는 k로 통일 + 역주.
44. §6.1 p16 Theorem 6.1 증명 (d): "⟨x,x⟩ > 0 by the definition" — x ≠ O_V 조건 누락. p21 Remark (3): 정규화는 영벡터가 아닌 벡터들의 직교집합에서만 가능(직교집합은 0을 포함할 수 있음). en verbatim + Note, ko 바른 뜻 + 역주.
45. §6.1 p17 Definition: "the norm of length of x" — "norm or length"의 오기. en verbatim + Note, ko "노름(길이)".
46. **§5.4 풀이 PDF #1(d) 반례**: T(a,b)=(0,b), v=(1,0)은 T(v)=0이 생성하는 순환 부분공간을 쓰는데, 강의 정의(c4-5)는 영이 아닌 벡터만 생성원으로 허용 → 우리 풀이는 T(a,b)=(0,a), v=(1,0) (v가 생성: ℝ², T(v)=(0,1)이 생성: y축)으로 교체.
47. §6.2 p8 Theorem 6.4 증명 기본 경우: 계수가 $\langle w_1, w_2\rangle/\|w_1\|^2$로 인쇄 — 진술의 공식은 $\langle w_2, v_1\rangle/\|v_1\|^2$ ($\mathbb{C}$ 위에서는 켤레 차이). 같은 증명 p9 $\langle v_i, v_n\rangle$ 계산에서 합이 소거된 뒤 남는 첨자 $j$는 $i$여야 함. en verbatim + Note, ko는 바른 식 + 역주. (c6-10)
48. §6.2 p23 Theorem 6.7 증명 (1): "$\langle v_i, y\rangle = a_i$"는 $F = \mathbb{C}$에서 $\overline{a_i}$. 결론 $a_i = 0$은 불변. en verbatim + Note, ko 바른 식 + 역주. (c6-28)
49. §6.2 p24 Example: $u_3 = v_3/\|v_3\|$에서 부호 인자 $a/\lvert a\rvert$ 누락($a \lt 0$이면 $-1$). 정규직교기저로는 어느 부호든 유효. en verbatim + Note, ko 역주. (c6-29)
50. §6.2 p26 Exercise #13 (b): "Thus $x \in (S^\perp)^\perp$"는 $v$의 오기. en verbatim + Note, ko는 $v$ + 역주. (c6-31)
51. §6.2 p16 Problem: 거리를 묻고 $Q$만 구하고 끝남(거리 미계산). 보충 Note: $\|P-Q\| = 23/\sqrt{30}$ ($= \lvert 2-10-15\rvert/\sqrt{30}$). (c6-21) — 오류는 아니고 보충.
52. **2025 중간고사 5(1)**: "$0$ and $\mu$ are eigenvalue of $A$" — $0$이 고유값이려면 $n \ge 2$ 필요($n=1$이면 $A=(uv)\ne0$, 유일한 고유값 $\mu$). 문법("eigenvalue" 단수)은 verbatim. en Note + ko 역주. (mt25-5)
53. **2025 중간고사 1(5)**: $\langle A,B\rangle=\operatorname{tr}(AB)$는 $n=1$이면 $\mathbb{R}$의 표준내적(참) — 의도된 답은 거짓($n\ge2$, $A=E_{12}-E_{21}$에서 $\operatorname{tr}(A^2)=-2$). en Note + ko 역주. (mt25-1)
    기타(수정 없이 verbatim): p12·p14 "n-dimnsional" 오타 2곳, p17 "Let {v₁,…,v_k} is an orthonormal basis" 문법, p5 Corollary 2 증명 끝 ■ 없음(□로 닫음), p21 Example 10 끝 ◆ 기호는 옮기지 않음, p10·p11 노름 기호 깨짐("| | v₃ | |")은 $\|v_3\|$로 정규화, 슬라이드의 $0_V$는 사이트 표기 $O_V$로 정규화, p18은 Theorem 6.6 진술 재인쇄·p28은 (c) 재인쇄 → 한 번만 전사.

54. **§6.3 p12 정리 6.9 선형성 증명**: $\overline{\langle T(v_i), c_1y_1+c_2y_2\rangle} = \overline{c_1}\langle T(v_i),y_1\rangle + \overline{c_2}\langle T(v_i),y_2\rangle$ — 가운데 식 전체의 켤레 누락(300 dpi 확인). 바른 식 $\overline{\overline{c_1}\langle T(v_i),y_1\rangle + \overline{c_2}\langle T(v_i),y_2\rangle}$, 최종 결과는 옳다. en verbatim + Note, ko 바른 식 + 역주. (c7-5)
55. **§6.3 p31 Remark 1**: 평균 $t = (t_1+\cdots+t_m)/n$ — 자료가 $m$개이므로 분모 $m$. en verbatim + Note, ko 바른 식 + 역주. (c7-28)
56. **§6.3 p33 이차 근사 오차**: $Ax_0-y$의 넷째 성분 $-0.05$ → $+0.05$ ($t=4$: $4+1.8+1.25=7.05$). $E=0.05$는 불변(잔차 합 0 = 열 $(1,1,1,1)$과 직교). en verbatim + Note, ko 바른 값 + 역주. (c7-29)
57. §6.3 p38 Example 3: "Step 3."이 두 번 — 마지막은 Step 4. en verbatim + Note, ko 4단계 + 역주. (c7-34)
58. §6.3 p34 Problem: "more than two solutions (and so infinitely many solutions)" → "more than one solution"(두 해가 있으면 이미 무한히 많다). en verbatim + Note, ko 바른 뜻 + 역주. (c7-30)
59. **§6.3 p36 Lemma B 증명**: 연습문제 #12(선형연산자 $T:V\to V$)를 $m\times n$ 행렬 $A$($L_A:F^n\to F^m$, $m\ne n$ 가능)에 적용 — 보조정리 1($\langle Ax,y\rangle_m=\langle x,A^*y\rangle_n$)과 $F^m$의 표준기저로 같은 논증이 성립; 마지막 단계는 유한차원 $(W^\perp)^\perp=W$(§6.2 #13(c)) 사용. en Note + ko 역주(본문은 원문대로). (c7-32)
    보충(오류 아님): c7-10 Exercise #24는 슬라이드가 (c)만 풂 → (a)·(b) 짧은 증명을 Note/역주로 보충; c7-23 Corollary($\operatorname{rank}A=n \Rightarrow A^*A$ 가역)는 증명 없음 → 보조정리 2로 한 줄 보충; c7-9(§6.2 #23 재수록)는 ch06 c6-32 풀이로 링크.
    기타(수정 없이 verbatim): p37 "Furthermore, solution $v$ of $Ax=b$"("for any" 누락), p28 Step 3 "$E=\|Ax_0-y\|$"(p25 정의는 제곱 — 최소화는 동치), p27 "$\langle Ax, A^{**}x\rangle$" 첨자 $m$ 누락·"rank$(A* A)$" 별표 글꼴, Remark 번호가 p31에서 다시 1부터(배지 REM 1 두 개: c7-4·c7-28), 정리 6.11 진술에 유한차원 가정 없음(Remark 5가 보완). p19–21은 정리 6.11 진술 3회 인쇄·p37은 정리 6.13 재인쇄 → 한 번만 전사. "(♣) Problem"의 ♣·소제목의 ◎는 옮기지 않음. 사소한 논리 공백(Note 없음, 검증에서 확인): p26 보조정리 1 증명이 $n\times n$ 행렬용 정리 6.11 따름정리를 $y^*A$에 인용, p29 "invertible by Lemma 2"는 p27 따름정리, p35 "In particular, $s$ is the only solution in $N(A)^\perp$"는 증명 생략($v-s \in N(A)\cap N(A)^\perp=\{0\}$), p37 (2)는 $(AA^*)u=b$의 해 존재를 보이지 않음($s\in R(A^*)$이면 $s=A^*u$), p15 (ii)의 영벡터는 숫자 $0_V$로 인쇄 → $O_V$로 정규화.
60. **2024 퀴즈 2 1번 공식 풀이**: "By Cayley-Hamilton Theorem, $(1-A)^3 = O$" — 특성다항식 $(1-t)^3$에 $A$를 대입한 것이므로 $(I_3-A)^3=O$. 결론은 영향 없음. en verbatim + Note, ko 바른 식 + 역주. (qz24-1)

61. §6.4 p2 Recall (2): "Theorem 5.9 :" 뒤 진술이 비어 있음(강의 중 판서용 빈칸). en Note·ko 역주로 정리 5.9 진술 보충(ch03 c3-20 링크). — 오류 아님, 보충. (c8-1)
62. **§6.4 p3 Lemma 증명 첫 줄**: "Suppose that $v$ is an eigenvalue of $T$ with corresponding eigenvalue $\lambda$" → eigenvector. en verbatim + Note(정리 6.11의 $(T-\lambda I)^*=T^*-\overline{\lambda}I$, $v\ne0_V$이므로 $R\ne V$, 차원정리로 $N\ne\{0_V\}$, (2)는 (1)에서 바로) + ko 바른 문장·역주. (c8-2)
63. **§6.4 p5 슈어 정리 증명 끝줄**: "$[T]_V$ is upper triangular" → $[T]_\beta$. 또 $\beta=\gamma\cup\{z\}$는 $z$를 **마지막**에 두어야 상삼각(첫째에 두면 첫 열 = $[T(z)]_\beta$). 보충: p4 "By the lemma"는 특성다항식이 분해되어 $T$가 고유값을 가지므로 보조정리 (2) 적용, p5 (ii)는 정리 5.21(ch04 c4-12). en verbatim + Note, ko $[T]_\beta$ + 역주. (c8-3)
64. §6.4 p9 정리 6.16 증명: "Theorme 6.14" 오타, 끝줄 "eigenvector"(복수). $\langle v_k, T^*(v_j)\rangle = \langle v_k, \overline{\lambda_j}v_j\rangle$는 정리 6.15 (c)(정규성)를 인용 없이 사용 — 보충 Note. en verbatim + Note, ko 바른 표기 + 역주. (c8-10)
65. §6.4 p10 Recall 박스 Example 9 = §6.1 Example 9 재수록 — ERRATA 40과 같은 오식(원시함수 $\frac{1}{2\pi(m-n)}e^{i(m-n)t}$ → $\frac{1}{2\pi i(n-m)}e^{i(n-m)t}$, $\delta_{ij}$ → $\delta_{nm}$). en verbatim + Note, ko는 ch05 c5-28의 바로잡은 번역 재사용 + 역주. (c8-11)
66. **§6.4 p18 Example 1 (2)**: "Since $\langle v_1, v_2\rangle = 1$" — $v_1=(1,0,0)^t$, $v_2=(2,1,0)^t$이므로 $\langle v_1,v_2\rangle = 2$. 결론(직교 아님)은 불변. en verbatim + Note, ko 바른 값 + 역주. (c8-17)
    보충(오류 아님, Note/역주): c8-4 정리 6.10 인용; c8-9 정리 6.15 (c)는 (b)의 정규성에 (a) 적용·(d)는 (c) 사용; c8-12 예 3은 무한차원이라 정리 6.16의 유한차원 가정이 필요함을 보임·$U=T^*$는 기저에서 확인 후 반쌍선형으로 확장; note08-2 회전의 특성다항식 판별식 $4\cos^2\theta-4\lt0$; c8-14 보조정리 (a)는 정리 6.15 (c)·(b)는 $\det(A-tI_n)$의 복소 일차인수의 근이 실수, 정리 6.10과 $T_A$의 자기수반성; c8-15 "the lemma" = 보조정리 (b), (ii)⇒(i)의 $A$ 미정의($A:=[T]_\beta$); c8-18 대칭 ⇒ 분해·정규직교 고유기저는 보조정리 (b)·정리 6.17, 정규화 상수 검산.
    기타(수정 없이 verbatim): p8 정리 6.15 (c) 증명의 "$(T-\lambda I)(x) = 0$"(영벡터를 숫자 0으로), p10 "$\cdots dt := \cdots$"(정의 기호), p14 "Let $\lambda$ be an eigenvalue … , and suppose", p19 "the eigenvectors of $A$ consists of an orthonormal basis"(문법), p12 예 3 (계속)에서 $n, m$을 $\mathbb{Z}$ 첨자와 겹쳐 재사용. p5는 슈어 정리 진술, p15는 보조정리 진술, p16은 정리 6.17 진술을 재인쇄 → 한 번만 전사. p13 박스 = p7 Example 1 재수록(note08-2 안 formal-box). Example 번호가 p18에서 1로 다시 시작(EXAM 1·2 배지가 둘씩).
67. **§6.5 p2 Recall 1**: "is call a linear transformation" → called (en verbatim, ko 바른 문장).
68. **§6.5 p3 Recall 2**: 정리 6.16·6.17을 유한차원 가정 없이 재진술; "Definitions."는 정의 하나. Note/역주.
69. **§6.5 p4 Definition**: "over F. such that" 마침표 군더더기.
70. **§6.5 p4 Example (2)**: 무한차원 $H$에서 $T(f) = hf$를 유니타리라 부르나 정의는 유한차원만 — Note가 등거리·전사 구분과 $T^*$ = $\bar h$ 곱셈을 보충.
71. **§6.5 p5 Example (2)**: "$v = e_1+e_2+e_3$ is an eigenvalue" → eigenvector.
72. **§6.5 p6·p7–9·p15**: "orthonormal basis β is for V / Fⁿ" — "is" 군더더기.
73. **§6.5 p7 Remarks (2)**: "linear operator Fⁿ" → on Fⁿ.
74. **§6.5 p10 (v)⇒(i)**: "it is necessary to show"는 "it suffices"의 뜻; 증명이 $A^*A = I$에서 멈춤 → Note가 $AA^* = I$까지 완성.
75. **§6.5 p11 행렬 보조정리 증명**: "$0_V$" → $0_{F^n}$.
76. **§6.5 p12 Remark (2)**: "which is not self-adjoint which satisfies" 문장(보충: "$m \ge 2$"는 참이고 m = 1은 Remark (1)과 같은 구성).
77. **§6.5 p17**: "$a_1x_1 + \cdots a_nx_n$"에 "+" 누락(250dpi 확인).
78. **§6.5 p21 Example**: "for all $x \in V$" → $\mathbb{R}^4$.
79. **§6.5 p23 Corollary 2 (ii)⇒(i)**: "by Theorem 6.17" → 정리 6.16(복소, 유니타리 ⇒ 정규). en은 링크 없이 원문, Note가 6.16을 링크.
80. **§6.5 p29 Example 2 (2)**: "For details, see Theorem 6.15" → 정리 6.17 앞 보조정리 (b)(c8-14)와 정리 6.17(c8-15).
81. **§6.5 p37 정리 6.19 증명**: "$(PDP^*)(PDP^*)^* = (PDP^*)(PDP^*)$" → $(PDP^*)(PD^*P^*)$.
82. **§6.5 p41 Example 6 Step 2**: "$\lambda_2 = 4$" → 8 (보인 행렬이 $A - 8I$이고 $\det(A - 4I) = 16 \ne 0$).
83. **§6.5 p44 정리 6.21 증명**: "$A = PBP^t$" → $F = \mathbb{C}$에서는 $PBP^*$.
84. **§6.5 p45 Recall (2)**: "n-dimensional vector space V over ℝ" → 내적공간.
85. **§6.5 기타(Note/역주)**: p32 Example 4의 행들이 "orthogonal basis"(참이지만 실제로는 정규직교 — 보충); p47 (b) 두 관계를 한 줄에; 그 밖의 세부는 아래 인벤토리.
86. **§6.5 p46 Exercise 11**: 슬라이드가 교재 연습문제 원문을 그대로 실음 → 규약 6대로 진술은 다시 서술(en·ko), 풀이(p46–48)는 원문 전사.
    (67–86의 쪽 번호는 11/26 수정본 기준. 11/24판에서는 p24 이후가 5쪽씩 앞선다.)
87. **§6.5 p27 Corollary of Theorem 6.18 증명 (ii)**: "$\|T(v_i)\| = \|T(v_j)\|$ $(=: c)$" → $\|T(v_i)\|^2 = \|T(v_j)\|^2$ $(=: c)$. (iii)이 $\frac1c\|T(v_i)\|^2 = 1$을 쓰고, 결론 $T^*T = cI$도 $c = \langle T^*T(v_i), v_i\rangle = \|T(v_i)\|^2$을 강제. en verbatim + Note, ko 바른 식 + 역주. (c9-20)
88. **§6.5 p28 같은 증명 (iii)**: "$\langle \frac{1}{\sqrt c}T(v_j), \frac{1}{\sqrt c}T(v_j)\rangle$" → $T(v_i)$. en verbatim + Note, ko 바른 식 + 역주. (c9-20)
    보충(오류 아님, Note/역주): c9-18 (1)은 정리 5.9 + 대각화가능성 판정법(c3-21); c9-19 "Thus"는 대수학의 기본정리; c9-20 (ii) 전개·$c=0$·$n=1$·$S(\beta)$의 직교성((i))·정리 6.18 (iv)⇒(i)·$S^*=\frac{1}{\sqrt c}T^*$ 보충, 논증은 $F=\mathbb{C}$에서도 성립; c9-21은 $c\gt0$ 필요, 정리 6.18 (i)⇒(ii),(v). p26 상단의 정리 6.18 재수록은 p6과 픽셀 동일 → 다시 옮기지 않음(Note에 명시), p27 상단 진술 반복은 한 번만 전사.

## 챕터별 인벤토리 (카드 id = 배지 번호; 슬라이드 페이지 = PDF 페이지)

### ch01.html — 예비 사항: 선형대수학 I 복습 / Preliminaries: Review of Linear Algebra I
Lecture 1, 24장. 카드 29 (DEF 12, THM 8, COR 1, EXAM 4, REM 3, EX 1) + note 4.

| id | 유형·배지 | 슬라이드 | 내용 | src-ref |
|---|---|---|---|---|
| note01-1 | NOTE | p2 | Review of Linear Algebra I — 이번 학기 Ch.5·6, 복습 항목 6개 목록 | |
| c1-1 | Q | p3 | Question/Answer: 선형대수학의 연구 대상 = 벡터공간과 선형변환 | |
| c1-2 | DEF | p4 | Definition of Field (1)–(6) + "Why do we need…" + "This semester… ℝ, ℂ" | |
| note01-2 | NOTE | p5 | Definition of Vector Space 도입: 벡터공간의 예 4개(ℝⁿ, Pₙ(F), M_{m×n}(F), C[0,1]) + "same algebraic rules" | |
| c1-3 | DEF | p6 | Vector space (VS 1)–(VS 8) | |
| c1-4 | DEF | p7 상 | Definition of Subspace | |
| c1-5 | THM 1.3 | p7 하 | Theorem 1.3: 부분공간 판정 (i)(ii)(iii) | Theorem 1.3 |
| c1-6 | EXAM | p8 | P(F), Pₙ(F) 정의, Pₙ(F)는 P(F)의 부분공간 | |
| c1-7 | EXAM | p9–11 | 행렬 용어(대각성분·행·열·정사각행렬), (1) 대각행렬 Dₙ, (2) 대칭행렬 정의·부분공간, (3) 대각합 tr, {tr=0} 부분공간 | |
| c1-8 | THM 1.4 | p12 | Theorem 1.4: 부분공간의 교집합 | Theorem 1.4 |
| c1-9 | DEF | p13 | Linear Combination (1) 유한 S, (2) 비공 S; span(S) | |
| c1-10 | THM 1.5 | p14 | Theorem 1.5: span(S) 부분공간·최소성 | Theorem 1.5 |
| c1-11 | DEF | p15 상 | Linearly dependent 정의 | |
| c1-12 | THM 1.7 | p15 하 | Theorem 1.7: S∪{v} 일차종속 ⇔ v∈span(S) | Theorem 1.7 |
| c1-13 | DEF | p16 상 | Basis 정의 | |
| c1-14 | EXAM | p16 중 | Fⁿ의 표준기저 | |
| c1-15 | EXAM | p16 하 | P(F)의 기저 {1,x,x²,…} | |
| c1-16 | THM | p17 상 | Theorem: 유한기저 ⇒ 모든 기저 n개 | |
| c1-17 | DEF | p17 중 | finite dimensional, dim(V), infinite-dimensional | |
| c1-18 | EX | p17 하 | Question (1) ℝⁿ/ℝ dim n (2) ℂⁿ/ℂ dim n (3) ℂⁿ/ℝ dim 2n — **마커** | |
| c1-19 | DEF | p18 | Linear transformation (1), N(T)·R(T) (2) | |
| c1-20 | DEF | p19 상 | nullity(T), rank(T) | |
| c1-21 | THM 2.3 | p19 하 | Theorem 2.3 (Dimension Theorem) (i)(ii) | Theorem 2.3 |
| c1-22 | DEF | p20 | Definition and Remark: 행렬표현 [T]_B^γ (1)(2)(3) | |
| c1-23 | THM | p21 상 | Theorem: [T(v)]_γ = [T]_B^γ [v]_B | |
| c1-24 | REM | p21 하 | Remark: 선형대수학 II의 출발점, Ch.5의 근본 질문 | |
| note01-3 | NOTE | p22 상 | Determinants 도입: det(A)≠0 ⇔ A invertible (박스) | |
| c1-25 | DEF 1 | p22 중 | Definition 1: 2×2 행렬식 | Definition 1 |
| c1-26 | DEF 2 | p22 하–p23 상 | Definition 2: 3×3 행렬식(여인수 전개 2줄) + 박스 6항 전개식 + "This formula says:" 4줄 | Definition 2 |
| note01-4 | NOTE | p23 중 | "In Chapter 4, we learned several fundamental properties… following formula." | |
| c1-27 | THM | p23 하 | Leibniz Formula det(A)=Σ sgn(σ)Π a_{i,σ(i)} | |
| c1-28 | COR | p24 상 | Corollary: det(A−tI) = (−1)ⁿtⁿ + lower terms, 차수 n | |
| c1-29 | REM | p24 하 | Final Remark: 행렬식에서 고유값으로 | |

### ch02.html — 5.1 고유값과 고유벡터 / §5.1 Eigenvalues and Eigenvectors
Lecture 2, 14장 + Lecture 3, 17장. 카드 33 (DEF 6, THM 4, EXAM 10, REM 13) + note 3 + 연습문제 8.
섹션 구분: `제5장 대각화 · Chapter 5. Diagonalization`(L2 p2–7) → `§5.1 고유값과 고유벡터`(L2 p8–14 + L3 p2–17) → `연습문제 · Exercises (Friedberg §5.1)`.

| id | 유형·배지 | 슬라이드 | 내용 | src-ref |
|---|---|---|---|---|
| c2-1 | RECALL | p2 | Recall: 선형연산자, (1) 좌표벡터 [T(v_i)]_B, 행렬표현 [T]_B | |
| note02-1 | NOTE | p3 상 | "This chapter is devoted to the so-called diagonalization problem…" | |
| c2-2 | REM | p3–5 | Remark (1)–(4): L_A, R(L_A)=span{Au_i}, L_A(e_i)=v_i, 대각행렬일 때, 일반화 [L_A]_B 대각 | |
| c2-3 | Q | p6 상 | 대각화 문제 도입 + Q1, Q2 | |
| c2-4 | REM | p6 하 | Remark: [T]_B 대각이면 T(v)=Σ b_i a_ii v_i, 실용적 문제 | |
| c2-5 | EXAM | p7 | Example: reflection along y=2x (1)–(5), [T]_β = diag(1,−1) | |
| c2-6 | RECALL | p8 상 | Section 5.1 Recall: 목표 — T(v_i)=c_i v_i | |
| c2-7 | EXAM | p8 하 | Example: reflection about y=2x, v₁=(1,2), v₂=(−2,1) | |
| c2-8 | DEF 1 | p9 상 | Definition 1: T diagonalizable | Definition 1 |
| c2-9 | DEF 2 | p9 중 | Definition 2: A diagonalizable | Definition 2 |
| c2-10 | REM | p9 하 | Remark: A[v₁…vₙ]=[v₁…vₙ]D, Q 가역, A=QDQ⁻¹ | |
| c2-11 | REM | p10 | when T diagonalizable / how to obtain B; (1)(2) | |
| note02-2 | NOTE | p11 상 | "In the preceding slide… motivate the following definitions." | |
| c2-12 | DEF 3 | p11 중 | Definition 3: eigenvector/eigenvalue of T | Definition 3 |
| c2-13 | DEF 4 | p11 하 | Definition 4: eigenvector/eigenvalue of A + ※ Terminologies | Definition 4 |
| c2-14 | THM 5.1 | p12 상 | Theorem 5.1: diagonalizable ⇔ eigenvector basis; D_jj | Theorem 5.1 |
| c2-15 | REM | p12 하 | Remark: Theorem 5.1 shows … | |
| c2-16 | EXAM 1 | p13 상 | Example 1: A=(1 3;4 2), v₁=(1,−1) λ=−2, v₂=(3,4) λ=5, [L_A]_B=diag(−2,5) | Example 1 |
| c2-17 | EXAM 2 | p13 하 | Example 2: rotation π/2, 고유벡터 없음 | Example 2 |
| note02-3 | NOTE | p14 상 | Next Problem: how to find eigenvectors/eigenvalues? | |
| c2-18 | THM 5.2 | p14 중 | Theorem 5.2 + **Proof** (verbatim 토글) | Theorem 5.2 |
| c2-19 | DEF | p14 하 | Definition: characteristic polynomial f(t)=det(A−tIₙ) | |
| c2-20 | REM | p14 하 | Remark: eigenvalues = zeros of det(A−tIₙ) | |
| c2-21 | RECALL | L3 p2 | Recall (1) 고유벡터·고유값 (2) 고유벡터 기저 ⇒ [T]_B 대각, diagonalizable (3) A diagonalizable ⇔ L_A diagonalizable | |
| c2-22 | DEF | L3 p4 상 | Definition: 선형변환 T의 특성다항식 f(t) := det(A−tIₙ), A = [T]_B | |
| c2-23 | REM | L3 p4 하 | Remark: [T]_γ = Q[T]_B Q⁻¹, det로 기저 무관 확인, det(T−tI) 표기 | |
| c2-24 | EXAM 5 | L3 p5 | Example 5: T(f)=f+(x+1)f′ on P₂(ℝ), [T]_B, 특성다항식, λ=1,2,3 | Example 5 |
| c2-25 | THM 5.3 | L3 p6 상 | Theorem 5.3 (1) deg n·최고차계수 (−1)ⁿ (2) 서로 다른 고유값 최대 n개 — **마커**(슬라이드 증명 공란) | Theorem 5.3 |
| c2-26 | THM 5.4 | L3 p6 하 | Theorem 5.4: v가 λ의 고유벡터 ⇔ v ∈ N(T−λI) | Theorem 5.4 |
| c2-27 | EXAM 4 | L3 p7–8 | Example 4: A=(1 3;4 2) (1)–(5) 고유값 −2,5, v₁,v₂, A=QDQ⁻¹ — p7 부호 오류(ERRATA 17) + en 말미 Note | Example 4 |
| c2-28 | EXAM 6 | L3 p9–10 | Example 6: A=(1 1;4 1) 모든 고유벡터, λ=3,−1, A=QDQ⁻¹ | Example 6 |
| c2-29 | REM | L3 p11 | Remark: 고유벡터 찾는 절차 Step 1–3, φ_B 가환도식(ko·en 동일 배치) — ERRATA 18 | |
| c2-30 | EXAM 7 | L3 p12–15 | Example 7: [T]_B의 λ₁=1, λ₂=2, λ₃=3 고유벡터와 φ_B⁻¹, 기저 γ={1, x+1, x²+2x+1}, [T]_γ 대각 | Example 7 |
| c2-31 | REM | L3 p16 | Remark: W = span{v} 위의 T, CASE 1–5 (λ>1, =1, 0<λ<1, =0, <0) + 인라인 SVG 그림(ko·en 동일) | |
| c2-32 | EXAM A | L3 p17 상 | Example A: x축에 대한 반사, e₁·e₂가 고유벡터 | Example A |
| c2-33 | EXAM B | L3 p17 하 | Example B: 각 θ(0<θ<π) 회전, [T]_{e₁,e₂}, t²−(2cos θ)t+1 실근 없음 | Example B |

L3 p1 제목·Studying Contents, L3 p3(L2 p14 재수록)은 카드 없음.

연습문제 (Friedberg §5.1 추천문제; 진술은 재서술, 풀이는 자체 작성):

| id | 배지 | 문항 | 유형 | 기준값(공개 풀이) |
|---|---|---|---|---|
| e2-1 | EX 5.1-1 | #1 (a)–(k) 참·거짓 | 풀이 | F T T F F F F T T F F |
| e2-3 | EX 5.1-3 | #3 (b),(d): 고유값·고유벡터·기저·Q,D | 풀이 | (b) λ=1,2,3; (d) λ=0,1,1 — GROUND-TRUTH |
| e2-4 | EX 5.1-4 | #4 (e),(g),(j): 연산자의 고유값·대각화 기저 | 풀이 | (e) 0,2,4; (g) −1,1,2,3; (j) −1,1,1,5 |
| e2-11 | EX 5.1-11 | #11 (a)(b)(c) 스칼라행렬 | 증명 | |
| e2-14 | EX 5.1-14 | #14 A, Aᵗ 특성다항식 동일 | 증명 | |
| e2-15 | EX 5.1-15 | #15 (a) Tᵐ의 고유벡터 | 증명 | |
| e2-16 | EX 5.1-16 | #16 (a) 닮은 행렬의 대각합 (힌트: tr(AB)=tr(BA)) | 증명 | |
| e2-17 | EX 5.1-17 | #17 (a)–(d) 전치 연산자 T(A)=Aᵗ | 풀이 | ±1; 대칭/반대칭; n=2 기저 4개; 일반 n: E_ii, E_ij+E_ji, E_ij−E_ji |

### ch03.html — 5.2 대각화가능성 / §5.2 Diagonalizability
Lecture 4, 16장 + Lecture 5, 16장. 카드 26 (RECALL 1, THM 7(LEM 1·COR 1 포함), DEF 2, REM 7, EXAM 9) + note 1 + 연습문제 11.
섹션 구분: `§5.2 Diagonalizability · 대각화가능성`(L4 p2–16 + L5 p5–16) → `연습문제 · Exercises (Friedberg §5.2)`. L4 p1·L5 p1 제목, L5 p2–4(L4 p13–15 재수록: Example 4 + Remark; 마지막 줄만 "as we now show"), L4 p4·L5 p6 하단 Theorem 5.5 박스, L5 p5 상·p7 상 Theorem 5.8 재진술, L5 p9 상 Theorem 5.9 재진술은 카드 없음. note03-1(강의 예정 안내)은 삭제.

| id | 유형·배지 | 슬라이드 | 내용 | src-ref |
|---|---|---|---|---|
| c3-1 | RECALL | L4 p2 | 대각화가능 행렬의 정의 복습 + "Want to find :" (i) 판정법 (ii) 고유벡터 기저를 찾는 방법 | — |
| c3-2 | THM 5.5 | L4 p3 | 서로 다른 고유값에 대응하는 고유벡터들은 일차독립 + Proof(k에 대한 귀납법) 토글 | Theorem 5.5 |
| c3-3 | COR | L4 p4 | 서로 다른 고유값이 n개면 T는 대각화가능 + Proof 토글 | — |
| c3-4 | EXAM 1 | L4 p5 상 | $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $\det(A-tI_2)=t(t-2)$, 고유값 $0,2$ → 대각화가능 | Example 1 |
| c3-5 | EXAM | L4 p5 하 | $A=\begin{pmatrix}1&2&3\\2&3&1\\12&1&1\end{pmatrix}$, $-(t-8)(t-2)(t+5)$, 고유값 $-5,2,8$ → 대각화가능 | — |
| c3-6 | REM | L4 p6 | 대각화가능 ⇒ 서로 다른 고유값 n개? Answer : No. 반례 $A=I_n$, $\det(A-tI_n)=(1-t)^n$ | — |
| c3-7 | DEF | L4 p7 상 | $f(t)\in P(F)$가 $F$ 위에서 분해된다(splits over $F$)의 정의 | — |
| c3-8 | REM | L4 p7 하 | (1) $t^2-1$은 ℝ 위에서 분해 (2) $t^3-2t^2+t-2$는 ℝ에서 분해 안 됨·ℂ에서 분해 (3) $f(t):=\det(T-t\,\mathrm{Id}_V)$가 $F$ 위에서 분해될 때 "splits"라 함 | — |
| c3-9 | THM 5.6 | L4 p8 | T가 대각화가능이면 특성다항식이 분해된다 + Proof 토글(대각행렬 $D=[T]_\beta$) | Theorem 5.6 |
| c3-10 | REM | L4 p9 | 사상 $\mathcal{L}(V)\to P_n(F)$, (1)–(4)와 세 조건(n개의 서로 다른 영점 / 대각화가능 / 분해)의 YES⇓ ⇑NO 도식 | — |
| c3-11 | DEF | L4 p10 상 | (1) (대수적) 중복도 (2) 고유공간 $E_\lambda:=\{x\in V\mid T(x)=\lambda x\}$ + 행렬의 고유공간은 $L_A$의 것으로 정의 | — |
| c3-12 | REM | L4 p10 하 | (1) $E_\lambda=N(T-\lambda I_V)$는 부분공간 (2) $O_V$와 모든 고유벡터로 구성 (3) $\dim E_\lambda$ = 일차독립인 고유벡터의 최대 개수 | — |
| c3-13 | THM 5.7 | L4 p11 | $1\le\dim E_\lambda\le m$ + Proof 토글(블록행렬 $\begin{pmatrix}\lambda I_p&B\\O&C\end{pmatrix}$, $f(t)=(\lambda-t)^p g(t)$) | Theorem 5.7 |
| c3-14 | EXAM 2 | L4 p12 상 | $A=\begin{pmatrix}3&1&0\\0&3&4\\0&0&4\end{pmatrix}$, $f(t)=-(t-3)^2(t-4)$, 중복도 2와 1 | Example 2 |
| c3-15 | EXAM 3 | L4 p12 하 | $T:P_2(\mathbb{R})\to P_2(\mathbb{R})$, $f(t)\mapsto f'(t)$, $[T]_\beta$, $-t^3$, $E_0$ = 상수다항식 공간 → 대각화 불가 | Example 3 |
| c3-16 | EXAM 4 | L4 p13–15 상 | Example 4 (1)–(4): $[T]_\beta=\begin{pmatrix}4&0&1\\2&3&2\\1&0&4\end{pmatrix}$, $-(t-5)(t-3)^2$, $E_{\lambda_1}$ 기저 $(1,2,1)$, $E_{\lambda_2}$ 기저 $(0,1,0),(-1,0,1)$, 고유벡터 기저 → 대각화가능 | Example 4 |
| c3-17 | REM | L4 p15 하 | Example 3·Example 4에서의 (i)(ii) 비교와 Theorem 5.8 예고 | — |
| note03-2 | NOTE | L5 p5 중 | "To prove Theorem 5.8, we need the following lemma." 한 문장 (목차 제외) | — |
| c3-18 | LEM | L5 p5 하 – p6 | Lemma: $v_i \in E_{\lambda_i}$이고 $v_1+\cdots+v_k = O_V$이면 모두 $O_V$ + 증명(p6, Theorem 5.5 이용한 귀류법) | — |
| c3-19 | THM 5.8 | L5 p7 (진술 재수록: L4 p16 · L5 p5 상 · L5 p7 상) | Theorem 5.8: 서로 다른 고유공간의 유한 일차독립 부분집합들의 합집합은 일차독립 + 증명(이중합) | Theorem 5.8 |
| c3-20 | THM 5.9 | L5 p8 – p9 | Theorem 5.9 (1)(2) + 증명 ((⇒) p8, (⇐)·(2) p9) | Theorem 5.9 |
| c3-21 | THM | L5 p10 상 | Test for diagonalization: (i) 특성다항식이 분해된다, (ii) 중복도 $= n - \operatorname{rank}(T-\lambda I)$ — 슬라이드에 증명 없음, 마커만 | — |
| c3-22 | REM 1 | L5 p10 중 | Remark 1: 고유공간 순서기저들의 합집합 $\beta$, $[T]_\beta$는 대각행렬 | Remark 1 |
| c3-23 | REM | L5 p10 하 – p11 | Step 1. – Step 4. 대각화 절차(Step 4의 좌표사상 $[\ ]_\alpha : V \to F^n$과 ⇒ 두 줄 포함) | — |
| c3-24 | EXAM 5 | L5 p12 | Example 5: $A = \begin{pmatrix}3&1&0\\0&3&0\\0&0&4\end{pmatrix}$ (1)–(3), 대각화가능하지 않음 | Example 5 |
| c3-25 | EXAM 6 | L5 p13 – p15 | Example 6 (1)–(6): $T(f(x)) = f(1)+f'(0)x+(f'(0)+f''(0))x^2$, $B=[T]_\alpha$, $E_{\lambda_1}$·$E_{\lambda_2}$·$\gamma$·$\beta$·$[T]_\beta$ | Example 6 |
| c3-26 | EXAM 7 | L5 p16 | Example 7: $A = \begin{pmatrix}0&-2\\1&3\end{pmatrix}$ (1)–(4), $A^n$ 닫힌 식 | Example 7 |

연습문제 (Friedberg §5.2 추천문제; 진술은 재서술, 풀이는 자체 작성):

| id | 배지 | 문항 | 유형 | 기준값(공개 풀이) |
|---|---|---|---|---|
| e3-1 | EX 5.2-1 | #1 (a)–(h) 참·거짓 | 풀이 | F F F T T F T T |
| e3-2 | EX 5.2-2 | #2 (a),(d),(e) 행렬의 대각화가능성 판정, Q·D | 풀이 | (a) 불가; (d) λ=3,3,−1 가능; (e) 분해 안 됨(ℝ) 불가 |
| e3-3 | EX 5.2-3 | #3 (a),(d),(e),(f) 연산자의 대각화가능성 | 풀이 | (a) 불가(λ=0만, dim E₀=1); (d) 0,1,2 가능; (e) 1∓i 가능(ℂ); (f) 1,1,1,−1 가능 |
| e3-7 | EX 5.2-7 | #7 A=(1 4;2 3), Aⁿ | 풀이 | λ=5,−1 — GROUND-TRUTH |
| e3-8 | EX 5.2-8 | #8 두 고유값, dim E_λ₁=n−1 ⇒ 대각화가능 | 증명 | |
| e3-9 | EX 5.2-9 | #9 (a) [T]_β 상삼각 ⇒ 특성다항식 분해 | 증명 | |
| e3-10 | EX 5.2-10 | #10 상삼각 [T]_β의 대각성분 = λ_i (m_i회) | 증명 | |
| e3-11 | EX 5.2-11 | #11 (a) tr(A)=Σm_iλ_i (b) det(A)=Πλ_i^{m_i} | 증명 | |
| e3-12 | EX 5.2-12 | #12 (a) E_λ(T)=E_{λ⁻¹}(T⁻¹) (b) T 대각화가능 ⇒ T⁻¹ 대각화가능 | 증명 | |
| e3-18 | EX 5.2-18 | #18 (a) 동시 대각화가능 연산자는 교환 (b) 행렬 | 증명 | 정의(#17)를 진술에 포함 |
| e3-19 | EX 5.2-19 | #19 T 대각화가능 ⇒ T, Tᵐ 동시 대각화가능 | 증명 | |

### ch04.html — 5.4 불변부분공간과 케일리-해밀턴 정리 / §5.4 Invariant Subspaces and the Cayley–Hamilton Theorem
Lecture 6·7 합본, 26장 (p1 제목 제외). 카드 21 (DEF 2, THM 6(LEM 1·COR 1 포함), REM 4, EXAM 9) + note 2 + 연습문제 7. 자체 증명: c4-8 Example 4 (3).
섹션: `§5.4 Invariant Subspaces and the Cayley–Hamilton Theorem · 불변부분공간과 케일리-해밀턴 정리` → `연습문제 · Exercises (Friedberg §5.4)`. Theorem 5.23은 p7(진술, c4-9)과 p20(재진술+증명, c4-18) 두 카드. Theorem 5.21은 p8 진술·p9 재진술+증명을 카드 하나(c4-12)로.

| id | 배지 | 슬라이드 | 한국어 제목 / English title (— Note = 원문 오류 주석) | src-ref |
|---|---|---|---|---|
| c4-1 | REM | p2 상 | 고유벡터가 생성하는 부분공간의 불변성 / An Eigenvector Spans a Subspace Mapped into Itself |  |
| c4-2 | DEF | p2 중 | $T$-불변 부분공간 / $T$-Invariant Subspace |  |
| c4-3 | EXAM 1 | p2 하 | $T$-불변 부분공간의 기본 예 / Basic Examples of $T$-Invariant Subspaces |  |
| c4-4 | EXAM 2 | p3 | $\mathbb{R}^3$ 위의 연산자의 불변 부분공간 / Invariant Subspaces of an Operator on $\mathbb{R}^3$ |  |
| c4-5 | DEF | p4 | 벡터가 생성하는 $T$-순환 부분공간 / The $T$-Cyclic Subspace Generated by a Vector — Note |  |
| c4-6 | EXAM 3 | p5 상 | $x$축과 같은 순환 부분공간 / A Cyclic Subspace Equal to the $x$-Axis |  |
| c4-7 | REM | p5 하 | $xy$-평면과 같은 순환 부분공간 / A Cyclic Subspace Equal to the $xy$-Plane |  |
| c4-8 | EXAM 4 | p6 | 미분연산자의 순환 부분공간 / Cyclic Subspaces of the Differentiation Operator |  |
| note04-1 | NOTE | p7 상 | (서술 단락) /  |  |
| c4-9 | THM 5.23 | p7 중 | 케일리-해밀턴 정리 / The Cayley–Hamilton Theorem |  |
| c4-10 | REM | p7 중하 | 행렬로 정의된 연산자에 대한 케일리-해밀턴 정리 / The Cayley–Hamilton Theorem for the Operator Defined by a Matrix |  |
| c4-11 | EXAM A | p7 하 | 2×2 행렬에 대한 케일리-해밀턴 정리의 확인 / Checking the Cayley–Hamilton Theorem for a 2×2 Matrix |  |
| note04-2 | NOTE | p8 상 | (서술 단락) /  |  |
| c4-12 | THM 5.21 | p8 하 + p9 | $T_W$의 특성다항식은 $T$의 특성다항식을 나눈다 / The Characteristic Polynomial of $T_W$ Divides That of $T$ |  |
| c4-13 | LEM | p10 | 블록 상삼각행렬의 행렬식 / The Determinant of a Block Upper Triangular Matrix — Note |  |
| c4-14 | EXAM | p11–p13 | $P_n(\mathbb{R})$ 위의 두 연산자와 순환 부분공간으로의 제한 / Two Operators on $P_n(\mathbb{R})$ and Their Restrictions to Cyclic Subspaces — Note |  |
| c4-15 | EXAM 5 | p14 – p15 상 | $\mathbb{R}^4$ 위의 연산자의 불변 부분공간 / An Invariant Subspace of an Operator on $\mathbb{R}^4$ — Note |  |
| c4-16 | REM | p15 하 – p16 상 | $T_W$를 이용한 $T$의 특성다항식 연구 / Using $T_W$ to Study the Characteristic Polynomial of $T$ |  |
| c4-17 | THM 5.22 | p16 – p20 상 | 순환 부분공간으로의 제한의 특성다항식 / The Characteristic Polynomial of the Restriction to a Cyclic Subspace — Note |  |
| c4-18 | THM 5.23 | p20 | 케일리-해밀턴 정리의 증명 / Proof of the Cayley–Hamilton Theorem |  |
| c4-19 | COR | p21 상 | 행렬에 대한 케일리-해밀턴 정리 / The Cayley–Hamilton Theorem for Matrices |  |
| c4-20 | EXAM 7 | p21 – p22 상 | 케일리-해밀턴 정리를 이용한 $A^{2024}$의 계산 / Computing $A^{2024}$ by the Cayley–Hamilton Theorem |  |
| c4-21 | EXAM 8 | p22 – p26 | 케일리-해밀턴 정리와 대각화를 이용한 $A^{10}$의 계산 / Computing $A^{10}$ by the Cayley–Hamilton Theorem and by Diagonalization — Note |  |

연습문제 (Friedberg §5.4 추천문제; 진술은 재서술, 풀이는 자체 작성):

| id | 배지 | 문항 | 유형 | 기준값 |
|---|---|---|---|---|
| e4-1 | EX 5.4-1 | Friedberg §5.4 #1 (a)–(g) — 참·거짓 판정 | 풀이 | F T F F T T T |
| e4-2 | EX 5.4-2 | Friedberg §5.4 #2 (c), (e) — 부분공간의 $T$-불변성 판정 | 풀이 | (c) 예 (e) 아니오 |
| e4-6 | EX 5.4-6 | Friedberg §5.4 #6 (a), (d) — $T$-순환 부분공간의 순서기저 | 풀이 | (a) {z,Tz,T²z} (d) {z,Tz} |
| e4-9 | EX 5.4-9 | Friedberg §5.4 #9 (a), (d) — 두 가지 방법으로 구하는 $T_W$의 특성다항식 | 풀이 | (a) −t³+3t²−3t (d) t²−3t |
| e4-10 | EX 5.4-10 | Friedberg §5.4 #10 (a), (d) — $T_W$의 특성다항식은 $T$의 특성다항식을 나눈다 | 풀이 | (a) t(t−1)(t²−3t+3) (d) t²(t−3)² |
| e4-13 | EX 5.4-13 | Friedberg §5.4 #13 · TF2 — $T$-순환 부분공간의 원소는 $g(T)(v)$ 꼴 | 증명 | 유한차원이면 deg g ≤ k−1로 유일(정리 5.22) |
| e4-17 | EX 5.4-17 | Friedberg §5.4 #17 — 행렬의 거듭제곱들이 생성하는 부분공간의 차원 | 증명 |  |
| e4-18 | EX 5.4-18 | Friedberg §5.4 #18 (a)–(c) — 특성다항식을 이용한 가역성과 역행렬 | 풀이 | (c) A⁻¹=(1 −1 −2;0 ½ 3/2;0 0 −1) |
| e4-21 | EX 5.4-21 | Friedberg §5.4 #21 · TF2 — 2차원 공간 위의 연산자는 순환이거나 스칼라배 | 증명 | 예: A=[[1,1],[0,1]], e₂는 생성원·e₁은 아님 |

### ch05.html — 6.1 내적과 노름 / §6.1 Inner Products and Norms
Section 6.1 강의 노트, 22장 (p1 제목 제외). 카드 28 (DEF 6, THM 2, REM 8(NOTE 1·RECALL 1 포함), EXAM 12) + note 4 + 연습문제 9.
섹션: `Chapter 6. Inner Product Spaces · 제6장 내적공간`(p2–4) → `§6.1 Inner Products and Norms · 내적과 노름`(p5–22) → `연습문제 · Exercises (Friedberg §6.1)`.

| id | 배지 | 슬라이드 | 한국어 제목 / English title (— Note = 원문 오류 주석) | src-ref |
|---|---|---|---|---|
| c5-1 | REM 1 | p2 | $\mathbb{R}^3$에서의 길이, 거리, 각 / Length, Distance, and Angle in $\mathbb{R}^3$ |  |
| c5-2 | REM 2 | p3 | $\mathbb{R}^n$에서의 길이와 각 / Length and Angle in $\mathbb{R}^n$ |  |
| note05-1 | NOTE | p4 상 | (서술 단락) /  |  |
| c5-3 | NOTE | p4 하 | 기본 가정: $F = \mathbb{R}$ 또는 $\mathbb{C}$ / Standing Assumption: $F = \mathbb{R}$ or $\mathbb{C}$ |  |
| note05-2 | NOTE | p5 상 | (서술 단락) /  |  |
| c5-4 | DEF | p5 중 | 내적 / Inner Product |  |
| c5-5 | REM | p5 하 | 첫째 성분에 대한 선형성 / Linearity in the First Component |  |
| c5-6 | EXAM 1 | p6 상 | $F^n$ 위의 내적 / An Inner Product on $F^n$ |  |
| c5-7 | DEF | p6 하 | 표준내적과 점곱 / The Standard Inner Product and the Dot Product |  |
| c5-8 | REM | p7 | 기저에 대한 내적의 행렬 / The Matrix of an Inner Product Relative to a Basis — Note |  |
| c5-9 | EXAM 1 | p8 | $F^n$ 위의 내적 (재방문) / An Inner Product on $F^n$ (Revisited) |  |
| c5-10 | EXAM 2 | p9 | 내적의 스칼라배 / Scalar Multiples of an Inner Product |  |
| c5-11 | EXAM 3 | p10 | $C([0,1])$ 위의 적분 내적 / An Integral Inner Product on $C([0,1])$ — Note |  |
| c5-12 | EXAM | p11 | 내적의 켤레는 내적이 아니다 / The Conjugate of an Inner Product Is Not an Inner Product |  |
| c5-13 | DEF | p12 상 | 켤레전치행렬 / Conjugate Transpose |  |
| c5-14 | EXAM 4 | p12 중 | 켤레전치행렬의 계산 / Computing a Conjugate Transpose |  |
| c5-15 | REM | p12 하 | $y^*x$로서의 표준내적 / The Standard Inner Product as $y^*x$ |  |
| c5-16 | EXAM 5 | p13 – p14 | $M_{n \times n}(F)$ 위의 프로베니우스 내적 / The Frobenius Inner Product on $M_{n \times n}(F)$ — Note |  |
| c5-17 | DEF | p15 상 | 내적공간 / Inner Product Spaces |  |
| c5-18 | EXAM | p15 하 | $C([-1,1])$ 위의 두 적분식 / Two Integral Pairings on $C([-1,1])$ — Note |  |
| c5-19 | THM 6.1 | p16 | 내적의 기본 성질 / Basic Properties of Inner Products — Note |  |
| c5-20 | DEF | p17 상 | 노름 (길이) / Norm (Length) — Note |  |
| c5-21 | EXAM 6 | p17 중 | 표준 노름은 유클리드 길이이다 / The Standard Norm Is the Euclidean Length |  |
| note05-3 | NOTE | p17 중하 | (서술 단락) /  |  |
| c5-22 | THM 6.2 | p17 하 – p19 상 | 노름의 성질: 코시-슈바르츠 부등식과 삼각부등식 / Properties of the Norm: Cauchy–Schwarz and Triangle Inequalities |  |
| c5-23 | EXAM 7 | p19 하 | $\mathbb{R}^n$에서의 코시-슈바르츠 부등식과 삼각부등식 / Cauchy–Schwarz and Triangle Inequalities in $\mathbb{R}^n$ |  |
| c5-24 | RECALL | p20 상 | $\mathbb{R}^2$, $\mathbb{R}^3$에서의 각과 수직 / Angle and Perpendicularity in $\mathbb{R}^2$ and $\mathbb{R}^3$ |  |
| c5-25 | DEF | p20 하 | 직교집합과 정규직교집합 / Orthogonal and Orthonormal Sets |  |
| c5-26 | REM | p21 상 | 크로네커 델타, 스칼라배, 정규화 / The Kronecker Delta, Scaling, and Normalizing — Note |  |
| c5-27 | EXAM 8 | p21 하 | $F^3$에서 직교집합의 정규화 / Normalizing an Orthogonal Set in $F^3$ |  |
| note05-4 | NOTE | p22 상 | (서술 단락) /  |  |
| c5-28 | EXAM 9 | p22 하 | 정규직교집합 $\{e^{int}\}$ / The Orthonormal Set $\{e^{int}\}$ — Note |  |

연습문제 (Friedberg §6.1 추천문제):

| id | 배지 | 문항 | 유형 | 기준값 |
|---|---|---|---|---|
| e5-1 | EX 6.1-1 | Friedberg §6.1 #1 (a)–(h) — 참·거짓 판정 | 풀이 | T T F F F F F T |
| e5-5 | EX 6.1-5 | Friedberg §6.1 #5 — 행렬로 주어진 $\mathbb{C}^2$ 위의 내적 | 풀이 | ⟨x,y⟩=6+21i |
| e5-8 | EX 6.1-8 | Friedberg §6.1 #8 (a)–(c) — 내적이 되지 못하는 함수 | 풀이 |  |
| e5-9 | EX 6.1-9 | Friedberg §6.1 #9 (a), (b) — 기저와의 내적 | 증명 |  |
| e5-10 | EX 6.1-10 | Friedberg §6.1 #10 — 피타고라스 정리 | 증명 |  |
| e5-11 | EX 6.1-11 | Friedberg §6.1 #11 — 평행사변형 법칙 | 풀이 |  |
| e5-13 | EX 6.1-13 | Friedberg §6.1 #13 — 두 내적의 합 | 증명 |  |
| e5-15 | EX 6.1-15 | Friedberg §6.1 #15 (a), (b) — 코시-슈바르츠 부등식과 삼각부등식에서의 등호 | 증명 | (b) 음이 아닌 실수배 — 게시 풀이 오류(ERRATA 41) |
| e5-17 | EX 6.1-17 | Friedberg §6.1 #17 · TF2 — 노름을 보존하는 연산자는 단사 | 증명 | 무한차원 반례: 유한지지 수열의 오른쪽 이동(전사 아님) |
| e5-18 | EX 6.1-18 | Friedberg §6.1 #18 · TF2 — ⟨T(x),T(y)⟩가 내적 ⇔ T 단사 | 증명 | (a)–(c)는 항상 성립, (d)만 단사와 동치 |
| e5-20 | EX 6.1-20 | Friedberg §6.1 #20 (a), (b) — 극화 항등식 | 증명 |  |

### ch06.html — 6.2 그람-슈미트 과정과 직교여공간 / §6.2 The Gram–Schmidt Process and Orthogonal Complements
**소스: Section 6.2.pdf (28장, 2026-10-08 게시; 강의일 표기 없음) + §6.2 풀이 PDF.** 2026-10-08 Codex(gpt-6-astra)가 A단계 전사·B단계 번역을 수행하고 Fable이 감독·검증. 카드 33(c6-1~c6-33) + note 3(note06-1~3: p4·p7·p12 서술 단락; p15 "◎ The Orthogonal Complement"는 문장 없는 소제목이라 카드 없음) + 연습문제 6(e6-*). 슬라이드에 풀이와 함께 수록된 Friedberg #6·#13·#23은 **강의 흐름 안의 ex-card(c6-30~32, 배지 EX 6.2-n, src-ref에 슬라이드 쪽 표기, 풀이 토글 = 슬라이드 Solution verbatim, qed 없음)**로 두었다. "Problem :" 환경(p16·p20)은 exam-card에 배지 `PROB`. 그림 2개(p7 그람-슈미트 삼각형, p16 사영)는 인라인 SVG로 양 패널에 복제. p17 "Some Useful Observations"는 정리 6.6 진술과 증명 사이에 있으나 별도 rem-card(c6-23)로 정리 뒤에 둠. ERRATA 47–51.

| id | 유형·배지 | 슬라이드 | 내용 | src-ref |
|---|---|---|---|---|
| c6-1 | RECALL | p2 | 내적과 정규직교집합 / Inner Products and Orthonormal Sets |  |
| c6-2 | DEF | p2 | 정규직교기저 / Orthonormal Basis |  |
| c6-3 | EXAM 2 | p3 | $\mathbb{R}^2$의 정규직교기저 / An Orthonormal Basis for $\mathbb{R}^2$ |  |
| c6-4 | REM | p3 | 기저에 대한 내적 / Inner Products Relative to a Basis |  |
| note06-1 | NOTE | p4 상 | 다음 정리와 그 따름정리들은 정규직교집합과 정규직교기저의 중요성을 보여 준다. |  |
| c6-5 | THM 6.3 | p4 | 직교집합을 이용한 벡터의 표현 / Representing a Vector in Terms of an Orthogonal Set — Proof toggle |  |
| c6-6 | COR 1 | p5 상 | 정규직교집합에 대한 전개 / Expansion in an Orthonormal Set |  |
| c6-7 | COR 2 | p5 하 | 직교집합의 일차독립성 / Linear Independence of an Orthogonal Set — Proof toggle |  |
| c6-8 | EXAM 3 | p6 | 정규화와 정규직교 전개 / Normalization and an Orthonormal Expansion |  |
| note06-2 | NOTE | p7 상 | 그람-슈미트 과정 |  |
| c6-9 | EXAM | p7 | 2차원에서의 그람-슈미트 과정 / Gram–Schmidt in Two Dimensions — SVG |  |
| c6-10 | THM 6.4 | p8–9 | 그람-슈미트 과정 / The Gram–Schmidt Process — Proof toggle — Note/역주 |  |
| c6-11 | REM | p9 하 | 그람-슈미트 과정의 명칭 / Naming the Gram–Schmidt Process |  |
| c6-12 | EXAM 4 | p10 | 4차원에서의 그람-슈미트 과정 / Gram–Schmidt in Four Dimensions |  |
| c6-13 | EXAM 5 | p11 | 다항식의 그람-슈미트 과정 / Gram–Schmidt for Polynomials |  |
| note06-3 | NOTE | p12 상 | 푸리에 계수 |  |
| c6-14 | THM 6.5 | p12 | 정규직교기저와 벡터의 전개 / Orthonormal Bases and Vector Expansions — Proof toggle |  |
| c6-15 | EXAM 6 | p13 | 이차다항식의 푸리에 계수 / Fourier Coefficients of a Quadratic Polynomial |  |
| c6-16 | COR | p14 상 | 정규직교기저에 대한 행렬의 성분 / Matrix Entries in an Orthonormal Basis — Proof toggle |  |
| c6-17 | DEF | p14 하 | 푸리에 계수 / Fourier Coefficients |  |
| c6-18 | DEF | p15 | 직교여공간 / Orthogonal Complement |  |
| c6-19 | REM | p15 | 직교여공간의 기본 성질 / Basic Properties of Orthogonal Complements |  |
| c6-20 | EXAM 9 | p15 하 | 좌표벡터의 직교여공간 / The Orthogonal Complement of a Coordinate Vector |  |
| c6-21 | PROB | p16 | 점과 평면 사이의 거리 / Distance from a Point to a Plane — Note/역주 — SVG |  |
| c6-22 | THM 6.6 | p17–18 | 직교분해 / Orthogonal Decomposition — Proof toggle |  |
| c6-23 | REM | p17 중 | 유용한 성질 / Some Useful Observations |  |
| c6-24 | COR | p19 | 부분공간에서 가장 가까운 벡터 / The Closest Vector in a Subspace — Proof toggle |  |
| c6-25 | DEF | p19 하 | 직교사영 / Orthogonal Projection |  |
| c6-26 | PROB | p20 | 점과 평면 사이의 거리 다시 구하기 / Distance from a Point to a Plane, Revisited |  |
| c6-27 | EXAM 10 | p21 | 삼차다항식의 이차다항식 공간 위로의 직교사영 / Projecting a Cubic Polynomial onto Quadratics |  |
| c6-28 | THM 6.7 | p22–23 | 정규직교집합의 확장과 직교여공간의 차원 / Extending Orthonormal Sets and Complementary Dimensions — Proof toggle — Note/역주 |  |
| c6-29 | EXAM | p24 | 단위벡터를 정규직교기저로 확장하기 / Completing a Unit Vector to an Orthonormal Basis — Note/역주 |  |
| c6-30 | EX 6.2-6 | p25 | 부분공간 밖의 벡터를 판별하기 / Detecting a Vector outside a Subspace — Solution toggle(슬라이드 풀이) | Friedberg §6.2 #6 · 강의 슬라이드 p.25 |
| c6-31 | EX 6.2-13 | p26 | 포함관계와 이중 직교여공간 / Inclusions and Double Orthogonal Complements — Solution toggle(슬라이드 풀이) — Note/역주 | Friedberg §6.2 #13 · 강의 슬라이드 p.26 |
| c6-32 | EX 6.2-23 | p27–28 | 무한차원에서의 반례 / An Infinite-Dimensional Counterexample — Solution toggle(슬라이드 풀이) | Friedberg §6.2 #23 · 강의 슬라이드 p.27 |
| c6-33 | REM | p28 하 | 유한차원 가정이 필요한 이유 / Why Finite Dimensionality Is Essential |  |

연습문제 (Friedberg §6.2 추천문제):

| id | 배지 | 문항 | 유형 | 기준값 |
|---|---|---|---|---|
| e6-1 | EX 6.2-1 | Friedberg §6.2 #1 (a)–(g) — 참·거짓 판정 | 풀이 | F T T F T F T |
| e6-2 | EX 6.2-2 | Friedberg §6.2 #2 (f), (g), (i) — 그람-슈미트 과정, 정규직교기저, 푸리에 계수 | 풀이 | GROUND-TRUTH §6.2 (게시 풀이와 일치) |
| e6-4 | EX 6.2-4 | Friedberg §6.2 #4 — ℂ³의 부분집합의 직교여공간 | 풀이 | S^⊥ = span{(i, −(1+i)/2, 1)} |
| e6-7 | EX 6.2-7 | Friedberg §6.2 #7 · TF2 — z ∈ W^⊥ ⇔ 기저 벡터 전부와 직교 | 증명 | 생성집합이면 충분(e6-9 계산의 근거) |
| e6-9 | EX 6.2-9 | Friedberg §6.2 #9 — W와 W^⊥의 정규직교기저 | 풀이 | {(i,0,1)/√2}; {(1,0,i)/√2, (0,1,0)} |
| e6-10 | EX 6.2-10 | Friedberg §6.2 #10 — W^⊥를 따르는 W 위로의 사영과 ‖T(x)‖≤‖x‖ | 증명 | |
| e6-11 | EX 6.2-11 | Friedberg §6.2 #11 · TF2 — AA* = I ⇔ 행이 ℂⁿ의 정규직교기저 | 증명 | (AA*)ᵢⱼ = ⟨rᵢ, rⱼ⟩; 열에 대해서도 동치(유니타리) |
| e6-15 | EX 6.2-15 | Friedberg §6.2 #15 (a) · TF2 — 파르스발 항등식 | 증명 | (b)는 TF2에 없음 — 참고에서 좌표벡터 해석만 언급 |
| e6-16 | EX 6.2-16 | Friedberg §6.2 #16 (a), (b) — 베셀 부등식과 등호 조건 | 증명 | |

### ch07.html — 6.3 선형연산자의 수반 / §6.3 The Adjoint of a Linear Operator
**소스: Section 6.3.pdf (38장, 2026-10-29 게시; 강의일 표기 없음).** 2026-10-29 신설. Opus 빌더 2개(p2–23 / p24–38)가 조각 파일에 en 전사, Sonnet 번역가 2개가 ko 번역, Opus(메인 루프)가 계획·기준값·검토. 카드 34(c7-1~c7-34) + note 3(note07-1 p2–4 도입 — 정리 A·B(§6.4 예고, 증명 없음)는 카드로 만들지 않고 노트 안에 둠 / note07-2 p5 하 / note07-3 p6). 슬라이드에 실린 Friedberg §6.2 #23(재수록, 진술만 → ch06 c6-32 풀이 링크)·§6.3 #24(슬라이드 Solution은 (c)만 → (a)(b) Note/역주 보충)는 강의 흐름 안의 ex-card(c7-9·c7-10). "Problem :"·"Problem Introduction :"·"Next Problem :"은 exam-card 배지 `PROB`, "Notation :"은 def-card 배지 `NOTATION`. 정리 6.9의 Remark 2(p10 중간)는 증명 뒤 별도 카드(c7-6), 정리 6.13 진술(p34)은 보조정리 A·B 뒤 p37 위치에 증명과 함께 한 번만(c7-33). Remark 번호가 p31에서 1로 다시 시작해 REM 1 배지가 둘(c7-4·c7-28). 그림 1개(p24 최소제곱 산점도)는 인라인 SVG로 양 패널에 복제. 표 2개(c7-3 정리 6.8/예 1 대조, c7-29 근사 비교). 이 단원 추천 연습문제(e7-*)는 아직 없음 — 풀이 PDF가 오면 연습문제 섹션 신설. ERRATA 54–59.

| id | 유형·배지 | 슬라이드 | 내용 | src-ref |
|---|---|---|---|---|
| note07-1 | NOTE | p2–4 | 6.3절 도입 (정리 A·B 예고 포함) |  |
| c7-1 | RECALL | p5 상 | 켤레전치행렬 / The Conjugate Transpose of a Matrix |  |
| note07-2 | NOTE | p5 하 | 이 절의 목표 |  |
| note07-3 | NOTE | p6 | 내적공간 위의 선형함수 |  |
| c7-2 | THM 6.8 | p7 | 선형함수의 내적 표현 / Representing a Linear Function by an Inner Product — Proof toggle |  |
| c7-3 | EXAM 1 | p8 | 정리 6.8의 벡터 $y$ 구하기 / Finding the Vector $y$ of Theorem 6.8 — 표(정리 6.8 / 예 1 대조) |  |
| c7-4 | REM 1 | p9 | 수반연산자 만들기 / Constructing the Adjoint |  |
| c7-5 | THM 6.9 | p10–12 | 수반연산자의 존재성과 유일성 / Existence and Uniqueness of the Adjoint — Proof toggle (존재성 p10 · 유일성 p11 · 선형성 p12) — Note/역주 |  |
| c7-6 | REM 2 | p10 중 | 연산자의 수반 / The Adjoint of an Operator |  |
| c7-7 | REM 3 | p13 | 내적 안에서 연산자 옮기기 / Moving an Operator across the Inner Product |  |
| c7-8 | REM 4 | p14 | 무한차원 내적공간의 수반연산자 / Adjoints on Infinite-Dimensional Spaces |  |
| c7-9 | EX 6.2-23 | p15 상 | 무한차원에서의 반례 (다시 보기) / An Infinite-Dimensional Counterexample (Revisited) — 진술만, Note(풀이는 ch06 c6-32) | Friedberg §6.2 #23 · 강의 슬라이드 p.15 |
| c7-10 | EX 6.3-24 | p15 하–16 | 수반연산자가 없는 연산자 / An Operator with No Adjoint — Solution toggle(슬라이드 풀이) — Note/역주((a)(b) 보충) | Friedberg §6.3 #24 · 강의 슬라이드 p.15–16 |
| c7-11 | THM 6.10 | p17 상 | 정규직교기저에 대한 수반연산자의 행렬 / The Matrix of the Adjoint in an Orthonormal Basis — Proof toggle |  |
| c7-12 | COR | p17 하 | $L_A$의 수반연산자 / The Adjoint of $L_A$ — Proof toggle |  |
| c7-13 | EXAM 2 | p18 | $\mathbb{C}^2$ 위의 수반연산자 계산 / Computing an Adjoint on $\mathbb{C}^2$ |  |
| c7-14 | THM 6.11 | p19–21 | 수반연산자의 성질 / Properties of the Adjoint — Proof toggle (진술은 3장에 반복 인쇄, 1회 전사) |  |
| c7-15 | REM 5 | p22 | 무한차원에서의 수반연산자 / Adjoints in the Infinite-Dimensional Case |  |
| c7-16 | COR | p23 | 켤레전치행렬의 성질 / Properties of the Conjugate Transpose — Proof toggle ((3)만) |  |
| c7-17 | PROB | p24 | 최소제곱 근사 문제의 도입 / Introducing the Least Squares Problem — SVG |  |
| c7-18 | REM 6 | p25 | 오차제곱합과 최소제곱직선 / The Sum of Squared Errors and the Least Squares Line |  |
| c7-19 | PROB | p26 상 | 최소제곱 문제 / The Least Squares Problem |  |
| c7-20 | NOTATION | p26 중 | $F^n$의 표준내적 기호 / The Standard Inner Product on $F^n$ |  |
| c7-21 | LEM 1 | p26 하 | 내적 안에서 행렬 옮기기 / Moving a Matrix across the Inner Product — Proof toggle |  |
| c7-22 | LEM 2 | p27 상 | $A^*A$의 계수 / The Rank of $A^*A$ — Proof toggle |  |
| c7-23 | COR | p27 하 | $A^*A$의 가역성 / Invertibility of $A^*A$ — Note/역주(보충 S2: 증명) |  |
| c7-24 | PROB | p28 | 최소제곱 문제의 해법 / Solving the Least Squares Problem |  |
| c7-25 | PROB | p29 상 | 정규방정식의 유도 / Deriving the Normal Equation |  |
| c7-26 | THM 6.12 | p29 하 | 최소제곱 근사 / Least Squares Approximation |  |
| c7-27 | EXAM | p30 | 최소제곱직선 구하기 / Finding the Least Squares Line |  |
| c7-28 | REM 1 | p31 | 자료의 시각을 평균 0으로 옮기기 / Centering the Data Times — Note/역주(E2) |  |
| c7-29 | EXAM | p32–33 | 최소제곱 이차다항식 / The Least Squares Quadratic — 비교 표 — Note/역주(E3) |  |
| c7-30 | PROB | p34 상 | 최소해 문제 / The Minimal Solution Problem — Note/역주(E5) |  |
| c7-31 | LEM A | p35 | $N(A)^\perp$ 위로의 사영과 최소해 / Minimal Solutions via Projection onto $N(A)^\perp$ — Proof toggle |  |
| c7-32 | LEM B | p36 | $N(A)^\perp = R(A^*)$ / $N(A)^\perp = R(A^*)$ — Proof toggle — Note/역주(E6) |  |
| c7-33 | THM 6.13 | p34 하 · p37 | 최소해의 존재성과 유일성 / Existence and Uniqueness of the Minimal Solution — Proof toggle (진술은 p34·p37 두 번 인쇄, 한 번만 전사) |  |
| c7-34 | EXAM 3 | p38 | 최소해 구하기 / Finding a Minimal Solution — Note/역주(E4) |  |

### ch08.html — 6.4 정규연산자와 자기수반연산자 / §6.4 Normal and Self-Adjoint Operators
**소스: Section 6.4.pdf (19장, 2026-11-10 게시; 강의일 표기 없음).** 2026-11-10 신설. Opus(메인 루프)가 계획·기준값·en 전사, Sonnet 번역가 1개가 ko 번역. 카드 18(c8-1~c8-18) + note 2(note08-1 p6 상단 박스 = 길잡이 문제 재수록 / note08-2 p13 서술 + Example 1 재수록 박스). "Proposition (★) :"은 thm-card 배지 `PROP ★`(신규). 슬라이드의 글 상자는 `div.formal-box`(style.css에 있던 규칙, la2 첫 사용). 보조정리(p14–15)는 정리 6.17 진술(p14)보다 먼저 두고, 정리 6.17은 p16의 진술 재수록·증명과 함께 한 카드(c8-15). 이 단원 추천 연습문제(e8-*)는 아직 없음. ERRATA 61–66.

| id | 유형·배지 | 슬라이드 | 내용 | src-ref |
|---|---|---|---|---|
| c8-1 | RECALL | p2 | 대각화가능성과 이 절의 길잡이 문제 / Diagonalizability and the Guiding Problem of This Section — (2) 정리 5.9 빈칸 Note/역주(ERRATA 61) |  |
| c8-2 | LEM | p3 | $T$의 고유값과 $T^*$의 고유값 / Eigenvalues of $T$ and of $T^*$ — Proof toggle — Note/역주(ERRATA 62) |  |
| c8-3 | THM 6.14 | p4–5 | 슈어 정리 / Schur's Theorem — Proof toggle (p4 Claim ★ · p5 계속) — Note/역주(ERRATA 63) |  |
| note08-1 | NOTE | p6 상 | 이 절의 길잡이 문제 (박스 재수록) |  |
| c8-4 | PROP ★ | p6 중 | 정규직교 고유기저가 있으면 $TT^* = T^*T$ / An Orthonormal Basis of Eigenvectors Forces $TT^* = T^*T$ — Proof toggle |  |
| c8-5 | DEF | p6 하 | 정규연산자와 정규행렬 / Normal Operators and Normal Matrices |  |
| c8-6 | REM | p7 상 | 정규성과 정규직교기저에 대한 행렬 / Normality and the Matrix in an Orthonormal Basis |  |
| c8-7 | EXAM 1 | p7 중 | 회전변환은 정규이다 / A Rotation Is Normal |  |
| c8-8 | EXAM 2 | p7 하 | 실 반대칭행렬은 정규이다 / Real Skew-Symmetric Matrices Are Normal |  |
| c8-9 | THM 6.15 | p8 | 정규연산자의 성질 / Properties of Normal Operators — Proof toggle — Note/역주(보충) |  |
| c8-10 | THM 6.16 | p9 | 복소 내적공간에서의 정규직교 고유기저 / Orthonormal Eigenbases in Complex Inner Product Spaces — Proof toggle — Note/역주(ERRATA 64) |  |
| c8-11 | RECALL | p10 | 내적공간 $H$와 정규직교집합 $\{e^{int}\}$ / The Inner Product Space $H$ and the Orthonormal Set $\{e^{int}\}$ — §6.1 재수록(ch05 note05-4·c5-28), 박스 Example 9 — Note/역주(ERRATA 65) |  |
| c8-12 | EXAM 3 | p11–12 | 고유벡터가 없는 정규연산자 / A Normal Operator with No Eigenvectors — Note/역주(보충) |  |
| note08-2 | NOTE | p13 상 | 정규성만으로는 실 내적공간의 정규직교 고유기저가 보장되지 않음 + Example 1 박스 재수록 — Note/역주(보충) |  |
| c8-13 | DEF | p13 하 | 자기수반연산자와 자기수반행렬 / Self-Adjoint Operators and Self-Adjoint Matrices |  |
| c8-14 | LEM | p14 하–15 | 자기수반연산자의 고유값과 특성다항식 / Eigenvalues and the Characteristic Polynomial of a Self-Adjoint Operator — Proof toggle ((a) p14 · (b) p15) — Note/역주(보충) |  |
| c8-15 | THM 6.17 | p14 상 · p16 | 실 내적공간에서의 정규직교 고유기저 / Orthonormal Eigenbases in Real Inner Product Spaces — Proof toggle (진술 p14·p16 두 번 인쇄, 한 번만 전사) — Note/역주(보충) |  |
| c8-16 | EXAM 4 | p17 | 실대칭행렬과 복소대칭행렬 / Real Symmetric versus Complex Symmetric Matrices |  |
| c8-17 | EXAM 1 | p18 | 대칭이 아닌 행렬의 고유벡터 / Eigenvectors of a Non-Symmetric Matrix — Note/역주(ERRATA 66) |  |
| c8-18 | EXAM 2 | p19 | 대칭행렬의 정규직교 고유기저 / An Orthonormal Basis of Eigenvectors for a Symmetric Matrix — Note/역주(보충) |  |

**예제 변형 연습문제 (2026-11-16, 사용자 "6.4 예제 숫자 바꿔서 연습문제 만들어줘"):** 단원 끝 섹션 "연습문제 · 예제 변형" = note08-3(자작 안내) + v8-1~v8-7(배지 `변형 n`, src-ref `원본 p.N Example n`, 심화 표시는 v8-3·v8-4·v8-7). 원본: v8-1←p7 예 1(A=(3 −4;4 3)), v8-2←p7 예 2(반대칭 (0 3 0;−3 0 4;0 −4 0), 고유값 0·±5i), v8-3←p11–12 예 3(T(f)=f₃f, U(f)=(f₁+f₋₁)f 자기수반·고유벡터 없음), v8-4←p17 예 4(A=(1 i;i 2) 비정규, B=(1 i;i 1) 정규·비자기수반, C=(2 1+i;1−i 3) 자기수반), v8-5←p18 예 1((2 1 1;0 3 1;0 0 4)), v8-6←p19 예 2((2 0 2;0 3 0;2 0 5), 고유값 1·3·6), v8-7←p19 예 2 심화((2 1 1;1 2 1;1 1 2), 중복 고유값 GS). sympy 검산 + Opus 검증 1회(CRITICAL 0, MAJOR 1 = v8-7 특성다항식 계산 생략 → 보충, MINOR 반영). 규약 주석 12번.

### ch09.html — 6.5 유니타리 연산자와 직교연산자 / §6.5 Unitary and Orthogonal Operators and Their Matrices
**11/26 수정본(`Section 6.5 - Revision.pdf`, 48장, 2026-12-03 반영; `src/Section 6.5.pdf`를 수정본으로 교체):** p24–28 5장 신설 — Summary I($\mathbb{R}$: 정리 5.9·6.17·따름정리 1) → c9-18, Summary II($\mathbb{C}$: 정리 5.9·6.16·따름정리 2) → c9-19, p26 정리 6.18 재수록(p6과 동일, 미전사) + Corollary of Theorem 6.18($F=\mathbb{R}$, 직교성 보존 ⇒ $TT^*=T^*T=cI$)과 증명(p27–28) → c9-20, p28 Remark(각 보존) → c9-21. 기존 c9-18~34 → c9-22~38, 슬라이드 번호 p24–43 → p29–48(주석·본문·src-ref). 나머지 43장은 11/24판과 내용 동일(120dpi 픽셀 비교, 차이 7장은 글꼴 렌더링뿐) → 기존 ERRATA 그대로, 쪽 번호만 수정본 기준으로 고침. 새 ERRATA 87–88. 카드 38(환경 37 + 연습문제 1), 토글 각 16. 아래 빌더 A·B 인벤토리는 11/24판 기준 기록이다(빌더 B의 id·쪽 번호는 수정본에서 각각 +4·+5).

11/24판: Section 6.5 노트 43장(11/24 게시, HWP 조판 — 텍스트 추출 불가 → 110dpi 시각 전사). p1 표지(카드 없음). 메인 루프가 슬라이드를 읽고 경계(p23 Corollary 2 / p24 Example 2)를 정한 뒤 Opus 빌더 2개 병렬(A: p2–23 → c9-1~17·note09-1, B: p24–43 → c9-18~34·note09-2~3; en 전사와 ko 번역·Note/역주를 함께 작성), assemble.py로 조립, Opus 적대적 검증 1회(MUST 0, SHOULD 1·NIT 4 반영). 카드 34(환경 33 + 연습문제 1), 토글 각 15. ERRATA 67–86. 정리 6.18은 진술 c9-6, 행렬판 증명(p8–10 박스)은 c9-7 REM 안, 연산자판 재진술·증명(p15–18)은 c9-12. 연습문제 11(c9-34)은 슬라이드가 교재 문장을 그대로 실어 진술만 다시 서술.
같은 작업에서 기존 단원의 표시 버그 수정: aligned/gathered 바로 뒤의 대괄호 식(예: [TT*]_β)을 MathJax가 선택 인자로 먹어 사라짐(공백이 있어도 마찬가지) → ch02·ch04·ch06·ch08 12곳을 빈 그룹 {} 뒤로 옮김(커밋 a09ac97).

#### 11/26 수정본 추가 카드 (p24–28)

| id | 유형·배지 | 슬라이드 | 내용 | 증명 |
|---|---|---|---|---|
| c9-18 | SUMMARY I | p24 | $\mathbb{R}$, $n$차원: (1) 정리 5.9(고유기저 ⇔ 분해 + $m_i=\dim N(T-\lambda_iI)$), (2) 정리 6.17(정규직교 고유기저 ⇔ $T=T^*$), (3) 따름정리 1(+ 절댓값 1 ⇔ $T=T^*$·길이 보존) | 요약 + Note |
| c9-19 | SUMMARY II | p25 | $\mathbb{C}$: 특성다항식 분해, (1) 정리 5.9, (2) 정리 6.16(⇔ 정규), (3) 따름정리 2(⇔ 유니타리) | 요약 + Note |
| c9-20 | COR | p26–28 | Corollary of Theorem 6.18: $F=\mathbb{R}$, $\langle x,y\rangle=0 \Rightarrow \langle T(x),T(y)\rangle=0$이면 $TT^*=T^*T=cI$ ($c\in\mathbb{R}$) | 원문 증명 (i)–(iii) + Note (ERRATA 87–88) |
| c9-21 | REM | p28 | $TT^*=T^*T=cI$이면 $S=\frac{1}{\sqrt c}T$로 $\cos\theta$ 보존 → $T$는 각 보존 | 원문 + Note |

<details><summary>빌더 A 인벤토리</summary>

#### Builder A: inventory for slides 1–23 (§6.5 → ch09)

##### Slide range
The brief's split puts Corollary 2 on slide 22 and Example 2 on slide 23. The actual images are one slide later:
- p.20 = Corollary 1
- p.21 = Example on ℝ⁴
- p.22 = Example on ℝⁿ (missing from the brief's list)
- p.23 = Corollary 2 with its proof
- p.24 = Example 2 (rotation by θ)

I followed the brief's content boundary ("through Corollary 2 and its proof"), so frag-A covers p.2–p.23. frag-B already in s65/ starts at p.24 with Example 2 (c9-101), so nothing is missing and nothing is duplicated.

The brief's "Known so far" list also left out p.15–p.19. Those slides restate Theorem 6.18 with a Proof Plan, prove it directly for operators (p.16–18) and give an operator Lemma (p.19). Corollary 1 is on p.20.

p.1 is the title page and has no card. The red header on p.2, "Section 6.5. Unitary and orthogonal operators and their matrices", is the section title; the supervisor should add the `div.section-title`.

##### Arrangement for Theorem 6.18
The slides prove Theorem 6.18 twice:
- matrix form for T = L_A: p.7–p.10, with the matrix Lemma on p.11
- operator form: p.15–p.18, with the operator Lemma on p.19

The supervisor suggested proving it in matrix form plus a Note. Because p.15–19 already contain a full operator proof, I did this instead:
- **c9-6 (THM 6.18, p.6):** the statement. Its proof toggle holds only a pointer (Note/역주) to both proofs.
- **c9-7 (REM, p.7):** Remarks (1) and (2). Its proof toggle holds the five boxed matrix implications from p.8–10, each as a `div.formal-box` followed by its proof. Slide comments p.8, p.9 and p.10 are inside the toggle in both panels.
- **c9-12 (THM 6.18 again, p.15):** the restated theorem. The toggle holds the Proof Plan (as an `array`) and the five operator-version boxes and proofs from p.16–18, with slide comments inside.
  - The TOC therefore lists THM 6.18 twice. The second entry is titled "정리 6.18 (다시 보기)와 증명 / Theorem 6.18 (Restated) and Its Proof", following the ch05 "(재방문)" and ch07 "(다시 보기)" precedent.
  - I did not use the ch07/ch08 "state it once at the proof location" convention: moving the p.6 statement down to p.15 would push it nine slides down, below the Remarks that already cite it.
- **Both lemmas (c9-8 matrix, c9-13 operator)** stay in slide order, after the proofs that cite them, with forward links.

##### Card table

| id | badge | slide(s) | content | proof status |
|---|---|---|---|---|
| c9-1 | RECALL 1 | p.2 | Linear transformation = preserves vector-space structure | no proof (recall) |
| note09-1 | NOTE | p.2 | Guiding Problem of Section 6.5; statements (i) TT*=T*T=I, (ii) ⟨Tx,Ty⟩=⟨x,y⟩, (iii) ‖Tx‖=‖x‖ "are equivalent (see Theorem 6.18)" | n/a; our Note: finite-dim assumption; these are (i),(ii),(v) of Thm 6.18 |
| c9-2 | RECALL 2 | p.3 | (1) Def normal + Thm 6.16 (F=ℂ); (2) Def self-adjoint + Thm 6.17 (F=ℝ) | recall, links to ch08 c8-5/c8-10/c8-13/c8-15; our Note on the omitted finite-dim hypothesis |
| c9-3 | DEF | p.4 | unitary (F=ℂ) / orthogonal (F=ℝ) operator: ‖T(x)‖=‖x‖ on finite-dim V | definition |
| c9-4 | EXAM | p.4 | (1) rotations and reflections in ℝ² are orthogonal; (2) T(f)=hf on H with h·h̄=1 is unitary | ours: Note adds the length computations for rotation and reflection, plus the infinite-dimensional caveat (isometry; T onto; T* = multiplication by h̄) |
| c9-5 | EXAM | p.5 | T(e1)=e2, T(e2)=e3, T(e3)=e1: (1) preserves norm and inner product; (2) eigenvalue 1, f(t)=−(t−1)(t²+t+1); (3) [T][T]*=I₃ | original + our Note |
| c9-6 | THM 6.18 | p.6 | (i)–(v) equivalent | toggle = pointer to c9-7/c9-8 and c9-12/c9-13 |
| c9-7 | REM | p.7–p.10 | (1) [T*]_β=[T]*_β; (2) matrix version (i)–(v) for L_A; toggle: five boxed implications | (i)⇒(ii) Easy, (ii)⇒(iii) Easy, (iii)⇒(iv) Obvious → original + our Note; (iv)⇒(v) original + short Note; (v)⇒(i) original + our Note completing A*A=I ⇒ AA*=I |
| c9-8 | LEM | p.11 | B self-adjoint matrix, ⟨x,Bx⟩=0 ∀x ⇒ B=O | original + our Note (why the eigenbasis exists over ℝ/ℂ, 0_V, columns) |
| c9-9 | REM | p.12–p.13 | (1) rotation by 90°: ⟨v,Tv⟩=0, T≠0, not self-adjoint; (2) ℝ^{2m} analogue; (Continued) (3) anti-symmetric A ⇒ ⟨Ax,x⟩=0 | original + our Note |
| c9-10 | REM | p.14 | real symmetric A: ⟨x,Ax⟩=0 ∀x ⇔ A=O | original + our Note |
| c9-11 | CLAIM | p.14 | A real: anti-symmetric ⇔ ⟨x,Ax⟩=0 ∀x | (i)⇒(ii) "Okay." → our Note; (ii)⇒(i) original + Note |
| c9-12 | THM 6.18 | p.15–p.18 | restated theorem + Proof Plan + operator proof (5 boxes) | (i)⇒(ii), (ii)⇒(iii), (iv)⇒(v), (v)⇒(i) original + Note; (iii)⇒(iv) "Obvious." → our Note |
| c9-13 | LEM | p.19 | U self-adjoint operator, ⟨x,U(x)⟩=0 ∀x ⇒ U=T₀ | original + our Note |
| c9-14 | COR 1 | p.20 | real V: orthonormal eigenbasis with abs-value-1 eigenvalues ⇔ T self-adjoint and orthogonal | original + our Note |
| c9-15 | EXAM | p.21 | T on ℝ⁴ with eigenvalues 1,1,−1,−1 on an orthonormal γ; [T]_β = Q[T]_γQ^{-1} = Q[T]_γQ^t | original + our Note (why, QQ*=I, concrete example) |
| c9-16 | EXAM | p.22 | general ℝⁿ: A=[T]_std = Q·diag(I_m, −I_{n−m})·Q^t | original + our Note |
| c9-17 | COR 2 | p.23 | complex V: orthonormal eigenbasis with \|λ\|=1 ⇔ T unitary | original + our Note (corrects the theorem citation) |

**Totals:** 17 cards (c9-1 … c9-17) and 1 note (note09-1); 17 TOC entries in toc-A.html.

##### Source errors (en kept verbatim; ko corrected with 역주)

| # | slide | quote | correction | handled in |
|---|---|---|---|---|
| 1 | p.2 | "T : V → W is call a linear transformation" | "is called" | c9-1 Note/역주 |
| 2 | p.3 | Recall 2 states Theorems 6.16 / 6.17 for any inner product space V | both need V finite-dimensional (ch08 c8-10, c8-15) | c9-2 Note/역주 |
| 3 | p.3 | "(2) Definitions. :" introducing one definition | singular (trivial) | c9-2 Note/역주 |
| 4 | p.4 | "…inner product space V over F. such that ‖T(x)‖ = ‖x‖…" | stray period; one sentence | c9-3 Note/역주 |
| 5 | p.4 | Example (2) calls T on H (infinite-dimensional) unitary, but the Definition is only for finite-dimensional V | in infinite dimension: isometry, and unitary only if also onto; T is onto (T(h̄f)=f), and T* = multiplication by h̄ | c9-4 Note/역주 |
| 6 | p.5 | "v = e1+e2+e3 is an eigenvalue of T" | eigenvector | c9-5 Note/역주 |
| 7 | p.6, p.15 | "(iv) There exists an orthonormal basis β is for V" | drop "is" | c9-6, c9-12 Note/역주 |
| 8 | p.7, p.8, p.9 | matrix (iv) "β = {v1,…,vn} is for F^n" | drop "is" | c9-7 Note/역주 |
| 9 | p.7 | "the corresponding linear operator F^n" | "linear operator on F^n" | c9-7 Note/역주 |
| 10 | p.10 | "Thus, it is necessary to show that…" | means "it suffices to show"; the slide also stops before the last step A*A=I_n ⇒ AA*=I_n (square matrix) | c9-7 Note/역주 completes it |
| 11 | p.11 | "Bx = 0_V for all x ∈ β" (V is not defined in the matrix lemma) | 0_{F^n} | c9-8 Note; ko writes 0_{F^n} |
| 12 | p.12 | "which is not self-adjoint which satisfies" | "…and satisfies"; also "for each m ≥ 2", though the construction works for m = 1 too | c9-9 Note/역주 |
| 13 | p.14 | Claim (ii) "⟨x,Ax⟩ = 0 for all x∈ℝⁿ" has no final period | trivial; inventory only | — |
| 14 | p.17 | "⟨a1x1 +··· anxn, a1x1 +··· anxn⟩" (checked at 250 dpi) | missing "+" before a_nx_n | c9-12 Note/역주 |
| 15 | p.21 | "(i.e., T = T* and ‖T(x)‖ = ‖x‖ for all x ∈ V.)" where the space is ℝ⁴ | V = ℝ⁴ | c9-15 Note; ko writes ℝ⁴ |
| 16 | p.23 | Corollary 2, (ii)⇒(i): "Since T is unitary, by Theorem 6.17, V has an orthonormal basis…" | should be Theorem 6.16 (V complex; unitary ⇒ TT*=T*T=I by Thm 6.18 ⇒ normal) | c9-17 Note/역주 |

On error 16: in the en panel I left "Theorem 6.17" unlinked so the link does not send readers to the wrong theorem. The Note links Theorem 6.16 (ch08#c8-10). The ko panel says 정리 6.16, linked.

**Not errors, but filled in by Notes:**
- p.8 "Easy." ×2, "Obvious."; p.14 "Okay."; p.16 "Obvious." — complete arguments added.
- p.5 (3): "[T][T]* = I₃ and hence [T]*[T] = I₃" is justified by the one-sided-inverse fact.
- p.21 and p.22: "QQ* = I since γ (β) is orthonormal". Orthonormal columns give Q*Q = I directly; QQ* = I then follows because Q is square.

**Possible bug in deployed ch08, outside my scope.** ch08.html lines 453 and 472 (c8-4, both panels) contain `$$\begin{aligned}[TT^*]_\beta …`. MathJax's `aligned` takes an optional `[pos]` argument (AmsEqnArray calls GetBrackets), so `[TT^*]` is probably swallowed and "[TT*]" vanishes from the rendered line. I avoided this in frag-A with `\begin{aligned}{}[T]_\beta` (c9-15, both panels). The fix for ch08 would be the same `{}` insertion. I could not confirm this by rendering (see below).

##### Arithmetic verified (sympy)
- **p.5:**
  - det([[−t,0,1],[1,−t,0],[0,1,−t]]) = 1 − t³ = −(t−1)(t²+t+1)
  - M·Mᵗ = Mᵗ·M = I₃, and Mᵗ equals the second factor shown on the slide
  - M(1,1,1)ᵗ = (1,1,1)ᵗ
  - T(a,b,c) = (c,a,b), and ⟨Tx,Ty⟩ = ad+be+cf
- **p.12:**
  - ⟨(a,b), (−b,a)⟩ = 0
  - for m = 3, Σ aᵢ·T(a)ᵢ = 0 with T(a) = (a2, −a1, a4, −a3, a6, −a5)
- **p.4 Note:**
  - ‖rotation(x)‖² = a²+b²
  - ‖2⟨x,u⟩u − x‖² − ‖x‖² = 8ab·u1u2(u1²+u2²−1), which is 0 for a unit vector u
- **p.21/p.22:** with Q the normalized 4×4 Hadamard matrix (columns ½(1,1,1,1), ½(1,−1,1,−1), ½(1,1,−1,−1), ½(1,−1,−1,1)) and D = diag(1,1,−1,−1):
  - QᵗQ = QQᵗ = I and Q⁻¹ = Qᵗ
  - A = QDQᵗ is symmetric, AAᵗ = I, and AQ = QD
  - A = [[0,0,1,0],[0,0,0,1],[1,0,0,0],[0,1,0,0]] (used as the example in the c9-15 Note)
- **p.13:** x^t(Ax) = (A^t x)^t x = −(Ax)^t x for A^t = −A, checked symbolically by hand (trivial).

##### Static checks on frag-A.html
- Tags (div, p, span, button, em, strong, a) are balanced.
- No `<` + letter inside math, and no bare `&`.
- `$` parity holds on every line.
- Braces, `\left`/`\right` and `\begin`/`\end` are balanced in all 1451 math segments.
- A MathJax render check was attempted but not completed: headless Chrome via print/node_modules/puppeteer-core could not load the MathJax CDN within 120 s (no network in the sandbox), and there is no local MathJax copy.

##### Terminology choices
- unitary operator = 유니타리 연산자 (spaced, as in ch06 "유니타리 행렬"); orthogonal operator = 직교연산자 (compound, like 정규연산자 and 자기수반연산자). Both match the GLOSSARY unit title "유니타리 연산자와 직교연산자".
- T₀ / zero operator = 영사상 (la2 §5.4 glossary).
- anti-symmetric = 반대칭행렬 (same as skew-symmetric).
- isometry = 등거리사상 (new; appears only in c9-4's 역주).
- Guiding Problem of Section 6.5 = 6.5절의 길잡이 문제.
- Proof Plan = 증명 계획.
- Remark (Continued) = 주의 (계속).
- Easy. / Obvious. / Okay. = 쉽다. / 자명하다. / 바로 확인된다.
- Badge CLAIM uses thm-card with `span.thm-num`, per the brief.

</details>

<details><summary>빌더 B 인벤토리 (id는 조립 후 번호)</summary>

#### Builder B inventory: §6.5 slides p.24–43 (frag-B.html)

##### Slide numbering vs. the brief
The brief's "Known so far" list is one slide off from p.21 onward. The actual images are:
p-21 = Example (T on ℝ⁴), p-22 = Example (general ℝⁿ, ±1 eigenvalues), **p-23 = Corollary 2 + proof**, p-24 = Example 2 (rotation).
Builder A's frag-A.html (17:13 version) already has Corollary 2 as **c9-17 (COR 2, Slide p.23)**, including the "Theorem 6.17 → 6.16" fix. To avoid a duplicate card, frag-B **starts at p.24 (Example 2)**. My own Corollary 2 draft was dropped.

##### Cards (ids before the supervisor renumbers them; the assembler maps c9-1NN → c9-(na+NN))

| id | badge | slide(s) | content | proof status |
|---|---|---|---|---|
| c9-18 | EXAM 2 | p.24 | rotation by θ (0<θ<π): (1) preserves length/inner product via Thm 6.18, (2) matrix; not self-adjoint; no eigenvectors, (3) T* = rotation by −θ | original + our Note (algebraic checks for (1)–(3), citation fix) |
| c9-19 | DEF | p.25 | reflection on ℝ² about a line L | original (definition) |
| c9-20 | EXAM 3 | p.25 | reflection is orthogonal (Corollary 1 to Thm 6.18) | original + our Note (existence of v₁, v₂, basis) |
| c9-21 | DEF | p.26 | orthogonal matrix / unitary matrix | original (definition) |
| c9-22 | REM | p.26 | (1) real ⇒ A* = Aᵗ, (2) AA* = I ⇔ rows orthonormal basis, (3) T unitary ⇔ [T]_β unitary for some ONB β | (1)(2) original; (2) completed and (3) **ours** (toggle with Note only) |
| c9-23 | EXAM 4 | p.27 | rotation matrix is orthogonal; rows and columns form an "orthogonal basis" | original + our Note (AAᵗ = I computed; they are in fact orthonormal) |
| c9-24 | EXAM 5 | p.28 | standard matrix of a reflection = (cos2θ sin2θ; sin2θ −cos2θ) via A = Q[L_A]_γQ⁻¹ | original + our Note (Thm 2.23 explained, Q⁻¹ = Qᵗ, double-angle formulas) |
| c9-25 | REM 1 | p.29 | complex normal ⇒ A = QDQ⁻¹, Q unitary; defines "unitarily equivalent" | original + our Note (Thm 6.16 applied to L_A, Q*Q = I) |
| c9-26 | REM 2 | p.30 | unitarily equivalent to diagonal ⇒ ONB of eigenvectors | original + our Note |
| c9-27 | REM 3 | p.31 | (℘1) normal, (℘2) ONB eigenvectors, (℘3) unitarily equivalent to diagonal: equivalent; implication table | original (summary) + our Note (Thm 6.16 via L_A) |
| c9-28 | THM 6.19 | p.32 | complex A normal ⇔ unitarily equivalent to a diagonal matrix | original proof + our Note (**error fix**) |
| c9-29 | THM 6.20 | p.33–34 | real A symmetric ⇔ orthogonally equivalent to a real diagonal matrix; (⇒) p.33, (⇐) p.34 (statement repeated on p.34, transcribed once) | original proof + our Note (Thm 6.17 via L_A, Qᵗ = Q⁻¹) |
| c9-30 | REM 4 | p.35 | real analogue of Remark 3 | original (summary) + our Note |
| c9-31 | EXAM 6 | p.36–37 | A = (4 2 2; 2 4 2; 2 2 4): Steps 1–4, A = PDPᵗ | original + our Note (**error fix**, all arithmetic verified) |
| note09-2 | NOTE | p.38 | "The following theorem is the matrix form of Schur's Theorem." | narrative |
| c9-32 | THM 6.21 | p.38–39 | Schur (matrix form): over ℂ unitarily equivalent to upper triangular; over ℝ orthogonally equivalent to real upper triangular. Proof toggle holds the boxed "Theorem (Schur)" recap (p.38) and the boxed "Recall" commutative diagrams (p.39) as div.formal-box, in slide order | original proof + our Note (**error fix**, Schur applied to L_A, PP* = I, diagram commutativity) |
| note09-3 | NOTE | p.40 | "※ A characterization of self-adjoint operators over ℂ" (subsection heading) | narrative |
| c9-33 | RECALL | p.40 | (1) real A anti-symmetric ⇔ ⟨x,Ax⟩ = 0 (= Claim p.14, A's c9-11); (2) operator version T* = −T ⇔ ⟨x,Tx⟩ = 0 | (1) proved earlier (link); (2) **ours** (toggle with Note only: (i)⇒(ii) direct, (ii)⇒(i) via S = T + T* and A's Lemma c9-13) |
| c9-34 | EX 6.5-11 | p.41–43 | Friedberg §6.5 #11 (a)(b)(c): ⟨T(x),x⟩ real ⇔ T self-adjoint; ⟨T(x),x⟩ = 0 ⇒ T = T₀ over ℂ. Statement is a textbook screenshot on p.41; p.42/p.43 repeat (b)/(c), transcribed once | original solutions + our Note (unpacks (b)'s last line, (c)'s first and last steps, real counterexample) |

17 cards in the TOC (toc-B.html) plus 2 note cards. No slide lists recommended textbook exercises. The deck ends at p.43 with no §6.6 announcement, so there is no closing note card.

##### Links to Builder A cards (taken from frag-A.html as of 17:13)
- `#c9-6` THM 6.18 (p.6): cited by Examples 2 and 4, Remark (3) Note
- `#c9-14` COR 1 (p.20): cited by Example 3
- `#c9-13` LEM (p.19, self-adjoint U with ⟨x,U(x)⟩ = 0 ⇒ U = T₀): used in the Recall (2) proof
- `#c9-11` CLAIM (p.14, anti-symmetric ⇔ ⟨x,Ax⟩ = 0): Recall (1)

If Builder A renumbers, these four hrefs need updating. They do not match the assembler's `c9-1(\d\d)` renumber pattern, so it leaves them alone.
Other links: ch07 c7-11 (Thm 6.10), c7-12 (Cor (L_A)* = L_{A*}), c7-14 (Thm 6.11), c7-16 (Cor, conjugate transpose); ch08 c8-3 (Schur), c8-9 (Thm 6.15), c8-10 (Thm 6.16), c8-14 (Lemma), c8-15 (Thm 6.17); ch02 c2-23 (change of basis remark).

##### Source errors found (en panel keeps the original; ko corrected with 역주; en Note explains)
1. **p.24, Example 2 (2):** "For details, see Theorem 6.15." Theorem 6.15 (properties of normal operators) does not give eigenvectors. The relevant fact (a self-adjoint operator on a nonzero finite-dimensional real space has an eigenvector) is the Lemma (b) before Thm 6.17 (ch08 c8-14) together with Theorem 6.17 (c8-15). The en text is left unlinked, ko is corrected to 정리 6.17, and the Note links both. (Friedberg's own Example 1 may contain the same reference.)
2. **p.32, Theorem 6.19 proof:** "AA* = (PDP*)(PDP*)* = **(PDP*)(PDP*)** = PDID*P*". The third expression should be (PDP*)(PD*P*), since (PDP*)* = PD*P*. Corrected in ko, explained in the Note.
3. **p.36, Example 6 Step 2:** "**λ₂ = 4** ⇒ (−4 2 2; 2 −4 2; 2 2 −4)…" should be λ₂ = 8. The matrix shown is A − 8I, and det(A − 4I) = 16 ≠ 0. Corrected in ko, explained in the Note.
4. **p.39, Theorem 6.21 proof:** "Thus we have **A = PBPᵗ**". For F = ℂ this should be A = PBP*: substituting Q⁻¹ = P into [T]_γ = Q⁻¹[T]_βQ gives A = PBP⁻¹, and P⁻¹ = P*. PBPᵗ is right only for F = ℝ. Corrected in ko to PBP*, explained in the Note.
5. **p.40, Recall (2):** "a linear operator on an n-dimensional **vector space** V over ℝ". This should be an inner product space, since T* and ⟨·,·⟩ need one. Corrected in ko, explained in the Note.

Imprecisions and typos (not errors; handled with a Note or kept verbatim):
- p.27 Example 4: the rows/columns "form an orthogonal basis". This is true, but they are in fact orthonormal (Remark (2)). The Note says so; ko translates literally.
- p.28 Example 5: "reflection **along** a line L", where the Definition says "about L". The meaning is clear from (3). The ko text is "L에 대한 반사", with no Note.
- p.26 Remark (3): V is implicitly finite-dimensional. Stated in the Note.
- p.42 (b): "⟨Tx,y⟩ = −⟨Ty,x⟩ = ⟨Ty,x⟩ and so Tx = 0" compresses two relations into one line. The Note unpacks it (add the relations, then put y = Tx).
- p.38 proof: the existence of β (Schur applied to L_A) is not cited. Added in the Note.
- "the followings" (p.31, p.35, p.40) and "Proof" without ■ at the end of (⇒) on p.33 are kept verbatim. The qed is placed after (⇐).
- (Corollary 2 on p.23, "Theorem 6.17" → 6.16, is Builder A's; A has fixed it.)

##### Arithmetic verified (sympy and by hand)
- Example 6: det(A − tI) = −(t³ − 12t² + 36t − 32) = −(t−2)²(t−8); E₂ = span{(1,−1,0),(1,0,−1)}, E₈ = span{(1,1,1)}; det(A − 4I) = 16; Gram–Schmidt coefficient 1/2, v₂ = (1/2,1/2,−1); u₁,u₂,u₃ as on the slide; PᵗP = I₃, PDPᵗ = A with P exactly as printed.
- Example 5: Q·diag(1,−1)·Qᵗ = (cos²θ−sin²θ, 2sinθcosθ; 2sinθcosθ, −(cos²θ−sin²θ)) = (cos2θ, sin2θ; sin2θ, −cos2θ). The result is orthogonal (MMᵗ = I).
- Examples 2/4: the rotation R has RRᵗ = I and char poly t² − 2t cosθ + 1 (discriminant −4sin²θ < 0 for 0<θ<π); Rᵗ equals the rotation by −θ.
- Theorem 6.19/6.20 identities, Remark (2) entry formula (AA*)_ij = Σ A_ik conj(A_jk), and the Exercise 11 expansions (⟨Tx,iy⟩ = −i⟨Tx,y⟩, ⟨T(iy),iy⟩ = ⟨Ty,y⟩) were all checked.
- MathJax 3.2.2 render test of frag-B (same config as ch08): 1173 formulas, 0 errors, no unrendered `$`. HTML tag balance checked, no `<letter` inside math, no bare `&`.

##### Choices to review
- **Exercise 11 (p.41–43)** is built as an ex-card (badge EX 6.5-11, src-ref "Friedberg §6.5 #11 · 강의 슬라이드 p.41–43"; precedent ch07 c7-9/c7-10) because the lecture works it out in full. It is not a recommended-problem list. The statement on p.41 is a **screenshot of Friedberg's text**, and the en panel transcribes it verbatim per the brief. Convention 6 paraphrases textbook statements for chapter-end exercises, so the supervisor may want to paraphrase these 5 lines instead.
- The toggle labels for Exercise 11 are 증명 보기/Proof with qed, since every part is "prove".
- REM (p.26) and RECALL (p.40) get proof toggles that contain only our Note (for the unproved (3) and (2)), as the brief asks.
- "Id" is typeset as `\operatorname{Id}` (ch02 precedent). The ℘ labels are `$(\wp 1)$` etc.
- The en panel leaves wrong citations unlinked ("Theorem 6.15" on p.24). Correct citations are linked in the Notes and ko.

</details>

### midterm.html — 2025 중간고사 기출 (2026-10-13)

**소스: `2025 가을 Midterm Exam (Linear Algebra 2).pdf`** (4쪽: p1 문항 1, p2 문항 2, p3 문항 3·4, p4 문항 5). 텍스트 추출 불가 → 시각 전사. 페이지 고유 규약은 midterm.html 상단 주석(id `mt25-n`, 배지 `2025 MT n`, en = 시험지 verbatim, 풀이는 자체 작성). 토글은 GLOSSARY 문체 규칙: 1·4번 풀이/Solution(qed 없음), 2·3·5번 증명/Proof + qed.

| id | 배지 | 시험지 | 내용 | 유형 | 기준값 |
|---|---|---|---|---|---|
| notemt-1 | NOTE | — | 시험 정보·PDF 링크·2026 중간고사 10/20·1번 채점 기댓값($p>1/2$)·문항↔단원 대응표 | 안내 | |
| mt25-1 | 2025 MT 1 | p1 | 참·거짓 (1)–(5) (100점) | 풀이 | T T T F F (ERRATA 53) |
| mt25-2 | 2025 MT 2 | p2 | 순환 치환행렬 $n\ge3$: (1) ℝ 위 대각화 불가 (2) ℂ 위 대각화가능 (60점) | 증명 | $f(t)=(-1)^n(t^n-1)$ |
| mt25-3 | 2025 MT 3 | p3 좌 | 실내적공간 $\langle x+y,x-y\rangle=0\iff\|x\|=\|y\|$ (40점) | 증명 | $=\|x\|^2-\|y\|^2$ |
| mt25-4 | 2025 MT 4 | p3 우 | $A^{100}$ (40점) — 풀이 1 대각화, 풀이 2 케일리-해밀턴 | 풀이 | (1,3)=(2,3)=$2^{100}-1$, (3,3)=$2^{100}$ |
| mt25-5 | 2025 MT 5 | p4 | $A=uv^t$: (1) $0,\mu$ 고유값 (2) 대각화가능 (60점) | 증명 | $f(t)=(-1)^nt^{n-1}(t-\mu)$ (ERRATA 52) |

### midterm.html — 2024 퀴즈 2 1번 추가 (2026-11-03)

**소스: `Quiz 2 #1 2024년 2학기 - Solution.pdf`** (1쪽, PDFium 래스터 — 텍스트 추출 불가 → 시각 전사; Desktop에는 10/29 15:55부터 있었으나 사이트에 미반영이었음). Quiz II, October 16, 2024의 1번(35점) 문제 + 2단 공식 풀이만 공개. 페이지를 "기출문제"로 넓힘(h1·title·nav/footer 라벨 "중간고사 기출" → "기출문제", la2 전 페이지·la2/index·홈 칩). 페이지 규약 6) 추가: 퀴즈 id `qz{yy}-n`, 배지 `2024 QZ2 n`, 공식 풀이는 풀이/Solution 토글(en verbatim), 사이트 풀이는 다른 풀이/Another Solution 토글.

| id | 배지 | 시험지 | 내용 | 유형 | 기준값 |
|---|---|---|---|---|---|
| noteqz-1 | NOTE | — | 퀴즈 정보·공식 풀이 PDF 링크·올해 퀴즈 2(11/5 목, §5.1·5.2·5.4 계산)·관련 카드(c4-20·c4-21·mt25-4) | 안내 | |
| qz24-1 | 2024 QZ2 1 | p1 | $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$의 $A^{100}$ (35점) — 공식 풀이(나머지 $at^2+bt+c$, 미분 두 번) + 다른 풀이($A=I+N$, 이항정리) | 풀이 | $a,b,c = 4950,-9800,4851$; $A^{100}$ (1,2)=(2,3)=100, (1,3)=4950 (ERRATA 60) |

