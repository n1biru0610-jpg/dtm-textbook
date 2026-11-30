# お題：ぜんぶ○でなくても提出できるようにする（○でない条件があるときは、もう一度おして確かめてから送る）
# 使い方: python3 _dev/tools/dc5_fix.py [ファイル...]（省略時は preview/index.html）
import sys
FILES=sys.argv[1:] or ['preview/index.html']
MARK='chSubmit.ok2'
R=[("$('chSub').hidden=!all;","$('chSub').hidden=false;$('chSub').textContent=all?'📤 提出する':chSubmit.ok2?'📤 このまま提出する':'📤 いまの作品を提出する（'+r.filter(Boolean).length+'/'+r.length+'）';"),
   (":'4小節でつくろう。ぜんぶ○になったら、提出などを選べるよ。';",":'4小節でつくろう。ぜんぶ○でなくても「提出する」で出せるよ（ニックネームと作品がほかの人にも見えるよ）。';"),
   ("$('chSub').disabled=false;$('chm').classList.add('on');","chSubmit.ok2=0;$('chSub').disabled=false;$('chm').classList.add('on');"),
   ("if(k!==r.length){$('chS').textContent='ぜんぶ○になったら出せるよ。';sfx('low');return}",
    "if(k!==r.length&&!chSubmit.ok2){chSubmit.ok2=1;$('chS').textContent='まだ○になっていない条件があるよ（'+k+'/'+r.length+'）。このまま出すなら、もう一度「このまま提出する」をおしてね。';$('chSub').textContent='📤 このまま提出する';sfx('next');try{$('chSub').focus()}catch(e){}return}chSubmit.ok2=0;"),
]
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    for o,n in R:
        c=s.count(o)
        if c!=1:sys.exit('%s: count %d for %r'%(f,c,o[:60]))
        s=s.replace(o,n)
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
