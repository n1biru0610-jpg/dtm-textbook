// サビの演出とライトのちらつきのテスト（?t=62 から再生）
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1440,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.route(/fonts\.g/,r=>r.abort());
await pg.goto('http://localhost:8765/preview/stage/?t=62');await pg.click('#startBtn');await pg.waitForTimeout(400);await pg.click('#skip');await pg.click('#goBtn');await pg.waitForTimeout(1500);await pg.click('#listenBtn');
await pg.waitForTimeout(4500);ok(!(await pg.evaluate(()=>document.getElementById('app').classList.contains('sabi'))),'サビ前は後ろライトなし');
const xs=[];for(let i=0;i<20;i++){xs.push(await pg.evaluate(()=>+document.getElementById('fr_vo').getAttribute('slope')));await pg.waitForTimeout(100)}
ok(Math.max(...xs)-Math.min(...xs)<0.15,'ボーカルのライトがちらつかない（2秒間の幅 '+(Math.max(...xs)-Math.min(...xs)).toFixed(2)+'）');
await pg.waitForTimeout(2500);
ok(await pg.evaluate(()=>document.getElementById('app').classList.contains('sabi')),'サビで後ろのライトがつく');
ok(/サビ/.test(await pg.evaluate(()=>document.getElementById('msg').textContent)),'サビの字幕');
await pg.waitForTimeout(1200);if(process.argv[2])await pg.screenshot({path:process.argv[2]});
ok(errs.length===0,'エラー0件 '+errs.join(' | '));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
