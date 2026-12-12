# v0.4.0 追加：アウトロで「このアプリで学べること」をセリフで出す
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if 'id="outro"' in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
rep('#ver{position:absolute;right','''#outro{position:absolute;left:0;right:0;top:250px;text-align:center;font-size:40px;letter-spacing:.06em;text-shadow:0 2px 18px #000,0 0 4px #000;opacity:0;transform:translateY(10px);transition:opacity 1s,transform 1s;pointer-events:none}
#outro.on{opacity:1;transform:none}
#ver{position:absolute;right''')
rep('<div id="hud"','<div id="outro" class="dela" aria-live="polite"></div>\n<div id="hud"')
rep("var introOn=false,INTRO_AT=71;","""var introOn=false,INTRO_AT=71,outN=-1;
var OUT=[[92,'このアプリでは、この4つを自分でつくっていく。'],[96.5,'リズムをつくる。'],[100,'メロディをつくる。'],[103.5,'コードとベースをつくる。'],[107,'そして、1曲にしあげる。'],[111.5,'きみの「やってみたい」を、「やってみた」に。']];
function outroTick(el){var i=-1;OUT.forEach(function(o,j){if(el>=o[0])i=j});if(i===outN)return;outN=i;var o=$('outro');o.classList.remove('on');
  if(i<0){o.textContent='';return}if(i===0)$('msg').textContent='';setTimeout(function(){if(outN===i){o.textContent=OUT[i][1];o.classList.add('on')}},i===0?0:500)}""")
rep("introOn=false;app.classList.remove('zoom','live');","introOn=false;outN=-1;$('outro').classList.remove('on');$('outro').textContent='';app.classList.remove('zoom','live');")
rep("light();pose(el);crowdTick(el,sb,on);","light();pose(el);crowdTick(el,sb,on);outroTick(el);")
open(f,'w',encoding='utf8').write(s);print('ok')
