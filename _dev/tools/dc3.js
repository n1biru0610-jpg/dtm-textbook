// お題の「メロディ」の数え方（和音は数えない）のテスト：node _dev/tools/dc3.js [ページ]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const PAGE=process.argv[2]||'preview/index.html';let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1366,height:768}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/supabase\.co|fonts\.googleapis/,r=>r.abort());await pg.goto('http://localhost:8765/'+PAGE);await pg.waitForTimeout(1200);
await pg.evaluate(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}document.querySelector('#fgs').click()});await pg.waitForTimeout(500);
await pg.evaluate(()=>{DAW_HTML=DAW_HTML.replace('function showStep(){','window.__g=function(c){return eval(c)};function showStep(){');openDaw()});await pg.waitForTimeout(1800);
const fr=await (await pg.$('#dawf')).contentFrame();const E=c=>fr.evaluate(c=>__g(c),c);await E("$('dfree').click()");await pg.waitForTimeout(600);
const mini=await pg.evaluate(()=>{var t=DCP.filter(function(x){return x.id==='mini'})[0];return {day:'x',id:t.id,title:t.title,desc:t.desc,conds:t.c.concat([dcC('bars4',{label:'4'})])}});
await E("T.length=0;chStart("+JSON.stringify(mini)+")");
// メロディ5音（1トラック）＋オルガンの和音3つ（9音）
await E("T.length=0;addTrack('メロディ','inst');T[0].clips=[{s:0,l:4,notes:[{s:0,p:72,l:4},{s:8,p:74,l:4},{s:16,p:76,l:4},{s:32,p:79,l:4},{s:48,p:72,l:8}]}];"
 +"addTrack('オルガン','inst');T[1].inst='tac:DrawbarOrgan';T[1].clips=[{s:0,l:4,notes:[{s:0,p:60,l:16},{s:0,p:64,l:16},{s:0,p:67,l:16},{s:16,p:62,l:16},{s:16,p:67,l:16},{s:16,p:69,l:16},{s:32,p:60,l:16},{s:32,p:64,l:16},{s:32,p:69,l:16}]}];renderTracks()");
const r=await E("(function(){var r=chJudge(CH.conds);return CH.conds.map(function(c,i){return c.t+':'+r[i]}).join(' ')})()");console.log('  ',r);
ok(/maxNotes:true/.test(r),'メロディ5音＋和音3つ → 「メロディは6音以下」が○（和音は数えない）');
await E("T[0].clips[0].notes.push({s:56,p:74,l:4},{s:60,p:72,l:4})");ok(/maxNotes:false/.test(await E("(function(){var r=chJudge(CH.conds);return CH.conds.map(function(c,i){return c.t+':'+r[i]}).join(' ')})()")),'メロディを7音にすると ×');
ok(await E("CH.conds.filter(function(c){return c.t==='maxNotes'})[0].label").then(x=>x.includes('和音は数えない')),'条件の文に「（和音は数えない）」');
// 和音の条件は今までどおり数える
ok(await E("chJudge([{t:'chord',n:3}])[0]")===true,'和音の条件は今までどおり（3回）');
// 2音の重なり（ハモリ）はメロディに数える
await E("T.length=0;addTrack('m','inst');T[0].clips=[{s:0,l:4,notes:[{s:0,p:60,l:4},{s:0,p:64,l:4}]}]");ok(await E("chJudge([{t:'mel',n:2}])[0]")===true,'2音の重なり（ハモリ）はメロディに数える');
ok(errs.length===0,'エラー0件 '+errs.slice(0,3));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
