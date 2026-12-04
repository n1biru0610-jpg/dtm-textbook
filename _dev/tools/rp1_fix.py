# 問い合わせ対応（2026-12-04）
# 1 レッスンのピアノロールでも音をのばせる：置いたまま右へドラッグ／音の右はしをドラッグ（D-60「ノートが伸ばせない」）
# 2 「ぜんぶ複製」：これ以上のばせないときも、いまの長さでステップを進める（D-66 で先に押しすぎると進めなかった）
# 3 元にもどす／やり直すボタンをツールバーに（「曲をもとにもどしにくい」）
# 4 スマホでダブルタップすると画面が拡大・縮小する → touch-action: manipulation（ピンチは使える）
# 使い方: python3 _dev/tools/rp1_fix.py [ファイル...]（省略時は preview/index.html）
import sys,json
FILES=sys.argv[1:] or ['preview/index.html']
MARK='function lsDrag('
LSJS=r"""function lsDrag(n,r,c){var q=Math.max(1,qz||1),mv=function(ev){var x=(ev.clientX-r.left)/cw,end=Math.round(x/q)*q,l=Math.max(q,Math.min(c.l*16-n.s,end-n.s));if(l!==n.l){n.l=l;renderEd()}},
  up=function(){document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);renderEd();renderTracks();fire('notes',c.notes.length)};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}
"""
UNDO=('<div class=\\"grp\\"><button class=\\"tbn\\" id=\\"tUndo\\" aria-label=\\"元にもどす\\" title=\\"元にもどす（Ctrl+Z ／ ⌘Z）\\"><svg viewBox=\\"0 0 24 24\\"><path d=\\"M9 7H4V2M4 7c2-3 5-4 8-4a8 8 0 1 1-7.5 10.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"/><\\/svg><\\/button>'
      '<button class=\\"tbn\\" id=\\"tRedo\\" aria-label=\\"やり直す\\" title=\\"やり直す（Ctrl+Y ／ ⇧⌘Z）\\"><svg viewBox=\\"0 0 24 24\\"><path d=\\"M15 7h5V2M20 7c-2-3-5-4-8-4a8 8 0 1 0 7.5 10.5\\" fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"2.2\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\"/><\\/svg><\\/button><\\/div>')
R=[
 # 1
 ("var hit=null;c.notes.forEach(function(n){if(n.p===p&&s>=n.s&&s<n.s+n.l)hit=n});",
  "var sfx0=(e.clientX-r.left)/cw,edge=null;if(!dr)c.notes.forEach(function(n){if(n.p===p&&sfx0>n.s+n.l-Math.min(7/cw,n.l*.4)&&sfx0<=n.s+n.l+.25)edge=n});if(edge){lsDrag(edge,r,c);return}"
  "var hit=null;c.notes.forEach(function(n){if(n.p===p&&s>=n.s&&s<n.s+n.l)hit=n});"),
 ("if(hit)c.notes=c.notes.filter(function(n){return n!==hit});else{c.notes.push({s:s,p:p,l:dr?Math.min(1,qz):Math.max(2,qz)});",
  "if(hit)c.notes=c.notes.filter(function(n){return n!==hit});else{var nn={s:s,p:p,l:dr?Math.min(1,qz):Math.max(2,qz)};c.notes.push(nn);if(!dr)lsDrag(nn,r,c);"),
 ("$('ecl').onclick=closeEd;",json.dumps(LSJS,ensure_ascii=False)[1:-1]+"$('ecl').onclick=closeEd;"),
 ("ド・ミ♭・ソ を、2小節めの同じ位置に置いてね。","ド・ミ♭・ソ を、2小節めの同じ位置に置いてね。（のばしたいときは、置いたまま右へドラッグ）"),
 # 2
 ("$('blkBtn').onclick=function(){var len=allEnd();if(!len||len*2>BARS){sfx('low');return}",
  "$('blkBtn').onclick=function(){var len=allEnd();if(!len){sfx('low');return}if(len*2>BARS){sfx('low');toast('これ以上は、のばせないよ（いま '+len+'小節）');fire('blk',len);return}"),
 # 3
 ("<div class=\\\"qz\\\" id=\\\"qzQ\\\">",UNDO+"<div class=\\\"qz\\\" id=\\\"qzQ\\\">"),
 ("['pointerup','keyup','change','click'].forEach(function(ev){document.addEventListener(ev,function(){setTimeout(histChk,40)},true)});",
  "['pointerup','keyup','change','click'].forEach(function(ev){document.addEventListener(ev,function(){setTimeout(histChk,40)},true)});$('tUndo').onclick=function(){histGo(-1)};$('tRedo').onclick=function(){histGo(1)};"),
]
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    for o,n in R:
        c=s.count(o)
        if c!=1:sys.exit('%s: count %d for %r'%(f,c,o[:70]))
        s=s.replace(o,n)
    # 4 すべての画面（親・DAW・レッスン）で、ダブルタップの拡大をしない
    n4=s.count('<style>');s=s.replace('<style>','<style>html{touch-action:manipulation}')
    open(f,'w',encoding='utf8').write(s);print(f,'ok','styles',n4)
