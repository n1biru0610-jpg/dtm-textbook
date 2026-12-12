# v0.7.0 追加：フラッシュを弱く／ギターはアウトロまで、アウトロでドラム／アウトロのセリフを後ろへ
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "[92.1,'dr']" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
rep("@keyframes flash{0%{opacity:.75}100%{opacity:0}}","@keyframes flash{0%{opacity:.28}100%{opacity:0}}")
rep("[78.1,'gt'],[82.3,'big'],[83.7,'dr'],[89.3,'big']]","[78.1,'gt'],[89.3,'big'],[92.1,'dr'],[100.5,'big']]")
rep("if(i===SHOTS.length-1)$('msg').textContent='音楽は、4つの要素でできている';","")
a=s.index("var OUT=[");b=s.index("];",a)+2
s=s[:a]+"var OUT=[[100.8,'音楽は、この4つの要素でできている。'],[104,'このアプリでは、この4つを自分でつくっていく。'],[107.5,'リズム、メロディ、コード、ベース。'],[110.5,'そして、1曲にしあげる。'],[113.5,'きみの「やってみたい」を、「やってみた」に。']];"+s[b:]
open(f,'w',encoding='utf8').write(s);print('ok')
