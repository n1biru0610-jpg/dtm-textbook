// 新しい流れ（preview/stage/）のテスト v0.3.0
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const OUT=process.argv[2]||'';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
for(const vp of [{width:1440,height:900,n:'pc'}]){
const pg=await b.newPage({viewport:{width:vp.width,height:vp.height}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push(m.text())});pg.on('requestfailed',r=>{if(!/fonts\.g/.test(r.url()))errs.push('読み込み失敗 '+r.url())});
await pg.route(/fonts\.g/,r=>r.abort());
await pg.goto('http://localhost:8765/preview/stage/');await pg.waitForTimeout(500);
const on=id=>pg.evaluate(i=>document.getElementById(i).classList.contains('on'),id);
const shot=async n=>{if(OUT)await pg.screenshot({path:OUT+'/'+vp.n+'-'+n+'.png'})};
ok(await on('sTitle'),vp.n+' タイトル');await pg.click('#startBtn');await pg.waitForTimeout(6600);
ok(await pg.evaluate(()=>document.getElementById('goBtn').classList.contains('on')),vp.n+' 字幕のあと「行く」');
await pg.click('#goBtn');await pg.waitForTimeout(1600);ok(await on('sStage'),vp.n+' ステージ画面');
await pg.click('#listenBtn');await pg.waitForTimeout(3500);
ok(await on('sLive'),vp.n+' ライブ開始');
ok(await pg.evaluate(()=>/scale\(1\.45\)/.test(document.getElementById('stage').style.transform)&&!document.getElementById('intro').classList.contains('on')),vp.n+' 歌い出しはボーカルにちょいアップ（説明なし）');
ok(await pg.evaluate(()=>document.getElementById('app').classList.contains('live')&&getComputedStyle(document.getElementById('crowd')).opacity>0.5),vp.n+' 手前に観客');
const t1=await pg.evaluate(()=>document.getElementById('bd_vo').getAttribute('transform'));await pg.waitForTimeout(300);
const t2=await pg.evaluate(()=>document.getElementById('bd_vo').getAttribute('transform'));ok(t1&&t1!==t2,vp.n+' ボーカルが動いている');
await shot('wide');
await pg.waitForTimeout(12000);
ok(await pg.evaluate(()=>!document.querySelector('#hud .chip.rev')),vp.n+' サビ前は要素の名前はまだ「？」');
ok(await pg.evaluate(()=>/scale\(0\.92\)/.test(document.getElementById('stage').style.transform)),vp.n+' イントロでバンと引く');
ok(await pg.evaluate(()=>document.querySelectorAll('#hud .chip.lit').length>=1),vp.n+' 鳴っている「？」が光る');
const up=await pg.evaluate(()=>[...document.querySelectorAll('#crowd .aB')].filter(g=>/translate\(26 (-?[0-9.]+)/.exec(g.getAttribute('transform'))&&+/translate\(26 (-?[0-9.]+)/.exec(g.getAttribute('transform'))[1]<110).length);
ok(up>=1,vp.n+' イントロで観客の手が上がる（'+up+'人）');
ok(await pg.evaluate(()=>document.getElementById('app').classList.contains('intro')),vp.n+' イントロで後ろの光がつく');
await shot('introlight');
await pg.waitForTimeout(9500);ok(await pg.evaluate(()=>/scale\(2\.4\)/.test(document.getElementById('stage').style.transform)&&document.getElementById('inPart').textContent==='メロディ'),vp.n+' Aメロでボーカルの顔にアップ');
const a1=await pg.evaluate(()=>document.getElementById('aL_vo').getAttribute('transform'));await pg.waitForTimeout(200);const a2=await pg.evaluate(()=>document.getElementById('aL_vo').getAttribute('transform'));ok(a1!==a2,vp.n+' 歌の大きさで手が動く');
await shot('face');
await pg.waitForTimeout(6000);ok(await pg.evaluate(()=>document.getElementById('intro').classList.contains('on')),vp.n+' アップ中は説明文が出たまま');
await pg.click('#stopBtn');await pg.waitForTimeout(1200);ok(await on('sEnd'),vp.n+' 終わりの画面');
ok(/4つの要素/.test(await pg.evaluate(()=>document.getElementById('sEnd').textContent)),vp.n+' 「4つの要素でできていた」');await shot('end');
await pg.click('#againBtn');await pg.waitForTimeout(1500);ok(await on('sStage'),vp.n+' もう一度聴く→ステージ');
ok(await pg.evaluate(()=>!document.querySelector('#hud .chip.rev')),vp.n+' もう一度のとき要素がリセット');
ok(errs.length===0,vp.n+' エラー0件 '+errs.join(' | '));await pg.close()}
console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
