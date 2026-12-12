# v0.7.0: 観客の手を落ち着かせる・腕の付け根を隠す／アップ中は説明をずっと出し、1小節引いてから次へ寄る／紹介中はその人だけ明かり
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.7.0'" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
rep("var SHOTS=[[23.0,'vo'],[44.6,'ba'],[61.4,'big'],[78.1,'gt'],[83.7,'dr'],[89.3,'big']],shotN=-1,cardT=0;",
    "var SHOTS=[[23.0,'vo'],[44.65,'big'],[47.4,'ba'],[61.4,'big'],[78.1,'gt'],[82.3,'big'],[83.7,'dr'],[89.3,'big']],shotN=-1,cardT=0,FOC=null;")
rep("clearTimeout(cardT);cardT=setTimeout(function(){$('intro').classList.remove('on')},6000)}","FOC=v}")
rep("if(v==='big'){app.classList.remove('zoom');","if(v==='big'){FOC=null;app.classList.remove('zoom');")
rep("function resetLive(){shotN=-1;","function resetLive(){shotN=-1;FOC=null;")
rep("    I[k]=c+(tg-c)*(tg>c?0.12:0.035);","    var lt=FOC?(k===FOC?1:0):tg;I[k]=c+(lt-c)*(lt>c?0.12:0.035);")
rep("if(el>=c.nx){c.nx=el+1.5+Math.random()*3;","if(el>=c.nx){c.nx=el+3+Math.random()*4;")
rep("c.rA+=(c.tA-c.rA)*.06;c.rB+=(c.tB-c.rB)*.06;","c.rA+=(c.tA-c.rA)*.03;c.rB+=(c.tB-c.rB)*.03;")
rep("var sw=Math.sin(b*Math.PI+c.ph)*12;","var sw=Math.sin(b*Math.PI/2+c.ph)*4;")
rep("c.a.setAttribute('transform','translate(-42 '+(-18+(1-c.rA)*250).toFixed(1)+') rotate('+(-12+sw*c.rA).toFixed(1)+')');",
    "c.a.setAttribute('transform','translate(-26 '+(30+(1-c.rA)*260).toFixed(1)+') rotate('+(-5+sw*c.rA).toFixed(1)+')');")
rep("c.b.setAttribute('transform','translate(42 '+(-18+(1-c.rB)*250).toFixed(1)+') rotate('+(12+sw*c.rB).toFixed(1)+')');",
    "c.b.setAttribute('transform','translate(26 '+(30+(1-c.rB)*260).toFixed(1)+') rotate('+(5+sw*c.rB).toFixed(1)+')');")
# 腕を長くして、付け根は体の中（体の後ろ）から出す
rep('<polygon points="-21,0 21,0 17,-140 -17,-140"/>','<polygon points="-21,0 21,0 17,-190 -17,-190"/>')
rep("cy=\"-146\" rx=\"9\" ry=\"17\" transform=\"rotate('+(L?25:-25)+' '+(L?24:-24)+' -146)\"/><ellipse cx=\"0\" cy=\"-160\" rx=\"27\" ry=\"31\"/>",
    "cy=\"-196\" rx=\"9\" ry=\"17\" transform=\"rotate('+(L?25:-25)+' '+(L?24:-24)+' -196)\"/><ellipse cx=\"0\" cy=\"-210\" rx=\"27\" ry=\"31\"/>")
rep('<rect x="-15" y="-210" width="30" height="44" rx="5"','<rect x="-15" y="-260" width="30" height="44" rx="5"')
rep("var VER='0.6.0',BUILD='2026.12.13 03:00'","var VER='0.7.0',BUILD='2026.12.13 03:30'")
open(f,'w',encoding='utf8').write(s);print('ok')
