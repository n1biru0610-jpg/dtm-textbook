// 問い合わせ対応（12/04）のテスト：node _dev/tools/rp1.js [ページ] [幅] [高さ]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const PAGE=process.argv[2]||'preview/index.html',W=+process.argv[3]||1280,H=+process.argv[4]||655;let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:W,height:H}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/supabase\.co|fonts\.googleapis/,r=>r.abort());await pg.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
await pg.goto('http://localhost:8765/'+PAGE);await pg.waitForTimeout(1200);await pg.evaluate(()=>document.querySelector('#fgs').click());await pg.waitForTimeout(500);
ok(await pg.evaluate(()=>getComputedStyle(document.documentElement).touchAction)==='manipulation','親ページ：ダブルタップで拡大しない（touch-action）');
await pg.evaluate(()=>{DAW_HTML=DAW_HTML.replace('function showStep(){','window.__g=function(c){return eval(c)};function showStep(){');openDaw()});await pg.waitForTimeout(1800);
const fh=await pg.$('#dawf');const fr=await fh.contentFrame();const E=c=>fr.evaluate(c=>__g(c),c);fr.on('pageerror',e=>errs.push('daw: '+e.message));const box=await fh.boundingBox();
ok(await fr.evaluate(()=>getComputedStyle(document.documentElement).touchAction)==='manipulation','DAW：ダブルタップで拡大しない');
// D-60：置いたまま右へドラッグでのばす
let i=await E("LES.map(function(l){return l.id}).indexOf('D-60')");await E("startLesson("+i+")");await pg.waitForTimeout(6000);
await E("$('play').click()");await pg.waitForTimeout(1200);await E("if(playing)$('play').click()");await E("$('cnext').click()");await pg.waitForTimeout(1200);
ok(await E("stp")===1,'D-60 の2ステップ目');ok((await E("LES[cur].steps[1].say")).includes('右へドラッグ'),'説明に「置いたまま右へドラッグ」');
const pt=async(st,p)=>{const m=await E("(function(){var e=document.getElementById('escroll');e.scrollTop=Math.max(0,(P_HI-"+p+")*RH-e.clientHeight/2);var r=document.getElementById('grid').getBoundingClientRect();return {x:r.left+"+st+"*cw+cw*.5,y:r.top+(P_HI-"+p+")*RH+RH/2,cw:cw}})()");return {x:box.x+m.x,y:box.y+m.y,cw:m.cw}};
let a=await pt(16,60);await pg.mouse.move(a.x,a.y);await pg.mouse.down();await pg.mouse.move(a.x+a.cw*7,a.y,{steps:8});await pg.mouse.up();await pg.waitForTimeout(400);
let L=await E("(openClip.notes.filter(function(n){return n.s===16&&n.p===60})[0]||{}).l");ok(L===8,'ド を置いたまま右へドラッグ → 8マスにのびる（'+L+'）');
// 右はしをドラッグして、さらにのばす
let e1=await pt(16,60);const ex=e1.x+(8-0.5)*e1.cw-2;await pg.mouse.move(ex,e1.y);await pg.mouse.down();await pg.mouse.move(ex+e1.cw*8,e1.y,{steps:8});await pg.mouse.up();await pg.waitForTimeout(400);
L=await E("(openClip.notes.filter(function(n){return n.s===16&&n.p===60})[0]||{}).l");ok(L===16,'右はしをドラッグ → 16マス（'+L+'）');
ok(await E("openClip.notes.filter(function(n){return n.s===16&&n.p===60}).length")===1,'のばしても音は消えない・ふえない');
// ふつうのクリックで置く・消すは今までどおり
a=await pt(16,63);await pg.mouse.click(a.x,a.y);await pg.waitForTimeout(300);ok(await E("openClip.notes.some(function(n){return n.s===16&&n.p===63})"),'クリックで置ける');
a=await pt(16,67);await pg.mouse.click(a.x,a.y);await pg.waitForTimeout(800);ok(await E("confirming"),'ド・ミ♭・ソ で ✓（ステップが進む）');
a=await pt(16,63);await pg.mouse.click(a.x,a.y);await pg.waitForTimeout(300);ok(!(await E("openClip.notes.some(function(n){return n.s===16&&n.p===63})")),'置いた音をクリックすると消える（今までどおり）');
// D-66：先に押しすぎても進める
i=await E("LES.map(function(l){return l.id}).indexOf('D-66')");await E("startLesson("+i+")");await pg.waitForTimeout(6000);
await E("$('cnext').click()");await pg.waitForTimeout(1000);await E("$('play').click()");await pg.waitForTimeout(1200);await E("if(playing)$('play').click()");await E("$('cnext').click()");await pg.waitForTimeout(1200);
await E("$('blkBtn').click()");await pg.waitForTimeout(300);await E("$('blkBtn').click()");await pg.waitForTimeout(600);ok(await E("allEnd()")===8,'3ステップ目で2回おして、もう8小節');
await E("$('cnext').click()");await pg.waitForTimeout(1200);ok(await E("stp")===3,'4ステップ目へ');
await E("$('blkBtn').click()");await pg.waitForTimeout(800);ok(await E("confirming")===true,'もう8小節でも、ぜんぶ複製をおせば進める（'+await E("$('toast').textContent")+'）');
// 元にもどす／やり直すボタン

ok(await fr.evaluate(()=>!!document.getElementById('tUndo')&&document.getElementById('tUndo').offsetParent!==null),'ツールバーに「元にもどす」ボタン');
const n0=await E("allEnd()");await E("$('blkBtn').click()");await pg.waitForTimeout(300);
await E("T[0].clips.pop()");await pg.mouse.click(box.x+5,box.y+300);await pg.waitForTimeout(200);const n1=await E("T[0].clips.length");
await fr.click('#tUndo');await pg.waitForTimeout(400);const n2=await E("T[0].clips.length");ok(n2===n1+1,'「元にもどす」で1つ前にもどる（'+n1+'→'+n2+'）');
await fr.click('#tRedo');await pg.waitForTimeout(400);ok(await E("T[0].clips.length")===n1,'「やり直す」で元にもどる');
await pg.screenshot({path:'/tmp/claude-0/-home-claude/a087f8c1-76c7-508e-881a-1e89c506a3c0/scratchpad/rp1.png'});
ok(errs.length===0,'エラー0件 '+errs.slice(0,3));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
