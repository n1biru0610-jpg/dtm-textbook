// アウトロのセリフのテスト（?t=88 から）
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1440,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.route(/fonts\.g/,r=>r.abort());
await pg.goto('http://localhost:8765/preview/stage/?t=87');await pg.click('#startBtn');await pg.waitForTimeout(400);await pg.click('#skip');await pg.click('#goBtn');await pg.waitForTimeout(1500);await pg.click('#listenBtn');
await pg.waitForTimeout(4800);ok(await pg.evaluate(()=>!/scale\(2\.4\)/.test(document.getElementById('stage').style.transform)),'アウトロに入ったら一度引く');
await pg.waitForTimeout(3000);ok(await pg.evaluate(()=>/scale\(2\.4\)/.test(document.getElementById('stage').style.transform)&&document.getElementById('inWho').textContent==='ギター'),'アウトロ（ギターソロ）でギターに寄る');
await pg.waitForTimeout(8200);const t1=await pg.evaluate(()=>document.getElementById('outro').textContent);ok(/4つの要素/.test(t1),'引いてからセリフ「'+t1+'」');
await pg.waitForTimeout(3500);const t2=await pg.evaluate(()=>document.getElementById('outro').textContent);ok(t2&&t2!==t1,'つぎのセリフ「'+t2+'」');
if(process.argv[2])await pg.screenshot({path:process.argv[2]});
ok(errs.length===0,'エラー0件 '+errs.join(' | '));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
