# みんなの作品：「▶ きく」でその場で再生（DAWを開かない）。かくれた再生用のDAW（#dawp）で鳴らす。
# - 親ページのクリックの中で AudioContext を作って、再生用DAWでも同じものを使う（Safari でも鳴るように）
# - 再生用DAWは保存しない（listenOnly・curId=null）。曲の最後で止まる（ループしない）
# 使い方: python3 _dev/tools/pl_add.py [ファイル...]（省略時は preview/index.html）
import sys,json
FILES=sys.argv[1:] or ['preview/index.html']
MARK='function plMsg('
DAWJS=r"""var PLAYER=0,plWas=false;
function plMsg(p){PLAYER=1;if(p.stop){stopPlay();return}
  stopPlay();free=true;DL=DL16;listenOnly=true;curId=null;loopOn=false;cursor=0;
  var t2=chClean(p.T||[]);if(!t2.length){try{parent.postMessage({plState:'err'},'*')}catch(e){}return}
  T=t2;bpm=Math.max(40,Math.min(240,+p.bpm||120));BARS=4;T.forEach(function(t){t.clips.forEach(function(c){BARS=Math.max(BARS,c.s+c.l)})});
  var ld=[];T.forEach(function(t){if(t.inst&&TACIN[t.inst])ld.push(tacLoad(t.inst.slice(4)));if(t.tk!=null)ld.push(tacKit(t.tk|0))});
  try{parent.postMessage({plState:'load'},'*')}catch(e){}
  Promise.all(ld).catch(function(){}).then(function(){stopPlay();cursor=0;startPlay();plWas=true;try{parent.postMessage({plState:'play'},'*')}catch(e){}})}
setInterval(function(){if(PLAYER&&plWas&&!playing){plWas=false;try{parent.postMessage({plState:'stop'},'*')}catch(e){}}},250);
"""
PJS=r"""var DCPL={f:null,ready:false,q:null,id:null,btn:null,cache:{}};
function dcPlFrame(){if(DCPL.f&&document.contains(DCPL.f))return DCPL.f;var f=document.createElement('iframe');f.id='dawp';f.setAttribute('allow','autoplay');f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.title='再生用';
  f.style.cssText='position:fixed;left:-10000px;top:0;width:900px;height:560px;opacity:0;pointer-events:none;border:0';DCPL.ready=false;f.srcdoc=DAW_HTML;document.body.appendChild(f);DCPL.f=f;return f}
function dcPlPost(m){var f=dcPlFrame();if(DCPL.ready)f.contentWindow.postMessage(m,'*');else DCPL.q=m}
function dcPlBtn(b,st){if(!b)return;b.disabled=st==='load';b.textContent=st==='play'?'■ とめる':st==='load'?'よみこみ中…':'▶ きく';b.setAttribute('aria-pressed',st==='play'?'true':'false')}
function dcPlStop(){if(DCPL.id){dcPlPost({dawPlayer:{stop:1}});dcPlBtn(DCPL.btn,'stop');DCPL.id=null;DCPL.btn=null}}
function dcPlay(id,btn){try{if(!window.__pctx)window.__pctx=new (window.AudioContext||window.webkitAudioContext)();window.__pctx.resume()}catch(e){}
  if(DCPL.id===id){dcPlStop();return}dcPlStop();DCPL.id=id;DCPL.btn=btn;dcPlBtn(btn,'load');try{bgmStop&&bgmStop()}catch(e){}
  var go=function(e){if(DCPL.id!==id)return;dcPlPost({dawPlayer:{T:e.proj.T,bpm:e.bpm||e.proj.bpm||120}})};
  if(DCPL.cache[id]){go(DCPL.cache[id]);return}
  var tk=ACC?tokOK().catch(function(){return null}):Promise.resolve(null);
  tk.then(function(t){return sbf('/rest/v1/daily_entries?id=eq.'+encodeURIComponent(id)+'&select=nick,bpm,proj&limit=1',{},t)}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(a){var e=a&&a[0];if(!e||!e.proj||!e.proj.T)throw 0;DCPL.cache[id]=e;go(e)})
  .catch(function(){if(DCPL.id===id){DCPL.id=null;dcPlBtn(btn,'stop');DCPL.btn=null}var m=$('dcMs');if(m)m.textContent='作品を再生できなかったよ。もう一度ためしてね。'})}
window.addEventListener('message',function(e){var f=DCPL.f;if(!f||e.source!==f.contentWindow||!e.data)return;
  if(e.data.dawReady){DCPL.ready=true;if(DCPL.q){var q=DCPL.q;DCPL.q=null;f.contentWindow.postMessage(q,'*')}}
  if(e.data.plState&&DCPL.btn){var s=e.data.plState;if(s==='stop'||s==='err'){dcPlBtn(DCPL.btn,'stop');DCPL.id=null;DCPL.btn=null;if(s==='err'){var m=$('dcMs');if(m)m.textContent='この作品は再生できなかったよ。'}}else dcPlBtn(DCPL.btn,s)}});
"""
enc=json.dumps(DAWJS,ensure_ascii=False)[1:-1].replace('</','<\\/')
R=[ # DAW（文字列の中）
 ("function init(){if(ctx)return;ctx=new (window.AudioContext||window.webkitAudioContext)();var c=ctx.createDynamicsCompressor();master=ctx.createGain();master.gain.value=.9;master.connect(c);c.connect(ctx.destination)}\\nvar noise=null,metro=false;",
  "function init(){if(ctx)return;var pc=null;try{if(PLAYER&&parent.__pctx)pc=parent.__pctx}catch(e){}ctx=pc||new (window.AudioContext||window.webkitAudioContext)();var c=ctx.createDynamicsCompressor();master=ctx.createGain();master.gain.value=.9;master.connect(c);c.connect(ctx.destination)}\\n"+enc+"var noise=null,metro=false;"),
 ("if(d&&d.dawFree){if(d.dawProject)freeProj=d.dawProject;","if(d&&d.dawPlayer){plMsg(d.dawPlayer);return}if(d&&d.dawFree){if(d.dawProject)freeProj=d.dawProject;"),
 # 親
 ("function dcListen(id,btn){",PJS+"function dcListen(id,btn){"),
 ("<button type=\"button\">♪ きく</button>';","<button type=\"button\" aria-pressed=\"false\">▶ きく</button>';"),
 ("li.children[2].onclick=function(){dcListen(e.id,this)};","li.children[2].onclick=function(){dcPlay(e.id,this)};"),
 ("「♪きく」でDAWにひらけるよ（きくだけで、保存はされないよ）。","「▶ きく」で、その場で聴けるよ。"),
 ("function dcClose(){$('dc').classList.remove('on');","function dcClose(){try{dcPlStop()}catch(e){}$('dc').classList.remove('on');"),
]
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    for o,n in R:
        c=s.count(o)
        if c!=1:sys.exit('%s: count %d for %r'%(f,c,o[:60]))
        s=s.replace(o,n)
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
