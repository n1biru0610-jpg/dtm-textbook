# デイリーのお題に、TAC BASE の楽器を使うお題を足す（2026-11-30 から 35 題で回す。それより前の日はこれまでの 28 題のまま）
# - 楽器の条件は、楽器の種類（k）か、楽器そのもの（ks のどれか）で判定。お題カードに「＋ ○○を追加」ボタン。
# - これまでのお題の文も、新しい楽器に合わせて直す。
# 使い方: python3 _dev/tools/dc2_add.py [ファイル...]（省略時は preview/index.html）
import sys,json
FILES=sys.argv[1:] or ['preview/index.html']
MARK="{id:'jazz',"
SC_MAJ="dcC('scale',{set:[0,2,4,5,7,9,11],label:'白い鍵盤（ドレミファソラシ）の音だけ'})"
SC_PEN="dcC('scale',{set:[0,2,4,7,9],label:'ド・レ・ミ・ソ・ラだけ'})"
NEW=[
"{id:'jazz',title:'ジャズな よる',desc:'おとなっぽい夜のジャズ。テナーサックスがメロディ。低い音はコントラバス（ピチカート）でポンポンはじこう。',c:[dcC('bpm',{a:80,b:110,label:'テンポ 80〜110'}),dcC('inst',{k:'',ks:['tac:TenorSax'],add:'tac:TenorSax',label:'テナーサックスをつかう'}),dcC('bass',{n:4,add:'tac:SoloContrabassPizz',label:'ベース（コントラバスなど）を4音以上'}),dcC('snare',{n:2,label:'スネアを2回以上'}),dcC('scale',{set:[0,3,5,7,10],label:'ド・ミ♭・ファ・ソ・シ♭だけ'})]},",
"{id:'orch',title:'オーケストラの はじまり',desc:'コンサートの幕があがる。バイオリンが高いところで歌って、チェロが下でささえるよ。',c:[dcC('bpm',{a:70,b:100,label:'テンポ 70〜100'}),dcC('inst',{k:'',ks:['tac:SoloViolin','tac:SoloViolinPizz','tac:SoloViolinSpic'],add:'tac:SoloViolin',label:'バイオリンをつかう'}),dcC('inst',{k:'',ks:['tac:CelloSection','tac:CelloSectionPizz','tac:CelloSectionSpic'],add:'tac:CelloSection',label:'チェロをつかう'}),dcC('chord',{n:1,label:'3音いじょうの和音を1回以上'}),"+SC_MAJ+"]},",
"{id:'cafe',title:'カフェの BGM',desc:'コーヒーのいいにおい。ギターのやさしい和音で、のんびりした時間を。',c:[dcC('bpm',{a:80,b:100,label:'テンポ 80〜100'}),dcC('inst',{k:'',ks:['tac:NylonGuitar','tac:SteelAcousticGuitar'],add:'tac:NylonGuitar',label:'ギター（クラシックかアコースティック）をつかう'}),dcC('chord',{n:2,label:'3音いじょうの和音を2回以上'}),dcC('mel',{n:5,label:'メロディを5音以上'}),"+SC_PEN+"]},",
"{id:'march',title:'トランペットの マーチ',desc:'胸をはって、行進しよう。トランペットのファンファーレと、スネアの「タタタン」で。',c:[dcC('bpm',{a:110,b:130,label:'テンポ 110〜130'}),dcC('inst',{k:'',ks:['tac:ConcertTrumpet'],add:'tac:ConcertTrumpet',label:'トランペットをつかう'}),dcC('snare',{n:4,label:'スネアを4回以上'}),dcC('ends',{pc:0,label:'メロディの最後は「ド」'}),"+SC_MAJ+"]},",
"{id:'pizz',title:'つまさき ピチカート',desc:'ネコがそーっと歩くみたいに。弦を指ではじく「ピチカート」で、ポツポツ置いていこう。',c:[dcC('bpm',{a:100,b:125,label:'テンポ 100〜125'}),dcC('inst',{k:'',ks:['tac:SoloViolinPizz','tac:ViolaSectionPizz','tac:CelloSectionPizz','tac:SoloContrabassPizz'],add:'tac:SoloViolinPizz',label:'ピチカート（弦をはじく音）をつかう'}),dcC('mel',{n:8,label:'メロディを8音以上'}),dcC('tracks',{n:2,label:'音のあるトラックを2つ以上'}),"+SC_MAJ+"]},",
"{id:'marimba',title:'マリンバの もり',desc:'木の鍵盤をたたく、ころころした音。森のどうぶつたちがおどりだすよ。',c:[dcC('bpm',{a:100,b:130,label:'テンポ 100〜130'}),dcC('inst',{k:'',ks:['tac:Marimba'],add:'tac:Marimba',label:'マリンバをつかう'}),dcC('mel',{n:8,label:'メロディを8音以上'}),dcC('kick',{n:4,label:'キックを4回以上'}),"+SC_PEN+"]},",
"{id:'kotori',title:'ことりの うた',desc:'朝の森で、ことりがさえずる。フルートやクラリネットで、いろいろな高さを行き来しよう。',c:[dcC('bpm',{a:90,b:120,label:'テンポ 90〜120'}),dcC('inst',{k:'',ks:['tac:ConcertFlute','tac:Clarinet','tac:SoloOboe'],add:'tac:ConcertFlute',label:'フルート・クラリネット・オーボエのどれか'}),dcC('melMin',{n:5,label:'メロディの高さを5種類以上'}),dcC('ends',{pc:0,label:'メロディの最後は「ド」'}),"+SC_MAJ+"]},",
]
P=[
 ("dcC('inst',{k:'lead',label:'リードをつかう'})","dcC('inst',{k:'lead',label:'メロディの楽器（サックス・トランペット・フルートなど）をつかう'})"),
 ("desc:'波の音みたいに、ゆらゆらした曲。ふんわりしたパッドで、ドでおわろう。'","desc:'波の音みたいに、ゆらゆらした曲。バイオリンやオルガンの、のびる音で、ドでおわろう。'"),
 ("dcC('inst',{k:'ep',label:'エレピ（やわらかい鍵盤の音）をつかう'})","dcC('inst',{k:'ep',ks:['tac:FMElectricPiano'],add:'tac:FMElectricPiano',label:'FMエレクトリックピアノをつかう'})"),
 ("desc:'日本っぽい音階で、おまつりの道を歩く曲。はじいた音（プラック）が合うよ。'","desc:'日本っぽい音階で、おまつりの道を歩く曲。ギターやハープの、はじく音が合うよ。'"),
 ("desc:'はずむような、にぎやかな行進曲。ベルの音で、ドでびしっと終わろう。',c:[dcC('bpm',{a:130,b:160,label:'テンポ 130〜160'}),dcC('inst',{k:'bell',label:'きらきらした音（グロッケン・ビブラフォン・マリンバ）をつかう'})",
  "desc:'はずむような、にぎやかな行進曲。トランペットやトロンボーンで、ドでびしっと終わろう。',c:[dcC('bpm',{a:130,b:160,label:'テンポ 130〜160'}),dcC('inst',{k:'',ks:['tac:ConcertTrumpet','tac:TenorTrombone'],add:'tac:ConcertTrumpet',label:'トランペットかトロンボーンをつかう'})"),
 ("desc:'きらきら光る森の小さな妖精。ベルと和音で、ふわっと軽く。'","desc:'きらきら光る森の小さな妖精。グロッケンやビブラフォンと和音で、ふわっと軽く。'"),
 ("desc:'だれかのお祝いの曲。ベルでおめでとう！ ドでにっこり終わろう。'","desc:'だれかのお祝いの曲。きらきらした音でおめでとう！ ドでにっこり終わろう。'"),
 ("function dcTheme(day){var a=day.split('-'),n=Math.floor(Date.UTC(+a[0],+a[1]-1,+a[2])/86400000),t=DCP[n%DCP.length];",
  "var DCP_ORD=[28, 0, 1, 2, 3, 29, 4, 5, 6, 7, 30, 8, 9, 10, 11, 31, 12, 13, 14, 15, 32, 16, 17, 18, 19, 33, 20, 21, 22, 23, 34, 24, 25, 26, 27];// 2026-11-30 から：新しいお題を4日おきにまぜる（それより前の日は、これまでの28題のまま）\nfunction dcTheme(day){var a=day.split('-'),n=Math.floor(Date.UTC(+a[0],+a[1]-1,+a[2])/86400000),t=n<20787?DCP[n%28]:DCP[DCP_ORD[(n-20787)%DCP_ORD.length]];"),
]
ICON={
'jazz':'<path d="M42 8a22 22 0 1 0 14 38A17 17 0 0 1 42 8z" fill="#ffd43b"/><path d="M18 46V26l12-4v20"/><circle cx="15" cy="47" r="4" fill="#2b2540"/><circle cx="27" cy="43" r="4" fill="#2b2540"/>',
'orch':'<path d="M48 8L16 56" stroke="#8d6e63"/><ellipse cx="28" cy="42" rx="11" ry="13" fill="#e8a25c"/><path d="M28 29V8"/><path d="M24 40h8M24 47h8"/>',
'cafe':'<path d="M12 28h32v10a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14z" fill="#fff"/><path d="M44 31h4a6 6 0 0 1 0 12h-6"/><path d="M22 10c-3 4 3 6 0 10M32 10c-3 4 3 6 0 10"/><path d="M8 56h40"/>',
'march':'<path d="M8 28h26l18-12v32L34 36H8z" fill="#ffd43b"/><path d="M16 28v-8M22 28v-8M28 28v-8"/>',
'pizz':'<path d="M14 8v48M26 8v48M38 8v48M50 8v48"/><circle cx="26" cy="32" r="7" fill="#ff8fab"/><path d="M33 32h5" stroke="#ff8fab"/>',
'marimba':'<rect x="8" y="32" width="10" height="22" rx="2" fill="#c97b3d"/><rect x="21" y="36" width="10" height="18" rx="2" fill="#d9915a"/><rect x="34" y="40" width="10" height="14" rx="2" fill="#c97b3d"/><rect x="47" y="44" width="9" height="10" rx="2" fill="#d9915a"/><path d="M18 24L30 10M46 24L34 10"/><circle cx="30" cy="10" r="4" fill="#ff6b6b"/><circle cx="34" cy="10" r="4" fill="#74c0fc"/>',
'kotori':'<path d="M12 36c0-12 10-20 22-18 8 1 14 8 14 14l8 2-8 4c-2 8-10 12-20 12-10 0-16-6-16-14z" fill="#74c0fc"/><circle cx="40" cy="28" r="2.5" fill="#2b2540"/><path d="M22 40c4 4 12 4 16 0"/><path d="M50 12l4-4M54 18h4"/>',
}
SV='<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" stroke="#2b2540" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">%s</svg>'
icons={k:SV%v for k,v in ICON.items()}
chic=json.dumps(icons,ensure_ascii=False)[1:-1]+', '   # "jazz": "<svg ...>", ...
chic_enc=json.dumps(chic,ensure_ascii=False)[1:-1].replace('</','<\\/')
# DAW 側（文字列の中）
D=[("case 'inst':return T.some(function(t){if(t.kind==='drum')return false;var k=t.inst||'piano';return tacFam(k)===c.k&&",
    "case 'inst':return T.some(function(t){if(t.kind==='drum')return false;var k=t.inst||'piano';return (tacFam(k)===c.k||(c.ks&&c.ks.indexOf(k)>=0))&&"),
   ("var CHIC={","var CHIC={"+chic_enc),
   ("li.children[1].textContent=c.label;li.children[3].textContent=r[i]?'（できた）':'（まだ）'})}",
    "li.children[1].textContent=c.label;li.children[3].textContent=r[i]?'（できた）':'（まだ）';chAddBtn(li,c,r[i])})}"
    "\\nvar CHADD={bell:'tac:Glockenspiel',pad:'tac:SoloViolin',pluck:'tac:NylonGuitar',lead:'tac:TenorSax',piano:'tac:UprightKW',ep:'tac:FMElectricPiano'};"
    "\\nfunction chAddBtn(li,c,done){var id=c.t==='inst'?(c.add||CHADD[c.k]):c.t==='bass'?(c.add||'tac:FingerBassYR'):null,b=li.querySelector('.chAdd');if(!id||done){if(b)b.remove();return}"
    "if(!b){var d=TACIL.filter(function(x){return x[0]===id})[0];if(!d)return;b=document.createElement('button');b.type='button';b.className='chAdd';b.textContent='＋ '+d[1]+'を追加';"
    "b.onclick=function(e){e.stopPropagation();addInst(id);chUI();try{chList()}catch(x){}try{toast('「'+d[1]+'」のトラックを作ったよ')}catch(x){}};li.appendChild(b)}}"),
]
CSS="#chL .chAdd{margin-left:auto;font:inherit;font-size:13px;font-weight:800;background:#e6fcf5;color:#0b5e4b;border:2px solid #20c997;border-radius:999px;padding:4px 10px;cursor:pointer;white-space:nowrap}#chL .chAdd:focus-visible{outline:3px solid #5b4fd6;outline-offset:2px}"
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    for o,n in P+D:
        c=s.count(o)
        if c!=1:sys.exit('%s: count %d for %r'%(f,c,o[:60]))
        s=s.replace(o,n)
    # 新しいお題を DCP の最後に
    i=s.find('var DCP=');j=s.find('\n];',i)
    if j<0:sys.exit('DCP end')
    last=s.rfind('}',i,j)+1
    s=s[:last]+',\n '+'\n '.join(NEW).rstrip(',')+s[last:]
    k=s.find('var DAW_HTML=');m=s.find('<style>',k);s=s[:m]+'<style>'+CSS+s[m+7:]
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
