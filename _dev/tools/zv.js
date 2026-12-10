// ずんだもんの声のテスト
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1366,height:768}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/supabase\.co|fonts\.g/,r=>r.abort());await pg.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
await pg.goto('http://localhost:8765/preview/index.html');await pg.waitForTimeout(1200);await pg.evaluate(()=>document.querySelector('#fgs').click());await pg.waitForTimeout(500);
await pg.evaluate(()=>startLesson(0));await pg.waitForTimeout(10000);
let fr=await (await pg.$('#f')).contentFrame();const C=(q)=>fr.evaluate(q=>document.querySelector(q).click(),q);
ok(await pg.evaluate(()=>!!(ZV.a&&/voice\/1-1_0\.mp3/.test(ZV.a.src))),'1-1 画面0で声が流れる');
ok(await fr.evaluate(()=>!!document.getElementById('zv')&&document.body.innerText.includes('VOICEVOX:ずんだもん')),'もう一度聞く・ON/OFF・クレジット表示');
await C('#play');await pg.waitForTimeout(300);ok(await pg.evaluate(()=>!ZV.a),'曲を再生すると声が止まる');
await C('#zvRe');await pg.waitForTimeout(200);ok(await pg.evaluate(()=>!!ZV.a),'もう一度聞く');
await C('#zvTg');ok(await pg.evaluate(()=>!ZV.on&&!ZV.a&&localStorage.getItem('dtm-zv')==='0'),'声OFFで止まり、記録される');
await C('#zvTg');await C('#play');await pg.waitForTimeout(11000);await C('#next');await pg.waitForTimeout(300);
ok(await pg.evaluate(()=>!!(ZV.a&&/1-1_1/.test(ZV.a.src))),'つぎへで画面1の声');
await pg.evaluate(()=>startLesson(1));await pg.waitForTimeout(7000);
ok(await pg.evaluate(()=>!!(ZV.a&&/1-2_0/.test(ZV.a.src))),'1-2 でも声');
await pg.evaluate(()=>startLesson(2));await pg.waitForTimeout(6000);fr=await (await pg.$('#f')).contentFrame();
ok(await pg.evaluate(()=>!ZV.a)&&!(await fr.evaluate(()=>!!document.getElementById('zv'))),'声のないレッスン(1-3)では何も出ない');
ok(errs.length===0,'エラー0 '+errs.join('|'));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
