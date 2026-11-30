// 楽器のドラッグ＆ドロップのテスト：node _dev/tools/dd.js [ページ] [幅] [高さ]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const PAGE=process.argv[2]||'preview/index.html',W=+process.argv[3]||1366,H=+process.argv[4]||768;let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:W,height:H}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/supabase\.co|fonts\.googleapis/,r=>r.abort());await pg.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
await pg.goto('http://localhost:8765/'+PAGE);await pg.waitForTimeout(1200);await pg.evaluate(()=>document.querySelector('#fgs').click());await pg.waitForTimeout(500);
await pg.evaluate(()=>{DAW_HTML=DAW_HTML.replace('function showStep(){','window.__g=function(c){return eval(c)};function showStep(){');openDaw()});await pg.waitForTimeout(1800);
const fh=await pg.$('#dawf');const fr=await fh.contentFrame();const E=c=>fr.evaluate(c=>__g(c),c);fr.on('pageerror',e=>errs.push('daw: '+e.message));
await E("$('dfree').click()");await pg.waitForTimeout(800);
const box=await fh.boundingBox();
const itemPt=async name=>{const r=await fr.evaluate(n=>{var it=[...document.querySelectorAll('#brw .bi')].filter(x=>x.querySelector('b').textContent.trim().endsWith(n))[0];if(!it)return null;it.scrollIntoView({block:'center'});var q=it.querySelector('.bt').getBoundingClientRect();return {x:q.left+20,y:q.top+q.height/2}},name);return r&&{x:box.x+r.x,y:box.y+r.y}};
const elPt=async(sel,dy)=>{const r=await fr.evaluate(([s,dy])=>{var e=document.querySelector(s);if(!e)return null;var q=e.getBoundingClientRect();return {x:q.left+Math.min(80,q.width/2),y:q.top+(dy==null?q.height/2:dy)}},[sel,dy]);return r&&{x:box.x+r.x,y:box.y+r.y}};
const drag=async(a,z)=>{await pg.mouse.move(a.x,a.y);await pg.mouse.down();await pg.mouse.move(a.x-30,a.y,{steps:4});await pg.mouse.move(z.x,z.y,{steps:12});await pg.waitForTimeout(150);const mk=await fr.evaluate(()=>[document.querySelectorAll('.brHot').length,document.querySelectorAll('.brBad').length,!!document.querySelector('.brGhost')]);await pg.mouse.up();await pg.waitForTimeout(600);return mk};
await pg.screenshot({path:'/tmp/nmt/out/dd0.png'});const n0=await E("T.length");ok(await E("T[0].kind")==='drum','はじめはドラムのトラック1つ（'+n0+'）');
// 1 空いているところへ → 新しいトラック
let a=await itemPt('マリンバ');const lanes=await fr.evaluate(()=>{var q=document.getElementById('lanes').getBoundingClientRect();return {x:q.left+300,y:q.bottom-60}});
let mk=await drag(a,{x:box.x+lanes.x,y:box.y+lanes.y});ok(mk[2]&&mk[0]>0,'ドラッグ中は楽器名のふだと、ドロップ先の点線が出る '+JSON.stringify(mk));
ok(await E("T.length")===n0+1&&await E("T[T.length-1].inst")==='tac:Marimba','空いているところにドロップ → マリンバのトラックができる');
await pg.screenshot({path:'/tmp/nmt/out/dd1.png'});
// 2 楽器トラックへ → 差しかえ
const li=n0;a=await itemPt('チェロ');let z=await elPt('#tlist .tr:nth-child('+(li+1)+')');mk=await drag(a,z);
ok(await E("T["+li+"].inst")==='tac:CelloSection'&&await E("T.length")===n0+1,'楽器トラックにドロップ → 音がチェロに差しかわる（トラックは増えない）');
// 3 ドラムキットをドラムトラックへ
a=await itemPt('SYNTHKIT');z=await elPt('#lanes .lane[data-i="0"]');mk=await drag(a,z);ok(await E("T[0].tk")===2,'ドラムのレーンに SYNTHKIT → キットが差しかわる');
// 4 楽器をドラムトラックへ → ことわる
a=await itemPt('フルート');z=await elPt('#tlist .tr:nth-child(1)');mk=await drag(a,z);ok(mk[1]>0,'合わないトラックの上は赤い点線');
ok(await E("T[0].kind==='drum'&&T[0].inst===undefined&&T.length==="+(n0+1)),'楽器をドラムトラックにドロップしても変わらない');
// 5 ボタン（▶・＋追加）はこれまでどおり
await fr.evaluate(()=>{var it=[...document.querySelectorAll('#brw .bi')].filter(x=>x.querySelector('b').textContent.trim().endsWith('オルガン'))[0];it.querySelector('.ad').click()});await pg.waitForTimeout(500);
ok(await E("T[T.length-1].inst")==='tac:DrawbarOrgan','「＋ 追加」ボタンもこれまでどおり');
ok((await E("$('brw').textContent")).includes('ドラッグでトラックへ'),'ブラウザに「ドラッグでトラックへ」');
ok(errs.length===0,'エラー0件 '+errs.slice(0,3));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
