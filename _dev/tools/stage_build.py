# 新しい流れ（はじめてのステージ）を preview/stage/index.html に組み立てる
# 使い方: python3 _dev/tools/stage_build.py <S2-members.dc.html>
import sys,re,json,os
src=open('_dev/tools/stage_src.html',encoding='utf8').read()
s2=open(sys.argv[1],encoding='utf8').read()
sv=re.findall(r'<svg aria-hidden="true" width="100%" height="250" viewBox="0 0 270 250">.*?</svg>',s2)
assert len(sv)==4
for name,x in zip(['FIG_VO','FIG_GT','FIG_BA','FIG_DR'],sv):
    x=x.replace('width="100%" height="250"','preserveAspectRatio="xMidYMax slice"')
    src=src.replace('svg:'+name,'svg:'+json.dumps(x,ensure_ascii=False))
assert 'FIG_' not in src
os.makedirs('preview/stage',exist_ok=True)
open('preview/stage/index.html','w',encoding='utf8').write(src);print('ok',len(src))
