# DAW編マップの下の章ボタン（13章）が、PCで文字が3〜4行に折り返してつぶれる → 1行＋横スクロール（ホイールでも動く）
# 使い方: python3 _dev/tools/rp2_fix.py [ファイル...]（省略時は preview/index.html）
import sys
FILES=sys.argv[1:] or ['preview/index.html']
MARK='/*drail-fix*/'
CSS=MARK+"@media (min-width:1000px){body #drail{overflow-x:auto;scrollbar-width:thin;padding-bottom:4px}body #drail .dpill{flex:0 0 auto;min-width:0;max-width:230px}body #drail .dpill span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden;display:block}}"
JS="try{$('drail').addEventListener('wheel',function(e){if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&this.scrollWidth>this.clientWidth){this.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false})}catch(e){}"
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    k=s.find('var DAW_HTML=');
    # DAW の </style> の直前（いちばん後ろで効くように）
    e=s.find('<\\/style>',k);
    if e<0:sys.exit('no style end')
    s=s[:e]+CSS+s[e:]
    a="['pointerup','keyup','change','click'].forEach(function(ev){document.addEventListener(ev,function(){setTimeout(histChk,40)},true)});"
    if s.count(a)!=1:sys.exit('anchor')
    s=s.replace(a,a+JS)
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
