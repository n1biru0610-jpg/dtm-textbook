# v0.10.0: 1-2 リハーサル（終演後の会話→メンバーを押して音を消す・つける、お題5つ）
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if 'id="sReh"' in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
# CSS
rep('#ver{position:absolute;right','''#talk{position:absolute;left:120px;right:120px;bottom:44px;min-height:150px;padding:26px 34px 22px;border-radius:18px;background:rgba(14,12,20,.92);border:2px solid #3B3247;cursor:pointer;text-align:left;color:var(--ink);font-size:24px;line-height:1.7}
#talk .nm{position:absolute;left:28px;top:-18px;padding:4px 16px;border-radius:999px;background:#F2A541;color:#121019;font-size:16px;font-weight:700}
#talk .nx{position:absolute;right:24px;bottom:14px;font-size:14px;color:var(--mut)}
#rehPanel{position:absolute;left:40px;top:40px;width:430px;padding:22px 24px;border-radius:16px;background:rgba(14,12,20,.9);border:2px solid #3B3247;display:flex;flex-direction:column;gap:12px}
#rehPanel .st{font-size:14px;font-weight:700;color:var(--acc)}
#rehPanel .ms{font-size:24px;font-weight:700;line-height:1.5}
#rehPanel .fb{font-size:17px;line-height:1.7;color:#E6E0EE;min-height:0}
#rehPanel .hint{font-size:14px;color:var(--mut)}
.mem{position:absolute;border:0;background:transparent;border-radius:16px;cursor:pointer;padding:0}
.mem:hover{background:rgba(255,255,255,.05)}
.mem:focus-visible{outline:3px solid #fff}
.mem .tg{position:absolute;left:50%;bottom:-38px;transform:translateX(-50%);white-space:nowrap;padding:4px 14px;border-radius:999px;font-size:15px;font-weight:700;background:var(--c);color:#121019}
.mem.off .tg{background:#2A2438;color:#8F86A0;text-decoration:line-through}
#ver{position:absolute;right''')
# 終わりの画面に「つぎへ」
rep('<p>歌うメロディ、雰囲気のコード、土台のベース、ノリのリズム。<br>次のレッスンで、ひとつずつ聴きくらべてみよう。</p>\n<div style="display:flex;gap:14px"><button type="button" class="ghost" id="againBtn">もう一度聴く</button></div>',
    '<p>歌うメロディ、雰囲気のコード、土台のベース、ノリのリズム。</p>\n<div style="display:flex;gap:14px"><button type="button" class="ghost" id="againBtn">もう一度聴く</button><button type="button" class="pri" id="toTalk" style="height:56px;font-size:18px;padding:0 28px">つぎへ</button></div>')
