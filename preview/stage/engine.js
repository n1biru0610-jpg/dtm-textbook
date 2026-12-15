/* はじめてのステージ：音源・シーケンサ・自分の曲の保存
   パート：dr=ドラム（リズム） vo=メロディ gt=コード ba=ベース
   1小節＝16ステップ（16分音符）。曲はハ長調・4分の4拍子。 */
var EN = (function () {
  var ctx = null, master = null, bus = {}, anz = {};
  function A() {
    if (!ctx) {
      if (window.ac) ctx = window.ac; else { var C = window.AudioContext || window.webkitAudioContext; ctx = new C(); window.ac = ctx; }
    }
    if (!master) {
      master = ctx.createGain(); master.gain.value = 0.9;
      var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3;
      master.connect(comp); comp.connect(ctx.destination);
      ['dr', 'vo', 'gt', 'ba', 'fx'].forEach(function (k) {
        var g = ctx.createGain(); var a = ctx.createAnalyser(); a.fftSize = 1024;
        g.connect(a); a.connect(master); bus[k] = g; anz[k] = a;
      });
      bus.dr.gain.value = 0.9; bus.vo.gain.value = 0.55; bus.gt.gain.value = 0.42; bus.ba.gain.value = 0.7;
    }
    try { ctx.resume(); } catch (e) {}
    return ctx;
  }
  var noiseBuf = null;
  function noise() {
    if (noiseBuf) return noiseBuf;
    var c = A(), n = c.sampleRate * 0.5, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (noiseBuf = b);
  }
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
  /* 音色 */
  function kick(t, v) {
    var c = A(), o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    env(g, t, 0.003, 1.0 * (v || 1), 0.32); o.connect(g); g.connect(bus.dr); o.start(t); o.stop(t + 0.4);
  }
  function snare(t, v) {
    var c = A(), s = c.createBufferSource(); s.buffer = noise();
    var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8;
    var g = c.createGain(); env(g, t, 0.002, 0.7 * (v || 1), 0.16);
    s.connect(f); f.connect(g); g.connect(bus.dr); s.start(t); s.stop(t + 0.25);
    var o = c.createOscillator(), g2 = c.createGain(); o.frequency.value = 190; env(g2, t, 0.002, 0.35 * (v || 1), 0.08);
    o.connect(g2); g2.connect(bus.dr); o.start(t); o.stop(t + 0.15);
  }
  function hat(t, v, open) {
    var c = A(), s = c.createBufferSource(); s.buffer = noise();
    var f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7500;
    var g = c.createGain(); env(g, t, 0.001, 0.32 * (v || 1), open ? 0.22 : 0.045);
    s.connect(f); f.connect(g); g.connect(bus.dr); s.start(t); s.stop(t + 0.3);
  }
  function click(t, hi) {
    var c = A(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = hi ? 1760 : 1175;
    env(g, t, 0.001, 0.35, 0.05); o.connect(g); g.connect(bus.fx); o.start(t); o.stop(t + 0.08);
  }
  function lead(t, m, dur, v) { /* メロディ：やわらかいリード */
    var c = A(), o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'square'; o2.type = 'sawtooth'; o.frequency.value = hz(m); o2.frequency.value = hz(m) * 1.003;
    f.type = 'lowpass'; f.frequency.value = 2600; f.Q.value = 1;
    var e = Math.max(0.12, dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32 * (v || 1), t + 0.015);
    g.gain.setValueAtTime(0.26 * (v || 1), t + e * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + e + 0.08);
    o.connect(f); o2.connect(f); f.connect(g); g.connect(bus.vo); o.start(t); o2.start(t); o.stop(t + e + 0.12); o2.stop(t + e + 0.12);
  }
  function pluck(t, m, dur, v) { /* コード：ギターっぽいはじく音 */
    var c = A(), o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o.frequency.value = hz(m);
    f.type = 'lowpass'; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(700, t + Math.min(0.6, dur));
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22 * (v || 1), t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.25, dur) + 0.15);
    o.connect(f); f.connect(g); g.connect(bus.gt); o.start(t); o.stop(t + dur + 0.3);
  }
  function bass(t, m, dur, v) {
    var c = A(), o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = 'sawtooth'; o2.type = 'sine'; o.frequency.value = hz(m); o2.frequency.value = hz(m);
    f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(300, t + 0.2);
    var e = Math.max(0.1, dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.55 * (v || 1), t + 0.008);
    g.gain.setValueAtTime(0.45 * (v || 1), t + e * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + e + 0.06);
    o.connect(f); o2.connect(f); f.connect(g); g.connect(bus.ba); o.start(t); o2.start(t); o.stop(t + e + 0.1); o2.stop(t + e + 0.1);
  }
  /* コード */
  var CH = { C: [60, 64, 67], Dm: [62, 65, 69], Em: [64, 67, 71], F: [65, 69, 72], G: [67, 71, 74], Am: [69, 72, 76] };
  var ROOT = { C: 'ド', Dm: 'レ', Em: 'ミ', F: 'ファ', G: 'ソ', Am: 'ラ' };
  function voice(name) { /* 近い位置にまとめる（転回形） */
    var n = CH[name].slice(); return n.map(function (x) { return x > 71 ? x - 12 : x; }).sort(function (a, b) { return a - b; });
  }
  var CRH = { /* コードのリズム（16ステップの中で鳴らす位置と長さ） */
    whole: [[0, 16]], half: [[0, 8], [8, 8]], quarter: [[0, 4], [4, 4], [8, 4], [12, 4]],
    country: [[0, 3], [3, 3], [6, 2], [8, 3], [11, 3], [14, 2]]
  };
  /* 曲 */
  function blank() { return { k: [], s: [], h: [] }; }
  function newSong() {
    return { bpm: 100, bars: 4, dr: { k: [], s: [], h: [] }, vo: [], gt: ['C', 'C', 'C', 'C'], crh: 'whole', ba: [], blocks: [] };
  }
  var BLK = { intro: { n: 'イントロ', p: { dr: 1, vo: 0, gt: 1, ba: 1 } }, a: { n: 'Aメロ', p: { dr: 1, vo: 1, gt: 0, ba: 1 } }, b: { n: 'Bメロ', p: { dr: 0, vo: 1, gt: 1, ba: 1 } }, sabi: { n: 'サビ', p: { dr: 1, vo: 1, gt: 1, ba: 1 } }, outro: { n: 'アウトロ', p: { dr: 1, vo: 0, gt: 1, ba: 0 } } };
  function blocks() { if (!SONG.blocks || !SONG.blocks.seq) { var parts = {}; for (var k in BLK) parts[k] = JSON.parse(JSON.stringify(BLK[k].p)); SONG.blocks = { parts: parts, seq: ['intro', 'a', 'b', 'sabi', 'outro'] }; } return SONG.blocks; }
  function songPat(seq, parts) { /* ブロックを並べた曲（各ブロック＝4小節） */
    var bm = []; seq.forEach(function (k) { var pp = parts[k] || BLK[k].p; for (var i = 0; i < 4; i++) bm.push({ dr: !pp.dr, vo: !pp.vo, gt: !pp.gt, ba: !pp.ba }); });
    return { bars: seq.length * 4, mat: 4, bpm: SONG.bpm, dr: SONG.dr, vo: SONG.vo, gt: SONG.gt, crh: SONG.crh, ba: SONG.ba, bm: bm };
  }
  var SONG = null;
  function load() { try { SONG = JSON.parse(localStorage.getItem('stage-song') || 'null'); } catch (e) {} if (!SONG || !SONG.dr) SONG = newSong(); return SONG; }
  function save() { try { localStorage.setItem('stage-song', JSON.stringify(SONG)); } catch (e) {} }
  load();
  /* シーケンサ：pat = {bars, bpm, dr:{k,s,h}, vo:[{s,l,p}], gt:[names], crh, ba:[{s,l,p}], mute:{}} を繰り返す */
  var timer = 0, st = null, onStep = null, stepIdx = 0, nextT = 0, cur = null, loopN = 0, endCb = null;
  function stepDur(p) { return 60 / p.bpm / 4; }
  function sched(p, i, t) {
    var n = p.bars * 16, s0 = i % n, bar0 = Math.floor(s0 / 16), s = p.mat ? s0 % (p.mat * 16) : s0, bar = Math.floor(s / 16), d = stepDur(p), m = (p.bm && p.bm[bar0]) || p.mute || {};
    if (!m.dr && p.dr) {
      if (p.dr.k && p.dr.k[s]) kick(t);
      if (p.dr.s && p.dr.s[s]) snare(t);
      if (p.dr.h && p.dr.h[s]) hat(t, (s % 4 === 0) ? 1 : 0.7);
    }
    if (!m.vo && p.vo) p.vo.forEach(function (x) { if (x.s === s) lead(t, x.p, x.l * d * 0.95); });
    if (!m.gt && p.gt && p.gt[bar]) {
      var r = CRH[p.crh || 'whole'] || CRH.whole, ss = s % 16;
      r.forEach(function (q) { if (q[0] === ss) voice(p.gt[bar]).forEach(function (mm, j) { pluck(t + j * 0.012, mm, q[1] * d, 1); }); });
    }
    if (!m.ba && p.ba) p.ba.forEach(function (x) { if (x.s === s) bass(t, x.p, x.l * d * 0.92); });
    if (p.click && s % 4 === 0) click(t, s % 16 === 0);
    if (p.onBar && s0 % 16 === 0) { var w0 = Math.max(0, (t - ctx.currentTime) * 1000); (function (b) { setTimeout(function () { if (cur === p) p.onBar(b); }, w0); })(bar0); }
  }
  function play(p, cb, opts) {
    stop(); A(); cur = p; onStep = cb || null; opts = opts || {};
    stepIdx = 0; loopN = 0; endCb = opts.onEnd || null;
    nextT = ctx.currentTime + 0.12; st = nextT;
    var loops = opts.loops || 0;
    function tick() {
      var d = stepDur(cur), n = cur.bars * 16;
      while (nextT < ctx.currentTime + 0.12) {
        if (loops && stepIdx >= n * loops) { var e = endCb; stop(); if (e) e(); return; }
        sched(cur, stepIdx, nextT);
        (function (i, t) { var w = Math.max(0, (t - ctx.currentTime) * 1000); setTimeout(function () { if (cur && onStep) onStep(i % n, i); }, w); })(stepIdx, nextT);
        nextT += d; stepIdx++;
      }
      timer = setTimeout(tick, 25);
    }
    tick();
  }
  function stop() { clearTimeout(timer); timer = 0; cur = null; onStep = null; }
  function playing() { return !!cur; }
  function rms(k) { var a = anz[k]; if (!a) return 0; var d = new Float32Array(1024); a.getFloatTimeDomainData(d); var s = 0; for (var i = 0; i < 1024; i += 4) s += d[i] * d[i]; return Math.sqrt(s / 256); }
  function note(m) { /* 音名（ドレミ）と英語 */
    var nm = ['ド', 'ド#', 'レ', 'レ#', 'ミ', 'ファ', 'ファ#', 'ソ', 'ソ#', 'ラ', 'ラ#', 'シ'], en = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    return { ja: nm[m % 12], en: en[m % 12], oct: Math.floor(m / 12) - 1 };
  }
  return {
    A: A, ctx: function () { return A(); }, t0: function () { return st; }, stepDur: function (p) { return stepDur(p || cur); }, kick: kick, snare: snare, hat: hat, click: click, lead: lead, pluck: pluck, bass: bass,
    CH: CH, ROOT: ROOT, voice: voice, CRH: CRH, play: play, stop: stop, playing: playing, rms: rms, note: note,
    song: function () { return SONG; }, BLK: BLK, blocks: blocks, songPat: songPat, save: save, reset: function () { SONG = newSong(); save(); return SONG; }, blank: blank,
    pat: function (o) { /* 自分の曲からパターンを作る（o で上書き） */
      var p = { bars: SONG.bars, bpm: SONG.bpm, dr: SONG.dr, vo: SONG.vo, gt: SONG.gt, crh: SONG.crh, ba: SONG.ba, mute: {} };
      for (var k in (o || {})) p[k] = o[k]; return p;
    }
  };
})();
