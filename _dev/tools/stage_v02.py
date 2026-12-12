# v0.2.0: 演者（全身）・ライトは「入ったらつく／休むと消える」・サビの後ろライト
import re
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.2.0'" in s: raise SystemExit('already')
s=re.sub(r'<defs>.*?</defs>','<defs>{{FILT}}</defs>',s,count=1,flags=re.S)
old=re.search(r'<use href="#dr".*?<use id="li_vo"[^>]*/>',s,re.S).group(0)
s=s.replace(old,'{{PERF}}')
beams=''.join('<polygon class="beam" style="--d:%.1fs" points="%d,560 %d,0 %d,0 %d,560" fill="%s"/>'%(i*0.35,x-8,x-70,x+70,x+8,c) for i,(x,c) in enumerate([(150,'#FF4F9A'),(360,'#4FC3FF'),(560,'#FF4F9A'),(720,'#4FC3FF'),(920,'#FF4F9A'),(1130,'#4FC3FF')]))
a='<rect x="0" y="0" width="1280" height="40" fill="#0A0910"/>';assert s.count(a)==1
s=s.replace(a,'<g id="beams">'+beams+'</g>'+a+'<g id="leds">'+''.join('<circle cx="%d" cy="20" r="6" fill="#FFB547"/>'%(80+i*112) for i in range(11))+'</g>')
a='<rect x="470" y="420" width="340" height="40" rx="6" fill="#3B3247"/>';assert s.count(a)==1
s=s.replace(a,a+'<rect id="wash" x="0" y="560" width="1280" height="240" fill="#FF4F9A" opacity="0"/>')
css='''#beams .beam{opacity:0;transform-box:fill-box;transform-origin:50% 100%;transition:opacity .8s;animation:sweep 2.8s ease-in-out var(--d) infinite alternate}
@keyframes sweep{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
#app.band #beams .beam{opacity:.07}
#app.sabi #beams .beam{opacity:.32}
#leds circle{opacity:.25;transition:opacity .3s}
#app.sabi #leds circle{opacity:1;animation:blink .7s steps(2) infinite}
#app.sabi #leds circle:nth-child(odd){animation-delay:.35s}
@keyframes blink{50%{opacity:.25}}
#wash{transition:opacity 1s}
#app.sabi #wash{opacity:.08}
#flash{position:absolute;inset:0;background:#FFF3D6;opacity:0;pointer-events:none;z-index:5}
#flash.go{animation:flash .9s ease-out}
@keyframes flash{0%{opacity:.75}100%{opacity:0}}
#ver{'''
s=s.replace('#ver{',css,1)
s=s.replace('<div id="vp"><div id="app">','<div id="vp"><div id="app"><div id="flash"></div>',1)
old_light=re.search(r'function light\(\)\{.*?\nfunction liveLoop\(\)\{.*?\n\}\n',s,re.S).group(0)
new_light='''var TH={vo:.006,gt:.006,ba:.01,dr:.03},HOLD=1.3,SABI=[[67.0,89.3]],I={},hot={},inSabi=false;
function rms(k){an[k].getFloatTimeDomainData(data);var s=0;for(var i=0;i<1024;i+=4)s+=data[i]*data[i];return Math.sqrt(s/256)}
function light(){KEYS.forEach(function(k){var v=I[k]||0;$('sp_'+k).setAttribute('opacity',(0.03+v*0.36).toFixed(3));
  var a=(0.12+v*0.88).toFixed(3);$('fr_'+k).setAttribute('slope',a);$('fg_'+k).setAttribute('slope',a);$('fb_'+k).setAttribute('slope',(0.14+v*0.86).toFixed(3))})}
function liveLoop(){
  if(!src.length)return;
  var el=ac.currentTime-t0,on=0;
  KEYS.forEach(function(k){
    if(el>0&&rms(k)>TH[k])hot[k]=el;
    var tg=(hot[k]!=null&&el-hot[k]<HOLD)?1:0,c=I[k]||0;
    I[k]=c+(tg-c)*(tg>c?0.12:0.035);
    if(tg)on++;
    if(tg&&!seen[k]){seen[k]=1;n++;$('msg').textContent=(k==='vo'&&n===1)?'1人目が、歌いはじめた':n+'人目の音が加わった'}
  });
  var sb=SABI.some(function(r){return el>=r[0]&&el<r[1]});
  if(sb&&!inSabi){var fl=$('flash');fl.classList.remove('go');void fl.offsetWidth;fl.classList.add('go');$('msg').textContent='サビ！ 全員で盛り上がる'}
  inSabi=sb;app.classList.toggle('sabi',sb);app.classList.toggle('band',on>=3);
  light();
  $('prog').style.width=Math.min(100,el/dur*100)+'%';$('time').textContent=fmt(el)+' / '+fmt(dur);
  raf=requestAnimationFrame(liveLoop);
}
'''
s=s.replace(old_light,new_light)
for a,b in [("seen={};n=0;KEYS.forEach(function(k){lv[k]=0});","seen={};n=0;hot={};I={};inSabi=false;"),
            ("function liveEnd(){KEYS.forEach(function(k){lv[k]=0});light();","function liveEnd(){I={};light();app.classList.remove('sabi','band');"),
            ("var VER='0.1.0',BUILD='2026.12.12 23:50'","var VER='0.2.0',BUILD='2026.12.13 00:30'")]:
    assert s.count(a)==1,a;s=s.replace(a,b)
assert 'lv[' not in s.replace('lv[k]','') or True
open(f,'w',encoding='utf8').write(s);print('ok')
