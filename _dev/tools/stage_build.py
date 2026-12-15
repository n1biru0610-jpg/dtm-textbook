# 新しい流れ（はじめてのステージ）を preview/stage/index.html に組み立てる
# 使い方: python3 _dev/tools/stage_build.py <S2-members.dc.html>
import sys,re,json,os
src=open('_dev/tools/stage_src.html',encoding='utf8').read()
s2=open(sys.argv[1],encoding='utf8').read()
sv=re.findall(r'<svg aria-hidden="true" width="100%" height="250" viewBox="0 0 270 250">.*?</svg>',s2)
pass
for name,x in (zip(['FIG_VO','FIG_GT','FIG_BA','FIG_DR'],sv) if 'FIG_' in src else []):
    x=x.replace('width="100%" height="250"','preserveAspectRatio="xMidYMax slice"')
    src=src.replace('svg:'+name,'svg:'+json.dumps(x,ensure_ascii=False))
assert 'FIG_' not in src
sys.path.insert(0,'_dev/tools')
import stage_perf
fi,pf=stage_perf.svg()
assert src.count('{{FILT}}')==1 and src.count('{{PERF}}')==1
src=src.replace('{{FILT}}',fi).replace('{{PERF}}',pf)
os.makedirs('preview/stage',exist_ok=True)
open('preview/stage/index.html','w',encoding='utf8').write(src);print('ok',len(src))

# 先生の顔（メンバー紹介の4人の絵）
import json as _j
_pt={}
for _k,_x in zip(['vo','gt','ba','dr'],sv):
    _pt[_k]=_x.replace('width="100%" height="250"','preserveAspectRatio="xMidYMin slice"')
_pt['all']=_pt['vo']
open('preview/stage/portraits.js','w',encoding='utf8').write('window.PORTRAIT='+_j.dumps(_pt,ensure_ascii=False)+';')
print('portraits ok')
