# v0.4.0: 演者が動く・手前に観客・紹介はサビのあと（71秒〜）・それまで引き
import re
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.4.0'" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
rep('#ver{position:absolute;right','''#crowd{position:absolute;inset:0;pointer-events:none;opacity:0;transition:transform 1.3s cubic-bezier(.2,.8,.2,1),opacity 1s}
#app.live #crowd{opacity:1}
#app.zoom #crowd{transform:translateY(330px)}
.chip.lit:not(.rev){background:#3B3247;color:#F4EFE6;border-style:solid;border-color:#8F86A0}
#ver{position:absolute;right''')
rep('<section id="sTitle"','<svg id="crowd" width="1280" height="800" viewBox="0 0 1280 800" aria-hidden="true"></svg>\n\n<section id="sTitle"')
# カメラ：引き
rep("else if(v==='big'){z=1.02;tx=-12.8;ty=22}","else if(v==='big'){z=.92;tx=51.2;ty=-6}")
# 紹介はサビのあと
rep("if(tg&&!seen[k]){seen[k]=1;n++;order.push(k);q.push(k);$('msg').textContent='';intro()}",
    "if(tg&&!seen[k]){seen[k]=1;n++;order.push(k);if(introOn){q.push(k);intro()}}")
rep("cam(k);$('inPart')","cam(k);app.classList.add('zoom');$('inPart')")
rep("$('intro').classList.remove('on');cam('big');","$('intro').classList.remove('on');cam('big');app.classList.remove('zoom');")
rep("if(Object.keys(seen).length===4&&!q.length&&!inSabi)$('msg')","if(Object.keys(seen).length===4&&!q.length)$('msg')")
rep("function resetLive(){qT.forEach(clearTimeout);qT=[];q=[];busy=false;order=[];",
    "var introOn=false,INTRO_AT=71;\nfunction resetLive(){qT.forEach(clearTimeout);qT=[];q=[];busy=false;order=[];introOn=false;app.classList.remove('zoom','live');poseReset();")
rep("resetLive();cam('big');show('sLive');","resetLive();cam('big');app.classList.add('live');show('sLive');")
# ループに：紹介開始・動き・観客
rep("  var sb=SABI.some(function(r){return el>=r[0]&&el<r[1]});",
"""  if(!introOn&&el>=INTRO_AT){introOn=true;q=order.slice();intro()}
  if(el>3&&$('msg').textContent==='開演')$('msg').textContent='';
  var sb=SABI.some(function(r){return el>=r[0]&&el<r[1]});""")
