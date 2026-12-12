// 新しい流れ（preview/stage/）のテスト
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const OUT=process.argv[2]||'';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
for(const vp of [{width:1440,height:900,n:'pc'},{width:844,height:390,n:'sp'}]){
const pg=await b.newPage({viewport:{width:vp.width,height:vp.height}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push(m.text())});pg.on('requestfailed',r=>{if(!/fonts\.g/.test(r.url()))errs.push('読み込み失敗 '+r.url())});
await pg.route(/fonts\.g/,r=>r.abort());
await pg.goto('http://localhost:8765/preview/stage/');await pg.waitForTimeout(500);
const on=id=>pg.evaluate(i=>document.getElementById(i).classList.contains('on'),id);
const shot=async n=>{if(OUT)await pg.screenshot({path:OUT+'/'+vp.n+'-'+n+'.png'})};
ok(await on('sTitle'),vp.n+' タイトルが出る');await shot('1title');
await pg.click('#startBtn');await pg.waitForTimeout(3000);
ok(await on('sSub'),vp.n+' 字幕画面');await shot('2sub');
await pg.waitForTimeout(3500);
ok(await pg.evaluate(()=>document.getElementById('goBtn').classList.contains('on')),vp.n+' 字幕のあと「行く」が出る');
await pg.click('#goBtn');await pg.waitForTimeout(1600);
ok(await on('sStage'),vp.n+' ステージ画面');await shot('3stage');
await pg.click('#listenBtn');await pg.waitForTimeout(6000);
ok(await on('sLive'),vp.n+' ライブが始まる');
const m=await pg.evaluate(()=>document.getElementById('msg').textContent);ok(/歌いはじめた|加わった/.test(m),vp.n+' 字幕「'+m+'」');
const op=await pg.evaluate(()=>['vo','gt','ba','dr'].map(k=>+document.getElementById('fr_'+k).getAttribute('slope')));
ok(op[0]>0.8,vp.n+' 鳴っている人が照らされる（明るさ '+op.map(x=>x.toFixed(2)).join(',')+'）');
ok(op[2]<0.3,vp.n+' 休んでいるベースは暗いまま');await shot('4live');
ok(await pg.evaluate(()=>parseFloat(document.getElementById('prog').style.width)>0),vp.n+' 再生バーが進む');
await pg.click('#stopBtn');await pg.waitForTimeout(1200);ok(await on('sEnd'),vp.n+' とめると終わりの画面');await shot('5end');
await pg.click('#memBtn');await pg.waitForTimeout(1200);ok(await on('sMem'),vp.n+' メンバー紹介');
await pg.click('#c_ba');await pg.waitForTimeout(2500);
ok(await pg.evaluate(()=>document.getElementById('c_ba').getAttribute('aria-pressed')==='true'&&document.getElementById('c_vo').classList.contains('off')),vp.n+' ベースだけ再生（ほかは暗くなる）');
ok(await pg.evaluate(()=>[...document.querySelectorAll('#c_ba .lv i')].some(i=>parseInt(i.style.height)>4)),vp.n+' ベースのメーターが動く');
await shot('6mem');
await pg.click('#c_ba');await pg.waitForTimeout(400);ok(await pg.evaluate(()=>!document.querySelector('.card.off')),vp.n+' もう一度押すと全員');
await pg.click('#memStop');
ok(errs.length===0,vp.n+' エラー0件 '+errs.join(' | '));await pg.close()}
console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
