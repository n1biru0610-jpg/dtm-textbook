# v0.9.0: スマホは端の人だけ・低めに持つ／ボーカルを短く、ベースはベースが入るところ（34.9秒）から
import re
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.9.0'" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
s=re.sub(r"var SHOTS=\[\[.*?\]\],",
  "var SHOTS=[[23.0,'vo'],[32.1,'big'],[34.9,'ba'],[53.0,'big'],[55.8,'gt'],[61.4,'big'],[78.1,'dr'],[89.3,'big']],",s,count=1)
rep("arm('aB',id%5===2,false)","arm('aB',(x<420||x>860)&&id%2===0,false)")
rep("CR.push({ph:ph,rA:0,rB:0,tA:0,tB:0,nx:0});","CR.push({ph:ph,rA:0,rB:0,tA:0,tB:0,nx:0,low:(x<420||x>860)&&id%2===0});")
rep("c.b.setAttribute('transform','translate(26 '+(30+(1-c.rB)*260).toFixed(1)+')","c.b.setAttribute('transform','translate(26 '+(30+(1-c.rB*(c.low?.45:1))*260).toFixed(1)+')")
s=s.replace("var VER='0.8.0',BUILD='2026.12.13 04:00'","var VER='0.9.0',BUILD='2026.12.13 04:20'")
assert "VER='0.9.0'" in s
open(f,'w',encoding='utf8').write(s);print('ok')
