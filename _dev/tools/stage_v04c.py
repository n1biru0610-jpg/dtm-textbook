# v0.4.0 追加：サビ前のビルドアップ後半でゆっくり暗転 → サビでパッとつく
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if 'id="dark"' in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
rep('#ver{position:absolute;right','#dark{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}\n#ver{position:absolute;right')
rep('<svg id="crowd"','<div id="dark"></div>\n<svg id="crowd"')
rep('<div id="dark"></div>\n<svg id="crowd" width="1280" height="800" viewBox="0 0 1280 800" aria-hidden="true"></svg>','<svg id="crowd" width="1280" height="800" viewBox="0 0 1280 800" aria-hidden="true"></svg>\n<div id="dark"></div>')
rep("var introOn=false,INTRO_AT=71,","var DARK=[61.4,67.0],introOn=false,INTRO_AT=71,")
rep("light();pose(el);crowdTick(el,sb,on);outroTick(el);","light();pose(el);crowdTick(el,sb,on);outroTick(el);\n  $('dark').style.opacity=(el>=DARK[0]&&el<DARK[1])?(Math.pow((el-DARK[0])/(DARK[1]-DARK[0]),1.4)*0.9).toFixed(3):'0';")
rep("$('outro').classList.remove('on');$('outro').textContent='';","$('outro').classList.remove('on');$('outro').textContent='';$('dark').style.opacity='0';")
open(f,'w',encoding='utf8').write(s);print('ok')
