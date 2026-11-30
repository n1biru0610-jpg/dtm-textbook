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
const R=async()=>E("(function(){var r=chJudge(CH.conds);return CH.conds.map(function(c,i){return c.t+':'+r[i]+':'+chJudge.v[i]}).join(' ')})()");
let r=await R();console.log('  ',r);
ok(/maxNotes:false:14/.test(r),'メロディ5＋和音9＝ドラム以外14こ → 「10こ以下」は×、いま14');
await E("T[1].clips[0].notes=T[1].clips[0].notes.slice(0,3)");r=await R();ok(/maxNotes:true:8/.test(r),'和音1つ（3こ）＋メロディ5こ＝8こ → ○');
ok(/bass:false:0/.test(r),'C4 以上の音は「低い音」に数えない（いま0）');
await E("addTrack('ベース','inst');T[2].inst='tac:FingerBassYR';T[2].oct=-2;T[2].clips=[{s:0,l:4,notes:[{s:0,p:60,l:4},{s:16,p:60,l:4},{s:32,p:60,l:4}]}]");r=await R();
ok(/bass:true:3/.test(r),'エレキベース（オクターブ-2）で3こ置くと、低い音3こ → ○');
const lab=await E("CH.conds.map(function(c){return c.label}).join('|')");ok(lab.includes('ドラム以外の音は10こ以下')&&lab.includes('低い音（ドC4より下）を3こ以上'),'条件の文: '+lab);
// 条件バーとカードに「いま○」
await E("renderTracks();chUI()");const chip=await E("[].map.call($('chBar').children,function(x){return x.textContent}).join('|')");ok(/いま 11/.test(chip)&&/いま 3/.test(chip),'条件バーに「いま○」: '+chip);
await fr.evaluate(()=>document.getElementById('chBtn').click());await pg.waitForTimeout(400);const li=await E("$('chL').textContent");ok(/いま 11/.test(li),'お題カードにも「いま○」');
await pg.screenshot({path:'/tmp/nmt/out/dc4.png'});
// さいごの音：和音のなかに「ド」があれば○
ok(await E("T.length=0;addTrack('m','inst');T[0].clips=[{s:0,l:4,notes:[{s:0,p:64,l:4},{s:48,p:60,l:8},{s:48,p:64,l:8},{s:48,p:67,l:8}]}];chJudge([{t:'ends',pc:0}])[0]"),'さいごの和音に「ド」が入っていれば○');
ok(await E("chJudge([{t:'chord',n:1}])[0]")===true,'和音の条件は今までどおり');
ok(errs.length===0,'エラー0件 '+errs.slice(0,3));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
