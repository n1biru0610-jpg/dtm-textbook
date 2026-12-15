# v0.11.0: セットリスト（ホーム）と2章をつなぐ
f='_dev/tools/stage_src.html';s=open(f,encoding='utf8').read()
if 'app2.js' in s: raise SystemExit('already')
def rep(a,b):
    global s
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
rep("</script>\n</body>",'</script>\n<script src="portraits.js"></script>\n<script src="engine.js"></script>\n<script src="lessons.js"></script>\n<script src="app2.js"></script>\n</body>')
rep("$('rehFb').textContent='（第2章は準備中）';$('rehHint').textContent='';$('rehNext').hidden=true;$('rehLive').hidden=false;KEYS.forEach(function(k){$('m_'+k).hidden=true});try{localStorage.setItem('stage-1-2','1')}catch(e){}})};",
    "$('rehFb').textContent='';$('rehHint').textContent='';$('rehNext').hidden=false;$('rehNext').textContent='セットリストへ';$('rehNext').onclick=function(){KEYS.forEach(function(k){$('m_'+k).hidden=false});rehNextOrig();window.showSet()};$('rehLive').hidden=false;KEYS.forEach(function(k){$('m_'+k).hidden=true});try{localStorage.setItem('stage-1-2','1')}catch(e){}})};\nvar rehNextOrig=function(){$('rehNext').onclick=rehNextFn};")
# rehNext の元のハンドラを名前つきにしておく
rep("$('rehNext').onclick=function(){if(mN<MS.length-1)","var rehNextFn=$('rehNext').onclick=function(){if(mN<MS.length-1)")
rep('<span class="meta">音が出ます。スピーカーかイヤホンを用意してね。</span>','<span class="meta">音が出ます。スピーカーかイヤホンを用意してね。</span>\n<button type="button" class="ghost" id="contBtn" hidden>つづきから（セットリスト）</button>')
rep("$('startBtn').onclick=function(){","try{if(localStorage.getItem('stage-1-2')||localStorage.getItem('stage-prog'))$('contBtn').hidden=false}catch(e){}\n$('contBtn').onclick=function(){load();try{ac.resume()}catch(e){}window.showSet()};\n$('startBtn').onclick=function(){")
s=s.replace("var VER='0.10.0',BUILD='2026.12.13 05:40'","var VER='0.11.0',BUILD='2026.12.15 13:30'")
assert "0.11.0" in s
open(f,'w',encoding='utf8').write(s);print('ok')
