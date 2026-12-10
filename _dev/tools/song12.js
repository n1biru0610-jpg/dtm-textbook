// 1-1・1-2 が課題曲（song/）で鳴るかのテスト
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1366,height:768}});const errs=[],got=[];pg.on('pageerror',e=>errs.push(e.message));
pg.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|supabase|Failed to load resource/.test(m.text()))errs.push(m.text())});
pg.on('response',r=>{if(/song\/\w+\.mp3/.test(r.url()))got.push(r.status())});
await pg.route(/supabase\.co|fonts\.g/,r=>r.abort());await pg.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
await pg.goto('http://localhost:8765/preview/index.html');await pg.waitForTimeout(1200);await pg.evaluate(()=>document.querySelector('#fgs').click());await pg.waitForTimeout(500);
await pg.evaluate(()=>startLesson(0));await pg.waitForTimeout(6000);
const f=()=>pg.frame({url:/about:srcdoc/})||pg.frames().find(x=>x!==pg.mainFrame()&&x.name()==='')
let fr=await (await pg.$('#f')).contentFrame();
await fr.evaluate(q=>document.querySelector(q).click(),'#play');await fr.waitForFunction(()=>document.getElementById('play').textContent.includes('止める'),null,{timeout:15000});
ok(got.length===4&&got.every(s=>s===200),'1-1 課題曲4パートを読み込み '+got.join(','));
await pg.waitForTimeout(11000);ok(!(await fr.isDisabled('#next')),'1-1 10秒聴くと次へ');
await fr.evaluate(q=>document.querySelector(q).click(),'#play');ok((await fr.textContent('#play')).includes('聴く'),'1-1 止められる');
await pg.evaluate(()=>startLesson(1));await pg.waitForTimeout(6000);fr=await (await pg.$('#f')).contentFrame();
await fr.evaluate(q=>document.querySelector(q).click(),'#play');await fr.waitForFunction(()=>document.getElementById('play').textContent.includes('止める'),null,{timeout:15000});ok(true,'1-2 ぜんぶ再生');
await pg.waitForTimeout(1500);const lit=await fr.evaluate(()=>new Promise(r=>{let n=0;const o=new MutationObserver(()=>n++);document.querySelectorAll('.card').forEach(c=>o.observe(c,{attributes:true}));setTimeout(()=>r(n),2500)}));ok(lit>3,'1-2 カードが音に合わせて光る '+lit);
console.log(await fr.evaluate(()=>[document.getElementById('next').disabled,getComputedStyle(document.getElementById('next')).display,document.getElementById('line').textContent]));await fr.evaluate(q=>document.querySelector(q).click(),'#next');for(let i=0;i<4;i++){await fr.evaluate(q=>document.querySelector(q).click(),`.card:nth-child(${i+1}) .solo`);await pg.waitForTimeout(600)}
ok(!(await fr.isDisabled('#next')),'1-2 4つ聴くと次へ');
await fr.evaluate(q=>document.querySelector(q).click(),'#next');for(let i=0;i<4;i++){await fr.evaluate(q=>document.querySelector(q).click(),`.card:nth-child(${i+1}) .tg`)}ok(!(await fr.isDisabled('#next')),'1-2 ON/OFF');
ok(errs.length===0,'エラー0 '+errs.join('|'));
console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