rep("  light();\n  $('prog')","  light();pose(el);crowdTick(el,sb,on);\n  $('prog')")
# 動きと観客の関数
rep("function liveEnd(){","""/* 演者の動き（人形みたいに関節で） */
var BEAT=60/86,vr=0;
function rt(id,a){var g=$(id);if(g)g.setAttribute('transform','rotate('+a.toFixed(2)+' '+g.dataset.px+' '+g.dataset.py+')')}
function pose(el){
  var b=Math.max(0,el)/BEAT,PI=Math.PI,A=function(k,m){return m+(1-m)*(I[k]||0)};
  var a=A('vo',.25);vr+=((inSabi?1:0)-vr)*0.04;
  $('bd_vo').setAttribute('transform','rotate('+(Math.sin(b*PI/2)*2.2*a).toFixed(2)+' 0 0)');
  rt('hd_vo',Math.sin(b*PI/2+.8)*5*a);rt('aL_vo',vr*150+Math.sin(b*PI)*6*a);rt('aR_vo',Math.sin(b*PI/2)*2*a);
  a=A('gt',.12);$('bd_gt').setAttribute('transform','translate(0 '+(-Math.abs(Math.sin(b*PI))*3*a).toFixed(2)+')');
  rt('hd_gt',Math.abs(Math.sin(b*PI))*6*a-2*a);rt('aL_gt',Math.sin(b*PI*2)*12*a);rt('aR_gt',Math.sin(b*PI/2)*3*a);
  a=A('ba',.12);$('bd_ba').setAttribute('transform','translate(0 '+(-Math.abs(Math.sin(b*PI/2))*3*a).toFixed(2)+')');
  rt('hd_ba',Math.sin(b*PI/2)*5*a);rt('aL_ba',Math.sin(b*PI*2)*6*a);rt('aR_ba',Math.sin(b*PI/2)*2*a);
  a=A('dr',.08);$('bd_dr').setAttribute('transform','translate(0 '+(-Math.abs(Math.sin(b*PI))*2*a).toFixed(2)+')');
  rt('hd_dr',Math.abs(Math.sin(b*PI))*7*a-3*a);rt('aL_dr',-16*a*(.5+.5*Math.cos(PI*b)));rt('aR_dr',-10*a*(.5+.5*Math.cos(4*PI*b)));
}
function poseReset(){vr=0;['vo','gt','ba','dr'].forEach(function(k){var e=$('bd_'+k);if(e)e.removeAttribute('transform');['hd_','aL_','aR_'].forEach(function(p){var g=$(p+k);if(g)g.removeAttribute('transform')})})}
/* 観客 */
var CR=[];
(function(){
  var h='',rows=[[712,.82,9,40],[784,1.12,7,0]],id=0;
  rows.forEach(function(r){for(var i=0;i<r[2];i++,id++){
    var x=(i+.5)*(1280/r[2])+((i*37)%23-11)+r[3],s=r[1]*(.92+((i*13)%7)/30),hv=id%4,ph=(id*1.7)%6.28;
    var arm=function(c,ph2){return '<g class="'+c+'"><polygon points="-6,0 6,0 5,-92 -5,-92" fill="#0B0A10" stroke="#2E2740" stroke-width="1.5"/><ellipse cx="0" cy="-99" rx="9" ry="11" fill="#0B0A10" stroke="#2E2740" stroke-width="1.5"/>'+(ph2?'<rect x="-6" y="-122" width="12" height="18" rx="2" fill="#CFE8FF" opacity=".9"/>':'')+'</g>'};
    var hair=['<ellipse cx="0" cy="-58" rx="22" ry="14"/>','<circle cx="0" cy="-72" r="11"/>','<path d="M-23 -44 Q-24 -72 0 -70 Q26 -70 24 -40 L24 -10 L16 -30 L-16 -30 L-24 -10 Z"/>','<path d="M-24 -50 L24 -50 L30 -46 L-24 -46 Z M-20 -50 Q0 -76 20 -50 Z"/>'][hv];
    h+='<g transform="translate('+x.toFixed(0)+' '+r[0]+') scale('+s.toFixed(2)+')">'+arm('aA',false)+arm('aB',id%5===2)+
      '<g fill="#0B0A10" stroke="#2E2740" stroke-width="1.5"><path d="M-54 60 Q-54 -6 0 -10 Q54 -6 54 60 Z"/><ellipse cx="0" cy="-40" rx="21" ry="25"/>'+hair+'</g></g>';
    CR.push({ph:ph,rA:0,rB:0,tA:0,tB:0,nx:0});
  }});
  $('crowd').innerHTML=h;
  var gs=$('crowd').children;CR.forEach(function(c,i){c.a=gs[i].querySelector('.aA');c.b=gs[i].querySelector('.aB')});
})();
function crowdTick(el,sb,on){
  var b=Math.max(0,el)/BEAT,P=sb?.7:(on>=3?.28:.1);
  CR.forEach(function(c){
    if(el>=c.nx){c.nx=el+1.5+Math.random()*3;c.tB=Math.random()<P?1:0;c.tA=Math.random()<P*.5?1:0}
    c.rA+=(c.tA-c.rA)*.06;c.rB+=(c.tB-c.rB)*.06;
    var sw=Math.sin(b*Math.PI+c.ph)*12;
    c.a.setAttribute('transform','translate(-26 '+(-14+(1-c.rA)*130).toFixed(1)+') rotate('+(-14+sw*c.rA).toFixed(1)+')');
    c.b.setAttribute('transform','translate(26 '+(-14+(1-c.rB)*130).toFixed(1)+') rotate('+(14+sw*c.rB).toFixed(1)+')');
  });
}
crowdTick(-1,false,0);
function liveEnd(){""")
rep("var VER='0.3.0',BUILD='2026.12.13 01:10'","var VER='0.4.0',BUILD='2026.12.13 02:00'")
open(f,'w',encoding='utf8').write(s);print('ok')
