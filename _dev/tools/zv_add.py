# ずんだもんの声（VOICEVOX）：レッスンの画面が変わったら声を流す。voice/<レッスンID>_<画面番号>.mp3
# 音楽を再生したら声は止める。声のON/OFF・もう一度聞く・クレジット表記（VOICEVOX:ずんだもん）
# 使い方: python3 _dev/tools/zv_add.py [ファイル...]（省略時は preview/index.html）
import sys
FILES=sys.argv[1:] or ['preview/index.html']
MARK='/*zunda-voice*/'
JS=MARK+r"""(function(){
var ZV={map:{'1-1':2,'1-2':4},a:null,on:true,last:null};window.ZV=ZV;
try{ZV.on=localStorage.getItem('dtm-zv')!=='0'}catch(e){}
function fr(){return document.getElementById('f')}
function stop(){clearTimeout(ZV.wt);if(ZV.a){try{ZV.a.pause()}catch(e){}ZV.a=null}}ZV.stop=stop;
function play(id,i,w){stop();ZV.last=[id,i];if(!ZV.on||!ZV.map[id]||i<0||i>=ZV.map[id])return;var it=document.getElementById('intro');if(it&&it.classList.contains('on')&&(w||0)<30){clearTimeout(ZV.wt);ZV.wt=setTimeout(function(){if(ZV.last&&ZV.last[0]===id&&ZV.last[1]===i)play(id,i,(w||0)+1)},200);return}var a=new Audio('voice/'+id+'_'+i+'.mp3');ZV.a=a;a.play().catch(function(){})}
var BS='font:inherit;font-size:13px;font-weight:800;border-radius:999px;padding:5px 12px;cursor:pointer;border:2px solid #cfdcd5;background:#fff;color:#16304a';
function ui(){var f=fr(),d=f&&f.contentDocument;if(!d||!L[cur]||!ZV.map[L[cur].id])return;var say=d.querySelector('.say');if(!say||d.getElementById('zv'))return;
  var w=d.createElement('div');w.id='zv';w.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:12px;color:#5b7186';
  w.innerHTML='<button type="button" id="zvRe" style="'+BS+'">🔊 もう一度聞く</button><button type="button" id="zvTg" style="'+BS+'"></button><span style="margin-left:auto">VOICEVOX:ずんだもん</span>';
  say.appendChild(w);var tg=d.getElementById('zvTg');
  function lab(){tg.textContent=ZV.on?'声：ON':'声：OFF';tg.setAttribute('aria-pressed',ZV.on);d.getElementById('zvRe').style.display=ZV.on?'':'none'}lab();
  d.getElementById('zvRe').onclick=function(){if(ZV.last)play(ZV.last[0],ZV.last[1])};
  tg.onclick=function(){ZV.on=!ZV.on;try{localStorage.setItem('dtm-zv',ZV.on?'1':'0')}catch(e){}lab();if(!ZV.on)stop()};
  d.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('#play,.solo,.tg,.big'))stop()},true);
}
fr().addEventListener('load',function(){setTimeout(ui,30)});
try{var _sl=showLesson;showLesson=function(){stop();return _sl.apply(this,arguments)}}catch(e){}
window.addEventListener('message',function(e){var f=fr();if(!f||e.source!==f.contentWindow||!e.data||!e.data.lessonStep)return;ui();if(L[cur])play(L[cur].id,e.data.lessonStep[0])});
try{var _oh=openHome;openHome=function(){stop();return _oh.apply(this,arguments)}}catch(e){}
})();
"""
A="initAcc();\nvar h=(location.hash"
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    assert s.count(A)==1
    s=s.replace(A,JS+A);open(f,'w',encoding='utf8').write(s);print(f,'ok')
