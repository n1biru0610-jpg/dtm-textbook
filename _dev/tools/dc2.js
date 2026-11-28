// 新しい楽器のお題のテスト：node _dev/tools/dc2.js [ページ] [幅] [高さ]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const PAGE=process.argv[2]||'preview/index.html',W=+process.argv[3]||1366,H=+process.argv[4]||768;let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
const pg=await b.newPage({viewport:{width:W,height:H}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/supabase\.co|fonts\.googleapis|accounts\.google/,r=>r.abort());
await pg.goto('http://localhost:8765/'+PAGE,{waitUntil:'load'});await pg.waitForTimeout(1200);
await pg.evaluate(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}document.querySelector('#fgs').click()});await pg.waitForTimeout(600);
const th=await pg.evaluate(()=>['2026-11-29','2026-11-30','2026-12-05','2026-12-10','2026-12-15','2026-12-20','2026-12-25','2026-12-30'].map(d=>dcTheme(d).id).join(','));
ok(th==='wide,jazz,orch,cafe,march,pizz,marimba,kotori','今日（11/29）はこれまでどおり、11/30から新しいお題がまざる: '+th);
const old=await pg.evaluate(()=>{var r=[];for(var i=0;i<60;i++){var d=dcJst(new Date(Date.UTC(2026,9,1)+i*86400000));r.push(dcTheme(d).id)}return r.join(',')});
ok(!/jazz|orch|cafe|march|pizz|marimba|kotori/.test(old),'11/29より前の日のお題は変わらない');
await pg.evaluate(()=>{DAW_HTML=DAW_HTML.replace('function showStep(){','window.__g=function(c){return eval(c)};function showStep(){');openDaw()});await pg.waitForTimeout(1800);
const fh=await pg.$('#dawf');const fr=await fh.contentFrame();const E=c=>fr.evaluate(c=>__g(c),c);fr.on('pageerror',e=>errs.push('daw: '+e.message));
await E("$('dfree').click()");await pg.waitForTimeout(800);
for(const day of ['2026-11-30','2026-12-25']){
 const t=await pg.evaluate(d=>dcTheme(d),day);
 await E("T.length=0;chStart("+JSON.stringify(t)+");renderTracks();chUI()");await pg.waitForTimeout(500);
 await fr.evaluate(()=>document.getElementById('chBtn').click());await pg.waitForTimeout(500);
 ok(await E("!!$('chIc').querySelector('svg')"),t.id+'：お題カードに絵が出る');
 const btn=await fr.$('#chL .chAdd');const bt=btn?await btn.textContent():'';ok(!!btn,t.id+'：「'+bt+'」ボタンが出る');
 if(t.id==='jazz')await pg.screenshot({path:'/tmp/nmt/out/dc2.png'});
 if(btn){await btn.click();await pg.waitForTimeout(1500)}
 const want=t.conds.filter(c=>c.t==='inst')[0];const last=await E("T[T.length-1].inst");ok(want.ks.indexOf(last)>=0,t.id+'：楽器のトラックができる（'+last+'）');
 const idx=t.conds.indexOf(t.conds.filter(c=>c.t==='inst')[0]);
 await E("T[T.length-1].clips=[{s:0,l:4,notes:[{s:0,p:60,l:4}]}];renderTracks();chUI();chList()");await pg.waitForTimeout(300);
 ok(await E("chJudge(CH.conds)["+idx+"]")===true,t.id+'：音を置くと楽器の条件が○');
 ok(!(await E("!!$('chL').children["+idx+"].querySelector('.chAdd')")),t.id+'：○になったら追加ボタンは消える');
 await E("chX&&$('chX').click()");}
// これまでのお題：エレピ（rain）・サーカスも TAC の楽器で○になる
ok(await E("CH.conds=[{t:'inst',k:'ep',ks:['tac:FMElectricPiano']}];T.length=0;addInst('tac:FMElectricPiano');T[0].clips=[{s:0,l:4,notes:[{s:0,p:60,l:4}]}];chJudge(CH.conds)[0]"),'「あめの まど」：FMエレクトリックピアノで○');
ok(await E("CH.conds=[{t:'inst',k:'bell'}];T[0].inst='tac:Marimba';chJudge(CH.conds)[0]"),'種類の条件（きらきら）：マリンバで○');
ok(await E("CH.conds=[{t:'inst',k:'bell'}];T[0].inst='bell';chJudge(CH.conds)[0]"),'前の音（ベル）の曲も○のまま');
ok(errs.length===0,'エラー0件 '+errs.slice(0,3));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
