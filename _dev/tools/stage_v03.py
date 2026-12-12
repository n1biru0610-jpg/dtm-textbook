# v0.3.0: メンバー紹介をライブの中にまとめる（新しい音が入るとカメラが寄って紹介）＋「4つの要素」HUD
import re
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.3.0'" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
# CSS: カメラはJSで動かす
s=re.sub(r'#stage\{position:absolute;inset:0;transform-origin:50% 50%;[^}]*\}','#stage{position:absolute;inset:0;transform-origin:0 0;transition:transform 1.3s cubic-bezier(.2,.8,.2,1),opacity 1.2s;opacity:0;transform:translate(556px,310px) scale(.6)}',s,count=1)
rep('#app.big #stage{transform:translate(0,30px) scale(1.02)}\n','')
s=re.sub(r'#sMem\{.*?\n#memBar \.meta\{[^}]*\}\n','',s,count=1,flags=re.S)
rep('#ver{position:absolute;right','''#intro{position:absolute;left:64px;bottom:120px;width:560px;padding:22px 26px;border-radius:16px;background:rgba(18,16,25,.86);border-left:0;opacity:0;transform:translateY(16px);transition:opacity .5s,transform .5s;pointer-events:none}
#intro.on{opacity:1;transform:none}
#intro .big1{font-size:40px;line-height:1.3}
#intro .big1 b{font-weight:400}
#intro .who{margin-top:6px;font-size:16px;font-weight:700;color:var(--sub)}
#intro .d{margin-top:6px;font-size:18px;line-height:1.7;color:#E6E0EE}
#hud{position:absolute;left:0;right:0;bottom:100px;display:flex;justify-content:center;align-items:center;gap:10px}
#hud .lb{font-size:14px;color:var(--mut);margin-right:6px}
.chip{min-width:118px;height:44px;padding:0 14px;border-radius:999px;border:2px dashed #5B5068;color:#8F86A0;display:flex;align-items:center;justify-content:center;gap:8px;font-size:17px;font-weight:700;transition:background .4s,color .4s,border-color .4s}
.chip.rev{border-style:solid;border-color:var(--c);color:var(--c)}
.chip.lit{background:var(--c);color:#121019}
.chip .dot{width:10px;height:10px;border-radius:50%;background:currentColor}
#endChips{display:flex;gap:10px;margin:6px 0}
#ver{position:absolute;right''')
# HTML
rep('<div id="msg" class="dela" aria-live="polite"></div>','''<div id="msg" class="dela" aria-live="polite"></div>
<div id="intro" aria-live="polite"><div class="big1 dela">この人が <b id="inPart"></b></div><div class="who" id="inWho"></div><div class="d" id="inD"></div></div>
<div id="hud" aria-label="この曲の要素"><span class="lb">この曲の要素</span><span class="chip" id="h_vo" style="--c:#F2A541">？</span><span class="chip" id="h_gt" style="--c:#4FA3E0">？</span><span class="chip" id="h_ba" style="--c:#7BD389">？</span><span class="chip" id="h_dr" style="--c:#E8667A">？</span></div>''')
s=re.sub(r'<section id="sEnd".*?</section>\n\n<section id="sMem".*?</section>\n','''<section id="sEnd" class="scr" aria-label="1-1 おわり">
<div id="endBox">
<h2 class="dela">この曲は、4つの要素でできていた</h2>
<div id="endChips"><span class="chip rev lit" style="--c:#F2A541"><span class="dot"></span>メロディ</span><span class="chip rev lit" style="--c:#4FA3E0"><span class="dot"></span>コード</span><span class="chip rev lit" style="--c:#7BD389"><span class="dot"></span>ベース</span><span class="chip rev lit" style="--c:#E8667A"><span class="dot"></span>リズム</span></div>
<p>歌うメロディ、雰囲気のコード、土台のベース、ノリのリズム。<br>次のレッスンで、ひとつずつ聴きくらべてみよう。</p>
<div style="display:flex;gap:14px"><button type="button" class="ghost" id="againBtn">もう一度聴く</button></div>
</div>
</section>
''',s,count=1,flags=re.S)
assert 'sMem' not in s.split('<script>')[0]
# JS: メンバー紹介ブロックを消す
s=re.sub(r'/\* メンバー紹介 \*/.*?(?=</script>)','',s,count=1,flags=re.S)
# カメラ
rep("var seen={},n=0,lv={};",'''var seen={},n=0,lv={};
var CAMF={vo:[640,470],gt:[370,450],ba:[930,450],dr:[640,330]};
function cam(v){var z,tx,ty;if(v==='ready'){z=.6;tx=556;ty=310}else if(v==='big'){z=1.02;tx=-12.8;ty=22}else{z=1.9;tx=640-CAMF[v][0]*z;ty=330-CAMF[v][1]*z}$('stage').style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')'}
var INFO={vo:['メロディ','#F2A541','ボーカル','歌でみんなをひっぱる主役。口ずさめるのはこの音。'],gt:['コード','#4FA3E0','ギター','いくつかの音を重ねて、明るい・切ないなどの雰囲気をつくる。'],ba:['ベース','#7BD389','ベース','いちばん低い音。曲の土台をささえて、コードとリズムをつなぐ。'],dr:['リズム','#E8667A','ドラム','ドン・タン・チッで、テンポと曲のノリをきめる。']};
var q=[],busy=false,qT=[];
function intro(){if(busy||!q.length)return;busy=true;var k=q.shift(),f=INFO[k];
  cam(k);$('inPart').textContent=f[0];$('inPart').style.color=f[1];$('inWho').textContent=f[2]+'（'+n2(k)+'人目）';$('inD').textContent=f[3];$('intro').classList.add('on');
  var c=$('h_'+k);c.classList.add('rev');c.innerHTML='<span class="dot"></span>'+f[0];
  qT.push(setTimeout(function(){$('intro').classList.remove('on');cam('big');
    qT.push(setTimeout(function(){busy=false;if(Object.keys(seen).length===4&&!q.length&&!inSabi)$('msg').textContent='音楽は、4つの要素でできている';intro()},900))},3600))}
var order=[];function n2(k){return order.indexOf(k)+1}
function resetLive(){qT.forEach(clearTimeout);qT=[];q=[];busy=false;order=[];$('intro').classList.remove('on');KEYS.forEach(function(k){var c=$('h_'+k);c.className='chip';c.textContent='？'})}''')
rep("$('goBtn').onclick=function(){app.classList.add('stg');app.classList.remove('big');show('sStage')};","$('goBtn').onclick=function(){app.classList.add('stg');cam('ready');show('sStage')};")
rep("app.classList.add('big');show('sLive');$('msg').textContent='開演';","resetLive();cam('big');show('sLive');$('msg').textContent='開演';")
rep("if(tg&&!seen[k]){seen[k]=1;n++;$('msg').textContent=(k==='vo'&&n===1)?'1人目が、歌いはじめた':n+'人目の音が加わった'}",
    "if(tg&&!seen[k]){seen[k]=1;n++;order.push(k);q.push(k);$('msg').textContent=n===1?'1人目が音を出した':n+'人目の音が加わった';intro()}\n    var hc=$('h_'+k);if(hc.classList.contains('rev'))hc.classList.toggle('lit',tg>0);")
rep("function liveEnd(){I={};light();app.classList.remove('sabi','band');$('endT').textContent='ステージには、'+(n||4)+'人いた。';show('sEnd');",
    "function liveEnd(){I={};light();resetLive();cam('big');app.classList.remove('sabi','band');show('sEnd');")
rep("$('againBtn').onclick=function(){show('sStage');app.classList.remove('big')};","$('againBtn').onclick=function(){cam('ready');show('sStage')};")
rep("var VER='0.2.0',BUILD='2026.12.13 00:30'","var VER='0.3.0',BUILD='2026.12.13 01:10'")
open(f,'w',encoding='utf8').write(s);print('ok')