# 会話とリハーサルの画面
rep('</section>\n\n</div></div>','''</section>

<section id="sTalk" class="scr" aria-label="終演後">
<button type="button" id="talk" aria-live="polite"><span class="nm" id="talkNm">ボーカル</span><span id="talkTx"></span><span class="nx">クリックで次へ ▶</span></button>
</section>

<section id="sReh" class="scr" aria-label="1-2 リハーサル">
<div id="rehPanel">
<span class="st" id="rehSt">1-2 リハーサル</span>
<span class="ms" id="rehMs"></span>
<span class="fb" id="rehFb"></span>
<span class="hint" id="rehHint">メンバーを押すと、その人の音が消える。もう一度押すと戻る。</span>
<div style="display:flex;gap:12px;flex-wrap:wrap"><button type="button" class="pri" id="rehNext" hidden style="height:52px;font-size:18px;padding:0 24px">つぎへ</button><button type="button" class="ghost" id="rehLive" hidden>ライブをもう一度観る</button></div>
</div>
<button type="button" class="mem" id="m_dr" style="--c:#E8667A;left:540px;top:140px;width:200px;height:160px" aria-pressed="false"><span class="tg">ドラム＝リズム</span></button>
<button type="button" class="mem" id="m_gt" style="--c:#4FA3E0;left:300px;top:250px;width:180px;height:290px" aria-pressed="false"><span class="tg">ギター＝コード</span></button>
<button type="button" class="mem" id="m_vo" style="--c:#F2A541;left:580px;top:305px;width:120px;height:265px" aria-pressed="false"><span class="tg">ボーカル＝メロディ</span></button>
<button type="button" class="mem" id="m_ba" style="--c:#7BD389;left:810px;top:250px;width:190px;height:290px" aria-pressed="false"><span class="tg">ベース＝ベース</span></button>
</section>

</div></div>''')
# JS
rep("$('againBtn').onclick=function(){cam('ready');show('sStage')};","""$('againBtn').onclick=function(){cam('ready');show('sStage')};
/* 1-2 リハーサル */
function litStatic(m){KEYS.forEach(function(k){I[k]=m[k]||0});light()}
var TALK=['来てくれてありがとう！ 楽しかった？','……実はね、うちの作曲担当が、急にいなくなっちゃったんだ。','次のライブまでに、新しい曲がいる。','きみ、やってくれない？','まずは、この曲がどうできてるか、確かめてみて。'],tN=0,talkEnd=null;
function talk(lines,done){TALK=lines;tN=0;talkEnd=done;$('talkTx').textContent=lines[0];show('sTalk');setTimeout(function(){try{$('talk').focus({preventScroll:true})}catch(e){}},300)}
$('talk').onclick=function(){tN++;if(tN<TALK.length){$('talkTx').textContent=TALK[tN]}else if(talkEnd)talkEnd()};
$('toTalk').onclick=function(){stopAll();cam('big');app.classList.remove('live','sabi','band','intro','zoom');litStatic({vo:1,gt:.25,ba:.25,dr:.25});
  talk(TALK.slice(),startReh)};
var MUTE={},MS=[
 {t:'ドラムを消してみよう',ok:function(){return MUTE.dr},fb:'ノリがなくなって、急にスカスカに。ドラムが曲の「リズム」をつくっていたんだ。'},
 {t:'ベースだけにしてみよう',ok:function(){return only('ba')},fb:'低くて太い音。ほかの音の下で、ずっと曲の「土台」をささえていたんだ。'},
 {t:'メロディだけ残してみよう',ok:function(){return only('vo')},fb:'歌だけだと、鼻歌みたい。メロディは主役だけど、ひとりだと少しさびしい。'},
 {t:'ギターだけにしてみよう',ok:function(){return only('gt')},fb:'じゃらんと重なった音。コードが曲の「雰囲気」（明るい・切ない）をつくっていたんだ。'},
 {t:'全員もどしてみよう',ok:function(){return KEYS.every(function(k){return !MUTE[k]})},fb:'4つそろうと、曲になる！'}],mN=0,mDone=false;
function only(k){return KEYS.every(function(x){return x===k?!MUTE[x]:!!MUTE[x]})}
function rehUI(){var m=MS[mN];$('rehSt').textContent='1-2 リハーサル　お題 '+(mN+1)+' / '+MS.length;$('rehMs').textContent=m.t;
  KEYS.forEach(function(k){var b=$('m_'+k);b.classList.toggle('off',!!MUTE[k]);b.setAttribute('aria-pressed',String(!!MUTE[k]));b.setAttribute('aria-label',b.textContent+(MUTE[k]?'（消えている。押すと戻る）':'（押すと消える）'))})}
function check(){if(mDone)return;var m=MS[mN];if(m.ok()){mDone=true;$('rehFb').textContent=m.fb;$('rehNext').hidden=false;$('rehNext').textContent=mN<MS.length-1?'つぎのお題へ':'つぎへ';setTimeout(function(){try{$('rehNext').focus({preventScroll:true})}catch(e){}},200)}}
KEYS.forEach(function(k){$('m_'+k).onclick=function(){MUTE[k]=!MUTE[k];gn[k]&&gn[k].gain.setTargetAtTime(MUTE[k]?0:1,ac.currentTime,0.03);rehUI();check()}});
$('rehNext').onclick=function(){if(mN<MS.length-1){mN++;mDone=false;$('rehFb').textContent='';$('rehNext').hidden=true;rehUI();check();return}
  stopAll();litStatic({vo:1,gt:.25,ba:.25,dr:.25});
  talk(['わかった？ 曲は、この4つでできてる。','じゃあ、いっしょに新しい曲をつくろう。','まずは、ドラムの人と「リズム」から！'],function(){show('sReh');$('rehSt').textContent='1-2 リハーサル　クリア';$('rehMs').textContent='第2章「リズムをつくろう」へ';$('rehFb').textContent='（第2章は準備中）';$('rehHint').textContent='';$('rehNext').hidden=true;$('rehLive').hidden=false;KEYS.forEach(function(k){$('m_'+k).hidden=true});try{localStorage.setItem('stage-1-2','1')}catch(e){}})};
$('rehLive').onclick=function(){KEYS.forEach(function(k){$('m_'+k).hidden=false});cam('ready');show('sStage')};
var LOOP=[67.0,89.33];
function startReh(){MUTE={};mN=0;mDone=false;$('rehFb').textContent='';$('rehNext').hidden=true;$('rehLive').hidden=true;$('rehHint').textContent='メンバーを押すと、その人の音が消える。もう一度押すと戻る。';KEYS.forEach(function(k){$('m_'+k).hidden=false});
  rehUI();show('sReh');try{ac.resume()}catch(e){}
  stopAll();t0=ac.currentTime+0.15-LOOP[0];
  KEYS.forEach(function(k){var s=ac.createBufferSource();s.buffer=buf[k];s.loop=true;s.loopStart=LOOP[0];s.loopEnd=LOOP[1];
    var g=ac.createGain();g.gain.value=1;var a=ac.createAnalyser();a.fftSize=1024;s.connect(g);g.connect(a);a.connect(ac.destination);
    s.start(ac.currentTime+0.15,LOOP[0]);src.push(s);an[k]=a;gn[k]=g});
  hot={};I={};rehLoop()}
function rehLoop(){if(!src.length)return;var raw=ac.currentTime-t0,L=LOOP[1]-LOOP[0],el=raw<LOOP[1]?raw:LOOP[0]+((raw-LOOP[0])%L);
  KEYS.forEach(function(k){R[k]=rms(k);if(R[k]>TH[k])hot[k]=raw;var tg=(!MUTE[k]&&hot[k]!=null&&raw-hot[k]<HOLD)?1:0,c=I[k]||0;I[k]=c+(tg-c)*(tg>c?0.15:0.06)});
  light();pose(el);raf=requestAnimationFrame(rehLoop)}""")
s=s.replace("var VER='0.9.2',BUILD='2026.12.13 05:00'","var VER='0.10.0',BUILD='2026.12.13 05:40'")
assert "0.10.0" in s
open(f,'w',encoding='utf8').write(s);print('ok')
