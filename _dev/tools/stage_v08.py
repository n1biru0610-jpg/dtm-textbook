# v0.8.0: 紹介＝Aメロ:ボーカル→Bメロ:ベース→ギターが入るところ:ギター→サビ2回し目:ドラム→ラスサビ:解説
#         観客は少なく大きく、手はこぶしに
import re
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.8.0'" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
s=re.sub(r"var SHOTS=\[\[.*?\]\],",
  "var SHOTS=[[23.0,'vo'],[44.65,'big'],[47.4,'ba'],[53.0,'big'],[55.8,'gt'],[61.4,'big'],[78.1,'dr'],[89.3,'big']],",s,count=1)
s=re.sub(r"var OUT=\[\[.*?\]\];",
  "var OUT=[[90.8,'音楽は、この4つの要素でできている。'],[95,'このアプリでは、この4つを自分でつくっていく。'],[99.5,'リズム、メロディ、コード、ベース。'],[104,'そして、1曲にしあげる。'],[109,'きみの「やってみたい」を、「やってみた」に。']];",s,count=1)
rep("var h='',rows=[[690,1.0,11,0],[760,1.35,9,64],[835,1.75,7,0]],id=0;","var h='',rows=[[772,1.6,6,0],[868,2.3,4,0]],id=0;")
s=re.sub(r"    var arm=function\(c,ph2,L\)\{.*?\};\n", lambda m: """    var arm=function(c,ph2,L){return '<g class="'+c+'"><g fill="#0B0A10" stroke="#2E2740" stroke-width="2"><polygon points="-18,0 18,0 15,-168 -15,-168"/><rect x="-23" y="-212" width="46" height="48" rx="15"/><rect x="'+(L?8:-24)+'" y="-196" width="16" height="22" rx="7"/></g><path d="M-14 -198 L14 -198" stroke="#2E2740" stroke-width="2"/>'+(ph2?'<rect x="-15" y="-262" width="30" height="46" rx="5" fill="#CFE8FF" opacity=".9"/>':'')+'</g>'};
""",s,count=1,flags=re.S)
rep("var b=Math.max(0,el)/BEAT,P=sb?.7:(inIntro?.45:(on>=3?.25:.08));","var b=Math.max(0,el)/BEAT,P=sb?.5:(inIntro?.35:(on>=3?.18:.05));")
s=s.replace("var VER='0.7.0',BUILD='2026.12.13 03:30'","var VER='0.8.0',BUILD='2026.12.13 04:00'")
assert "VER='0.8.0'" in s
open(f,'w',encoding='utf8').write(s);print('ok')
