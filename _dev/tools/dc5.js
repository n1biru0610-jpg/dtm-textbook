// ぜんぶ○でなくても提出できるかのテスト：node _dev/tools/dc5.js [ページ] [幅] [高さ]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const PAGE=process.argv[2]||'preview/index.html',W=+process.argv[3]||1366,H=+process.argv[4]||768;let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const posts=[];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const c=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});
const hd={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
await c.route(/googleapis|gstatic/,r=>r.abort());
await c.route(/supabase\.co/,async r=>{const u=r.request().url(),m=r.request().method();if(m==='OPTIONS')return r.fulfill({status:200,headers:hd,body:''});
 if(/daily_entries/.test(u)&&m==='POST'){posts.push(JSON.parse(r.request().postData()));return r.fulfill({status:201,headers:hd,body:''})}
 return r.fulfill({status:200,contentType:'application/json',headers:hd,body:'[]'})});
await c.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8765/'+PAGE);await pg.waitForTimeout(1200);await pg.evaluate(()=>document.querySelector('#fgs').click());await pg.waitForTimeout(800);
await pg.evaluate(()=>{try{dcClose()}catch(e){}DAW_HTML=DAW_HTML.replace('function showStep(){','window.__g=function(c){return eval(c)};function showStep(){');dcStart()});await pg.waitForTimeout(2500);
const fr=await (await pg.$('#dawc')).contentFrame();const E=c=>fr.evaluate(c=>__g(c),c);fr.on('pageerror',e=>errs.push('daw: '+e.message));
await E("T[0].clips=[{s:0,l:4,notes:[{s:0,p:0,l:1},{s:16,p:0,l:1}]}];renderTracks();chUI()");
await fr.evaluate(()=>document.getElementById('chBtn').click());await pg.waitForTimeout(500);
const r=await E("chJudge(CH.conds).filter(Boolean).length+'/'+CH.conds.length");
const sub=await fr.$('#chSub');ok(sub&&await sub.isVisible(),'ぜんぶ○でなくても「提出する」が出る: '+(sub?await sub.textContent():'')+' ('+r+')');
ok((await E("$('chS').textContent")).includes('ぜんぶ○でなくても'),'カードに「ぜんぶ○でなくても出せる」');
await pg.screenshot({path:'/tmp/nmt/out/dc5a.png'});
await sub.click();await pg.waitForTimeout(800);ok(posts.length===0&&(await E("$('chS').textContent")).includes('もう一度'),'1回目は確かめるだけ（まだ送らない）');
ok((await sub.textContent()).includes('このまま提出する'),'ボタンが「このまま提出する」に');
await sub.click();await pg.waitForTimeout(2500);ok(posts.length===1&&posts[0].ok<posts[0].total,'2回目で送られる（'+(posts[0]?posts[0].ok+'/'+posts[0].total:'')+'）');
const msg=await E("$('chS').textContent");ok(/出せたよ/.test(msg),'「出せたよ」: '+msg.slice(0,40));
await pg.screenshot({path:'/tmp/nmt/out/dc5b.png'});
ok(errs.length===0,'エラー0件 '+errs.slice(0,3));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
