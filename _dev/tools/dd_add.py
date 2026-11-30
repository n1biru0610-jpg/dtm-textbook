# インストゥルメントをドラッグ＆ドロップ（Fender Studio のように）：楽器ブラウザから
#  - トラック（左の一覧・右のレーン）にドロップ → そのトラックの音を差しかえ（楽器→楽器トラック、ドラム→ドラムトラック）
#  - 空いているところにドロップ → 新しいトラック
# tac2_add.py のあとに使う。使い方: python3 _dev/tools/dd_add.py [ファイル...]（省略時は preview/index.html）
import sys,json
FILES=sys.argv[1:] or ['preview/index.html']
MARK='function brDrag('
JS=r"""function brDrag(el,id){el.classList.add('dragok');el.addEventListener('pointerdown',function(e){if(e.button!==0||e.target.closest('button'))return;
  var x0=e.clientX,y0=e.clientY,on=false,gh=null,hit=null;
  var mv=function(ev){if(!on){if(Math.abs(ev.clientX-x0)+Math.abs(ev.clientY-y0)<8)return;on=true;gh=document.createElement('div');gh.className='brGhost';gh.textContent=el.querySelector('b').textContent;document.body.appendChild(gh);document.body.classList.add('brDrag')}
    ev.preventDefault();gh.style.left=(ev.clientX+14)+'px';gh.style.top=(ev.clientY+10)+'px';hit=brHit(ev.clientX,ev.clientY,id);brMark(hit)};
  var up=function(){document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);if(!on)return;
    if(gh)gh.remove();document.body.classList.remove('brDrag');brMark(null);if(hit)brDrop(hit,id)};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)})}
function brHit(x,y,id){var e=document.elementFromPoint(x,y);if(!e||e.closest('.brGhost'))return null;var dr=id.indexOf('tkit')===0,row=e.closest('#tlist .tr'),lane=e.closest('#lanes .lane'),i=-1;
  if(row)i=[].indexOf.call($('tlist').querySelectorAll('.tr'),row);else if(lane)i=+lane.dataset.i;
  if(i>=0&&T[i]){var t=T[i],okk=t.kind==='drum'?dr:(t.kind==='inst'&&!dr);return {i:i,bad:!okk,els:[$('tlist').querySelectorAll('.tr')[i],$('lanes').querySelector('.lane[data-i=\"'+i+'\"]')]}}
  if(e.closest('#tlist,#lanes,#emptyMsg'))return {add:1,els:[$('lanes')]};return null}
function brMark(h){[].forEach.call(document.querySelectorAll('.brHot,.brBad'),function(x){x.classList.remove('brHot','brBad')});if(h)h.els.forEach(function(x){if(x)x.classList.add(h.bad?'brBad':'brHot')})}
function brDrop(h,id){var d=TACIL.concat(ZKI).filter(function(x){return x[0]===id})[0];if(!d)return;
  if(h.add){addInst(id);return}
  if(h.bad){toast(id.indexOf('tkit')===0?'ドラムのキットは、ドラムのトラックにドロップしてね':'楽器は、楽器のトラックにドロップしてね');sfx('low');return}
  var t=T[h.i];if(id.indexOf('tkit')===0){t.kit=0;t.tk=+id.slice(4);tacKit(t.tk).catch(tacFail)}else{t.inst=id;if(d[5]!=null)t.oct=d[5];if(TACIN[id])tacLoad(id.slice(4)).catch(tacFail)}
  sel=h.i;afterEdit();toast('「'+t.name+'」の音を「'+d[1]+'」にしたよ');sfx('ok');try{fire('trackAdded')}catch(e){}}
"""
CSS=".bi.dragok{cursor:grab;user-select:none;-webkit-user-select:none}body.brDrag,body.brDrag *{cursor:grabbing!important;user-select:none}.brGhost{position:fixed;z-index:400;pointer-events:none;background:#3fe0c5;color:#062b25;font-weight:800;font-size:14px;padding:6px 12px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.35);white-space:nowrap}.brHot{outline:3px dashed #3fe0c5!important;outline-offset:-3px}.brBad{outline:3px dashed #ff6b6b!important;outline-offset:-3px}#lanes.brHot{background-color:rgba(63,224,197,.08)}"
enc=json.dumps(JS,ensure_ascii=False)[1:-1].replace('</','<\\/')
R=[("function tacBrw(l){",enc+"function tacBrw(l){"),
   ("it=function(d){l.appendChild(bi(d[3]+' '+d[1],d[2],[['▶','きいてみる',function(){prevInst(d[0])}],['＋ 追加','トラックを作る',function(){addInst(d[0])},1]]))};",
    "it=function(d){var x=bi(d[3]+' '+d[1],d[2],[['▶','きいてみる',function(){prevInst(d[0])}],['＋ 追加','トラックを作る',function(){addInst(d[0])},1]]);brDrag(x,d[0]);l.appendChild(x)};"),
   ("['インストゥルメント','楽器の音を選ぶ'","['インストゥルメント','▶で試聴・ドラッグでトラックへ'")]
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    for o,n in R:
        c=s.count(o)
        if c!=1:sys.exit('%s: count %d for %r'%(f,c,o[:60]))
        s=s.replace(o,n)
    k=s.find('var DAW_HTML=');m=s.find('<style>',k);s=s[:m]+'<style>'+CSS+s[m+7:]
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
