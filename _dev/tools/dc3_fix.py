# お題の「メロディ」の数え方：和音（同じトラック・同じタイミングで3音以上）の音はメロディに数えない
# 例「メロディは6音以下」で、コードを入れても、メロディの音だけを数える。条件の文にも（和音は数えない）を足す。
# 使い方: python3 _dev/tools/dc3_fix.py [ファイル...]（省略時は preview/index.html）
import sys,re
FILES=sys.argv[1:] or ['preview/index.html']
MARK='chordK='
O="mel=inb.filter(function(n){return !n.d&&tacFam(n.t.inst)!=='bass'}),bs=inb.filter(function(n){return !n.d&&tacFam(n.t.inst)==='bass'});"
N=("chordK=(function(){var g={},k={};inb.forEach(function(n){if(n.d)return;var q=n.ti+'|'+n.a;(g[q]=g[q]||{})[n.p]=1});Object.keys(g).forEach(function(q){if(Object.keys(g[q]).length>=3)k[q]=1});return k})(),"
   "mel=inb.filter(function(n){return !n.d&&tacFam(n.t.inst)!=='bass'&&!chordK[n.ti+'|'+n.a]}),bs=inb.filter(function(n){return !n.d&&tacFam(n.t.inst)==='bass'});")
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    if s.count(O)!=1:sys.exit(f+': chJudge count %d'%s.count(O))
    s=s.replace(O,"var "+N if False else N)
    # 「var D=...,mel=...」の並びの中なので、chordK はそのまま var の一部になる
    # 条件の文：メロディの数に関するもの（mel / maxNotes / melMax / melMin）に「（和音は数えない）」
    i=s.find('var DCP=');j=s.find('\n];',i);seg=s[i:j]
    seg2=re.sub(r"(dcC\('(?:maxNotes|melMax)',\{[^}]*?label:'[^']*?)'","\\1（和音は数えない）'",seg)
    s=s[:i]+seg2+s[j:]
    open(f,'w',encoding='utf8').write(s);print(f,'ok',seg2.count('（和音は数えない）'))
