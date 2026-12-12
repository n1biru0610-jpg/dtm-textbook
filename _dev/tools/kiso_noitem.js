// もちもの・図鑑を外したことのテスト
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
for(const vp of [{width:1366,height:768},{width:390,height:844}]){
const pg=await b.newPage({viewport:vp});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/supabase\.co|fonts\.g/,r=>r.abort());await pg.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
await pg.goto('http://localhost:8765/preview/index.html');await pg.waitForTimeout(1500);
try{await pg.evaluate(()=>document.querySelector('#fgs').click())}catch(e){}await pg.waitForTimeout(1500);
const vis=id=>pg.evaluate(i=>{const e=document.getElementById(i);return !!(e&&e.offsetParent)},id);
for(const id of ['bdBtn','zkBtn','zkNext1'])ok(!(await vis(id)),vp.width+' '+id+' は見えない');
ok(await pg.evaluate(()=>!document.body.innerText.includes('もちもの')&&!document.body.innerText.includes('図鑑')),vp.width+' ホームに「もちもの」「図鑑」の文字が出ない');
await pg.evaluate(()=>{markDone(L[0].id);markDone(L[1].id);try{zkNextUpd()}catch(e){}});await pg.waitForTimeout(1200);
ok(!(await vis('zkGet'))&&!(await vis('bdGo')),vp.width+' レッスン完了でカード・称号の画面が出ない');
await pg.evaluate(()=>startLesson(0));await pg.waitForTimeout(1500);ok(await pg.evaluate(()=>!!document.getElementById('f')),vp.width+' レッスンは開ける');
if(vp.width<500&&process.argv[2])await pg.screenshot({path:process.argv[2]});
ok(errs.length===0,vp.width+' ページエラー0件 '+errs.join(' | '));await pg.close()}
console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
