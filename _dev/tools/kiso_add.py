# 「基礎編だけ」モード：URL に ?kiso をつけて開くと、その端末では基礎編（＋用語辞典）だけを表示する。
# アカウント・進み具合はそのまま。?all で元にもどる。
# 使い方: python3 _dev/tools/kiso_add.py [ファイル...]（省略時は preview/index.html）
import sys
FILES=sys.argv[1:] or ['preview/index.html']
MARK='/*kiso-mode*/'
HEAD=("<script>"+MARK+"var KISO=(function(){var q=location.search||'';try{if(/[?&]kiso\\b/.test(q))localStorage.setItem('dtm-kiso','1');"
 "if(/[?&]all\\b/.test(q))localStorage.removeItem('dtm-kiso');return localStorage.getItem('dtm-kiso')==='1'}catch(e){return /[?&]kiso\\b/.test(q)}})();"
 "if(KISO)document.documentElement.classList.add('kiso');</script>"
 "<style>html.kiso #mtD,html.kiso #mtC,html.kiso #mtO,html.kiso #mtR,html.kiso #mtS,html.kiso #stBtn,html.kiso #stCta,html.kiso #dcCta,html.kiso #clrGo,html.kiso #clrSc,html.kiso #oth,html.kiso #pills .stp{display:none!important}</style>")
JS=("/*kiso-js*/if(KISO){(function(){var home=function(){openHome(true)};"
 "openDaw=home;openDawC=home;dcStart=home;openStudio=home;openRhythm=home;openShortcut=home;openOther=home;"
 "try{dcTabDaw=home}catch(e){}"
 "var p=document.querySelector('#clr .cc p');if(p)p.innerHTML='おめでとうございます。基礎編のレッスンをすべて修了しました。<br>気になったレッスンは、マップからいつでも復習できます。';"
 "})()}\n")
A="initAcc();\nvar h=(location.hash"
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    i=s.find('</head>')
    if i<0:sys.exit('no head')
    s=s[:i]+HEAD+s[i:]
    if s.count(A)!=1:sys.exit('anchor')
    s=s.replace(A,JS+A)
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
