# v0.5.0: イントロで後ろの光・観客の手を太く大きく、ぎっしり並べる
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if "VER='0.5.0'" in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:70]; s=s.replace(a,b)
rep("#app.band #beams .beam{opacity:.07}","#app.band #beams .beam{opacity:.07}\n#app.intro #beams .beam{opacity:.22}")
rep("#hud{position:absolute;left:0;right:0;bottom:100px;display:flex;justify-content:center;align-items:center;gap:10px}",
    "#hud{position:absolute;left:50%;transform:translateX(-50%);bottom:96px;display:flex;justify-content:center;align-items:center;gap:10px;padding:8px 14px;border-radius:999px;background:rgba(14,12,20,.82)}")
rep("var h='',rows=[[712,.82,9,40],[784,1.12,7,0]],id=0;","var h='',rows=[[690,1.0,11,0],[760,1.35,9,64],[835,1.75,7,0]],id=0;")
rep("""var arm=function(c,ph2){return '<g class="'+c+'"><polygon points="-6,0 6,0 5,-92 -5,-92" fill="#0B0A10" stroke="#2E2740" stroke-width="1.5"/><ellipse cx="0" cy="-99" rx="9" ry="11" fill="#0B0A10" stroke="#2E2740" stroke-width="1.5"/>'+(ph2?'<rect x="-6" y="-122" width="12" height="18" rx="2" fill="#CFE8FF" opacity=".9"/>':'')+'</g>'};""",
"""var arm=function(c,ph2,L){return '<g class="'+c+'"><g fill="#0B0A10" stroke="#2E2740" stroke-width="2"><polygon points="-21,0 21,0 17,-140 -17,-140"/><ellipse cx="'+(L?24:-24)+'" cy="-146" rx="9" ry="17" transform="rotate('+(L?25:-25)+' '+(L?24:-24)+' -146)"/><ellipse cx="0" cy="-160" rx="27" ry="31"/></g>'+(ph2?'<rect x="-15" y="-210" width="30" height="44" rx="5" fill="#CFE8FF" opacity=".92"/>':'')+'</g>'};""")
rep("arm('aA',false)+arm('aB',id%5===2)","arm('aA',false,true)+arm('aB',id%5===2,false)")
rep("""'<g fill="#0B0A10" stroke="#2E2740" stroke-width="1.5"><path d="M-54 60 Q-54 -6 0 -10 Q54 -6 54 60 Z"/><ellipse cx="0" cy="-40" rx="21" ry="25"/>'+hair+'</g></g>';""",
"""'<g fill="#0B0A10" stroke="#2E2740" stroke-width="2"><path d="M-76 120 Q-76 -4 0 -12 Q76 -4 76 120 Z"/><ellipse cx="0" cy="-48" rx="29" ry="34"/><g transform="translate(0 -6) scale(1.35)">'+hair+'</g></g></g>';""")
rep("c.a.setAttribute('transform','translate(-26 '+(-14+(1-c.rA)*130).toFixed(1)+') rotate('+(-14+sw*c.rA).toFixed(1)+')');",
    "c.a.setAttribute('transform','translate(-42 '+(-18+(1-c.rA)*250).toFixed(1)+') rotate('+(-12+sw*c.rA).toFixed(1)+')');")
rep("c.b.setAttribute('transform','translate(26 '+(-14+(1-c.rB)*130).toFixed(1)+') rotate('+(14+sw*c.rB).toFixed(1)+')');",
    "c.b.setAttribute('transform','translate(42 '+(-18+(1-c.rB)*250).toFixed(1)+') rotate('+(12+sw*c.rB).toFixed(1)+')');")
rep("var b=Math.max(0,el)/BEAT,P=sb?.7:(on>=3?.28:.1);","var b=Math.max(0,el)/BEAT,P=sb?.7:(inIntro?.45:(on>=3?.25:.08));")
rep("var DARK=[61.4,67.0],","var INTRO=[12.4,24.5],inIntro=false,DARK=[61.4,67.0],")
rep("light();pose(el);crowdTick(el,sb,on);","inIntro=el>=INTRO[0]&&el<INTRO[1];app.classList.toggle('intro',inIntro);light();pose(el);crowdTick(el,sb,on);")
rep("app.classList.remove('zoom','live');","app.classList.remove('zoom','live','intro');")
rep("var VER='0.4.0',BUILD='2026.12.13 02:00'","var VER='0.5.0',BUILD='2026.12.13 02:30'")
open(f,'w',encoding='utf8').write(s);print('ok')
