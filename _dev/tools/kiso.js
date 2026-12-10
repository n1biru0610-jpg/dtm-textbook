// 基礎編だけモードのテスト
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1366,height:768}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/supabase\.co|fonts\.g/,r=>r.abort());await pg.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
const vis=async id=>pg.evaluate(i=>{const e=document.getElementById(i);return !!(e&&e.offsetParent)},id);
await pg.goto('http://localhost:8765/preview/index.html?kiso#daw');await pg.waitForTimeout(1500);
try{await pg.evaluate(()=>document.querySelector('#fgs')&&document.querySelector('#fgs').click())}catch(e){}await pg.waitForTimeout(800);
ok(await pg.evaluate(()=>document.documentElement.classList.contains('kiso')),'kisoクラスがつく');
ok(await vis('mtB'),'基礎編タブは見える');
ok(await pg.evaluate(()=>![...document.querySelectorAll('#pills .stp')].some(e=>e.offsetParent)),'ホームのスタジオボタンは見えない');
for(const id of ['mtD','mtC','mtO','stCta','dcCta'])ok(!(await vis(id)),id+' は見えない');
ok(await pg.evaluate(()=>!(document.getElementById('dawf').offsetParent)),'#daw で開いてもDAWは出ない');
await pg.evaluate(()=>openDaw());await pg.waitForTimeout(500);ok(await pg.evaluate(()=>homeOn===true),'openDaw→ホーム');
await pg.evaluate(()=>startLesson(0));await pg.waitForTimeout(800);ok(!(await vis('stBtn')),'レッスン中のスタジオボタンも見えない');
await pg.goto('http://localhost:8765/preview/index.html');await pg.waitForTimeout(1200);
ok(await pg.evaluate(()=>document.documentElement.classList.contains('kiso')),'つぎに開いても基礎編だけのまま');
await pg.goto('http://localhost:8765/preview/index.html?all');await pg.waitForTimeout(1200);
ok(await pg.evaluate(()=>!document.documentElement.classList.contains('kiso')),'?all で元にもどる');
ok(await vis('mtD'),'元にもどるとDAW編タブが出る');
ok(errs.length===0,'ページエラー0件 '+errs.join(' | '));
console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
