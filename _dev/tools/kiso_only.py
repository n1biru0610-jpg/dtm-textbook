# 基礎編だけを常に表示（?kiso なしでも。?all でも元にもどらない）
import sys,re
f=(sys.argv[1:] or ['preview/index.html'])[0]
s=open(f,encoding='utf8').read()
MARK='/*kiso-only*/'
if MARK in s:sys.exit('already')
i=s.find('/*kiso-mode*/var KISO=(function(){');j=s.find('})();',i)
if i<0 or j<0:sys.exit('anchor')
s=s[:i]+'/*kiso-mode*/'+MARK+'var KISO=true;'+s[j+5:]
old='※ DAW編・リズム編・ショートカットは、暗い画面のままだよ。'
s=s.replace("'+old+'" if False else old,'')
s=re.sub(r"APP_VER='[^']*',APP_BUILD='[^']*'","APP_VER='1.49.0',APP_BUILD='2026.12.12 22:55'",s)
open(f,'w',encoding='utf8').write(s);print('ok')
