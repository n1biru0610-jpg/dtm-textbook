# v0.6.0: 紹介は曲の場所で（Aメロ=ボーカル、Bメロ=ベース、サビ1回し目=全体、2回し目=ギター、後半=ドラム）
#         顔にアップ・横スライド／手の動きは音の波形（大きさ・アタック）で
import re
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.6.0'" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
s=re.sub(r"var CAMF=\{.*?\nfunction cam\(v\)\{.*?\n", lambda m: """var FACE={vo:[640,348],gt:[360,326],ba:[920,326],dr:[640,204]};
function cam(v){var z,tx,ty;if(v==='ready'){z=.6;tx=556;ty=310}else if(v==='big'){z=.92;tx=51.2;ty=-6}else{z=2.4;tx=640-FACE[v][0]*z;ty=300-(FACE[v][1]+30)*z}$('stage').style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')'}
""",s,count=1,flags=re.S)
s=re.sub(r"var q=\[\],busy=false,qT=\[\];\nfunction intro\(\)\{.*?\nvar order=\[\];function n2\(k\)\{return order.indexOf\(k\)\+1\}\n", lambda m: """var q=[],busy=false,qT=[],order=[];
var SHOTS=[[23.0,'vo'],[44.6,'ba'],[61.4,'big'],[78.1,'gt'],[83.7,'dr'],[89.3,'big']],shotN=-1,cardT=0;
function shotTick(el){var i=-1;SHOTS.forEach(function(x,j){if(el>=x[0])i=j});if(i===shotN)return;shotN=i;var v=i<0?'big':SHOTS[i][1];cam(v);
  if(v==='big'){app.classList.remove('zoom');$('intro').classList.remove('on');if(i===SHOTS.length-1)$('msg').textContent='音楽は、4つの要素でできている';return}
  app.classList.add('zoom');var f=INFO[v];$('inPart').textContent=f[0];$('inPart').style.color=f[1];$('inWho').textContent=f[2];$('inD').textContent=f[3];$('intro').classList.add('on');
  var c=$('h_'+v);c.classList.add('rev');c.innerHTML='<span class="dot"></span>'+f[0];clearTimeout(cardT);cardT=setTimeout(function(){$('intro').classList.remove('on')},6000)}
""",s,count=1,flags=re.S)
rep("var INTRO=[12.4,24.5],","var R={},INTRO=[12.4,22.3],")
rep("function resetLive(){","function resetLive(){shotN=-1;clearTimeout(cardT);")
rep("if(el>0&&rms(k)>TH[k])hot[k]=el;","R[k]=rms(k);if(el>0&&R[k]>TH[k])hot[k]=el;")
rep("if(tg&&!seen[k]){seen[k]=1;n++;order.push(k);if(introOn){q.push(k);intro()}}","if(tg&&!seen[k]){seen[k]=1;n++;order.push(k)}")
rep("if(!introOn&&el>=INTRO_AT){introOn=true;q=order.slice();intro()}","shotTick(el);")
s=re.sub(r"function pose\(el\)\{.*?\n\}\n(?=function poseReset)", lambda m: """var REF={vo:.045,gt:.04,ba:.065,dr:.11},E={},S={},Tr={},EV;
function evReset(){EV={gt:{d:1,t:0,ang:0},dr:{side:0,t:0,L:0,R:0}};E={};S={};Tr={}}evReset();
function pose(el){
  var b=Math.max(0,el)/BEAT,PI=Math.PI,A=function(k,m){return m+(1-m)*(I[k]||0)};
  KEYS.forEach(function(k){var x=Math.min(1.3,(R[k]||0)/REF[k]),e=E[k]||0,s0=S[k]||0;E[k]=e+(x-e)*(x>e?.6:.22);S[k]=s0+(x-s0)*.05;Tr[k]=Math.max(0,E[k]-S[k]*1.08)});
  var a=A('vo',.25);vr+=((inSabi?1:0)-vr)*0.04;
  $('bd_vo').setAttribute('transform','rotate('+(Math.sin(b*PI/2)*2.2*a).toFixed(2)+' 0 0)');
  rt('hd_vo',Math.sin(b*PI/2+.8)*3*a+E.vo*5);rt('aL_vo',vr*150+E.vo*14*(1-vr*.5)+Math.sin(b*PI)*3*a);rt('aR_vo',E.vo*3);
  var g=EV.gt;if(Tr.gt>.12&&el-g.t>.09){g.t=el;g.d=-g.d}g.ang+=(g.d*14*Math.min(1,E.gt)-g.ang)*.45;
  a=A('gt',.12);$('bd_gt').setAttribute('transform','translate(0 '+(-Math.abs(Math.sin(b*PI))*3*a).toFixed(2)+')');
  rt('hd_gt',Math.abs(Math.sin(b*PI))*6*a-2*a);rt('aL_gt',g.ang);rt('aR_gt',E.gt*3);
  a=A('ba',.12);$('bd_ba').setAttribute('transform','translate(0 '+(-Math.abs(Math.sin(b*PI/2))*3*a).toFixed(2)+')');
  rt('hd_ba',Math.sin(b*PI/2)*5*a);rt('aL_ba',E.ba*7+Tr.ba*14);rt('aR_ba',E.ba*2);
  var d=EV.dr;if(Tr.dr>.2&&el-d.t>.1){d.t=el;d.side=1-d.side;if(d.side)d.L=1;else d.R=1}d.L*=.84;d.R*=.84;
  a=A('dr',.08);$('bd_dr').setAttribute('transform','translate(0 '+(-Math.abs(Math.sin(b*PI))*2*a-(E.dr||0)*1.5).toFixed(2)+')');
  rt('hd_dr',Math.abs(Math.sin(b*PI))*7*a-3*a);rt('aL_dr',-26*d.L*A('dr',0));rt('aR_dr',-20*d.R*A('dr',0));
}
""",s,count=1,flags=re.S)
rep("function poseReset(){vr=0;","function poseReset(){vr=0;R={};evReset();")
rep("var VER='0.5.0',BUILD='2026.12.13 02:30'","var VER='0.6.0',BUILD='2026.12.13 03:00'")
assert 'function intro()' not in s and 'n2(' not in s
open(f,'w',encoding='utf8').write(s);print('ok')
