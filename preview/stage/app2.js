/* はじめてのステージ：セットリスト（ホーム）・レッスンの進行・作業ウィジェット */
(function () {
  var D = document;
  function el(tag, attrs, html) { var e = D.createElement(tag); for (var k in (attrs || {})) { if (k === 'cls') e.className = attrs[k]; else if (k === 'style') e.style.cssText = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var WHO = { dr: { n: 'ドラム', c: '#E8667A' }, vo: { n: 'ボーカル', c: '#F2A541' }, gt: { n: 'ギター', c: '#4FA3E0' }, ba: { n: 'ベース', c: '#7BD389' }, all: { n: 'メンバー', c: '#C9C1D6' } };
  var PART = { dr: 'リズム', vo: 'メロディ', gt: 'コード', ba: 'ベース' };
  var PLAY_SVG = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2 L16 9 L4 16 Z" fill="currentColor"/></svg>';
  var STOP_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" fill="currentColor"/></svg>';

  /* ---------- 進み具合 ---------- */
  var PROG = {};
  try { PROG = JSON.parse(localStorage.getItem('stage-prog') || '{}') || {}; } catch (e) {}
  if (!PROG.done) PROG.done = {};
  function saveProg() { try { localStorage.setItem('stage-prog', JSON.stringify(PROG)); } catch (e) {} }
  var ALL = /[?&]all\b/.test(location.search);
  function isDone(id) { if (id === '1-1') return !!(PROG.done['1-1'] || lsGet('stage-1-1')); if (id === '1-2') return !!(PROG.done['1-2'] || lsGet('stage-1-2')); return !!PROG.done[id]; }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function order() { var o = ['1-1', '1-2']; window.LESSONS.forEach(function (l) { o.push(l.id); }); return o; }
  function unlocked(id) { if (ALL) return true; var o = order(), i = o.indexOf(id); return i <= 0 || isDone(o[i - 1]); }
  function nextId() { var o = order(); for (var i = 0; i < o.length; i++) if (!isDone(o[i])) return o[i]; return null; }
  window.STG = { isDone: isDone, nextId: nextId };

  /* ---------- 見た目 ---------- */
  var css = D.createElement('style');
  css.textContent = [
    '#sSet{background:rgba(10,9,14,.72);padding:40px 56px;display:flex;flex-direction:column;gap:18px}',
    '#sSet h2{margin:0;font-size:40px}',
    '#sSet .sub{margin:0;color:var(--sub);font-size:16px}',
    '.chs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;flex-grow:1}',
    '.chc{border-radius:16px;background:#1C1826;border:2px solid #2E2740;padding:14px 16px;display:flex;flex-direction:column;gap:6px;overflow:hidden}',
    '.chc h3{margin:0 0 4px;font-size:18px;display:flex;align-items:center;gap:8px}',
    '.chc h3 .dot{width:12px;height:12px;border-radius:50%;background:var(--c)}',
    '.chc h3 small{margin-left:auto;font-size:13px;color:var(--mut);font-weight:500}',
    '.lsn{display:flex;align-items:center;gap:10px;height:34px;padding:0 10px;border:0;border-radius:8px;background:transparent;color:var(--ink);font-size:15px;text-align:left}',
    '.lsn:hover:not(:disabled){background:#2A2438}',
    '.lsn:disabled{color:#6E6580;cursor:default}',
    '.lsn .no{min-width:34px;font-weight:700;color:var(--c)}',
    '.lsn .mk{margin-left:auto;font-size:13px;font-weight:700}',
    '.lsn.cur{background:#2A2438;box-shadow:inset 0 0 0 2px var(--c)}',
    '#setTop{display:flex;align-items:center;gap:14px}',
    '#setTop .ghost{height:44px;font-size:15px;margin-left:auto}',
    '#sLes{background:linear-gradient(rgba(10,9,14,.0),rgba(10,9,14,.0))}',
    '#lHead{position:absolute;left:24px;right:24px;top:16px;display:flex;align-items:center;gap:12px}',
    '#lHead .tag{background:#121019}',
    '#lHead h2{margin:0;font-size:24px}',
    '#lHead .ghost{margin-left:auto;height:40px;font-size:14px;padding:0 16px}',
    '#lSteps{display:flex;gap:6px;margin-left:10px}',
    '#lSteps i{width:26px;height:6px;border-radius:3px;background:#3B3247}',
    '#lSteps i.on{background:var(--acc)}',
    '#lTalk{position:absolute;left:24px;right:24px;top:64px;display:flex;gap:16px;align-items:flex-start;padding:14px 18px;border-radius:16px;background:rgba(14,12,20,.92);border:2px solid #3B3247;cursor:pointer;color:var(--ink);text-align:left;font-size:21px;line-height:1.6;min-height:84px;max-height:96px}',
    '#lTalk .pt{flex-shrink:0;width:72px;height:64px;border-radius:12px;overflow:hidden;background:#2A2438;box-shadow:inset 0 -4px 0 var(--c)}',
    '#lTalk .pt svg{width:72px;height:64px;display:block}',
    '#lTalk .nm{display:block;font-size:14px;font-weight:700;color:var(--c)}',
    '#lTalk .nx{position:absolute;right:16px;bottom:8px;font-size:13px;color:var(--mut)}',
    '#lWork{position:absolute;left:24px;right:24px;top:322px;bottom:16px;border-radius:18px;background:rgba(18,16,25,.95);border:2px solid #2E2740;padding:18px 24px 20px;display:flex;flex-direction:column;gap:10px;overflow:auto}',
    '#lWork.talkonly{display:none}',
    '#lWork h3{margin:0;font-size:22px}',
    '#lWork .goal{font-size:18px;color:#E6E0EE;line-height:1.6}',
    '#lWork .body{font-size:18px;line-height:1.8;color:#E6E0EE}',
    '#lWork .body b{color:var(--acc)}',
    '.term{display:inline-block;padding:1px 8px;border-radius:6px;background:#2A2438;color:#FFD08A;font-weight:700}',
    '.row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}',
    '.btn{height:48px;padding:0 20px;border-radius:10px;border:2px solid #5B5068;background:#221D2B;color:var(--ink);font-size:16px;font-weight:700;display:inline-flex;align-items:center;gap:8px}',
    '.btn:hover{border-color:var(--acc)}',
    '.btn.on{background:var(--acc);border-color:var(--acc);color:#121019}',
    '.btn.play{background:var(--acc);border-color:var(--acc);color:#121019}',
    '.ok{font-size:18px;font-weight:700;color:#7BD389;line-height:1.6}',
    '.ng{font-size:17px;color:#FF9B9B;line-height:1.6}',
    '.foot{margin-top:auto;display:flex;align-items:center;gap:14px;position:sticky;bottom:-20px;padding:8px 0 4px;background:rgba(18,16,25,.97)}',
    '.foot .pri{height:52px;font-size:19px;margin-left:auto}',
    '.foot .okmsg{flex:1}',
    '.foot .pri:disabled{opacity:.35;cursor:default;filter:none}',
    /* ドラムの格子 */
    '.grid{display:grid;gap:4px;align-items:center}',
    '.grid .lb{font-size:15px;font-weight:700;color:var(--sub);padding-right:8px;white-space:nowrap}',
    '.grid .hd{font-size:12px;color:var(--mut);text-align:center}',
    '.grid .hd.b{color:var(--ink);font-weight:700}',
    '.cell{height:40px;border-radius:6px;border:0;background:#2A2438;padding:0}',
    '.cell.b{background:#352D45}',
    '.cell.on{background:var(--c)}',
    '.cell.ph{box-shadow:inset 0 0 0 3px #fff}',
    '.cell:disabled{cursor:default}',
    '.cell.ghost{box-shadow:inset 0 0 0 2px var(--c)}',
    /* テンポ */
    '.bpm{font-size:64px;font-weight:700;font-family:"Dela Gothic One",sans-serif;min-width:150px;text-align:center}',
    'input[type=range]{width:360px;accent-color:#FFB547}',
    '.lamps{display:flex;gap:14px}',
    '.lamp{width:70px;height:70px;border-radius:50%;background:#2A2438;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#8F86A0;transition:background .05s}',
    '.lamp.on{background:var(--acc);color:#121019}',
    '.lamp.one.on{background:#E8667A}',
    /* クイズ */
    '.qz{display:flex;flex-direction:column;gap:12px}',
    '.qz .q{font-size:21px;font-weight:700;line-height:1.6}',
    '.qz .chs2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '.qz .ch{min-height:56px;padding:8px 16px;border-radius:12px;border:2px solid #3B3247;background:#221D2B;color:var(--ink);font-size:17px;text-align:left}',
    '.qz .ch:hover:not(:disabled){border-color:var(--acc)}',
    '.qz .ch.right{border-color:#7BD389;background:#1F3A2A}',
    '.qz .ch.wrong{border-color:#FF6B6B;background:#3A1F24}',
    '.qz .why{font-size:17px;line-height:1.7;color:#E6E0EE}',
    '.kb .wk{flex:1;border-radius:0 0 10px 10px;border:0;background:#F4EFE6;color:#121019;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-bottom:10px;font-size:18px;font-weight:700}',
    '.kb .wk small{font-size:12px;color:#5A5068;font-weight:500}',
    '.kb .wk.hit,.kb .bk.hit{background:#FFB547}',
    '.kb .bk{position:absolute;top:0;width:36px;height:115px;border:0;border-radius:0 0 6px 6px;background:#16131C;z-index:2}',
    '.roll .cell{font-size:11px;font-weight:700;color:#121019;overflow:hidden}',
    '.roll .cell.tie{border-radius:0 6px 6px 0;opacity:.8}',
    '.slot{min-height:96px;border-radius:12px;border:2px solid #3B3247;background:#221D2B;color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:8px}',
    '.slot b{font-size:28px;font-family:"Dela Gothic One",sans-serif;font-weight:400}',
    '.slot small{font-size:13px;color:var(--sub)}',
    '.slot .mel{color:#F2A541}',
    '.slot.sel{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}',
    '.slot.ph{background:#2E2740}',
    '.chb{flex-direction:column;height:62px;gap:0;justify-content:center}',
    '.ptg{height:34px;border-radius:999px;border:2px dashed #5B5068;background:transparent;color:#8F86A0;font-size:14px;font-weight:700;width:100%}',
    '.ptg.on{border-style:solid;border-color:var(--c);background:var(--c);color:#121019}',
    '.blk{display:inline-flex;align-items:center;gap:4px;height:44px;padding:0 6px 0 14px;border-radius:999px;background:#2A2438;font-size:16px;font-weight:700}',
    '.blk.now{background:var(--acc);color:#121019}',
    '#sLv{pointer-events:none}',
    '#sLv:not(.on) *{pointer-events:none!important}',
    '#sLv .lvTop:empty{display:none}',
    '#sLv .lvTop{position:absolute;left:50%;top:56px;transform:translateX(-50%);padding:6px 22px;border-radius:999px;background:rgba(18,16,25,.72);font-size:30px;white-space:nowrap}',
    '#sLv .lvBar{position:absolute;left:80px;right:80px;bottom:36px;display:flex;align-items:center;gap:16px;pointer-events:auto}',
    '#sLv .trk{flex-grow:1;height:8px;border-radius:4px;background:var(--line)}',
    '#sLv .trk i{display:block;height:8px;border-radius:4px;background:var(--acc);width:0}',
    '#sLv .lvEnd{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:rgba(10,9,14,.6);pointer-events:auto;text-align:center}',
    '#sLv .lvEnd[hidden]{display:none}',
    '#sLv .lvEnd p{margin:0;font-size:32px;font-weight:700;opacity:0;transform:translateY(10px);transition:opacity 1s,transform 1s}',
    '#sLv .lvEnd p.on{opacity:1;transform:none}',
    '.clr{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;flex-grow:1;text-align:center}',
    '.clr h3{font-size:36px!important}'
  ].join('\n');
  D.head.appendChild(css);

  var appEl = D.getElementById('app');
  var sSet = el('section', { id: 'sSet', cls: 'scr', 'aria-label': 'セットリスト' });
  sSet.innerHTML = '<div id="setTop"><div><h2 class="dela">セットリスト</h2><p class="sub">新しい曲をつくって、本番のライブに立とう。</p></div><button type="button" class="ghost" id="setLive">ライブをもう一度観る</button></div><div class="chs" id="chs"></div>';
  var sLes = el('section', { id: 'sLes', cls: 'scr', 'aria-label': 'レッスン' });
  sLes.innerHTML = '<div id="lHead"><span class="tag" id="lId"></span><h2 id="lTitle"></h2><div id="lSteps"></div><button type="button" class="ghost" id="lBack">セットリストへ</button></div>' +
    '<button type="button" id="lTalk" aria-live="polite"><span class="pt" id="lPt"></span><span><span class="nm" id="lNm"></span><span id="lTx"></span></span><span class="nx">クリックで次へ ▶</span></button>' +
    '<div id="lWork"></div>';
  var sLv = el('section', { id: 'sLv', cls: 'scr', 'aria-label': '本番ライブ' });
  sLv.innerHTML = '<div class="lvTop dela" id="lvTop" aria-live="polite"></div><div class="lvBar"><button type="button" class="sq" id="lvStop" aria-label="とめる"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="2" y="2" width="14" height="14" fill="#121019"/></svg></button><div class="trk"><i id="lvProg"></i></div><span class="meta" id="lvTime" style="min-width:100px;text-align:right">0:00</span></div><div class="lvEnd" id="lvEnd" hidden></div>';
  appEl.appendChild(sSet); appEl.appendChild(sLes); appEl.appendChild(sLv);
  appEl.addEventListener('scroll', function () { if (appEl.scrollTop || appEl.scrollLeft) { appEl.scrollTop = 0; appEl.scrollLeft = 0; } });
  var $ = function (i) { return D.getElementById(i); };

  /* ---------- セットリスト ---------- */
  var CHS = [
    { n: 1, t: '音楽ってなんだろう', w: 'all', ls: [{ id: '1-1', title: 'ライブを観よう' }, { id: '1-2', title: 'リハーサル' }] },
    { n: 2, t: 'リズム', w: 'dr' }, { n: 3, t: 'メロディ', w: 'vo' }, { n: 4, t: 'コード', w: 'gt' }, { n: 5, t: 'ベース', w: 'ba' }, { n: 6, t: '曲の形と本番', w: 'all' }
  ];
  function lessonsOf(n) { if (n === 1) return CHS[0].ls; return window.LESSONS.filter(function (l) { return l.ch === n; }); }
  function renderSet() {
    var box = $('chs'); box.innerHTML = ''; var nx = nextId();
    CHS.forEach(function (c) {
      var ls = lessonsOf(c.n), dn = ls.filter(function (l) { return isDone(l.id); }).length;
      var card = el('div', { cls: 'chc', style: '--c:' + WHO[c.w].c });
      card.innerHTML = '<h3><span class="dot"></span>' + c.n + '章 ' + esc(c.t) + '<small>' + dn + ' / ' + ls.length + '</small></h3>';
      ls.forEach(function (l) {
        var ok = unlocked(l.id), b = el('button', { type: 'button', cls: 'lsn' + (l.id === nx ? ' cur' : ''), 'data-id': l.id });
        b.innerHTML = '<span class="no">' + l.id + '</span><span>' + esc(l.title) + '</span><span class="mk">' + (isDone(l.id) ? '<span style="color:#7BD389">クリア</span>' : (ok ? (l.id === nx ? '<span style="color:var(--acc)">つぎ</span>' : '') : '🔒')) + '</span>';
        if (!ok) { b.disabled = true; b.setAttribute('aria-label', l.id + ' ' + l.title + '（まだ開いていません）'); }
        b.onclick = function () { openLesson(l.id); };
        card.appendChild(b);
      });
      if (!ls.length) card.appendChild(el('p', { class: 'sub', style: 'margin:4px 10px;color:var(--mut)' }, '準備中'));
      box.appendChild(card);
    });
  }
  function showSet() { stopAll2(); app.classList.add('stg'); app.classList.remove('live', 'sabi', 'band', 'intro', 'zoom'); cam('reh'); litStatic({ vo: .35, gt: .35, ba: .35, dr: .35 }); renderSet(); show('sSet'); setTimeout(function () { var c = D.querySelector('.lsn.cur'); if (c) try { c.focus({ preventScroll: true }); } catch (e) {} }, 400); }
  window.showSet = showSet;
  $('setLive').onclick = function () { stopAll2(); cam('ready'); show('sStage'); };
  function openLesson(id) {
    if (id === '1-1') { stopAll2(); cam('ready'); show('sStage'); return; }
    if (id === '1-2') { stopAll2(); load().then(function () { cam('big'); litStatic({ vo: 1, gt: .25, ba: .25, dr: .25 }); $('toTalk').onclick(); }); return; }
    var L = window.LESSONS.filter(function (x) { return x.id === id; })[0]; if (L) run(L);
  }
  window.openLesson = openLesson;

  /* ---------- バンドの明かり（自分のパートが鳴ると光る） ---------- */
  var bandRaf = 0, focus = null;
  var GAIN = { dr: 7, vo: 9, gt: 9, ba: 7 };
  function bandTick() {
    var t = performance.now() / 1000;
    KEYS.forEach(function (k) {
      var x = EN.rms(k); R[k] = x * 0.06 * GAIN[k];
      var on = x > 0.004, tg = on ? 1 : (focus === k ? 0.5 : 0.18), c = I[k] || 0;
      I[k] = c + (tg - c) * (tg > c ? 0.25 : 0.05);
    });
    light(); try { pose(t); } catch (e) {}
    bandRaf = requestAnimationFrame(bandTick);
  }
  function bandOn(f) { focus = f; cancelAnimationFrame(bandRaf); BEAT = 60 / (EN.song().bpm || 100); bandTick(); }
  function bandOff() { cancelAnimationFrame(bandRaf); bandRaf = 0; BEAT = 60 / 86; }
  function lesCam() { var z = .4, st = D.getElementById('stage'); st.style.transform = 'translate(' + (640 - 640 * z) + 'px,' + 78 + 'px) scale(' + z + ')'; }
  function stopAll2() { EN.stop(); bandOff(); try { stopAll(); } catch (e) {} }
  window.stopAll2 = stopAll2;

  /* ---------- レッスンの進行 ---------- */
  var L = null, si = 0, widget = null, talkQ = [], talkCb = null;
  function run(lesson) {
    stopAll2(); L = lesson; si = 0;
    app.classList.add('stg'); app.classList.remove('live', 'sabi', 'band', 'intro', 'zoom');
    lesCam(); bandOn(L.w);
    $('lId').textContent = L.id; $('lTitle').textContent = L.title;
    var ss = $('lSteps'); ss.innerHTML = ''; L.steps.forEach(function () { ss.appendChild(D.createElement('i')); });
    show('sLes'); step();
  }
  function step() {
    if (widget && widget.destroy) widget.destroy(); widget = null; EN.stop();
    D.querySelectorAll('#lSteps i').forEach(function (x, j) { x.classList.toggle('on', j <= si); });
    if (si >= L.steps.length) return finish();
    var s = L.steps[si], w = $('lWork');
    w.innerHTML = ''; w.classList.remove('talkonly');
    if (s.type === 'talk') { w.classList.add('talkonly'); talk(s.who || L.w, s.lines, next); return; }
    talkSet(s.who || L.w, s.say || '');
    if (s.type === 'info') return info(s, w);
    if (s.type === 'task') return task(s, w);
    if (s.type === 'quiz') return quiz(s, w);
    if (s.type === 'live') return liveSong(next);
  }
  function next() { si++; step(); }
  function portrait(k) { var p = (window.PORTRAIT || {})[k] || ''; return p; }
  function talkSet(k, text) {
    var wk = WHO[k] || WHO.all; $('lTalk').style.setProperty('--c', wk.c);
    $('lPt').innerHTML = portrait(k); $('lNm').textContent = wk.n; $('lTx').innerHTML = text;
    $('lTalk').querySelector('.nx').style.visibility = 'hidden'; $('lTalk').onclick = null;
  }
  function talk(k, lines, cb) {
    var i = 0; talkSet(k, lines[0]); var nx = $('lTalk').querySelector('.nx'); nx.style.visibility = 'visible';
    $('lTalk').onclick = function () { i++; if (i < lines.length) $('lTx').innerHTML = lines[i]; else { $('lTalk').onclick = null; cb(); } };
    setTimeout(function () { try { $('lTalk').focus({ preventScroll: true }); } catch (e) {} }, 250);
  }
  function foot(w, label, cb, enabled) {
    var f = el('div', { cls: 'foot' }); var b = el('button', { type: 'button', cls: 'pri', id: 'lNext' }, label || 'つぎへ');
    b.disabled = enabled === false; b.onclick = cb || next; f.appendChild(b); w.appendChild(f); return b;
  }
  function info(s, w) {
    w.appendChild(el('h3', {}, s.title || ''));
    w.appendChild(el('div', { cls: 'body' }, s.body || ''));
    if (s.demos) {
      var r = el('div', { cls: 'row' });
      s.demos.forEach(function (d) { var b = el('button', { type: 'button', cls: 'btn' }, PLAY_SVG + esc(d.label)); b.onclick = function () { d.fn(); }; r.appendChild(b); });
      var sb = el('button', { type: 'button', cls: 'btn' }, STOP_SVG + '止める'); sb.onclick = function () { EN.stop(); }; r.appendChild(sb);
      w.appendChild(r);
    }
    if (s.widget) widget = WIDGETS[s.widget](w, s);
    foot(w);
  }
  function task(s, w) {
    w.appendChild(el('h3', {}, s.title || 'やってみよう'));
    if (s.goal) w.appendChild(el('div', { cls: 'goal' }, s.goal));
    var msg = el('div', { cls: 'ok', 'aria-live': 'polite' });
    var nb = null, okNow = false;
    function setNb() { if (nb) nb.disabled = !(okNow || s.free); }
    widget = WIDGETS[s.widget](w, s, function (ok, text) {
      okNow = !!ok;
      if (ok) { msg.className = 'ok'; msg.innerHTML = text || s.ok || 'できた！'; }
      else { msg.className = text ? 'ng' : 'ok'; msg.innerHTML = text || ''; }
      setNb();
    });
    nb = foot(w, 'つぎへ', function () { if (widget && widget.commit) widget.commit(); EN.save(); next(); }, false); setNb();
    msg.style.flex = '1'; msg.style.fontSize = '17px'; nb.parentNode.insertBefore(msg, nb);
  }
  function quiz(s, w) {
    var qi = 0, first = 0;
    function one() {
      w.innerHTML = '';
      var q = s.qs[qi], box = el('div', { cls: 'qz' });
      box.appendChild(el('h3', {}, 'たしかめよう ' + (qi + 1) + ' / ' + s.qs.length));
      box.appendChild(el('div', { cls: 'q' }, q.q));
      if (q.play) {
        var r = el('div', { cls: 'row' });
        q.play.forEach(function (p) { var b = el('button', { type: 'button', cls: 'btn' }, PLAY_SVG + esc(p.label)); b.onclick = function () { p.fn(); }; r.appendChild(b); });
        var sb = el('button', { type: 'button', cls: 'btn' }, STOP_SVG + '止める'); sb.onclick = function () { EN.stop(); }; r.appendChild(sb);
        box.appendChild(r);
      }
      var g = el('div', { cls: 'chs2' }), why = el('div', { cls: 'why', 'aria-live': 'polite' }), tried = false, nb;
      var idx = q.ch.map(function (_, i) { return i; }); for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      idx.forEach(function (i) {
        var b = el('button', { type: 'button', cls: 'ch' }, esc(q.ch[i]));
        b.onclick = function () {
          if (i === q.a) { b.classList.add('right'); if (!tried) first++; why.innerHTML = '<b style="color:#7BD389">正解！</b> ' + (q.why || ''); g.querySelectorAll('.ch').forEach(function (x) { x.disabled = true; }); nb.disabled = false; EN.stop(); }
          else { tried = true; b.classList.add('wrong'); b.disabled = true; why.innerHTML = '<span style="color:#FF9B9B">ちがうみたい。</span>' + (q.hint ? ' ヒント：' + q.hint : 'もう一度考えてみよう。'); }
        };
        g.appendChild(b);
      });
      box.appendChild(g); box.appendChild(why); w.appendChild(box);
      nb = foot(w, qi < s.qs.length - 1 ? 'つぎの問題' : 'つぎへ', function () { EN.stop(); qi++; if (qi < s.qs.length) one(); else { L._score = (L._score || 0) + first; L._total = (L._total || 0) + s.qs.length; next(); } }, false);
    }
    one();
  }
  function finish() {
    EN.stop(); EN.save();
    PROG.done[L.id] = { t: Date.now(), q: L._score || 0, n: L._total || 0 }; saveProg(); L._score = 0; L._total = 0;
    var w = $('lWork'); w.innerHTML = ''; w.classList.remove('talkonly');
    talkSet(L.w, L.clear || 'いい感じ！ 次もいこう。');
    var c = el('div', { cls: 'clr' });
    c.innerHTML = '<h3 class="dela">' + esc(L.id + ' クリア') + '</h3><div class="body">' + (L.summary || '') + '</div>';
    var r = el('div', { cls: 'row' }), nx = nextId(), nl = window.LESSONS.filter(function (x) { return x.id === nx; })[0];
    var b1 = el('button', { type: 'button', cls: 'ghost' }, 'セットリストへ'); b1.onclick = showSet; r.appendChild(b1);
    if (nl) { var b2 = el('button', { type: 'button', cls: 'pri', style: 'height:56px;font-size:18px' }, '次へ：' + esc(nl.id + ' ' + nl.title)); b2.onclick = function () { run(nl); }; r.appendChild(b2); }
    c.appendChild(r); w.appendChild(c);
    setTimeout(function () { var b = w.querySelector('.pri'); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }, 300);
  }
  $('lBack').onclick = showSet;
  window.runLesson = function (id) { openLesson(id); };


  /* ---------- 本番ライブ（自分の曲） ---------- */
  var lvRaf = 0, lvT0 = 0, lvDur = 1, lvBlocks = [], lvCur = -1, lvEndCb = null;
  function liveSong(done) {
    stopAll2(); lvEndCb = done;
    var B = EN.blocks(), seq = B.seq.length ? B.seq : ['intro', 'a', 'b', 'sabi', 'outro'];
    lvBlocks = seq; lvCur = -1;
    app.classList.add('stg', 'live'); app.classList.remove('sabi', 'band', 'intro', 'zoom'); cam('big');
    $('lvEnd').hidden = true; $('lvTop').textContent = '開演'; D.querySelector('#sLv .lvBar').style.visibility = 'visible'; show('sLv');
    BEAT = 60 / (EN.song().bpm || 100);
    var p = EN.songPat(seq, B.parts); lvDur = p.bars * 4 * BEAT;
    p.onBar = function (b) {
      var bi = Math.floor(b / 4); if (bi === lvCur) return; lvCur = bi; var k = seq[bi];
      $('lvTop').textContent = EN.BLK[k].n;
      app.classList.toggle('intro', k === 'intro'); app.classList.toggle('zoom', false);
      var wasSabi = app.classList.contains('sabi'); app.classList.toggle('sabi', k === 'sabi');
      if (k === 'sabi' && !wasSabi) { var fl = D.getElementById('flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); }
      cam(k === 'a' ? 'voS' : 'big');
    };
    setTimeout(function () {
      lvT0 = EN.ctx().currentTime + 0.12;
      EN.play(p, null, { loops: 1, onEnd: function () { setTimeout(liveEnd2, 1200); } });
      lvLoop();
    }, 1200);
  }
  function lvLoop() {
    var el2 = EN.ctx().currentTime - lvT0, on = 0;
    KEYS.forEach(function (k) { var x = EN.rms(k); R[k] = x * 0.06 * GAIN[k]; var tg = x > 0.004 ? 1 : 0; if (tg) on++; var c = I[k] || 0; I[k] = c + (tg - c) * (tg > c ? 0.2 : 0.04); });
    light(); try { pose(el2); crowdTick(el2, app.classList.contains('sabi'), on); } catch (e) {}
    $('lvProg').style.width = Math.min(100, el2 / lvDur * 100) + '%';
    $('lvTime').textContent = fmt(Math.max(0, el2)) + ' / ' + fmt(lvDur);
    lvRaf = requestAnimationFrame(lvLoop);
  }
  function liveStop() { cancelAnimationFrame(lvRaf); EN.stop(); app.classList.remove('sabi', 'intro', 'band'); }
  function liveEnd2() {
    liveStop(); I = {}; light(); cam('big');
    $('lvTop').textContent = ''; D.querySelector('#sLv .lvBar').style.visibility = 'hidden';
    var e = $('lvEnd'); e.hidden = false;
    var lines = ['きみの曲で、ライブができた。', 'リズム、メロディ、コード、ベース。', '4つの要素を、ぜんぶきみが作った。', 'やってみたいを、やってみたに。'];
    e.innerHTML = lines.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '<div class="row" style="justify-content:center;opacity:0;transition:opacity 1s" id="lvBtns"><button type="button" class="ghost" id="lvAgain">もう一度ライブ</button><button type="button" class="pri" id="lvDone" style="height:56px;font-size:18px">つぎへ</button></div>';
    var ps = e.querySelectorAll('p'); ps.forEach(function (p, i) { setTimeout(function () { p.classList.add('on'); }, 600 + i * 1600); });
    setTimeout(function () { var b = $('lvBtns'); if (b) b.style.opacity = 1; try { $('lvDone').focus({ preventScroll: true }); } catch (x) {} }, 600 + lines.length * 1600);
    $('lvAgain').onclick = function () { liveSong(lvEndCb); };
    $('lvDone').onclick = function () { app.classList.remove('live'); show('sLes'); lesCam(); bandOn(L ? L.w : 'vo'); if (lvEndCb) lvEndCb(); };
  }
  D.getElementById('sLv').querySelector('#lvStop').onclick = function () { liveStop(); liveEnd2(); };
  window.liveSong = liveSong;
  /* ---------- 作業ウィジェット ---------- */
  var WIDGETS = window.WIDGETS = {};
  function playBtns(row, onPlay, label) {
    var pb = el('button', { type: 'button', cls: 'btn play' }, PLAY_SVG + (label || '再生'));
    var sb = el('button', { type: 'button', cls: 'btn' }, STOP_SVG + '止める');
    pb.onclick = onPlay; sb.onclick = function () { EN.stop(); if (row._ph) row._ph(-1); };
    row.appendChild(pb); row.appendChild(sb); return pb;
  }
  /* ドラムの格子：rows=['k','s','h']、bars、check(d)->[ok,text] */
  var RN = { k: 'キック', s: 'スネア', h: 'ハイハット' }, RC = { k: '#E8667A', s: '#F2A541', h: '#4FC3FF' };
  WIDGETS.drums = function (w, s, cb) {
    var song = EN.song(), bars = s.bars || 1, n = bars * 16, rows = s.rows || ['k', 's', 'h'], lockRows = s.lock || [];
    var d = {}; ['k', 's', 'h'].forEach(function (r) { var src = (s.init && s.init[r]) || song.dr[r] || []; d[r] = []; for (var i = 0; i < n; i++) d[r][i] = !!src[i]; });
    if (s.clearRows) s.clearRows.forEach(function (r) { d[r] = []; for (var i = 0; i < n; i++) d[r][i] = false; });
    var g = el('div', { cls: 'grid', style: 'grid-template-columns:110px repeat(' + n + ',minmax(0,1fr))' });
    g.appendChild(el('span', {}));
    for (var i = 0; i < n; i++) { var b = i % 4 === 0; g.appendChild(el('span', { cls: 'hd' + (b ? ' b' : '') }, b ? String(((i / 4) % 4) + 1) : '')); }
    var cells = {};
    rows.forEach(function (r) {
      g.appendChild(el('span', { cls: 'lb', style: 'color:' + RC[r] }, RN[r]));
      cells[r] = [];
      for (var i = 0; i < n; i++) (function (i) {
        var c = el('button', { type: 'button', cls: 'cell' + ((Math.floor(i / 4) % 2) ? ' b' : '') + (d[r][i] ? ' on' : ''), style: '--c:' + RC[r], 'aria-label': RN[r] + ' ' + (Math.floor(i / 16) + 1) + '小節目 ' + (Math.floor((i % 16) / 4) + 1) + '拍目' + (i % 4 ? ' の' + ['', '16分の2つ目', 'ウラ（8分の2つ目）', '16分の4つ目'][i % 4] : ''), 'aria-pressed': String(d[r][i]) });
        if (lockRows.indexOf(r) >= 0) c.disabled = true;
        if (s.ghost && s.ghost[r] && s.ghost[r][i]) c.classList.add('ghost');
        c.onclick = function () { d[r][i] = !d[r][i]; c.classList.toggle('on', d[r][i]); c.setAttribute('aria-pressed', String(d[r][i])); chk(); if (s.tapSound) { if (r === 'k') EN.kick(EN.ctx().currentTime); if (r === 's') EN.snare(EN.ctx().currentTime); if (r === 'h') EN.hat(EN.ctx().currentTime); } };
        cells[r].push(c); g.appendChild(c);
      })(i);
    });
    var row = el('div', { cls: 'row' });
    function ph(st) { rows.forEach(function (r) { cells[r].forEach(function (c, i) { c.classList.toggle('ph', i === st); }); }); }
    row._ph = ph;
    playBtns(row, function () { EN.play(EN.pat({ bars: bars, dr: d, vo: s.withVo ? song.vo : [], gt: s.withGt ? song.gt : [], ba: s.withBa ? song.ba : [], click: !!s.click }), function (st) { ph(st); }); });
    if (!s.noClear) { var cl = el('button', { type: 'button', cls: 'btn' }, '消す'); cl.onclick = function () { rows.forEach(function (r) { if (lockRows.indexOf(r) >= 0) return; for (var i = 0; i < n; i++) { d[r][i] = false; cells[r][i].classList.remove('on'); cells[r][i].setAttribute('aria-pressed', 'false'); } }); chk(); }; row.appendChild(cl); }
    if (s.clickToggle) { var ck = el('label', { cls: 'meta', style: 'display:flex;gap:6px;align-items:center' }, '<input type="checkbox" id="ckOn"> クリック（拍の音）'); row.appendChild(ck); }
    w.appendChild(g); w.appendChild(row);
    function chk() { if (!cb) return; var r = s.check ? s.check(d) : [true]; cb(r[0], r[1]); }
    chk();
    return {
      destroy: function () { EN.stop(); },
      commit: function () { if (s.save !== false) { var sd = EN.song().dr; ['k', 's', 'h'].forEach(function (r) { sd[r] = []; for (var i = 0; i < 64; i++) sd[r][i] = !!d[r][i % n]; }); } }
    };
  };

  /* 鍵盤：ド〜上のド。target=[midi...] を順に押す */
  var WN = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ'], WM = [0, 2, 4, 5, 7, 9, 11], WE = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  WIDGETS.keys = function (w, s, cb) {
    var base = s.base || 60, oct = s.oct || 1, kb = el('div', { cls: 'kb', style: 'position:relative;height:190px;display:flex;gap:3px' });
    var seq = [], tg = s.target || [];
    var whites = []; for (var o = 0; o < oct; o++) WM.forEach(function (m, i) { whites.push({ m: base + o * 12 + m, n: WN[i], e: WE[i] }); }); whites.push({ m: base + oct * 12, n: 'ド', e: 'C' });
    var lastHit = el('div', { cls: 'meta', style: 'font-size:18px', 'aria-live': 'polite' }, '');
    whites.forEach(function (k) {
      var b = el('button', { type: 'button', cls: 'wk', 'aria-label': k.n + '（' + k.e + '）' }, '<span>' + k.n + '</span><small>' + k.e + (k.m === base + oct * 12 ? '（1オクターブ上）' : '') + '</small>');
      b.onclick = function () { press(k.m, k.n, k.e); b.classList.add('hit'); setTimeout(function () { b.classList.remove('hit'); }, 180); };
      kb.appendChild(b);
    });
    var blacks = [1, 3, 6, 8, 10]; var wW = 100 / whites.length;
    for (var o = 0; o < oct; o++) blacks.forEach(function (m) {
      var idx = WM.indexOf(m - 1) + o * 7; var bb = el('button', { type: 'button', cls: 'bk', style: 'left:calc(' + ((idx + 1) * wW) + '% - 18px)', 'aria-label': '黒い鍵盤（' + EN.note(base + o * 12 + m).ja + '）' });
      bb.onclick = function () { press(base + o * 12 + m, EN.note(base + m).ja, ''); }; kb.appendChild(bb);
    });
    function press(m, n, e) {
      EN.lead(EN.ctx().currentTime, m, 0.35); lastHit.textContent = 'いま鳴らした音：' + n + (e ? '（' + e + '）' : '');
      if (!tg.length) return; seq.push(m); if (seq.length > tg.length) seq.shift();
      var ok = seq.length === tg.length && seq.every(function (x, i) { return x === tg[i]; });
      if (cb) cb(ok, ok ? s.ok : '');
    }
    w.appendChild(kb); w.appendChild(lastHit);
    if (cb) cb(!tg.length, '');
    return { destroy: function () {} };
  };
  /* ピアノロール（メロディ・ベース）：rows=[midi 高い→低い]、1列＝res ステップ（2なら8分音符） */
  WIDGETS.roll = function (w, s, cb) {
    var song = EN.song(), part = s.part || 'vo', bars = s.bars || song.bars || 4, res = s.res || 2, n = bars * 16 / res, rows = s.rows;
    var notes = (s.clear ? [] : JSON.parse(JSON.stringify(s.init || song[part] || []))).filter(function (x) { return rows.indexOf(x.p) >= 0 && x.s < bars * 16; })
      .map(function (x) { return { c: Math.round(x.s / res), l: Math.max(1, Math.round(x.l / res)), p: x.p }; });
    var mode = 'put';
    var tools = el('div', { cls: 'row' });
    var bPut = el('button', { type: 'button', cls: 'btn on' }, '音を置く'), bLong = el('button', { type: 'button', cls: 'btn' }, 'のばす');
    bPut.onclick = function () { mode = 'put'; bPut.classList.add('on'); bLong.classList.remove('on'); }; bLong.onclick = function () { mode = 'long'; bLong.classList.add('on'); bPut.classList.remove('on'); };
    var g = el('div', { cls: 'grid roll', style: 'grid-template-columns:96px repeat(' + n + ',minmax(0,1fr))' });
    g.appendChild(el('span', { cls: 'hd' }, '小節→'));
    for (var i = 0; i < n; i++) { var st = i * res; var km = s.kickMark && song.dr.k[st % 16]; g.appendChild(el('span', { cls: 'hd' + (st % 16 === 0 ? ' b' : ''), style: km ? 'color:#E8667A' : '' }, (st % 16 === 0 ? String(st / 16 + 1) : (st % 4 === 0 ? '・' : '')) + (km ? '<br>●' : ''))); }
    var cells = [];
    rows.forEach(function (p, ri) {
      var nm = EN.note(p); var isC = p % 12 === 0;
      g.appendChild(el('span', { cls: 'lb', style: 'color:' + (isC ? '#FFD08A' : 'var(--sub)') }, nm.ja + ' <small style="font-weight:500;opacity:.7">' + nm.en + nm.oct + '</small>'));
      cells[ri] = [];
      for (var c = 0; c < n; c++) (function (c) {
        var b = el('button', { type: 'button', cls: 'cell' + ((Math.floor(c * res / 16) % 2) ? ' b' : ''), style: '--c:' + (s.color || '#F2A541') + ';height:' + (rows.length > 6 ? 21 : 30) + 'px', 'aria-label': nm.ja + ' ' + (Math.floor(c * res / 16) + 1) + '小節目 ' + (Math.floor((c * res % 16) / 4) + 1) + '拍目' + ((c * res) % 4 ? 'のウラ' : '') });
        b.onclick = function () { click(ri, c); };
        cells[ri].push(b); g.appendChild(b);
      })(c);
    });
    function at(c) { for (var i = 0; i < notes.length; i++) { var x = notes[i]; if (c >= x.c && c < x.c + x.l) return x; } return null; }
    function click(ri, c) {
      var p = rows[ri], x = at(c);
      if (mode === 'long') {
        var prev = null; notes.forEach(function (y) { if (y.c < c && (!prev || y.c > prev.c)) prev = y; });
        if (x && x.c < c) { x.l = c - x.c; }
        else if (prev && !x) { prev.l = c - prev.c + 1; }
        else if (x && x.c === c) { x.l = 1; }
      } else {
        if (x && x.c === c) { if (x.p === p) notes.splice(notes.indexOf(x), 1); else x.p = p; }
        else if (x) { x.l = c - x.c; notes.push({ c: c, l: 1, p: p }); }
        else notes.push({ c: c, l: 1, p: p });
        if (s.part !== 'ba') EN.lead(EN.ctx().currentTime, p, 0.25); else EN.bass(EN.ctx().currentTime, p, 0.25);
      }
      notes.sort(function (a, b) { return a.c - b.c; });
      draw(); chk();
    }
    function draw() {
      rows.forEach(function (p, ri) { for (var c = 0; c < n; c++) { var x = at(c), b = cells[ri][c]; var on = !!(x && x.p === p); b.classList.toggle('on', on); b.classList.toggle('tie', on && x.c !== c); b.textContent = (on && x.c === c) ? EN.note(p).ja : ''; b.setAttribute('aria-pressed', String(on)); } });
    }
    function out() { return notes.map(function (x) { return { s: x.c * res, l: x.l * res, p: x.p }; }); }
    var row = el('div', { cls: 'row' });
    function ph(st) { var c = st < 0 ? -1 : Math.floor(st / res); cells.forEach(function (r) { r.forEach(function (b, i) { b.classList.toggle('ph', i === c); }); }); }
    row._ph = ph;
    playBtns(row, function () { var o = {}; o[part] = out(); o.bars = bars; if (part !== 'vo') o.vo = s.withVo ? song.vo : []; if (part !== 'dr') o.dr = s.noDr ? EN.blank() : song.dr; o.gt = s.withGt ? song.gt : []; if (part !== 'ba') o.ba = s.withBa ? song.ba : []; EN.play(EN.pat(o), function (st) { ph(st); }); });
    if (s.copyBtn) { var cp = el('button', { type: 'button', cls: 'btn' }, '1〜2小節目を3〜4小節目にコピー'); cp.onclick = function () { notes = notes.filter(function (x) { return x.c < n / 2; }); var add = notes.map(function (x) { return { c: x.c + n / 2, l: Math.min(x.l, n / 2), p: x.p }; }); notes = notes.concat(add); draw(); chk(); }; row.appendChild(cp); }
    var cl = el('button', { type: 'button', cls: 'btn' }, '全部消す'); cl.onclick = function () { notes = []; draw(); chk(); }; row.appendChild(cl);
    if (!s.noLong) { row.appendChild(el('span', { style: 'width:12px' })); row.appendChild(bPut); row.appendChild(bLong); }
    if (s.showChords) { var cr = el('div', { style: 'display:grid;grid-template-columns:96px repeat(' + bars + ',minmax(0,1fr));gap:4px;font-size:14px;color:var(--sub)' }); cr.appendChild(el('span', {}, 'コード')); for (var b = 0; b < bars; b++) { var c = song.gt[b] || 'C'; cr.appendChild(el('span', { style: 'padding:4px 8px;border-radius:6px;background:#1F2A3A;color:#9ECBF0' }, '<b>' + c + '</b>　根音：' + EN.ROOT[c])); } w.appendChild(cr); }
    w.appendChild(g); w.appendChild(row);
    function chk() { if (!cb) return; var r = s.check ? s.check(out(), { bars: bars }) : [true]; cb(r[0], r[1]); }
    draw(); chk();
    return { destroy: function () { EN.stop(); }, commit: function () { if (s.save !== false) EN.song()[part] = out(); }, notes: out };
  };

  /* コードを小節に置く：pal=['C','F','G','Am'] */
  window.chTones = chTones;
  function chTones(c) { return EN.CH[c].map(function (m) { return EN.note(m).ja; }).join('・'); }
  WIDGETS.chords = function (w, s, cb) {
    var song = EN.song(), bars = 4, pal = s.pal || ['C', 'F', 'G', 'Am'];
    var cs = (s.clear ? [null, null, null, null] : (s.init || song.gt || []).slice(0, 4)); while (cs.length < 4) cs.push(null);
    cs = cs.map(function (c) { return pal.indexOf(c) >= 0 ? c : null; });
    var sel = cs.indexOf(null); if (sel < 0) sel = 0;
    var slots = el('div', { style: 'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px' }), sb = [];
    function melIn(b) { return (song.vo || []).filter(function (x) { return x.s >= b * 16 && x.s < b * 16 + 16; }).map(function (x) { return EN.note(x.p).ja; }); }
    for (var b = 0; b < bars; b++) (function (b) {
      var x = el('button', { type: 'button', cls: 'slot' });
      x.onclick = function () { sel = b; draw(); };
      sb.push(x); slots.appendChild(x);
    })(b);
    var pr = el('div', { cls: 'row' });
    pr.appendChild(el('span', { cls: 'meta', style: 'font-size:15px' }, 'コードを選ぶ →'));
    pal.forEach(function (c) {
      var x = el('button', { type: 'button', cls: 'btn chb' }, '<b style="font-size:20px">' + c + '</b><small style="font-weight:500;color:var(--sub)">' + chTones(c) + '</small>');
      x.onclick = function () { cs[sel] = c; EN.voice(c).forEach(function (m, j) { EN.pluck(EN.ctx().currentTime + j * 0.015, m, 0.8); }); var nx = cs.indexOf(null); sel = nx >= 0 ? nx : Math.min(bars - 1, sel + 1); draw(); chk(); };
      pr.appendChild(x);
    });
    function draw() { sb.forEach(function (x, b) { var c = cs[b], m = melIn(b); x.classList.toggle('sel', b === sel); x.innerHTML = '<small>' + (b + 1) + '小節目</small><b>' + (c || '？') + '</b><small>' + (c ? chTones(c) : 'えらんでね') + '</small>' + (s.showMel !== false && m.length ? '<small class="mel">メロディ：' + m.slice(0, 4).join(' ') + (m.length > 4 ? '…' : '') + '</small>' : ''); x.setAttribute('aria-label', (b + 1) + '小節目のコード：' + (c || 'まだ')); }); }
    var row = el('div', { cls: 'row' });
    function ph(st) { sb.forEach(function (x, b) { x.classList.toggle('ph', st >= 0 && Math.floor(st / 16) === b); }); }
    row._ph = ph;
    playBtns(row, function () { EN.play(EN.pat({ gt: cs.map(function (c) { return c || null; }), vo: s.noVo ? [] : song.vo, ba: [], dr: song.dr, crh: s.crh || song.crh || 'whole' }), function (st) { ph(st); }); });
    w.appendChild(slots); w.appendChild(pr); w.appendChild(row);
    function chk() { if (!cb) return; var r = s.check ? s.check(cs, song) : [cs.indexOf(null) < 0]; cb(r[0], r[1]); }
    draw(); chk();
    return { destroy: function () { EN.stop(); }, commit: function () { if (s.save !== false) EN.song().gt = cs.map(function (c) { return c || 'C'; }); } };
  };
  /* コードのリズムを選ぶ */
  var CRN = { whole: ['全音符', '1小節に1回、ジャーン'], half: ['2分音符', '1小節に2回'], quarter: ['4分音符', '1拍ごとにジャッ'], country: ['はずむ刻み', 'ジャッ・ジャッ・ジャ（カントリー風）'] };
  WIDGETS.crh = function (w, s, cb) {
    var song = EN.song(), cur = song.crh || 'whole', picked = {};
    var r = el('div', { style: 'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px' }), bs = {};
    Object.keys(CRN).forEach(function (k) {
      var b = el('button', { type: 'button', cls: 'slot' }, '<b style="font-size:20px">' + CRN[k][0] + '</b><small>' + CRN[k][1] + '</small><small class="mel">' + PLAY_SVG + ' 押すと聴ける</small>');
      b.onclick = function () { cur = k; picked[k] = 1; draw(); EN.play(EN.pat({ crh: k, vo: s.noVo ? [] : song.vo, ba: [] })); chk(); };
      bs[k] = b; r.appendChild(b);
    });
    function draw() { Object.keys(bs).forEach(function (k) { bs[k].classList.toggle('sel', k === cur); bs[k].setAttribute('aria-pressed', String(k === cur)); }); }
    var row = el('div', { cls: 'row' }); var sb = el('button', { type: 'button', cls: 'btn' }, STOP_SVG + '止める'); sb.onclick = function () { EN.stop(); }; row.appendChild(sb);
    w.appendChild(r); w.appendChild(row);
    function chk() { if (cb) { var n = Object.keys(picked).length; cb(n >= (s.need || 2), n >= (s.need || 2) ? '「' + CRN[cur][0] + '」に決定。同じコードでも、刻み方で曲の感じが変わりますね。' : ''); } }
    draw(); chk();
    return { destroy: function () { EN.stop(); }, commit: function () { EN.song().crh = cur; } };
  };

  /* ブロックごとに鳴らすパートを決める */
  var PCOL = { dr: '#E8667A', vo: '#F2A541', gt: '#4FA3E0', ba: '#7BD389' };
  WIDGETS.blocks = function (w, s, cb) {
    var B = EN.blocks(), parts = JSON.parse(JSON.stringify(B.parts)), keys = ['intro', 'a', 'b', 'sabi', 'outro'];
    var g = el('div', { style: 'display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px' });
    var tg = {};
    keys.forEach(function (k) {
      var c = el('div', { cls: 'slot', style: 'justify-content:flex-start;gap:6px' });
      c.appendChild(el('b', { style: 'font-size:20px' }, EN.BLK[k].n));
      tg[k] = {};
      ['dr', 'vo', 'gt', 'ba'].forEach(function (p) {
        var b = el('button', { type: 'button', cls: 'ptg', style: '--c:' + PCOL[p] }, PART[p]);
        b.onclick = function () { parts[k][p] = parts[k][p] ? 0 : 1; draw(); chk(); };
        tg[k][p] = b; c.appendChild(b);
      });
      var pb = el('button', { type: 'button', cls: 'btn', style: 'height:38px;font-size:14px;padding:0 12px' }, PLAY_SVG + '聴く'); pb.onclick = function () { EN.play(EN.songPat([k], parts), null, { loops: 1 }); }; c.appendChild(pb);
      g.appendChild(c);
    });
    function draw() { keys.forEach(function (k) { ['dr', 'vo', 'gt', 'ba'].forEach(function (p) { var on = !!parts[k][p]; tg[k][p].classList.toggle('on', on); tg[k][p].setAttribute('aria-pressed', String(on)); tg[k][p].setAttribute('aria-label', EN.BLK[k].n + 'の' + PART[p] + (on ? '（鳴る）' : '（鳴らない）')); }); }); }
    var row = el('div', { cls: 'row' }); var sb = el('button', { type: 'button', cls: 'btn' }, STOP_SVG + '止める'); sb.onclick = function () { EN.stop(); }; row.appendChild(sb);
    w.appendChild(g); w.appendChild(row);
    function cnt(k) { return ['dr', 'vo', 'gt', 'ba'].filter(function (p) { return parts[k][p]; }).length; }
    function chk() { if (!cb) return; var r = s.check ? s.check(parts, cnt) : [true]; cb(r[0], r[1]); }
    draw(); chk();
    return { destroy: function () { EN.stop(); }, commit: function () { EN.blocks().parts = parts; } };
  };
  /* ブロックを並べる */
  WIDGETS.arrange = function (w, s, cb) {
    var B = EN.blocks(), seq = (s.clear ? [] : B.seq.slice()), keys = ['intro', 'a', 'b', 'sabi', 'outro'], max = 8;
    var pal = el('div', { cls: 'row' }); pal.appendChild(el('span', { cls: 'meta', style: 'font-size:15px' }, 'ブロックを足す →'));
    keys.forEach(function (k) { var b = el('button', { type: 'button', cls: 'btn' }, '＋ ' + EN.BLK[k].n); b.onclick = function () { if (seq.length < max) { seq.push(k); draw(); chk(); } }; pal.appendChild(b); });
    var line = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;min-height:64px;align-items:center;padding:10px;border-radius:12px;background:#1A1622' });
    var info2 = el('div', { cls: 'meta', style: 'font-size:16px' });
    var chips = [];
    function draw() {
      line.innerHTML = ''; chips = [];
      if (!seq.length) line.appendChild(el('span', { cls: 'meta' }, 'まだブロックがありません'));
      seq.forEach(function (k, i) {
        var c = el('span', { cls: 'blk' }, (i + 1) + '. ' + EN.BLK[k].n + ' ');
        var x = el('button', { type: 'button', 'aria-label': (i + 1) + '番目の' + EN.BLK[k].n + 'を消す', style: 'border:0;background:transparent;color:var(--sub);font-size:18px;cursor:pointer' }, '×');
        x.onclick = function () { seq.splice(i, 1); draw(); chk(); }; c.appendChild(x); chips.push(c); line.appendChild(c);
      });
      var sec = Math.round(seq.length * 16 * 60 / (EN.song().bpm || 100));
      info2.textContent = seq.length + 'ブロック（' + seq.length * 4 + '小節）・約' + sec + '秒';
    }
    var row = el('div', { cls: 'row' });
    playBtns(row, function () { if (!seq.length) return; var p = EN.songPat(seq, B.parts); p.onBar = function (b) { var bi = Math.floor(b / 4); chips.forEach(function (c, i) { c.classList.toggle('now', i === bi); }); }; EN.play(p, null, { loops: 1, onEnd: function () { chips.forEach(function (c) { c.classList.remove('now'); }); } }); }, '曲を通して再生');
    w.appendChild(pal); w.appendChild(line); w.appendChild(info2); w.appendChild(row);
    function chk() { if (!cb) return; var r = s.check ? s.check(seq) : [true]; cb(r[0], r[1]); }
    draw(); chk();
    return { destroy: function () { EN.stop(); }, commit: function () { EN.blocks().seq = seq.slice(); } };
  };
  /* テンポを決める */
  WIDGETS.tempo = function (w, s, cb) {
    var song = EN.song(), bpm = song.bpm || 100;
    var big = el('div', { cls: 'row' });
    var num = el('div', { cls: 'bpm' }, String(bpm)); var unit = el('div', { cls: 'meta', style: 'font-size:18px' }, 'BPM<br>（1分間に ' + bpm + ' 拍）');
    var rg = el('input', { type: 'range', min: '60', max: '160', step: '1', value: String(bpm), 'aria-label': 'テンポ（BPM）' });
    big.appendChild(num); big.appendChild(unit); big.appendChild(rg);
    var row = el('div', { cls: 'row' });
    var lamps = el('div', { cls: 'lamps' }); for (var i = 0; i < 4; i++) lamps.appendChild(el('span', { cls: 'lamp' + (i ? '' : ' one') }, String(i + 1)));
    function demo() { var p = EN.pat({ bars: 1, bpm: bpm, dr: { k: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], s: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], h: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0] }, vo: [], gt: [], ba: [] }); EN.play(p, function (st) { if (st % 4 === 0) { lamps.querySelectorAll('.lamp').forEach(function (l, j) { l.classList.toggle('on', j === st / 4); }); } }); }
    playBtns(row, demo, 'このテンポで再生');
    var tapT = [], tap = el('button', { type: 'button', cls: 'btn' }, 'タップでテンポ'); tap.onclick = function () { var t = performance.now(); tapT = tapT.filter(function (x) { return t - x < 3000; }); tapT.push(t); if (tapT.length >= 3) { var ds = []; for (var i = 1; i < tapT.length; i++) ds.push(tapT[i] - tapT[i - 1]); var avg = ds.reduce(function (a, b) { return a + b; }, 0) / ds.length; set(Math.round(60000 / avg)); } EN.click(EN.ctx().currentTime, true); };
    row.appendChild(tap);
    function set(v) { bpm = Math.max(60, Math.min(160, v)); rg.value = bpm; num.textContent = bpm; unit.innerHTML = 'BPM<br>（1分間に ' + bpm + ' 拍）'; if (EN.playing()) demo(); chk(); }
    rg.oninput = function () { set(+rg.value); };
    w.appendChild(big); w.appendChild(row); w.appendChild(lamps);
    var touched = false; rg.addEventListener('change', function () { touched = true; chk(); }); tap.addEventListener('click', function () { touched = true; });
    function chk() { if (!cb) return; var lo = s.lo || 80, hi = s.hi || 130; if (bpm < lo || bpm > hi) cb(false, 'この章では ' + lo + '〜' + hi + ' のあいだにしよう（いまは ' + bpm + '）。'); else cb(true, 'BPM ' + bpm + '：1分間に ' + bpm + ' 拍のテンポに決定。この曲は、このテンポで作っていきます。'); }
    chk();
    return { destroy: function () { EN.stop(); }, commit: function () { EN.song().bpm = bpm; } };
  };
  /* 1拍目でボタンを押す（拍と小節） */
  WIDGETS.count = function (w, s, cb) {
    var song = EN.song(), bpm = song.bpm || 100, need = s.need || 4, hits = 0;
    var lamps = el('div', { cls: 'lamps' }); for (var i = 0; i < 4; i++) lamps.appendChild(el('span', { cls: 'lamp' + (i ? '' : ' one') }, String(i + 1)));
    var barNo = el('div', { cls: 'meta', style: 'font-size:20px' }, '小節：—');
    var row = el('div', { cls: 'row' });
    var hitB = el('button', { type: 'button', cls: 'btn', style: 'height:72px;font-size:20px;padding:0 30px' }, '1拍目でここを押す（スペースキーでもOK）');
    var res = el('div', { cls: 'meta', style: 'font-size:18px', 'aria-live': 'polite' }, 'できた回数：0 / ' + need);
    var p = EN.pat({ bars: 1, bpm: bpm, dr: { k: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], s: [], h: [] }, vo: [], gt: [], ba: [], click: true });
    var barN = 0;
    playBtns(row, function () { barN = 0; EN.play(p, function (st, abs) { if (st % 4 === 0) { lamps.querySelectorAll('.lamp').forEach(function (l, j) { l.classList.toggle('on', j === st / 4); }); if (st === 0) { barN = Math.floor(abs / 16) + 1; barNo.textContent = '小節：' + barN + ' 小節目'; } } }); });
    row.appendChild(hitB);
    function hit() {
      if (!EN.playing()) { res.textContent = '先に「再生」を押してね。'; return; }
      var c = EN.ctx(), bar = 60 / bpm * 4, t = c.currentTime - EN.t0(), ph = ((t % bar) + bar) % bar, off = Math.min(ph, bar - ph);
      if (off < 0.16) { hits++; res.textContent = 'できた回数：' + hits + ' / ' + need + '（ぴったり！）'; } else res.textContent = 'できた回数：' + hits + ' / ' + need + '（ちょっとずれた。1の明かりに合わせて）';
      if (hits >= need && cb) cb(true, s.ok);
    }
    hitB.onclick = hit;
    function key(e) { if (e.code === 'Space' && D.getElementById('sLes').classList.contains('on')) { e.preventDefault(); hit(); } }
    D.addEventListener('keydown', key);
    w.appendChild(lamps); w.appendChild(barNo); w.appendChild(row); w.appendChild(res);
    if (cb) cb(false, '');
    return { destroy: function () { EN.stop(); D.removeEventListener('keydown', key); } };
  };
})();
