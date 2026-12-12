# 「もちもの」「図鑑」（カード・称号・きせかえ）を一旦非表示にする
import sys,re
f=(sys.argv[1:] or ['preview/index.html'])[0]
s=open(f,encoding='utf8').read()
MARK='/*kiso-noitem*/'
if MARK in s:sys.exit('already')
A='/*kiso-js*/if(KISO){(function(){'
B="html.kiso #pills .stp{display:none!important}"
if s.count(A)!=1 or s.count(B)!=1:sys.exit('anchor')
s=s.replace(B,B+MARK+"html.kiso #bdBtn,html.kiso #zkBtn,html.kiso #zkNext1,html.kiso #pmo,html.kiso #zkGet,html.kiso #bdGo{display:none!important}")
s=s.replace(A,A+"zkGetShow=function(){};bdNote=function(){};zkNextUpd=function(){var b=document.getElementById('zkNext1');if(b)b.hidden=true};")
s=re.sub(r"APP_VER='[^']*',APP_BUILD='[^']*'","APP_VER='1.50.0',APP_BUILD='2026.12.12 23:00'",s)
open(f,'w',encoding='utf8').write(s);print('ok')
