/* ═══════════════════════════════════════════════════════════════
   증명 플래시카드 엔진
   데이터: 같은 폴더의 flashcards-data.js 가 window.FLASH_DATA 를 정의한다 (flashcards/build.py 로 생성).
   기록: localStorage 'fc:<과목>' — { marks: {번호: 'ok'|'again'}, f: 필터, last: 번호 }
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const D = window.FLASH_DATA;
  const app = document.getElementById('fc-app');
  if (!D || !app) return;

  const KEY = 'fc:' + D.subject;
  const KIND_LABEL = { thm: '정리', exam: '예제', ex: '연습문제' };
  const cards = D.cards;
  const byNum = new Map(cards.map((c, i) => [c.num, i]));

  // ── 저장 ──
  let store = { marks: {}, f: {}, last: null };
  try { Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* 무시 */ }
  store.marks = store.marks || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* 무시 */ } };

  const F = Object.assign({ unit: 'all', kind: 'all', status: 'all', order: 'seq', mode: 'type' }, store.f || {});

  // ── 덱 ──
  let deck = [], pos = 0, shown = 0, units = [];
  let lastSubmit = 0, pendingEnter = false;
  const typing = () => F.mode === 'type';
  const canHover = window.matchMedia && matchMedia('(hover: hover)').matches;

  function matches(i) {
    const c = cards[i];
    if (F.unit !== 'all' && c.unit !== F.unit) return false;
    if (F.kind !== 'all' && c.kind !== F.kind) return false;
    const m = store.marks[c.num];
    if (F.status === 'again' && m !== 'again') return false;
    if (F.status === 'new' && m) return false;
    if (F.status === 'notok' && m === 'ok') return false;
    return true;
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildDeck(keepNum) {
    deck = cards.map((_, i) => i).filter(matches);
    if (F.order === 'shuffle') shuffle(deck);
    pos = 0;
    if (keepNum != null && byNum.has(keepNum)) {
      const k = deck.indexOf(byNum.get(keepNum));
      if (k >= 0) pos = k;
    }
    store.f = Object.assign({}, F);
    save();
  }

  // ── 렌더 ──
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  function unitsOf(c) {
    // 펼침 단위: [결론] · 단계마다 (앞의 소제목·서술, 뒤의 상자 포함) · [끝 상자들]
    const out = [];   // { html, kind: 'answer' | 'step' | 'tail', no }
    if (c.answer) out.push({ kind: 'answer', html: '<div class="fc-answer"><b class="lbl">결론</b>' + c.answer + '</div>' });
    let pre = '', n = 0;
    c.body.forEach(it => {
      if (it.t === 'h') pre += '<div class="fc-h">' + it.text + '</div>';
      else if (it.t === 'p') pre += '<div class="fc-p">' + it.text + '</div>';
      else if (it.t === 'b') {
        const box = '<div class="fc-box"><b class="lbl">' + it.label + '</b>' + it.text + '</div>';
        if (out.length && !pre) out[out.length - 1].html += box; else pre += box;
      } else {
        n++;
        out.push({ kind: 'step', no: n, html: pre +
          '<div class="fc-step"><span class="fc-no">' + n + '</span><div>' +
          '<div class="fc-claim">' + it.claim + (it.why ? ' <span class="fc-why">(' + it.why + ')</span>' : '') + '</div>' +
          (it.note ? '<div class="fc-note">' + it.note + '</div>' : '') +
          '</div></div>' });
        pre = '';
      }
    });
    if (pre) out.push({ kind: 'tail', html: pre });
    if (c.boxes && c.boxes.length) {
      out.push({ kind: 'tail', html: c.boxes.map(b => '<div class="fc-box"><b class="lbl">' + b.label + '</b>' + b.text + '</div>').join('') });
    }
    return out;
  }

  function markTag(num) {
    const m = store.marks[num];
    if (m === 'ok') return '<span class="fc-mark ok">외웠음</span>';
    if (m === 'again') return '<span class="fc-mark again">다시</span>';
    return '';
  }

  function typeset(el) {
    if (window.MathJax && MathJax.typesetPromise) {
      MathJax.typesetClear && MathJax.typesetClear([el]);
      return MathJax.typesetPromise([el]).catch(err => console.warn('MathJax', err));
    }
    return Promise.resolve();
  }

  const $ = sel => app.querySelector(sel);

  function renderShell() {
    const unitsAll = [...new Set(cards.map(c => c.unit))];
    const cnt = u => cards.filter(c => u === 'all' || c.unit === u).length;
    const kinds = ['thm', 'exam', 'ex'].filter(k => cards.some(c => c.kind === k));
    app.innerHTML =
      '<div class="fc-toolbar">' +
        '<div class="fc-row"><span class="fc-row-label">단원</span>' +
          ['all', ...unitsAll].map(u => '<button class="fc-chip" data-unit="' + u + '">' +
            (u === 'all' ? '전체' : u) + ' <span class="cnt">' + cnt(u) + '</span></button>').join('') +
          '<span class="fc-spacer"></span>' +
          '<button class="fc-btn ghost" data-act="list">☰ 목록</button>' +
          (D.tools && D.tools.length ? '<button class="fc-btn ghost" data-act="tools">🧰 도구</button>' : '') +
        '</div>' +
        '<div class="fc-row"><span class="fc-row-label">보기</span>' +
          '<div class="fc-seg" data-g="kind">' + ['all', ...kinds].map(k =>
            '<button data-v="' + k + '">' + (k === 'all' ? '전체' : KIND_LABEL[k]) + '</button>').join('') + '</div>' +
          '<div class="fc-seg" data-g="status">' +
            '<button data-v="all">모두</button><button data-v="notok">못 외운 것</button>' +
            '<button data-v="again">다시만</button><button data-v="new">처음 보는 것</button></div>' +
          '<div class="fc-seg" data-g="order"><button data-v="seq">순서대로</button><button data-v="shuffle">섞기</button></div>' +
          '<div class="fc-seg" data-g="mode"><button data-v="type">✍️ 타자</button><button data-v="view">👀 보기만</button></div>' +
        '</div>' +
      '</div>' +
      '<div class="fc-progress"><span class="fc-pos"></span><div class="fc-bar"><span></span></div>' +
        '<span class="fc-tally"></span></div>' +
      '<div class="fc-stage"></div>' +
      '<div class="fc-keys"></div>';
    syncToolbar();
  }

  function syncKeys() {
    const k = $('.fc-keys');
    if (!k) return;
    k.innerHTML = (typing()
      ? '타자 모드 — 입력창에 다음 단계를 써 보고 <kbd>Enter</kbd> · 정답 단계 아래에 내 답이 남아요 · <kbd>Esc</kbd> 입력창 나가기<br>'
      : '<kbd>Space</kbd> 다음 단계 · ') +
      '<kbd>↑</kbd> 한 단계 접기 · <kbd>A</kbd> 전체 · <kbd>R</kbd> 처음부터 · <kbd>I</kbd> 핵심 · ' +
      '<kbd>←</kbd><kbd>→</kbd> 카드 이동 · <kbd>1</kbd> 다시 · <kbd>2</kbd> 외웠어요';
  }

  function syncToolbar() {
    syncKeys();
    const main = app.closest('main');
    if (main) main.classList.toggle('typing', typing());
    app.querySelectorAll('[data-unit]').forEach(b => b.classList.toggle('on', b.dataset.unit === F.unit));
    app.querySelectorAll('.fc-seg').forEach(seg => {
      const g = seg.dataset.g;
      seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === F[g]));
    });
  }

  function syncProgress() {
    const total = deck.length;
    $('.fc-pos').textContent = total ? (pos + 1) + ' / ' + total : '0 / 0';
    $('.fc-bar > span').style.width = total ? ((pos + 1) / total * 100) + '%' : '0';
    let ok = 0, again = 0;
    cards.forEach(c => { const m = store.marks[c.num]; if (m === 'ok') ok++; else if (m === 'again') again++; });
    $('.fc-tally').innerHTML = '<span class="ok">외웠음 ' + ok + '</span><span class="again">다시 ' + again + '</span>' +
      '<span>전체 ' + cards.length + '</span>';
  }

  function renderCard() {
    const stage = $('.fc-stage');
    syncProgress();
    if (!deck.length) {
      stage.innerHTML = '<div class="fc-card fc-empty"><h2>여기에 해당하는 카드가 없어요</h2>' +
        '<p>필터를 바꿔 보세요.</p><div class="fc-row"><button class="fc-btn" data-act="reset-filter">필터 초기화</button></div></div>';
      return;
    }
    if (pos >= deck.length) { renderDone(); return; }
    const c = cards[deck[pos]];
    units = unitsOf(c);
    shown = 0;
    store.last = c.num; save();
    if (history.replaceState) history.replaceState(null, '', '#' + encodeURIComponent(c.num));
    stage.innerHTML =
      '<article class="fc-card">' +
        '<div class="fc-head"><span class="fc-badge ' + c.kind + '">' + esc(c.badge) + '</span>' +
          '<h2 class="fc-title">' + c.title + '</h2><span class="fc-unit">단원 ' + c.unit + '</span>' +
          (c.added ? '<span class="fc-added" title="「기말 증명 해설」 PDF에 없던 항목이라 새로 쓴 단계 해설">추가 해설</span>' : '') + markTag(c.num) +
          (c.href ? '<a class="ref-link" href="' + c.href + '" target="_blank" rel="noopener">노트에서 보기 ↗</a>' : '') +
        '</div>' +
        '<div class="fc-body">' +
          '<div class="formal">' + c.statement + '</div>' +
          (c.key ? '<button class="fc-btn fc-key-btn" data-act="key">💡 핵심 보기</button>' +
            '<div class="fc-key" hidden><b class="lbl">핵심</b>' + c.key + '</div>' : '') +
          '<div class="fc-proof-label">' + esc(c.label || '증명') + '</div>' +
          '<div class="fc-units">' + units.map((u, i) => '<div class="fc-u" data-i="' + i + '">' + u.html + '</div>').join('') + '</div>' +
          '<div class="fc-hint">' + (typing() ? '다음 단계를 직접 써 보고 Enter — 정답 단계가 펼쳐지고 그 아래 내 답이 남아요.'
            : '다음 단계를 먼저 떠올려 본 뒤 펼쳐 보세요.') + '</div>' +
        '</div>' +
        '<div class="fc-step-ctrl">' +
          '<button class="fc-btn" data-act="reset" title="처음부터 (R)">↺ 처음부터</button>' +
          '<button class="fc-btn" data-act="all" title="전체 펼치기 (A)">전체 펼치기</button>' +
          (typing() ? '<label class="fc-type"><span class="fc-type-no"></span>' +
            '<input class="fc-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="enter"></label>' : '') +
          '<button class="fc-next" data-act="next">다음 단계 <span class="n"></span></button>' +
        '</div>' +
      '</article>' +
      '<div class="fc-nav">' +
        '<button class="fc-prev" data-act="prev" title="이전 카드 (←)">◀</button>' +
        '<button class="fc-again" data-act="again">다시 볼래요 <kbd>1</kbd></button>' +
        '<button class="fc-ok" data-act="ok">외웠어요 <kbd>2</kbd></button>' +
        '<button class="fc-fwd" data-act="fwd" title="다음 카드 (→)">▶</button>' +
      '</div>';
    syncSteps();
    typeset(stage);
    const inp = $('.fc-input');
    if (inp) {
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          if (e.isComposing) { pendingEnter = true; return; }   // 한글 조합 중 Enter: 조합이 끝난 뒤 제출
          e.preventDefault(); submit();
        } else if (e.key === 'Escape') inp.blur();
      });
      inp.addEventListener('compositionend', () => {
        if (pendingEnter) { pendingEnter = false; setTimeout(submit, 0); }
      });
      if (canHover) inp.focus({ preventScroll: true });
    }
  }

  function syncSteps() {
    const items = app.querySelectorAll('.fc-u');
    items.forEach((el, i) => {
      el.classList.toggle('shown', i < shown);
      el.classList.toggle('latest', i === shown - 1);
    });
    const done = shown >= units.length;
    const next = $('.fc-next');
    if (next) {
      next.disabled = done;
      next.firstChild.nodeValue = done ? '끝까지 봤어요 ' : (typing() ? '확인 ↵ ' : '다음 단계 ');
      next.querySelector('.n').textContent = shown + ' / ' + units.length;
    }
    const row = $('.fc-type');
    if (row) {
      row.style.display = done ? 'none' : '';
      const u = units[shown], inp = row.querySelector('.fc-input');
      if (!done && u) {
        row.querySelector('.fc-type-no').textContent = u.kind === 'step' ? u.no : (u.kind === 'answer' ? '결론' : '…');
        inp.placeholder = u.kind === 'step' ? u.no + '번째 단계를 써 보세요 (Enter)'
          : u.kind === 'answer' ? '결론을 써 보세요 — 참/거짓, 가능/불가능 … (Enter)' : '마무리 보기 (Enter)';
      }
      if (done && document.activeElement === inp) inp.blur();
    }
    const hint = $('.fc-hint');
    if (hint) hint.style.display = shown >= units.length ? 'none' : '';
  }

  function renderDone() {
    let ok = 0, again = 0;
    deck.forEach(i => { const m = store.marks[cards[i].num]; if (m === 'ok') ok++; else if (m === 'again') again++; });
    $('.fc-stage').innerHTML = '<div class="fc-card fc-empty"><h2>한 바퀴 끝 🎉</h2>' +
      '<p>이번 묶음 ' + deck.length + '장 — 외웠음 ' + ok + ' · 다시 ' + again + '</p>' +
      '<div class="fc-row">' +
        (again ? '<button class="fc-btn" data-act="go-again">다시 볼 것만 돌기</button>' : '') +
        '<button class="fc-btn" data-act="restart">처음부터 다시</button>' +
        '<button class="fc-btn" data-act="reshuffle">섞어서 다시</button></div></div>';
    $('.fc-pos').textContent = deck.length + ' / ' + deck.length;
    $('.fc-bar > span').style.width = '100%';
  }

  // ── 동작 ──
  function showMine(i, v) {
    const el = app.querySelector('.fc-u[data-i="' + i + '"]');
    if (!el) return;
    const d = document.createElement('div');
    const blank = !v.trim();
    d.className = 'fc-mine' + (blank ? ' empty' : '');
    d.innerHTML = '<b class="lbl">내 답</b>' + (blank ? '(비워 둠)' : esc(v));
    const anchor = el.querySelector('.fc-step, .fc-answer');
    if (anchor) anchor.after(d); else el.appendChild(d);
    if (!blank && v.includes('$')) typeset(d);
  }
  function submit() {
    if (shown >= units.length) return;
    const now = Date.now();
    if (now - lastSubmit < 150) return;   // 일부 입력기에서 Enter 가 두 번 들어오는 것 막기
    lastSubmit = now;
    const inp = $('.fc-input');
    const v = inp ? inp.value : '';
    if (units[shown].kind !== 'tail') showMine(shown, v);
    if (inp) inp.value = '';
    step(1);
    while (shown < units.length && units[shown].kind === 'tail') step(1);   // 끝 상자는 바로 펼친다
  }
  function step(d) {
    if (d < 0 && shown > 0) {
      const m = app.querySelector('.fc-u[data-i="' + (shown - 1) + '"] .fc-mine');
      if (m) m.remove();
    }
    shown = Math.max(0, Math.min(units.length, shown + d));
    syncSteps();
    if (d > 0) {
      const el = app.querySelector('.fc-u.latest');
      if (el) {
        const r = el.getBoundingClientRect();
        const bar = $('.fc-step-ctrl');
        const bottomBar = bar && getComputedStyle(bar).position === 'fixed' ? bar.offsetHeight + 12 : 20;
        if (r.bottom > window.innerHeight - bottomBar) window.scrollBy({ top: r.bottom - window.innerHeight + bottomBar + 10, behavior: 'smooth' });
      }
    }
  }
  function go(d) {
    if (!deck.length) return;
    pos = Math.max(0, Math.min(deck.length, pos + d));
    if (pos === deck.length && d < 0) pos = deck.length - 1;
    renderCard();
    const top = app.getBoundingClientRect().top + window.scrollY - 8;
    if (window.scrollY > top) window.scrollTo({ top });
  }
  function mark(m) {
    if (!deck.length || pos >= deck.length) return;
    const num = cards[deck[pos]].num;
    store.marks[num] = m; save();
    go(1);
  }
  function setFilter(g, v) {
    F[g] = v;
    const cur = deck.length && pos < deck.length ? cards[deck[pos]].num : null;
    buildDeck(g === 'order' ? null : cur);
    syncToolbar();
    renderCard();
  }
  function jumpTo(num) {
    if (!byNum.has(num)) return;
    const i = byNum.get(num);
    if (!matches(i)) { F.unit = 'all'; F.kind = 'all'; F.status = 'all'; buildDeck(num); syncToolbar(); }
    pos = deck.indexOf(i);
    if (pos < 0) pos = 0;
    renderCard();
  }

  // ── 서랍 ──
  function drawer(id, title, html, after) {
    let d = document.getElementById(id);
    if (!d) {
      d = document.createElement('div');
      d.id = id; d.className = 'fc-drawer';
      d.innerHTML = '<div class="fc-scrim" data-act="close"></div><div class="fc-sheet" role="dialog" aria-modal="true">' +
        '<div class="fc-sheet-head"><h2></h2><button class="fc-btn" data-act="close">닫기 ✕</button></div><div class="fc-sheet-body"></div></div>';
      document.body.appendChild(d);
      d.addEventListener('click', onClick);
    }
    d.querySelector('h2').textContent = title;
    const body = d.querySelector('.fc-sheet-body');
    if (html != null) { body.innerHTML = html; if (after) after(body); }
    d.classList.add('open');
    document.body.style.overflow = 'hidden';
    return d;
  }
  function resetSteps() {
    app.querySelectorAll('.fc-mine').forEach(m => m.remove());
    shown = 0; syncSteps();
    const inp = $('.fc-input');
    if (inp) { inp.value = ''; if (canHover) inp.focus({ preventScroll: true }); }
  }
  function closeDrawers() {
    document.querySelectorAll('.fc-drawer.open').forEach(d => d.classList.remove('open'));
    document.body.style.overflow = '';
  }
  function openList() {
    const cur = deck.length && pos < deck.length ? cards[deck[pos]].num : null;
    let html = '<div class="fc-row"><button class="fc-btn" data-act="clear-marks">기록 지우기</button>' +
      '<span class="fc-hint" style="padding:0">초록 = 외웠음 · 주황 = 다시</span></div>';
    let lastUnit = null;
    cards.forEach(c => {
      if (c.unit !== lastUnit) { html += '<div class="fc-list-unit">단원 ' + c.unit + '</div>'; lastUnit = c.unit; }
      const m = store.marks[c.num] || '';
      html += '<button class="fc-list-item' + (c.num === cur ? ' cur' : '') + '" data-jump="' + esc(c.num) + '">' +
        '<span class="fc-dot ' + m + '"></span><span class="fc-badge ' + c.kind + '">' + esc(c.badge) + '</span>' +
        '<span class="t">' + c.title + '</span>' + (c.added ? '<span class="fc-added">추가</span>' : '') + '</button>';
    });
    drawer('fc-list', '카드 목록 (' + cards.length + ')', html, typeset);
  }
  let toolsDone = false;
  function openTools() {
    if (toolsDone) { drawer('fc-tools', '자주 쓰는 도구'); return; }
    const html = '<div class="fc-tools">' + D.tools.map(t => {
      const hasWhere = t.rows.some(r => r.where);
      const cols = t.head ? t.head.slice(0, hasWhere ? 3 : 2) : [];
      const head = cols.some(Boolean) ? '<tr>' + cols.map(h => '<th>' + h + '</th>').join('') + '</tr>' : '';
      return '<h3>' + t.title + '</h3><div class="fc-tools-wrap"><table>' + head +
        t.rows.map(r => '<tr><td>' + r.name + '</td><td>' + r.content + '</td>' + (hasWhere ? '<td>' + (r.where || '') + '</td>' : '') + '</tr>').join('') +
        '</table></div>' + (t.note ? '<p class="note">' + t.note + '</p>' : '');
    }).join('') + '</div>';
    toolsDone = true;
    drawer('fc-tools', '자주 쓰는 도구', html, typeset);
  }

  // ── 이벤트 ──
  function onClick(e) {
    const t = e.target.closest('[data-act],[data-unit],[data-v],[data-jump]');
    if (!t) return;
    if (t.dataset.unit) { setFilter('unit', t.dataset.unit); return; }
    if (t.dataset.jump) { closeDrawers(); jumpTo(t.dataset.jump); return; }
    if (t.dataset.v && t.closest('.fc-seg')) {
      const g = t.closest('.fc-seg').dataset.g;
      if (g === 'mode') { F.mode = t.dataset.v; store.f = Object.assign({}, F); save(); syncToolbar(); if (pos < deck.length) renderCard(); return; }
      setFilter(g, t.dataset.v); return;
    }
    switch (t.dataset.act) {
      case 'next': if (typing()) submit(); else step(1); break;
      case 'all': shown = units.length; syncSteps(); break;
      case 'reset': resetSteps(); break;
      case 'key': {
        const k = $('.fc-key'); if (k) { k.hidden = !k.hidden; t.textContent = k.hidden ? '💡 핵심 보기' : '💡 핵심 숨기기'; }
        break;
      }
      case 'prev': go(-1); break;
      case 'fwd': go(1); break;
      case 'ok': mark('ok'); break;
      case 'again': mark('again'); break;
      case 'list': openList(); break;
      case 'tools': openTools(); break;
      case 'close': closeDrawers(); break;
      case 'clear-marks':
        if (confirmClear()) { store.marks = {}; save(); closeDrawers(); buildDeck(null); renderCard(); }
        break;
      case 'reset-filter': F.unit = F.kind = F.status = 'all'; buildDeck(null); syncToolbar(); renderCard(); break;
      case 'restart': pos = 0; renderCard(); break;
      case 'reshuffle': F.order = 'shuffle'; buildDeck(null); syncToolbar(); renderCard(); break;
      case 'go-again': F.status = 'again'; buildDeck(null); syncToolbar(); renderCard(); break;
    }
  }
  // 기록 지우기는 두 번 눌러야 실행 (브라우저 confirm 창을 쓰지 않는다)
  let clearArmed = 0;
  function confirmClear() {
    const b = document.querySelector('[data-act="clear-marks"]');
    if (Date.now() - clearArmed < 3000) { clearArmed = 0; return true; }
    clearArmed = Date.now();
    if (b) { b.textContent = '한 번 더 누르면 지워져요'; setTimeout(() => { b.textContent = '기록 지우기'; }, 3000); }
    return false;
  }

  app.addEventListener('click', onClick);
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
    if (document.querySelector('.fc-drawer.open')) { if (e.key === 'Escape') closeDrawers(); return; }
    const k = e.key;
    let handled = true;
    if (k === ' ' || k === 'Enter' || k === 'ArrowDown' || k === 'j') {
      if (e.target && e.target.tagName === 'BUTTON' && k !== 'ArrowDown' && k !== 'j') { handled = false; }
      else if (typing()) { const inp = $('.fc-input'); if (inp && shown < units.length) inp.focus(); else handled = false; }
      else step(1);
    }
    else if (k === 'ArrowUp' || k === 'k' || k === 'Backspace') step(-1);
    else if (k === 'ArrowRight' || k === 'l') go(1);
    else if (k === 'ArrowLeft' || k === 'h') go(-1);
    else if (k === 'a' || k === 'A') { shown = units.length; syncSteps(); }
    else if (k === 'r' || k === 'R') resetSteps();
    else if (k === 'i' || k === 'I') { const b = $('[data-act="key"]'); if (b) b.click(); }
    else if (k === '1') mark('again');
    else if (k === '2') mark('ok');
    else handled = false;
    if (handled) e.preventDefault();
  });

  // 주소창의 #번호를 바꾸면 그 카드로
  window.addEventListener('hashchange', () => {
    const h = decodeURIComponent((location.hash || '').slice(1));
    const cur = deck.length && pos < deck.length ? cards[deck[pos]].num : null;
    if (byNum.has(h) && h !== cur) jumpTo(h);
  });

  // ── 시작 ──
  renderShell();
  const hash = decodeURIComponent((location.hash || '').slice(1));
  const startNum = byNum.has(hash) ? hash : store.last;
  buildDeck(startNum);
  if (hash && byNum.has(hash) && deck.indexOf(byNum.get(hash)) < 0) jumpTo(hash);
  else renderCard();

  // 검사용: ?all=1 이면 모든 카드를 모든 단계 펼친 채로 한 페이지에 그린다 (수식 오류 점검)
  if (/[?&]all=1/.test(location.search)) {
    app.innerHTML = cards.map(c => '<article class="fc-card" style="margin-bottom:16px" data-num="' + esc(c.num) + '">' +
      '<div class="fc-head"><span class="fc-badge ' + c.kind + '">' + esc(c.badge) + '</span><h2 class="fc-title">' + c.title + '</h2></div>' +
      '<div class="fc-body"><div class="formal">' + c.statement + '</div>' + (c.key ? '<div class="fc-key">' + c.key + '</div>' : '') +
      '<div class="fc-units">' + unitsOf(c).map(u => '<div class="fc-u shown">' + u.html + '</div>').join('') + '</div></div></article>').join('') +
      (D.tools || []).map(t => '<h3>' + t.title + '</h3><table>' + t.rows.map(r => '<tr><td>' + r.name + '</td><td>' + r.content + '</td><td>' + (r.where || '') + '</td></tr>').join('') + '</table>' + (t.note ? '<p>' + t.note + '</p>' : '')).join('');
    typeset(app).then(() => {
      const errs = app.querySelectorAll('mjx-merror, [data-mjx-error]');
      document.title = 'MJERR=' + errs.length;
      window.__fcErrors = [...errs].map(e => {
        const card = e.closest('[data-num]');
        return (card ? card.dataset.num : '?') + ': ' + (e.getAttribute('data-mjx-error') || e.textContent);
      });
    });
  }
})();
