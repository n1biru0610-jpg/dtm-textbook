# 基礎編 1-1・1-2 の音を、Liveで作った課題曲（4パートのmp3：song/）に差しかえる。画面はそのまま。
# 使い方: python3 _dev/tools/song_add.py [ファイル...]（省略時は preview/index.html）
import sys,json
FILES=sys.argv[1:] or ['preview/index.html']
MARK='/*song-engine*/'
ENG=MARK+r"""
var SG={k:['melody','chords','bass','drums'],buf:{},g:{},an:{},src:[],ld:null,arr:new Float32Array(512),lv:[0,0,0,0],lt:[0,0,0,0]};
function sgLoad(){init();if(SG.ld)return SG.ld;SG.ld=Promise.all(SG.k.map(function(k){return fetch('song/'+k+'.mp3').then(function(r){if(!r.ok)throw new Error('song');return r.arrayBuffer()}).then(function(a){return new Promise(function(res,rej){ctx.decodeAudioData(a,res,rej)})}).then(function(b){SG.buf[k]=b;var g=ctx.createGain(),an=ctx.createAnalyser();an.fftSize=512;g.connect(an);an.connect(master);SG.g[k]=g;SG.an[k]=an})}));SG.ld.catch(function(){SG.ld=null});return SG.ld}
function sgStop(){SG.src.forEach(function(s){s.onended=null;try{s.stop()}catch(e){}});SG.src=[]}
function sgPlay(gains,from){sgStop();var t=ctx.currentTime+.06;SG.k.forEach(function(k,i){SG.g[k].gain.value=gains[i];var s=ctx.createBufferSource();s.buffer=SG.buf[k];s.connect(SG.g[k]);s.start(t,from||0);SG.src.push(s)});SG.src[0].onended=function(){if(typeof sgEnd==='function')sgEnd()}}
function sgGains(gains){if(!ctx)return;SG.k.forEach(function(k,i){if(SG.g[k])SG.g[k].gain.setTargetAtTime(gains[i],ctx.currentTime,.02)})}
function sgHits(){var out=[],now=performance.now();SG.k.forEach(function(k,i){var a=SG.an[k];if(!a)return;a.getFloatTimeDomainData(SG.arr);var m=0;for(var j=0;j<SG.arr.length;j+=2){var v=Math.abs(SG.arr[j]);if(v>m)m=v}var pr=SG.lv[i];SG.lv[i]=m*.4+pr*.6;if(m>.05&&m>pr*1.35&&now-SG.lt[i]>150&&SG.g[k].gain.value>.5){SG.lt[i]=now;out.push(i)}});return out}
"""
def enc(h): return json.dumps(h,ensure_ascii=False).replace('</','<\\/')
P11=[
("var hz=function(m){return 440*Math.pow(2,(m-69)/12)};","var hz=function(m){return 440*Math.pow(2,(m-69)/12)};"+ENG),
("  while(queue.length&&queue[0].t<=now){queue.shift().parts.forEach(pulse)}","  sgHits().forEach(function(i){pulse('o'+(i+1))});"),
("function start(){init();ctx.resume();playing=true;step=0;queue=[];nextT=ctx.currentTime+.1;t0=nextT;timer=setInterval(tick,25);tick();draw();$('play').textContent='■ 止める'}\nfunction stop(){playing=false;clearInterval(timer);queue=[];$('play').textContent='▶ 音楽を聴く'}",
 "function start(){init();ctx.resume();$('play').textContent='読み込み中…';$('play').disabled=true;sgLoad().then(function(){$('play').disabled=false;playing=true;sgPlay([1,1,1,1],0);t0=ctx.currentTime;draw();$('play').textContent='■ 止める'},function(){$('play').disabled=false;$('play').textContent='▶ 音楽を聴く（もう一度）'})}\nfunction sgEnd(){stop()}\nfunction stop(){playing=false;sgStop();if(!$('play').disabled)$('play').textContent='▶ 音楽を聴く'}"),
]
P12=[
("var hz=function(m){return 440*Math.pow(2,(m-69)/12)};","var hz=function(m){return 440*Math.pow(2,(m-69)/12)};"+ENG+"var FROM=36;function gainsNow(){return [0,1,2,3].map(function(i){return audible(i)?1:0})}\nfunction sgEnd(){stop()}\n"),
("  while(queue.length&&queue[0].t<=now){queue.shift().parts.forEach(pulse)}","  sgHits().forEach(pulse);"),
("  init();ctx.resume();if(playing){clearInterval(timer)}\n  mode=m;soloP=p==null?-1:p;playing=true;step=0;queue=[];nextT=ctx.currentTime+.1;timer=setInterval(tick,25);tick();draw();",
 "  init();ctx.resume();\n  mode=m;soloP=p==null?-1:p;\n  sgLoad().then(function(){if(mode!==m||soloP!==(p==null?-1:p))return;playing=true;sgPlay(gainsNow(),FROM);draw();labels()});"),
("function stop(){playing=false;clearInterval(timer);queue=[];labels()}","function stop(){playing=false;sgStop();labels()}"),
("tb.onclick=function(){on[i]=!on[i];","tb.onclick=function(){on[i]=!on[i];if(playing)sgGains(gainsNow());"),
("  if(i===2||i===3){on=[true,true,true,true];","  if(i===2||i===3){on=[true,true,true,true];if(playing)sgGains(gainsNow());"),
]
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s: print(f,'already');continue
    k=s.find('var L=')+6;L,_=json.JSONDecoder().raw_decode(s[k:])
    for lid,R in (('1-1',P11),('1-2',P12)):
        l=[x for x in L if x['id']==lid][0];old=enc(l['html']);assert s.count(old)==1,(lid,'enc mismatch',s.count(old))
        h=l['html']
        for a,b in R:
            assert h.count(a)==1,(lid,a[:60]);h=h.replace(a,b)
        s=s.replace(old,enc(h))
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
