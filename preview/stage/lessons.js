/* はじめてのステージ：レッスンのデータ（2章〜）
   口調：メンバーの会話はくだけて、説明（info）は です・ます。
   正確さ：BPM＝1分間の拍の数／4拍で1小節＝4分の4拍子／1マス＝16分音符 */
(function () {
  function P(s) { var a = []; s = s.replace(/\s/g, ''); for (var i = 0; i < s.length; i++) a.push(s[i] === 'x' || s[i] === 'X'); return a; }
  function pl(dr, o) { o = o || {}; EN.play(EN.pat({ bars: 1, bpm: o.bpm || EN.song().bpm || 100, dr: dr, vo: [], gt: [], ba: [], click: !!o.click }), null, { loops: o.loops || 2 }); }
  var K4 = P('x...x...x...x...'), K13 = P('x.......x.......'), S24 = P('....x.......x...'), S13 = P('x.......x.......');
  var H8 = P('x.x.x.x.x.x.x.x.'), H4 = P('x...x...x...x...'), H16 = P('xxxxxxxxxxxxxxxx'), HU = P('..x...x...x...x.'), E = P('................');
  function eq(a, b) { for (var i = 0; i < 16; i++) if (!!a[i] !== !!b[i]) return false; return true; }
  function clicks(n, per, bpm) { /* n小節ぶん、per拍子のクリック（1拍目は高い音） */
    var c = EN.ctx(), t = c.currentTime + 0.1, d = 60 / (bpm || 100); for (var i = 0; i < n * per; i++) EN.click(t + i * d, i % per === 0);
  }
  function mel(list, o) { /* list=[[midi,拍],...]（midi=0 は休み） */
    o = o || {}; EN.stop(); var c = EN.ctx(), t = c.currentTime + 0.08, d = 60 / (o.bpm || EN.song().bpm || 100);
    list.forEach(function (x) { if (x[0]) EN.lead(t, x[0], x[1] * d * 0.92); t += x[1] * d; });
  }
  var PEN = [72, 69, 67, 64, 62, 60], SCALE = [72, 71, 69, 67, 65, 64, 62, 60];
  function cnt(ns, a, b) { return ns.filter(function (x) { return x.s >= a * 16 && x.s < b * 16; }); }
  function last(ns) { return ns.length ? ns[ns.length - 1] : null; }
  function chord(c, o) { EN.stop(); var t = EN.ctx().currentTime + 0.05; EN.voice(c).forEach(function (m, j) { EN.pluck(t + j * ((o && o.arp) ? 0.25 : 0.015), m, 1.6); }); }
  function prog(list, o) { o = o || {}; EN.play(EN.pat({ bars: list.length, gt: list, vo: o.vo || [], dr: o.dr || { k: [], s: [], h: [] }, ba: [], crh: o.crh || 'whole' }), null, { loops: 1 }); }
  function hasPc(c, p) { return EN.CH[c].some(function (m) { return m % 12 === p % 12; }); }
  var BROWS = [48, 47, 45, 43, 41, 40, 38, 36];
  function rootPc(c) { return EN.CH[c][0] % 12; }
  function bassLine(list, o) { o = o || {}; var ba = []; list.forEach(function (c, b) { [0, 4, 8, 12].forEach(function (q) { ba.push({ s: b * 16 + q, l: 4, p: 36 + rootPc(c) }); }); }); EN.play(EN.pat({ bars: list.length, gt: list, ba: o.noBass ? [] : ba, vo: [], dr: o.dr || EN.song().dr, crh: 'whole' }), null, { loops: 1 }); }
  function band(from) { /* 1章のバンドの曲（パート別の音源）を、from秒から8秒だけ */
    EN.stop(); clearTimeout(window._bt); try { stopAll(); } catch (e) {}
    load().then(function (ok) { if (!ok) return; play(from, null, null); window._bt = setTimeout(function () { try { stopAll(); } catch (e) {} }, 8000); });
  }
  window.LESSONS = [
  /* ===== 2章 リズム ===== */
  { id: '2-1', ch: 2, w: 'dr', title: 'テンポとBPM', steps: [
    { type: 'talk', lines: ['よろしく！ ドラム担当だよ。', '曲づくりは、まず「速さ」を決めるところから始めよう。', '曲の速さのことを「テンポ」っていうんだ。'] },
    { type: 'info', say: 'テンポは数字で表せるんだ。', title: 'テンポとBPM',
      body: '曲の速さを<span class="term">テンポ</span>といいます。テンポは<span class="term">BPM</span>（ビー・ピー・エム）という数字で表します。<br><b>BPM＝1分間に何拍あるか</b>。BPM60なら1秒に1拍、BPM120なら1秒に2拍です。数字が大きいほど速くなります。',
      demos: [{ label: 'BPM 70', fn: function () { pl({ k: K4, s: S24, h: H8 }, { bpm: 70 }); } }, { label: 'BPM 100', fn: function () { pl({ k: K4, s: S24, h: H8 }, { bpm: 100 }); } }, { label: 'BPM 140', fn: function () { pl({ k: K4, s: S24, h: H8 }, { bpm: 140 }); } }] },
    { type: 'task', widget: 'tempo', say: 'きみの曲のテンポを決めよう。あとから何度でも変えられるよ。', title: '新しい曲のテンポを決めよう', goal: 'スライダーか「タップでテンポ」（3回以上タップ）で決めます。80〜130のあいだにしましょう。迷ったら100がおすすめです。', lo: 80, hi: 130 },
    { type: 'quiz', say: 'わかったかな？', qs: [
      { q: 'BPM 90 と BPM 120。速いのはどっち？', ch: ['BPM 120', 'BPM 90', '同じ速さ', '曲によってちがう'], a: 0, why: 'BPMは1分間の拍の数。数が大きいほど拍の間隔が短く、速くなります。' },
      { q: '2つを聴きくらべよう。BPM 140 はどっち？', play: [{ label: 'A', fn: function () { pl({ k: K4, s: S24, h: H8 }, { bpm: 80 }); } }, { label: 'B', fn: function () { pl({ k: K4, s: S24, h: H8 }, { bpm: 140 }); } }], ch: ['B', 'A', 'どちらも同じ'], a: 0, why: 'Bのほうが拍の間隔が短く、速く聴こえます。' },
      { q: 'BPM 60 のとき、1拍の長さは？', ch: ['1秒', '0.5秒', '2秒', '60秒'], a: 0, why: '1分（60秒）に60拍なので、1拍＝1秒です。', hint: '1分は60秒。' }] }
  ], summary: 'テンポ＝曲の速さ。BPM＝1分間の拍の数。', clear: 'テンポが決まった！ 次は「拍」と「小節」だ。' },

  { id: '2-2', ch: 2, w: 'dr', title: '拍・小節・拍子', steps: [
    { type: 'talk', lines: ['音楽には、ずっと続くタイミングがあるんだ。思わず手拍子したくなる、あれ。', 'それが「拍」。拍がいくつか集まると「小節」になる。'] },
    { type: 'info', say: '数えながら聴いてみて。', title: '拍・小節・拍子',
      body: '<span class="term">拍</span>：曲の中で、一定の間隔で続くタイミング。<br><span class="term">小節</span>：拍をいくつかまとめた区切り。<br>いくつでまとめるかを<span class="term">拍子</span>といいます。この曲は<b>4拍で1小節の「4分の4拍子」</b>。J-POPやロックでいちばんよく使われます。ほかに、3拍で1小節の「4分の3拍子」（ワルツ）などもあります。',
      demos: [{ label: '4分の4拍子（1・2・3・4）', fn: function () { clicks(4, 4, EN.song().bpm); } }, { label: '4分の3拍子（1・2・3）', fn: function () { clicks(4, 3, EN.song().bpm); } }] },
    { type: 'task', widget: 'count', say: '1拍目に合わせてみよう。赤い「1」が光ったら押す！', title: '1拍目に合わせて押そう', goal: '「再生」を押すと、1・2・3・4と明かりが回ります。小節の最初の拍（<b>1拍目</b>）に合わせて、ボタンを4回押しましょう。', need: 4, ok: 'ばっちり！ 1拍目は小節の頭。ここを感じられると、リズムがずれにくくなります。' },
    { type: 'quiz', qs: [
      { q: '4分の4拍子で、2小節は何拍？', ch: ['8拍', '4拍', '2拍', '16拍'], a: 0, why: '1小節＝4拍なので、2小節で8拍です。' },
      { q: 'この音は、何拍で1小節？（高い音が1拍目）', play: [{ label: '再生', fn: function () { clicks(4, 3, 100); } }], ch: ['3拍', '4拍', '2拍'], a: 0, why: '高い音から次の高い音まで3つ。4分の3拍子です。' }] }
  ], summary: '拍＝一定のタイミング。小節＝拍のまとまり。この曲は4分の4拍子（4拍で1小節）。', clear: 'いい感じ。次は、拍をもっと細かく分けてみよう。' },

  { id: '2-3', ch: 2, w: 'dr', title: '音符の長さ', steps: [
    { type: 'talk', lines: ['拍は、半分、さらに半分って分けられるんだ。', 'ドラムを打ち込む前に、ここを知っておくと楽だよ。'] },
    { type: 'info', say: 'ハイハットで聴きくらべてみて。', title: '4分音符・8分音符・16分音符',
      body: '1拍の長さの音符を<span class="term">4分音符</span>といいます（4分の4拍子なら1小節に4つ）。1拍を半分にすると<span class="term">8分音符</span>（1小節に8つ）、さらに半分で<span class="term">16分音符</span>（1小節に16）。<br>このあと使う格子は、<b>1マス＝16分音符</b>。4マスで1拍です。',
      demos: [{ label: '4分音符', fn: function () { pl({ k: K4, h: H4 }); } }, { label: '8分音符', fn: function () { pl({ k: K4, h: H8 }); } }, { label: '16分音符', fn: function () { pl({ k: K4, h: H16 }); } }] },
    { type: 'quiz', qs: [
      { q: 'いま鳴っているハイハットは、何分音符？', play: [{ label: '再生', fn: function () { pl({ k: K4, h: H8 }); } }], ch: ['8分音符', '4分音符', '16分音符'], a: 0, why: 'キック1回（1拍）のあいだに、ハイハットが2回。1拍を半分にした8分音符です。' },
      { q: '4分の4拍子で、1小節に8分音符はいくつ入る？', ch: ['8つ', '4つ', '16', '2つ'], a: 0, why: '1拍に2つ × 4拍 ＝ 8つ。' },
      { q: '1マス＝16分音符の格子。4分音符1つぶんは何マス？', ch: ['4マス', '1マス', '2マス', '16マス'], a: 0, why: '4分音符（1拍）＝16分音符4つぶん。' }] }
  ], summary: '4分音符＝1拍、8分音符＝その半分、16分音符＝さらに半分。格子は1マス＝16分音符。', clear: 'じゃあ、いよいよ打ち込もう！' },

  { id: '2-4', ch: 2, w: 'dr', title: 'キックで4つ打ち', steps: [
    { type: 'talk', lines: ['ドラムでいちばん低くて太い音が「キック」。足でふむ大きな太鼓（バスドラム）だよ。', 'まずはキックを、1拍ごとに置いてみよう。'] },
    { type: 'task', widget: 'drums', rows: ['k'], clearRows: ['k', 's', 'h'], tapSound: true, say: '数字の下が、それぞれの拍の頭だよ。', title: 'キックを1拍ごとに置こう', goal: '1・2・3・4拍目（数字が書いてある列）にキックを置いて、「再生」で聴いてみましょう。',
      check: function (d) { if (eq(d.k, K4)) return [true, 'これが<b>4つ打ち</b>。1拍ごとにキックが鳴る、ダンスミュージックでよく使うリズムです。']; return [false, '']; } },
    { type: 'quiz', qs: [
      { q: '4つ打ちはどっち？', play: [{ label: 'A', fn: function () { pl({ k: K4 }); } }, { label: 'B', fn: function () { pl({ k: K13 }); } }], ch: ['A', 'B'], a: 0, why: 'Aは1拍ごと（1小節に4回）、Bは1拍目と3拍目だけ（2回）です。' },
      { q: '4つ打ちのキックは、1小節に何回？', ch: ['4回', '2回', '8回', '16回'], a: 0, why: '4分の4拍子の4つの拍、それぞれで1回ずつ。' }] }
  ], summary: 'キック＝いちばん低い太鼓。1拍ごとに置くと4つ打ち。', clear: 'ドン・ドン・ドン・ドン。土台ができたね！' },

  { id: '2-5', ch: 2, w: 'dr', title: 'スネアは2拍目と4拍目', steps: [
    { type: 'talk', lines: ['次は「スネア」。パンッと乾いた音の太鼓だよ。', 'ロックやポップスでは、2拍目と4拍目にスネアを置くことが多いんだ。これを「バックビート」っていう。'] },
    { type: 'task', widget: 'drums', rows: ['k', 's'], lock: ['k'], clearRows: ['s', 'h'], init: { k: K4 }, tapSound: true, say: 'キックはそのまま。スネアを足そう。', title: 'スネアを2拍目と4拍目に', goal: 'スネアの段で、<b>2拍目と4拍目</b>（「2」「4」の列）に置きましょう。',
      check: function (d) { if (eq(d.s, S24)) return [true, 'ドン・パン・ドン・パン。これがバックビート。手拍子が入る位置と同じです。']; if (eq(d.s, S13)) return [false, 'それは1拍目と3拍目。キックと重なっています。2と4の列に置いてみよう。']; return [false, '']; } },
    { type: 'quiz', qs: [
      { q: 'スネアが2拍目と4拍目にあるのはどっち？', play: [{ label: 'A', fn: function () { pl({ k: K4, s: S13 }); } }, { label: 'B', fn: function () { pl({ k: K4, s: S24 }); } }], ch: ['B', 'A'], a: 0, why: 'Aはキックと同じ1・3拍目、Bは2・4拍目。Bのほうがはずんで聴こえます。' },
      { q: 'ロックやポップスで、スネアをよく置く拍は？', ch: ['2拍目と4拍目', '1拍目と3拍目', 'ウラ拍だけ', '1拍目だけ'], a: 0, why: '2拍目と4拍目＝バックビート。' }] }
  ], summary: 'スネア＝パンッと鳴る太鼓。2拍目と4拍目（バックビート）に置くことが多い。', clear: 'ノリが出てきた！ 最後のパーツ、ハイハットへ。' },

  { id: '2-6', ch: 2, w: 'dr', title: 'ハイハットで8分音符', steps: [
    { type: 'talk', lines: ['最後は「ハイハット」。チッチッと細かく刻むシンバルだよ。', '8分音符で刻むのが基本。2-3で聴いたやつだね。'] },
    { type: 'task', widget: 'drums', rows: ['k', 's', 'h'], lock: ['k', 's'], clearRows: ['h'], init: { k: K4, s: S24 }, tapSound: true, say: '1マス飛ばしで置くと、8分音符になるよ。', title: 'ハイハットを8分音符で', goal: 'ハイハットを、<b>2マスごと</b>（1拍に2つ）に8つ置きましょう。',
      check: function (d) { if (eq(d.h, H8)) return [true, 'チッチッチッチッ。8分音符で刻むと、リズムがなめらかに流れます。']; if (eq(d.h, H4)) return [false, 'それは4分音符（1拍に1つ）。そのあいだにも1つずつ足してみよう。']; if (eq(d.h, H16)) return [false, 'それは16分音符（全部のマス）。1マス飛ばしにしてみよう。']; return [false, '']; } },
    { type: 'quiz', qs: [
      { q: 'ハイハットが8分音符なのはどれ？', play: [{ label: 'A', fn: function () { pl({ k: K4, s: S24, h: H4 }); } }, { label: 'B', fn: function () { pl({ k: K4, s: S24, h: H8 }); } }, { label: 'C', fn: function () { pl({ k: K4, s: S24, h: H16 }); } }], ch: ['B', 'A', 'C'], a: 0, why: 'Aは4分音符、Bは8分音符、Cは16分音符です。' }] }
  ], summary: 'ハイハット＝細かく刻むシンバル。基本は8分音符。', clear: 'キック・スネア・ハイハットがそろった！' },

  { id: '2-7', ch: 2, w: 'dr', title: '8ビートを完成させよう', steps: [
    { type: 'talk', lines: ['4つ打ちもいいけど、ロックやポップスの定番は「8ビート」。', 'キックを1拍目と3拍目にして、あとは好きな場所に足してみよう。きみの曲のドラムになるよ。'] },
    { type: 'info', say: 'まずは聴いてみて。', title: '8ビート', body: 'ハイハットが8分音符で刻み、スネアが2拍目と4拍目、キックが1拍目と3拍目を中心に鳴るリズムを<span class="term">8ビート</span>といいます。「8」は、8分音符で刻むことから来ています。キックの位置を少し変えるだけで、ノリが変わります。',
      demos: [{ label: '基本の8ビート', fn: function () { pl({ k: K13, s: S24, h: H8 }); } }, { label: 'キックを足した8ビート', fn: function () { pl({ k: P('x.....x.x.......'), s: S24, h: H8 }); } }] },
    { type: 'task', widget: 'drums', rows: ['k', 's', 'h'], init: { k: K13, s: S24, h: H8 }, tapSound: true, say: 'ここで作ったドラムが、きみの曲のドラムになる。', title: 'きみの曲のドラムを作ろう', goal: 'キックの<b>1拍目と3拍目</b>は残したまま、キックを1〜2個足したり、ハイハットを変えたりして、好きなノリにしましょう。スネアは2拍目と4拍目のままがおすすめです。',
      check: function (d) { if (!d.k[0] || !d.k[8]) return [false, 'キックの1拍目と3拍目は残しておこう。']; if (!d.s[4] || !d.s[12]) return [false, 'スネアの2拍目と4拍目は残しておこう。']; var n = d.k.filter(Boolean).length; if (n > 6) return [false, 'キックが多すぎるかも（' + n + '個）。6個までにしてみよう。']; return [true, 'きみの曲のドラムができた！ 「つぎへ」で保存します。']; } },
    { type: 'quiz', qs: [
      { q: '「8ビート」の「8」は何のこと？', ch: ['8分音符で刻むこと', '1小節が8拍あること', 'BPMが80であること', 'ドラムの音が8種類'], a: 0, why: 'ハイハットなどが8分音符で刻むことから「8ビート」と呼びます。1小節は4拍のままです。' }] }
  ], summary: '8ビート＝ハイハット8分音符・スネア2/4拍目・キック1/3拍目が中心。', clear: 'かっこいい！ これがきみの曲のドラムだ。' },

  { id: '2-8', ch: 2, w: 'dr', title: 'ウラ拍でノリを出そう', steps: [
    { type: 'talk', lines: ['拍と拍のあいだを「ウラ拍」っていうんだ。', 'ウラに音を入れると、体がはずむようなノリが出るよ。'] },
    { type: 'info', say: '「1と2と3と4と」って数えてみて。', title: 'オモテ拍とウラ拍', body: '8分音符で「1 と 2 と 3 と 4 と」と数えたとき、数字のところが<span class="term">オモテ拍</span>、「と」のところが<span class="term">ウラ拍</span>です。格子では、拍の頭から<b>2マス目</b>がウラ拍です。',
      demos: [{ label: 'オモテだけのハイハット', fn: function () { pl({ k: K4, s: S24, h: H4 }); } }, { label: 'ウラだけのハイハット', fn: function () { pl({ k: K4, s: S24, h: HU }); } }] },
    { type: 'task', widget: 'drums', rows: ['k', 's', 'h'], lock: ['k', 's'], clearRows: ['h'], init: { k: K4, s: S24 }, save: false, tapSound: true, say: 'ここは実験。きみの曲のドラムは変わらないよ。', title: 'ハイハットをウラ拍だけに', goal: 'ハイハットを<b>ウラ拍だけ</b>（各拍の2マス目、4つ）に置いてみましょう。',
      check: function (d) { if (eq(d.h, HU)) return [true, 'ツッ・チー、ツッ・チー。ウラにハイハットが来ると、ディスコのようにはずみます。']; if (eq(d.h, H4)) return [false, 'それはオモテ拍（数字の列）。そのとなりの、2マス目に置いてみよう。']; return [false, '']; } },
    { type: 'quiz', qs: [
      { q: 'ハイハットがウラ拍だけなのはどっち？', play: [{ label: 'A', fn: function () { pl({ k: K4, h: H4 }); } }, { label: 'B', fn: function () { pl({ k: K4, h: HU }); } }], ch: ['B', 'A'], a: 0, why: 'Aはキックと同じオモテ拍、Bはキックのあいだ（ウラ拍）で鳴っています。' },
      { q: '「1 と 2 と 3 と 4 と」の「と」のところを何という？', ch: ['ウラ拍', 'オモテ拍', '小節', '休符'], a: 0 }] }
  ], summary: 'オモテ拍＝拍の頭、ウラ拍＝拍と拍のあいだ。ウラに音を入れるとはずむ。', clear: 'ノリの出し方がわかったね。' },

  { id: '2-9', ch: 2, w: 'dr', title: '休符でスキマを作ろう', steps: [
    { type: 'talk', lines: ['最後にだいじなこと。音を鳴らさない「すきま」も、リズムの一部なんだ。'] },
    { type: 'info', say: '鳴らさないのも、演奏のうち。', title: '休符', body: '音を出さない時間を<span class="term">休符</span>といいます。全部を音でうめると、ぎゅうぎゅうで聴きづらくなります。わざと休むと、そのあとの音が目立ちます。曲の区切りで一瞬止めることを<span class="term">ブレイク</span>ともいいます。' },
    { type: 'task', widget: 'drums', rows: ['k', 's', 'h'], save: false, tapSound: true, say: '4拍目をまるごと休んでみよう。', title: '4拍目を休んでみよう', goal: 'きみの曲のドラムで、<b>4拍目</b>（「4」の列から4マス）を、全部の段で空けてみましょう。（実験なので保存されません）',
      check: function (d) { for (var i = 12; i < 16; i++) if (d.k[i] || d.s[i] || d.h[i]) return [false, '']; return [true, '1・2・3・（休み）。止まったあとの1拍目が、強く聴こえますね。']; } },
    { type: 'quiz', qs: [
      { q: '休符とは？', ch: ['音を出さない時間', 'いちばん大きな音', 'テンポを止めること', '曲の最後の小節'], a: 0, why: '休符は「音を出さない時間」。テンポ（拍）は止まらず続いています。' },
      { q: '4拍目でドラムが休んでいるのはどっち？', play: [{ label: 'A', fn: function () { pl({ k: P('x...x...x.......'), s: P('....x...........'), h: P('x.x.x.x.x.x.....') }); } }, { label: 'B', fn: function () { pl({ k: K4, s: S24, h: H8 }); } }], ch: ['A', 'B'], a: 0 }] },
    { type: 'talk', lines: ['これで2章はおしまい！ きみの曲のドラムができたね。', '次はボーカルのところへ行って、メロディを作ろう。'] }
  ], summary: '休符＝音を出さない時間。すきまがあると、次の音が引き立つ。', clear: '2章クリア！ きみの曲にドラムが入った。' },
  /* ===== 3章 メロディ ===== */
  { id: '3-1', ch: 3, w: 'vo', title: '音の高さ・音名・オクターブ', steps: [
    { type: 'talk', lines: ['来てくれたんだ！ ボーカルだよ。', 'ドラムができたなら、次はメロディ。歌うところだね。', 'まずは、音の「高さ」と「名前」から。'] },
    { type: 'info', say: '鍵盤で考えるとわかりやすいよ。', title: '音の高さと音名',
      body: '音の高い・低いを<span class="term">音の高さ（ピッチ）</span>といいます。2つの音の高さの<b>差</b>は<span class="term">音程</span>と呼びます。<br>音には名前（<span class="term">音名</span>）があります。日本ではドレミファソラシ、英語では C D E F G A B。コードの名前（C や Am）は英語の音名を使います。<br>ドから上のドまでの幅を<span class="term">1オクターブ</span>といいます。同じドでも、オクターブがちがうと高さがちがいます。' },
    { type: 'task', widget: 'keys', target: [60, 62, 64, 65, 67, 69, 71, 72], say: '白い鍵盤を、左から順番に押してみて。', title: 'ドから上のドまで弾こう', goal: '白い鍵盤を、<b>ド→レ→ミ→ファ→ソ→ラ→シ→ド</b>の順に押しましょう。',
      ok: 'ドレミファソラシド！ 最後のドは、最初のドの1オクターブ上です。音名は C から始まり、上のドでまた C にもどります。' },
    { type: 'quiz', qs: [
      { q: '高い音はどっち？', play: [{ label: 'A', fn: function () { mel([[72, 2]]); } }, { label: 'B', fn: function () { mel([[60, 2]]); } }], ch: ['A', 'B'], a: 0 },
      { q: 'ドの英語の音名は？', ch: ['C', 'D', 'A', 'G'], a: 0, why: 'ド＝C、レ＝D、ミ＝E、ファ＝F、ソ＝G、ラ＝A、シ＝B。' },
      { q: '1オクターブ上がっているのはどっち？', play: [{ label: 'A', fn: function () { mel([[60, 1], [72, 2]]); } }, { label: 'B', fn: function () { mel([[60, 1], [67, 2]]); } }], ch: ['A（ド→上のド）', 'B（ド→ソ）'], a: 0, why: 'ドから次のドまでが1オクターブ。Bのドからソはその途中です。' },
      { q: '「音程」の正しい意味は？', ch: ['2つの音の高さの差', '1つの音の高さ', '音の大きさ', '曲の速さ'], a: 0, why: '1つの音の高さは「ピッチ」。音程は2つの音の差です。' }] }
  ], summary: '音の高さ＝ピッチ、音程＝2つの音の差。ドレミ＝C D E…。ド〜上のドが1オクターブ。', clear: 'ばっちり！ さっそくメロディを作ってみよう。' },

  { id: '3-2', ch: 3, w: 'vo', title: 'まずは5つの音から', steps: [
    { type: 'talk', lines: ['最初から全部の音を使うと、迷っちゃうんだよね。', 'まずは5つの音だけで作ってみよう。'] },
    { type: 'info', say: 'ファとシを抜くのがコツ。', title: 'ペンタトニック（5音）',
      body: 'ド・レ・ミ・ソ・ラの5つの音を<span class="term">ペンタトニック（5音音階）</span>といいます。ドレミファソラシから<b>ファとシを抜いた</b>形です。<br>ミとファ、シとドは高さの差がとても小さく（<span class="term">半音</span>）、重なるとぶつかって聴こえやすい組み合わせです。半音がない5つの音は、並べ方を気にしすぎなくても、ぶつかりにくいメロディになります。ほかの音を使ってはいけない、という意味ではありません。',
      demos: [{ label: '5つの音', fn: function () { mel([[60, .5], [62, .5], [64, .5], [67, .5], [69, .5], [72, 1]]); } }, { label: '5つの音のメロディ', fn: function () { mel([[64, .5], [67, .5], [69, 1], [67, .5], [64, .5], [62, 1], [60, 2]]); } }] },
    { type: 'task', widget: 'roll', rows: PEN, bars: 2, part: 'vo', say: 'マスを押すと音が置けるよ。押した音がそのまま鳴る。', title: '5つの音で並べてみよう', goal: '1〜2小節目に音を<b>4つ以上</b>置いて、「再生」で聴いてみましょう。ドラムもいっしょに鳴ります。',
      check: function (ns) { return ns.length >= 4 ? [true, 'いい感じ！ ファとシがないので、どこに置いてもぶつかりにくいですね。'] : [false, '']; } },
    { type: 'quiz', qs: [
      { q: 'ペンタトニック（ド・レ・ミ・ソ・ラ）に入っていない音は？', ch: ['ファ', 'ソ', 'ミ', 'ラ'], a: 0, why: 'ファとシを抜いた5つの音です。' },
      { q: 'ファとシを抜くと作りやすいのは、なぜ？', ch: ['半音の差の音がなくなり、ぶつかりにくいから', 'ファとシは使ってはいけない音だから', '音が高すぎるから', 'テンポが速くなるから'], a: 0 }] }
  ], summary: 'まずはド・レ・ミ・ソ・ラの5つの音から。半音がないのでぶつかりにくい。', clear: 'メロディらしくなってきた！' },

  { id: '3-3', ch: 3, w: 'vo', title: 'リズムから作ろう', steps: [
    { type: 'talk', lines: ['メロディは「高さ」と「リズム」でできてる。', 'まずは同じ高さで、リズムだけ決めちゃおう。高さはあとで変えればいいんだ。'] },
    { type: 'task', widget: 'roll', rows: [69], bars: 2, part: 'vo', clear: true, say: 'ラの音だけで、タタ・ター・タタみたいに。', title: 'ラの音だけでリズムを作ろう', goal: '1〜2小節目に、ラの音を<b>5つ以上</b>。<b>休み（すき間）</b>も1か所以上作りましょう。「のばす」で音を長くもできます。',
      check: function (ns) { if (ns.length < 5) return [false, '']; var cov = 0; ns.forEach(function (x) { cov += x.l; }); return cov < 32 ? [true, 'リズムができた！ 次は、このリズムのまま高さを変えます。'] : [false, 'すき間がないよ。どこか1か所、休みを作ってみよう。']; } },
    { type: 'task', widget: 'roll', rows: PEN, bars: 2, part: 'vo', say: '置いた音の列で、ちがう段を押すと高さが変わるよ。', title: '高さをつけよう', goal: 'リズムはそのままで、置いた音の高さを変えましょう。<b>3種類以上</b>の高さを使います。',
      check: function (ns) { var ps = {}; ns.forEach(function (x) { ps[x.p] = 1; }); return (ns.length >= 5 && Object.keys(ps).length >= 3) ? [true, 'リズムが同じでも、高さが変わるとメロディになりますね。'] : [false, '']; } },
    { type: 'quiz', qs: [
      { q: 'メロディをつくっている2つの要素は？', ch: ['音の高さとリズム', 'テンポと拍子', 'キックとスネア', '音量と音色'], a: 0 },
      { q: 'AとB、リズムが同じなのは？（高さはちがう）', play: [{ label: 'A', fn: function () { mel([[60, .5], [60, .5], [60, 1], [0, .5], [60, .5], [60, 1]]); } }, { label: 'B', fn: function () { mel([[64, .5], [67, .5], [69, 1], [0, .5], [67, .5], [64, 1]]); } }, { label: 'C', fn: function () { mel([[64, 1], [67, 1], [69, .5], [67, .5], [64, 1]]); } }], ch: ['AとB', 'AとC', 'BとC'], a: 0, why: 'AとBは「タタ・ター・(休)タ・ター」で同じリズム。Cは長さの並びがちがいます。' }] }
  ], summary: 'メロディ＝高さ＋リズム。リズムを先に決めると作りやすい。', clear: 'いいメロディの種ができた！' },

  { id: '3-4', ch: 3, w: 'vo', title: '主音で終わろう', steps: [
    { type: 'talk', lines: ['メロディの終わり方で、「終わった！」って感じが変わるんだ。'] },
    { type: 'info', say: '2つを聴きくらべてみて。', title: '調と主音',
      body: 'この曲は<span class="term">ハ長調（Cメジャー）</span>で作っています。ハ長調では<b>ドが中心の音</b>です。中心になる音を<span class="term">主音</span>といいます（このアプリでは「おうちの音」とも呼びます）。メロディが主音で終わると、落ち着いて「終わった」感じがします。<br>ほかの調では主音が変わります。たとえばト長調（Gメジャー）の主音はソです。',
      demos: [{ label: 'ドで終わる', fn: function () { mel([[64, .5], [67, .5], [69, 1], [67, .5], [64, .5], [62, .5], [60, 1.5]]); } }, { label: 'レで終わる', fn: function () { mel([[64, .5], [67, .5], [69, 1], [67, .5], [64, .5], [60, .5], [62, 1.5]]); } }] },
    { type: 'task', widget: 'roll', rows: PEN, bars: 4, part: 'vo', say: '3〜4小節目も作って、最後をドにしよう。', title: '4小節目をドで終わらせよう', goal: '3〜4小節目にも音を置き、<b>いちばん最後の音をド</b>（下のドでも上のドでもOK）にしましょう。',
      check: function (ns) { var b = cnt(ns, 2, 4); if (b.length < 2) return [false, '']; var l = last(ns); return l.p % 12 === 0 ? [true, 'ドで終わると、ちゃんと落ち着きますね。']: [false, 'いちばん最後の音を、ドにしてみよう。']; } },
    { type: 'quiz', qs: [
      { q: '「終わった」感じがするのはどっち？', play: [{ label: 'A', fn: function () { mel([[67, .5], [64, .5], [62, .5], [64, .5], [60, 2]]); } }, { label: 'B', fn: function () { mel([[67, .5], [64, .5], [60, .5], [64, .5], [62, 2]]); } }], ch: ['A', 'B'], a: 0, why: 'Aは主音のドで終わっています。Bはレで終わるので、まだ続きそうに聴こえます。' },
      { q: 'ハ長調の主音は？', ch: ['ド', 'ソ', 'ラ', 'シ'], a: 0 },
      { q: 'ト長調（Gメジャー）の主音は？', ch: ['ソ', 'ド', 'レ', 'ファ'], a: 0, why: '調の名前の音が主音です（G＝ソ）。' }] }
  ], summary: 'この曲はハ長調。主音（おうちの音）はド。主音で終わると落ち着く。', clear: 'メロディに「終わり」ができた！' },

  { id: '3-5', ch: 3, w: 'vo', title: 'くりかえしで覚えやすく', steps: [
    { type: 'talk', lines: ['覚えやすい歌って、同じフレーズがくりかえされてることが多いんだ。'] },
    { type: 'info', say: '同じ、同じ、ちょっと変える。', title: 'くりかえし',
      body: '同じフレーズを<span class="term">くりかえす</span>と、聴く人が覚えやすくなります。ただし全部同じだと単調なので、<b>くりかえしてから、最後を少し変える</b>のが定番です。' },
    { type: 'task', widget: 'roll', rows: PEN, bars: 4, part: 'vo', copyBtn: true, say: 'コピーしてから、4小節目だけ変えてみて。', title: 'くりかえして、最後を変えよう', goal: '「1〜2小節目を3〜4小節目にコピー」を押してから、<b>4小節目</b>の音を1つ以上変えましょう。最後の音はドに。',
      check: function (ns) {
        function bar(b) { return cnt(ns, b, b + 1).map(function (x) { return (x.s - b * 16) + ':' + x.p; }).join(','); }
        if (!bar(0) || bar(0) !== bar(2)) return [false, '1小節目と3小節目が同じになるように、まずコピーしよう。'];
        if (bar(1) === bar(3)) return [false, '4小節目を少し変えてみよう。'];
        return last(ns).p % 12 === 0 ? [true, 'くりかえして、最後だけ変える。覚えやすいメロディの形です。'] : [false, '最後の音をドにしよう。'];
      } },
    { type: 'quiz', qs: [
      { q: '覚えやすいメロディによくある形は？', ch: ['同じフレーズをくりかえして、最後を少し変える', '毎回まったくちがうフレーズにする', '1つの音だけを鳴らし続ける', 'できるだけ高い音を使う'], a: 0 }] }
  ], summary: 'くりかえすと覚えやすい。最後を少し変えると単調にならない。', clear: '口ずさめるメロディになってきた！' },

  { id: '3-6', ch: 3, w: 'vo', title: '問いかけとこたえ', steps: [
    { type: 'talk', lines: ['会話みたいに、メロディにも「問いかけ」と「こたえ」があるんだ。'] },
    { type: 'info', say: '聴きくらべてみて。', title: '問いかけとこたえ',
      body: '前半（1〜2小節目）を主音<b>以外</b>の音で終わらせると、「まだ続く？」という<span class="term">問いかけ</span>になります。後半（3〜4小節目）を主音（ド）で終わらせると<span class="term">こたえ</span>になり、落ち着きます。多くのメロディが、この「問いかけ」と「こたえ」の組み合わせでできています。',
      demos: [{ label: '問いかけ→こたえ', fn: function () { mel([[64, .5], [67, .5], [69, 1], [67, 2], [64, .5], [67, .5], [69, 1], [60, 2]]); } }] },
    { type: 'task', widget: 'roll', rows: PEN, bars: 4, part: 'vo', say: '2小節目はド以外、4小節目はドで終わろう。', title: '問いかけとこたえを作ろう', goal: '<b>2小節目の最後の音をド以外</b>（レ・ミ・ソ・ラ）に、<b>4小節目の最後の音をド</b>にしましょう。',
      check: function (ns) { var a = cnt(ns, 0, 2), b = cnt(ns, 2, 4); if (!a.length || b.length < 2) return [false, '']; if (last(a).p % 12 === 0) return [false, '2小節目の最後がドだと、もう終わったように聴こえます。ド以外にしてみよう。']; return last(b).p % 12 === 0 ? [true, '問いかけて、こたえる。メロディに会話が生まれました。'] : [false, '4小節目の最後をドにしよう。']; } },
    { type: 'quiz', qs: [
      { q: '「問いかけ→こたえ」になっているのはどっち？', play: [{ label: 'A', fn: function () { mel([[64, .5], [62, .5], [60, 2], [64, .5], [67, .5], [62, 2]]); } }, { label: 'B', fn: function () { mel([[64, .5], [62, .5], [67, 2], [64, .5], [62, .5], [60, 2]]); } }], ch: ['B', 'A'], a: 0, why: 'Bは前半がソ（続く感じ）、後半がド（落ち着く）。Aは逆です。' }] }
  ], summary: '前半は主音以外で終わって「問いかけ」、後半は主音で「こたえ」。', clear: 'メロディが会話しはじめた！' },

  { id: '3-7', ch: 3, w: 'vo', title: 'メロディを完成させよう', steps: [
    { type: 'talk', lines: ['最後は、ファとシも使っていいよ。', 'ドレミファソラシの7つの音が、ハ長調の「音階」。これで4小節のメロディを完成させよう！'] },
    { type: 'task', widget: 'roll', rows: SCALE, bars: 4, part: 'vo', say: 'これが、きみの曲のメロディになる。', title: 'きみの曲のメロディを作ろう', goal: '7つの音（ハ長調の<span class="term">音階</span>）を使って、4小節のメロディを仕上げましょう。音は<b>8つ以上</b>、<b>最後はド</b>で。',
      check: function (ns) { if (ns.length < 8) return [false, '']; if (!cnt(ns, 2, 4).length) return [false, '3〜4小節目にも音を置こう。']; return last(ns).p % 12 === 0 ? [true, 'きみの曲のメロディができた！ 「つぎへ」で保存します。'] : [false, '最後の音をドにしよう。']; } },
    { type: 'quiz', qs: [
      { q: 'ハ長調の音階（ドレミファソラシ）に入っていない音は？', ch: ['ファ#（黒い鍵盤）', 'ファ', 'シ', 'レ'], a: 0, why: 'ハ長調の音階は、白い鍵盤の7つの音です。' }] },
    { type: 'talk', lines: ['すごくいいメロディ！ 歌うのが楽しみだよ。', '次はギターのところへ。メロディに「コード」をつけてもらおう。'] }
  ], summary: 'ハ長調の音階＝ドレミファソラシ。きみの曲のメロディが完成。', clear: '3章クリア！ きみの曲にメロディが入った。' },
  /* ===== 4章 コード ===== */
  { id: '4-1', ch: 4, w: 'gt', title: 'コードってなに？', steps: [
    { type: 'talk', lines: ['やあ、ギターだよ。メロディできたんだって？', 'じゃあ次は、その後ろで鳴る「コード」を作ろう。', 'コードは、いくつかの音を同時に鳴らした「和音」のことなんだ。'] },
    { type: 'info', say: 'どの音を重ねるかが、だいじ。', title: 'コード（和音）と根音',
      body: '高さのちがう音を同時に鳴らしたものを<span class="term">和音</span>といい、ポップスでは<span class="term">コード</span>と呼びます。基本は、音階の音を<b>1つおきに3つ重ねた</b><span class="term">三和音</span>です。たとえばドから1つおきに「ド・ミ・ソ」。<br>そのもとになった音（ド）を<span class="term">根音（ルート）</span>といい、コードの名前になります。ド＝C なので、ド・ミ・ソは <b>C</b>（シー）というコードです。',
      demos: [{ label: 'ド・ミ・ソを1つずつ', fn: function () { chord('C', { arp: true }); } }, { label: 'ド・ミ・ソを同時に（C）', fn: function () { chord('C'); } }] },
    { type: 'task', widget: 'keys', target: [60, 64, 67], say: 'ドから、1つおきに押してみて。', title: 'Cコードの音を弾こう', goal: 'ドから<b>1つおき</b>に、3つの白い鍵盤を順に押しましょう。',
      ok: 'ド・ミ・ソ！ これが C コードの3つの音です。根音はド（C）。' },
    { type: 'task', widget: 'keys', target: [67, 71, 74], oct: 2, say: '次は、ソから1つおき。', title: 'Gコードの音を弾こう', goal: '<b>ソ</b>から1つおきに、3つ押しましょう（右のほうの「レ」は、上のオクターブのレです）。',
      ok: 'ソ・シ・レ。根音がソ（G）なので、G コードです。' },
    { type: 'quiz', qs: [
      { q: 'コード（三和音）の作り方として正しいのは？', ch: ['音階の音を1つおきに3つ重ねる', 'となりどうしの音を3つ重ねる', 'どの3つの音でもよい', '同じ音を3回鳴らす'], a: 0, why: 'ド・ミ・ソのように1つおきに重ねます。となりどうし（ド・レ・ミ）は、ぶつかって聴こえます。' },
      { q: 'ファ・ラ・ド のコードの根音は？', ch: ['ファ', 'ラ', 'ド', 'ソ'], a: 0, why: 'ファから1つおきに重ねた形なので、もとになる音（根音）はファ。だから F コードです。音の並べ方が変わっても、根音は変わりません。' },
      { q: 'コードとして気持ちよく聴こえるのはどっち？', play: [{ label: 'A', fn: function () { EN.stop(); var t = EN.ctx().currentTime; [60, 62, 64].forEach(function (m) { EN.pluck(t, m, 1.5); }); } }, { label: 'B', fn: function () { chord('C'); } }], ch: ['B（ド・ミ・ソ）', 'A（ド・レ・ミ）'], a: 0 }] }
  ], summary: 'コード＝和音。三和音は1つおきに3つ重ねる。根音（ルート）がコードの名前。', clear: 'コードの正体がわかったね！' },

  { id: '4-2', ch: 4, w: 'gt', title: '4つのコードと長調・短調', steps: [
    { type: 'talk', lines: ['ハ長調でよく使うコードを4つ覚えよう。C、F、G、Am。', 'このうちAmだけ、ちょっと切ない感じがするんだ。'] },
    { type: 'info', say: '1つずつ鳴らしてみて。', title: 'C・F・G・Am',
      body: '<b>C</b>（ド・ミ・ソ）、<b>F</b>（ファ・ラ・ド）、<b>G</b>（ソ・シ・レ）、<b>Am</b>（ラ・ド・ミ）。<br>C・F・G は明るく聴こえる<span class="term">メジャーコード（長三和音）</span>。Am は少し暗く切なく聴こえる<span class="term">マイナーコード（短三和音）</span>で、名前に「m」がつきます。<br>明るい響きが中心の曲を<span class="term">長調（メジャー）</span>、暗い響きが中心の曲を<span class="term">短調（マイナー）</span>といいます。この曲はハ長調です。',
      demos: [{ label: 'C', fn: function () { chord('C'); } }, { label: 'F', fn: function () { chord('F'); } }, { label: 'G', fn: function () { chord('G'); } }, { label: 'Am', fn: function () { chord('Am'); } }] },
    { type: 'quiz', qs: [
      { q: '切ない（マイナー）響きはどっち？', play: [{ label: 'A', fn: function () { chord('Am'); } }, { label: 'B', fn: function () { chord('F'); } }], ch: ['A', 'B'], a: 0, why: 'Aは Am（ラ・ド・ミ）、Bは F（ファ・ラ・ド）です。' },
      { q: 'Am の「m」は何をあらわす？', ch: ['マイナー（短三和音）', 'メジャー（長三和音）', 'メロディ', 'ミの音'], a: 0 },
      { q: 'F コードの3つの音は？', ch: ['ファ・ラ・ド', 'ファ・ソ・ラ', 'ド・ミ・ソ', 'ソ・シ・レ'], a: 0, why: 'ファから1つおきに3つ。' }] }
  ], summary: 'C・F・G はメジャー（明るい）、Am はマイナー（切ない）。この曲はハ長調。', clear: '4つのコードを覚えた！ 並べてみよう。' },

  { id: '4-3', ch: 4, w: 'gt', title: 'コードをならべよう', steps: [
    { type: 'talk', lines: ['コードを順番に並べたものを「コード進行」っていうんだ。', '1小節に1つずつ、4つ並べてみよう。'] },
    { type: 'task', widget: 'chords', pal: ['C', 'F', 'G', 'Am'], clear: true, noVo: true, say: '小節をえらんで、下のコードを押してね。', title: 'コード進行を作ろう', goal: '4つの小節にコードを置き、「再生」で聴いてみましょう。<b>3種類以上</b>のコードを使います。',
      check: function (cs) { if (cs.indexOf(null) >= 0) return [false, '']; var u = {}; cs.forEach(function (c) { u[c] = 1; }); return Object.keys(u).length >= 3 ? [true, 'コード進行ができた！ 並べる順番で、曲の流れが変わります。'] : [false, 'もう1種類、ちがうコードも使ってみよう。']; } },
    { type: 'quiz', qs: [
      { q: 'コードを順番に並べたものを何という？', ch: ['コード進行', '音階', 'リズム', '小節'], a: 0 },
      { q: '「C → Am → F → G」はどれ？', play: [{ label: 'A', fn: function () { prog(['C', 'Am', 'F', 'G']); } }, { label: 'B', fn: function () { prog(['C', 'C', 'C', 'C']); } }], ch: ['A', 'B'], a: 0, why: 'Bは同じ C がずっと鳴っています。Aは響きが変わっていきます。' }] }
  ], summary: 'コード進行＝コードを順番に並べたもの。', clear: 'いい流れ！' },

  { id: '4-4', ch: 4, w: 'gt', title: '主和音で終わろう', steps: [
    { type: 'talk', lines: ['メロディが主音のドで終わると落ち着いたよね。コードも同じなんだ。'] },
    { type: 'info', say: '最後のコードを聴きくらべて。', title: '主和音',
      body: '主音（ハ長調ではド）を根音にしたコードを<span class="term">主和音（トニック）</span>といいます。ハ長調では <b>C</b> です。コード進行を C で終わらせると「終わった」感じに、G で終わらせると「まだ続く」感じになります。',
      demos: [{ label: 'C で終わる', fn: function () { prog(['F', 'G', 'C']); } }, { label: 'G で終わる', fn: function () { prog(['F', 'C', 'G']); } }] },
    { type: 'task', widget: 'chords', pal: ['C', 'F', 'G', 'Am'], noVo: true, say: '最後の4小節目を C にしよう。', title: '4小節目を C で終わらせよう', goal: '4小節目を<b>C</b>（主和音）にしましょう。1小節目も C にすると、まとまりやすくなります。',
      check: function (cs) { if (cs.indexOf(null) >= 0) return [false, '']; return cs[3] === 'C' ? [true, 'C で終わると落ち着きますね。']: [false, '4小節目を C にしてみよう。']; } },
    { type: 'quiz', qs: [
      { q: 'ハ長調の主和音は？', ch: ['C', 'G', 'Am', 'F'], a: 0 },
      { q: '「まだ続く」感じがするのはどっち？', play: [{ label: 'A', fn: function () { prog(['F', 'C', 'G']); } }, { label: 'B', fn: function () { prog(['F', 'G', 'C']); } }], ch: ['A（G で終わる）', 'B（C で終わる）'], a: 0 }] }
  ], summary: '主和音（トニック）＝主音が根音のコード。ハ長調では C。C で終わると落ち着く。', clear: 'コード進行に「終わり」ができた！' },

  { id: '4-5', ch: 4, w: 'gt', title: 'メロディにコードをつけよう', steps: [
    { type: 'talk', lines: ['いよいよ、きみのメロディにコードをつけるよ。', 'コツは、メロディの音がコードの中に入っていること。'] },
    { type: 'info', say: '合うコードの探し方。', title: 'メロディとコードを合わせる',
      body: '小節の頭（1拍目）で鳴っているメロディの音が、そのコードの3つの音に<b>入っている</b>と、よくなじみます。たとえば1拍目がミなら、ミをふくむ C（ド・ミ・ソ）や Am（ラ・ド・ミ）が合います。入っていないとにごって聴こえることがありますが、わざと使う場合もあります。' },
    { type: 'task', widget: 'chords', pal: ['C', 'F', 'G', 'Am'], say: '各小節の下に、メロディの音が出てるよ。', title: 'きみのメロディにコードをつけよう', goal: '各小節の<b>1拍目のメロディの音</b>をふくむコードを選びましょう。4小節目は C がおすすめです。',
      check: function (cs, song) { if (cs.indexOf(null) >= 0) return [false, '']; var bad = 0; for (var b = 0; b < 4; b++) { var n = (song.vo || []).filter(function (x) { return x.s === b * 16; })[0]; if (n && !hasPc(cs[b], n.p)) bad++; } return bad <= 1 ? [true, 'メロディとコードがなじみました！ 「つぎへ」で保存します。'] : [false, '1拍目のメロディの音がふくまれていない小節が ' + bad + ' つあります。']; } },
    { type: 'quiz', qs: [
      { q: '1拍目のメロディがソ。よくなじむコードは？', ch: ['C（ド・ミ・ソ）', 'F（ファ・ラ・ド）', 'Am（ラ・ド・ミ）', 'Dm（レ・ファ・ラ）'], a: 0, why: 'ソをふくむのは C（と G）です。' }] }
  ], summary: '1拍目のメロディの音をふくむコードを選ぶと、なじみやすい。', clear: 'メロディにコードがついた！' },

  { id: '4-6', ch: 4, w: 'gt', title: 'コードのリズム', steps: [
    { type: 'talk', lines: ['同じコードでも、弾き方（刻み方）で感じが変わるんだ。いろいろ試してみて。'] },
    { type: 'task', widget: 'crh', need: 2, say: '押すと、きみの曲で鳴るよ。', title: 'コードの刻み方を選ぼう', goal: '4つの刻み方のうち<b>2つ以上</b>を聴いてから、好きなものを選びましょう。' },
    { type: 'quiz', qs: [
      { q: '「1拍ごとにジャッ」と刻んでいるのはどっち？', play: [{ label: 'A', fn: function () { prog(['C', 'C'], { crh: 'quarter' }); } }, { label: 'B', fn: function () { prog(['C', 'C'], { crh: 'whole' }); } }], ch: ['A', 'B'], a: 0, why: 'Bは1小節に1回（全音符）です。' }] }
  ], summary: 'コードは刻み方（リズム）でも曲の感じが変わる。', clear: 'ノリが決まった！' },

  { id: '4-7', ch: 4, w: 'gt', title: '王道進行を使ってみよう', steps: [
    { type: 'talk', lines: ['J-POPで、すごくよく使われるコード進行があるんだ。「王道進行」って呼ばれてる。', 'Em（ミ・ソ・シ）っていうコードも使うよ。'] },
    { type: 'info', say: 'どこかで聴いたことあるでしょ？', title: '王道進行',
      body: '<b>F → G → Em → Am</b> の流れを<span class="term">王道進行</span>と呼ぶことがあります。切なさと明るさがまざった響きで、J-POPのサビによく使われます。<br><b>Em</b>（ミ・ソ・シ）はマイナーコードです。',
      demos: [{ label: '王道進行', fn: function () { prog(['F', 'G', 'Em', 'Am']); } }] },
    { type: 'task', widget: 'chords', pal: ['C', 'F', 'G', 'Em', 'Am'], clear: true, noVo: true, save: false, say: 'ここは実験。きみの曲のコードは変わらないよ。', title: '王道進行を作ろう', goal: '<b>F → G → Em → Am</b> の順に置いて聴いてみましょう。',
      check: function (cs) { return cs.join() === 'F,G,Em,Am' ? [true, 'これが王道進行。気に入ったら、次のレッスンで使ってもOKです。'] : [false, '']; } },
    { type: 'quiz', qs: [
      { q: 'Em の3つの音は？', ch: ['ミ・ソ・シ', 'ミ・ファ・ソ', 'ド・ミ・ソ', 'ミ・ラ・ド'], a: 0, why: 'ミから1つおきに3つ。' }] }
  ], summary: '王道進行＝F → G → Em → Am。J-POPのサビによく使われる。', clear: '定番の進行も覚えたね。' },

  { id: '4-8', ch: 4, w: 'gt', title: 'コードを完成させよう', steps: [
    { type: 'talk', lines: ['最後に、きみの曲のコードを仕上げよう。Dm（レ・ファ・ラ）と Em も使っていいよ。'] },
    { type: 'task', widget: 'chords', pal: ['C', 'Dm', 'Em', 'F', 'G', 'Am'], say: 'これが、きみの曲のコードになる。', title: 'きみの曲のコードを作ろう', goal: 'メロディに合わせて4つのコードを決めましょう。<b>4小節目は C</b>（主和音）で終わります。',
      check: function (cs) { if (cs.indexOf(null) >= 0) return [false, '']; return cs[3] === 'C' ? [true, 'きみの曲のコードができた！ 「つぎへ」で保存します。'] : [false, '4小節目を C にしよう。']; } },
    { type: 'quiz', qs: [
      { q: 'この中でマイナーコードは？', ch: ['Dm', 'C', 'F', 'G'], a: 0 }] },
    { type: 'talk', lines: ['いい響き！ メロディもコードも、きみの曲になってきた。', '最後のパーツはベース。ベースのところへ行っておいで。'] }
  ], summary: 'きみの曲のコード進行が完成。', clear: '4章クリア！ きみの曲にコードが入った。' },
  /* ===== 5章 ベース ===== */
  { id: '5-1', ch: 5, w: 'ba', title: 'ベースってなに？', steps: [
    { type: 'talk', lines: ['……来たね。ベースだ。', 'ベースは目立たないけど、曲の土台なんだ。ないと、すかすかになる。'] },
    { type: 'info', say: 'あるのと、ないの。聴きくらべてみな。', title: 'ベースの役割とオクターブ',
      body: 'ベースは、曲の中で<b>いちばん低い音を受け持つことが多い</b>楽器です。コードの<span class="term">根音</span>を低い音で弾いて、曲の土台を作ります。<br>ベースの音は、メロディやコードと同じ「ド」でも、<b>1〜2オクターブ低い</b>ドです。同じ音名でも、オクターブがちがうと高さがちがいます（3-1）。',
      demos: [{ label: 'ベースあり', fn: function () { bassLine(EN.song().gt); } }, { label: 'ベースなし', fn: function () { bassLine(EN.song().gt, { noBass: true }); } }] },
    { type: 'task', widget: 'roll', part: 'ba', rows: BROWS, bars: 4, res: 2, clear: true, withGt: true, showChords: true, color: '#7BD389', say: '1小節目のコードの根音を、1拍目に置いてみな。', title: '1小節目の根音を弾こう', goal: '1小節目の<b>1拍目</b>に、1小節目のコードの<b>根音</b>（コード名の音）を置きましょう。',
      check: function (ns) { var c = EN.song().gt[0], n = ns.filter(function (x) { return x.s === 0; })[0]; if (!n) return [false, '']; return n.p % 12 === rootPc(c) ? [true, '根音が低く鳴ると、コードがどっしり安定しますね。'] : [false, 'それは ' + EN.note(n.p).ja + '。' + c + ' の根音は ' + EN.ROOT[c] + ' です。']; } },
    { type: 'quiz', qs: [
      { q: 'ベースがよく受け持つのは？', ch: ['いちばん低い音（コードの根音など）', 'いちばん高い音', 'メロディ', 'テンポを決める音'], a: 0 },
      { q: 'ベースが入っているのはどっち？', play: [{ label: 'A', fn: function () { bassLine(['C', 'F', 'G', 'C'], { noBass: true }); } }, { label: 'B', fn: function () { bassLine(['C', 'F', 'G', 'C']); } }], ch: ['B', 'A'], a: 0 }] }
  ], summary: 'ベース＝いちばん低い音を受け持つことが多い。根音で土台を作る。', clear: '……悪くない。' },

  { id: '5-2', ch: 5, w: 'ba', title: '根音を弾こう', steps: [
    { type: 'talk', lines: ['基本は「ルート弾き」。各小節のコードの根音を弾くんだ。'] },
    { type: 'task', widget: 'roll', part: 'ba', rows: BROWS, bars: 4, res: 2, withGt: true, showChords: true, color: '#7BD389', say: '4つの小節、ぜんぶ。', title: '4小節ぶんの根音を置こう', goal: '各小節の<b>1拍目</b>に、その小節のコードの<b>根音</b>を置きましょう。「のばす」で長くしてもOK。',
      check: function (ns) { var gt = EN.song().gt; for (var b = 0; b < 4; b++) { var n = ns.filter(function (x) { return x.s === b * 16; })[0]; if (!n) return [false, '']; if (n.p % 12 !== rootPc(gt[b])) return [false, (b + 1) + '小節目は ' + gt[b] + '。根音は ' + EN.ROOT[gt[b]] + ' です。']; } return [true, 'コードが変わるたびに、ベースも根音へ。これがルート弾きです。']; } },
    { type: 'quiz', qs: [
      { q: 'コードが G のとき、ルート弾きで弾く音は？', ch: ['ソ', 'ド', 'シ', 'レ'], a: 0, why: 'G の根音はソ。' },
      { q: 'コードが Am のとき、ルート弾きで弾く音は？', ch: ['ラ', 'ド', 'ミ', 'ソ'], a: 0 }] }
  ], summary: 'ルート弾き＝各小節のコードの根音を弾く。', clear: '土台ができた。' },

  { id: '5-3', ch: 5, w: 'ba', title: 'ベースにリズムをつけよう', steps: [
    { type: 'talk', lines: ['同じ根音でも、刻み方でノリが変わる。8分音符で刻むと、走る感じになる。'] },
    { type: 'info', say: '聴きくらべ。', title: 'ベースのリズム',
      body: '根音を<span class="term">4分音符</span>で刻むと落ち着いた感じ、<span class="term">8分音符</span>で刻むと前に進む感じになります。ときどきオクターブ上の根音や、コードのほかの音をまぜると、動きが出ます。',
      demos: [{ label: '4分音符で刻む', fn: function () { bassLine(['C', 'F', 'G', 'C']); } }, { label: '8分音符で刻む', fn: function () { var ba = []; ['C', 'F', 'G', 'C'].forEach(function (c, b) { for (var q = 0; q < 16; q += 2) ba.push({ s: b * 16 + q, l: 2, p: 36 + rootPc(c) }); }); EN.play(EN.pat({ gt: ['C', 'F', 'G', 'C'], ba: ba, vo: [], crh: 'whole' }), null, { loops: 1 }); } }] },
    { type: 'task', widget: 'roll', part: 'ba', rows: BROWS, bars: 4, res: 2, withGt: true, showChords: true, color: '#7BD389', say: '各小節に、4つ以上。', title: 'ベースを刻もう', goal: '各小節に音を<b>4つ以上</b>置きましょう。1拍目は根音のまま。ほかは根音か、オクターブ上の根音がおすすめです。',
      check: function (ns) { var gt = EN.song().gt; for (var b = 0; b < 4; b++) { var bn = ns.filter(function (x) { return x.s >= b * 16 && x.s < b * 16 + 16; }); if (bn.length < 4) return [false, '']; var f = bn.filter(function (x) { return x.s === b * 16; })[0]; if (!f || f.p % 12 !== rootPc(gt[b])) return [false, (b + 1) + '小節目の1拍目を根音にしよう。']; } return [true, 'ベースが動き出した！']; } },
    { type: 'quiz', qs: [
      { q: '8分音符で刻んでいるベースはどっち？', play: [{ label: 'A', fn: function () { bassLine(['C', 'C']); } }, { label: 'B', fn: function () { var ba = []; for (var q = 0; q < 32; q += 2) ba.push({ s: q, l: 2, p: 36 }); EN.play(EN.pat({ bars: 2, gt: ['C', 'C'], ba: ba, vo: [], crh: 'whole' }), null, { loops: 1 }); } }], ch: ['B', 'A'], a: 0, why: 'Aは1拍に1回（4分音符）、Bは1拍に2回（8分音符）。' }] }
  ], summary: 'ベースも刻み方でノリが変わる。4分音符は落ち着き、8分音符は前へ進む感じ。', clear: '……いいノリだ。' },

  { id: '5-4', ch: 5, w: 'ba', title: 'キックとベースを合わせよう', steps: [
    { type: 'talk', lines: ['最後のコツ。ベースは、ドラムのキックと仲がいいんだ。'] },
    { type: 'info', say: '同じタイミングで鳴らすと、まとまる。', title: 'キックとベース',
      body: 'キックとベースは、どちらも低い音です。<b>キックと同じタイミング</b>でベースを鳴らすと、低い音がひとかたまりになって、リズムがしっかりします。わざとずらして弾む感じを出す使い方もあります。<br>下のピアノロールの上に、きみのドラムのキックの位置を<span style="color:#E8667A">●</span>で出しています。' },
    { type: 'task', widget: 'roll', part: 'ba', rows: BROWS, bars: 4, res: 2, withGt: true, showChords: true, kickMark: true, color: '#7BD389', say: '●のところに、ベースを。', title: 'キックの位置にベースを置こう', goal: '<span style="color:#E8667A">●</span>（キック）のある位置すべてに、ベースの音が鳴りはじめるようにしましょう。各小節の1拍目は根音で。これが、きみの曲のベースになります。',
      check: function (ns) { var gt = EN.song().gt, k = EN.song().dr.k; for (var b = 0; b < 4; b++) { for (var q = 0; q < 16; q += 2) if (k[q]) { if (!ns.some(function (x) { return x.s === b * 16 + q; })) return [false, '']; } var f = ns.filter(function (x) { return x.s === b * 16; })[0]; if (!f || f.p % 12 !== rootPc(gt[b])) return [false, (b + 1) + '小節目の1拍目を根音にしよう。']; } return [true, 'キックとベースがそろった！ きみの曲のベースの完成です。']; } },
    { type: 'quiz', qs: [
      { q: 'キックとベースを同じタイミングで鳴らすと？', ch: ['低い音がまとまり、リズムがしっかりする', '音が高くなる', 'テンポが速くなる', 'メロディが聴こえなくなる'], a: 0 }] },
    { type: 'talk', lines: ['……これで、ドラム・メロディ・コード・ベース。4つそろったな。', 'あとは曲の形にして、本番だ。みんなのところへ戻ろう。'] }
  ], summary: 'キックとベースのタイミングをそろえると、リズムがしっかりする。', clear: '5章クリア！ きみの曲に4つの要素がそろった。' },
  /* ===== 6章 曲の形と本番 ===== */
  { id: '6-1', ch: 6, w: 'vo', title: '曲のブロックを知ろう', steps: [
    { type: 'talk', lines: ['4つのパート、そろったね！ 聴かせてもらったよ。', 'でも、同じ4小節をくりかえすだけじゃ、まだ1曲にならない。', '曲は「ブロック」を並べてできてるんだ。'] },
    { type: 'info', say: 'あのライブの曲で、聴いてみよう。', title: '曲のブロック',
      body: '曲は、役割のちがう<span class="term">ブロック</span>を並べて作ります。J-POPでよくある形は、<b>イントロ</b>（前奏）→ <b>Aメロ</b>（歌いはじめ）→ <b>Bメロ</b>（サビへのつなぎ）→ <b>サビ</b>（いちばん盛り上がる）→ <b>アウトロ</b>（後奏）。<br>これは決まりではありません。Bメロがない曲や、サビから始まる曲もあります。',
      demos: [{ label: 'Aメロ', fn: function () { band(23.0); } }, { label: 'Bメロ', fn: function () { band(44.65); } }, { label: 'サビ', fn: function () { band(67.0); } }] },
    { type: 'quiz', qs: [
      { q: 'あのライブの曲。サビはどれ？', play: [{ label: 'A', fn: function () { band(23.0); } }, { label: 'B', fn: function () { band(67.0); } }, { label: 'C', fn: function () { band(13.0); } }], ch: ['B', 'A', 'C'], a: 0, why: 'Bが全員で鳴って、いちばん盛り上がるサビ。AはAメロ、Cはイントロです。' },
      { q: 'Bメロの役割としてよくあるのは？', ch: ['Aメロからサビへのつなぎ', '曲が始まる前の前奏', '曲の最後の後奏', 'いちばん盛り上がるところ'], a: 0 }] }
  ], summary: '曲はブロックを並べてできている。J-POPでよくある形：イントロ→Aメロ→Bメロ→サビ→アウトロ。', clear: '曲の地図が見えてきた！' },

  { id: '6-2', ch: 6, w: 'vo', title: '楽器を足して盛り上げよう', steps: [
    { type: 'talk', lines: ['サビを盛り上げるコツは、サビの前を「少なめ」にしておくこと。', 'ずっと全員だと、サビが目立たないんだよね。'] },
    { type: 'info', say: '音の数で、メリハリをつける。', title: '楽器の数でメリハリ',
      body: 'ブロックごとに鳴らすパートを変えると、曲に<span class="term">メリハリ</span>が出ます。Aメロは楽器を少なめにして歌を聴かせ、サビは<b>全員で鳴らす</b>と、サビが盛り上がって聴こえます。このアプリでは、きみの4小節を使って、ブロックごとに鳴らすパートを選びます。' },
    { type: 'task', widget: 'blocks', say: 'ブロックごとに、鳴らす人を選んで。', title: 'ブロックごとのパートを決めよう', goal: '<b>サビは4つ全部</b>、<b>Aメロは3つ以下</b>、<b>イントロはメロディなし</b>にしましょう。各ブロックの「聴く」で確かめられます。',
      check: function (parts, cnt) { if (cnt('sabi') < 4) return [false, 'サビは4つ全部鳴らそう。']; if (cnt('a') > 3) return [false, 'Aメロは少なめ（3つ以下）にしよう。']; if (parts.intro.vo) return [false, 'イントロは歌の前。メロディは消しておこう。']; return [true, 'メリハリがついた！ サビで全員がそろうと、ぐっと盛り上がります。']; } },
    { type: 'quiz', qs: [
      { q: 'より盛り上がって聴こえるのはどっち？', play: [{ label: 'A', fn: function () { EN.play(EN.songPat(['sabi'], { sabi: { dr: 1, vo: 1, gt: 1, ba: 1 } }), null, { loops: 1 }); } }, { label: 'B', fn: function () { EN.play(EN.songPat(['a'], { a: { dr: 0, vo: 1, gt: 0, ba: 1 } }), null, { loops: 1 }); } }], ch: ['A', 'B'], a: 0, why: 'Aは4つ全部、Bはメロディとベースだけです。' }] }
  ], summary: 'ブロックごとに鳴らすパートを変えると、メリハリが出る。サビは全員で。', clear: 'いい感じに盛り上がりそう！' },

  { id: '6-3', ch: 6, w: 'vo', title: 'ブロックをならべて曲にしよう', steps: [
    { type: 'talk', lines: ['じゃあ、ブロックを並べて、本番で演奏する1曲にしよう！'] },
    { type: 'task', widget: 'arrange', clear: true, say: '好きな順番でいいよ。サビは2回でもOK。', title: '曲の流れを作ろう', goal: 'ブロックを<b>5〜8個</b>並べましょう。<b>イントロで始まり</b>、<b>Aメロとサビを入れて</b>、<b>アウトロかサビで終わる</b>ようにします。「曲を通して再生」で確かめましょう。',
      check: function (seq) { if (seq.length < 5) return [false, '']; if (seq[0] !== 'intro') return [false, '最初はイントロにしよう。']; if (seq.indexOf('a') < 0 || seq.indexOf('sabi') < 0) return [false, 'Aメロとサビを入れよう。']; var l = seq[seq.length - 1]; if (l !== 'outro' && l !== 'sabi') return [false, '最後はアウトロかサビにしよう。']; return [true, 'きみの曲が1曲になった！ 「つぎへ」で保存します。']; } },
    { type: 'quiz', qs: [
      { q: '4小節のブロックを6つ並べた、BPM100 の曲。長さはだいたい？', ch: ['約58秒', '約24秒', '約2分半', '約10秒'], a: 0, why: '6 × 4小節 × 4拍 ＝ 96拍。BPM100 なら1拍0.6秒なので、約58秒。', hint: '1拍は 60 ÷ BPM 秒。' }] }
  ], summary: 'ブロックを並べて1曲に。', clear: 'あとは本番だけ！' },

  { id: '6-4', ch: 6, w: 'all', title: '本番：きみの曲でライブ', steps: [
    { type: 'talk', who: 'vo', lines: ['いよいよ本番！', 'きみが作ったリズム、メロディ、コード、ベース。ぜんぶ、わたしたちが演奏する。', 'さあ、行こう！'] },
    { type: 'live' },
    { type: 'talk', who: 'vo', lines: ['最高のライブだった！ 作曲担当、これからもよろしくね。', 'ここまでで、基礎編はおしまい。ここから先は、もっと自由に作っていこう。'] }
  ], summary: '基礎編クリア。リズム・メロディ・コード・ベース、曲の形まで、ひと通り自分で作りました。', clear: '基礎編クリア！ おめでとう！' },




  ];
})();
