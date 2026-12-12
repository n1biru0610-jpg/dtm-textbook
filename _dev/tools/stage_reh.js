// 1-2 リハーサルのテスト
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1440,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.route(/fonts\.g/,r=>r.abort());
const S=process.argv[2]||'';const on=id=>pg.evaluate(i=>document.getElementById(i).classList.contains('on'),id);
await pg.goto('http://localhost:8765/preview/stage/');await pg.click('#startBtn');await pg.waitForTimeout(400);await pg.click('#skip');await pg.click('#goBtn');await pg.waitForTimeout(1500);
await pg.click('#listenBtn');await pg.waitForTimeout(3000);await pg.click('#stopBtn');await pg.waitForTimeout(1000);
ok(await pg.evaluate(()=>!!document.getElementById('toTalk')),'終わりの画面に「つぎへ」');await pg.click('#toTalk');await pg.waitForTimeout(800);
ok(await on('sTalk'),'終演後の会話');const lines=[];for(let i=0;i<5;i++){lines.push(await pg.evaluate(()=>document.getElementById('talkTx').textContent));await pg.click('#talk');await pg.waitForTimeout(150)}
ok(lines.some(l=>/作曲担当/.test(l)),'「作曲担当がいなくなった」が出る');if(S)await pg.screenshot({path:S+'/talk.png'});
await pg.waitForTimeout(2500);ok(await on('sReh'),'リハーサル画面（サビがループ）');
const slope=k=>pg.evaluate(k=>+document.getElementById('fr_'+k).getAttribute('slope'),k);
ok(await slope('dr')>0.8,'最初はドラムに明かり');
await pg.click('#m_dr');await pg.waitForTimeout(1800);
ok(await slope('dr')<0.3,'ドラムを押すと明かりが消える');ok(/リズム/.test(await pg.evaluate(()=>document.getElementById('rehFb').textContent)),'お題1クリア：ドラムを消す');
if(S)await pg.screenshot({path:S+'/reh.png'});
const nxt=async()=>{await pg.click('#rehNext');await pg.waitForTimeout(300)};
await nxt();await pg.click('#m_vo');await pg.click('#m_gt');await pg.waitForTimeout(300);ok(/土台/.test(await pg.evaluate(()=>document.getElementById('rehFb').textContent)),'お題2クリア：ベースだけ');
await nxt();await pg.click('#m_ba');await pg.click('#m_vo');await pg.waitForTimeout(300);ok(/鼻歌/.test(await pg.evaluate(()=>document.getElementById('rehFb').textContent)),'お題3クリア：メロディだけ');
await nxt();await pg.click('#m_vo');await pg.click('#m_gt');await pg.waitForTimeout(300);ok(/雰囲気/.test(await pg.evaluate(()=>document.getElementById('rehFb').textContent)),'お題4クリア：ギターだけ');
await nxt();for(const k of ['vo','ba','dr'])await pg.click('#m_'+k);await pg.waitForTimeout(300);ok(/4つそろうと/.test(await pg.evaluate(()=>document.getElementById('rehFb').textContent)),'お題5クリア：全員もどす');
await pg.click('#rehNext');await pg.waitForTimeout(600);ok(await on('sTalk'),'最後の会話');for(let i=0;i<3;i++){await pg.click('#talk');await pg.waitForTimeout(150)}
await pg.waitForTimeout(800);ok(/第2章/.test(await pg.evaluate(()=>document.getElementById('rehMs').textContent)),'クリア→第2章へ');
ok(errs.length===0,'エラー0件 '+errs.join('|'));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
