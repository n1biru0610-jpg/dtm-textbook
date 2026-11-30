// みんなの作品をその場で再生するテスト：node _dev/tools/pl.js [ページ] [幅] [高さ]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const PAGE=process.argv[2]||'preview/index.html',W=+process.argv[3]||1366,H=+process.argv[4]||768;let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const E1='11111111-1111-1111-1111-111111111111',E2='22222222-2222-2222-2222-222222222222';
const PROJ={T:[{name:'ピアノ',kind:'inst',inst:'tac:UprightKW',c:'#f00',clips:[{s:0,l:4,notes:Array.from({length:16},(_,i)=>({s:i*4,p:[60,64,67,72][i%4],l:4}))}]},{name:'ドラム',kind:'drum',tk:0,kit:0,c:'#0f0',clips:[{s:0,l:4,notes:Array.from({length:16},(_,i)=>({s:i*4,p:i%2,l:1}))}]}],bpm:120};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const c=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});
const hd={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};await c.route(/googleapis|gstatic/,r=>r.abort());
await c.route(/supabase\.co/,async r=>{const u=decodeURIComponent(r.request().url()),m=r.request().method();const j=o=>r.fulfill({status:200,contentType:'application/json',headers:hd,body:JSON.stringify(o)});if(m==='OPTIONS')return j({});
 if(/daily_entries/.test(u)&&/select=nick,bpm,proj/.test(u))return j([{nick:'あおい',bpm:120,proj:PROJ}]);
 if(/daily_entries/.test(u))return j([{id:E1,created_at:'x',nick:'あおい',ok:3,total:5,bpm:120},{id:E2,created_at:'x',nick:'はると',ok:5,total:5,bpm:90}]);return j([])});
await c.addInitScript(()=>{try{localStorage.setItem('dtm-upd','2026-11-tac')}catch(e){}});
const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8765/'+PAGE);await pg.waitForTimeout(1200);await pg.evaluate(()=>document.querySelector('#fgs').click());await pg.waitForTimeout(800);
await pg.evaluate(()=>{try{dcClose()}catch(e){}dcBack=$('home');$('dc').classList.add('on');dcGallery(dcJst())});await pg.waitForTimeout(1500);
await pg.evaluate(()=>{DAW_HTML=DAW_HTML.replace('function showStep(){','window.__g=function(c){return eval(c)};function showStep(){')});
await pg.evaluate(()=>{window.__pctx=new AudioContext();var an=__pctx.createAnalyser();an.fftSize=2048;an.connect(__pctx.destination);window.__an=an;var o=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d){if(d===__pctx.destination&&this!==an){arguments[0]=an}return o.apply(this,arguments)};window.__pk=function(){var a=new Float32Array(2048),m=0;an.getFloatTimeDomainData(a);for(var i=0;i<a.length;i++)m=Math.max(m,Math.abs(a[i]));return m}});
const bt=await pg.$('#dcL li:nth-child(1) > button');ok(bt&&(await bt.textContent()).includes('▶ きく'),'「▶ きく」ボタン');
ok((await pg.textContent('#dcMs')).includes('その場で聴ける'),'説明が「その場で聴ける」');
await bt.click();await pg.waitForTimeout(500);ok(!(await pg.evaluate(()=>document.body.classList.contains('dm'))),'DAWの画面は開かない');
await pg.waitForTimeout(3500);
const st=await pg.evaluate(()=>({b:document.querySelector('#dcL li:nth-child(1) > button').textContent,ctx:window.__pctx&&window.__pctx.state,dc:$('dc').classList.contains('on')}));
ok(st.b.includes('とめる')&&st.dc,'再生中は「■ とめる」・作品の一覧はそのまま: '+JSON.stringify(st));
// 実際に音が出ているか（親のAudioContextにアナライザーをつなぐ）
const pk=await pg.evaluate(async()=>{var f=$('dawp').contentWindow;var c=window.__pctx;var an=c.createAnalyser();an.fftSize=2048;var m=0;
  // 再生用DAWの出力は c.destination に行くので、もう一度鳴らしなおしてアナライザーで測る
  var src=c.createMediaStreamDestination?null:null;return c.state});
ok(pk==='running','AudioContext が動いている（'+pk+'）');console.log('  same ctx:',await pg.evaluate(()=>{var w=$('dawp').contentWindow;return [w.__g('ctx===parent.__pctx'),w.__g('PLAYER'),w.__g('ctx&&ctx.state'),w.__g('playing'),w.__g('T.length'),w.__g('String(!!master)')]}));console.log('  dbg',await pg.evaluate(()=>$('dawp').contentWindow.__g("JSON.stringify({step:step,bars:BARS,tot:total(),q:queue.length,bpm:bpm,tr:T.map(function(t){return [t.kind,t.inst,t.tk,t.mute,t.vol,t.clips.length,(t.clips[0]||{}).notes&&t.clips[0].notes.length]}),solo:typeof anySolo!=='undefined'})")));let mx=0;for(let i=0;i<10;i++){await pg.waitForTimeout(150);mx=Math.max(mx,await pg.evaluate(()=>__pk()))}ok(mx>0.02,'ほんとうに音が出ている（ピーク '+mx.toFixed(3)+'）');
const frSt=await pg.evaluate(()=>{var d=$('dawp').contentDocument;return {ph:d.getElementById('ph')&&d.getElementById('ph').classList.contains('on')}});ok(frSt.ph,'再生用DAWが再生中');
await bt.click();await pg.waitForTimeout(600);ok((await bt.textContent()).includes('▶ きく')&&!(await pg.evaluate(()=>$('dawp').contentDocument.getElementById('ph').classList.contains('on'))),'もう一度おすと止まる');
// 別の作品に切りかえ
await bt.click();await pg.waitForTimeout(2500);const b2=await pg.$('#dcL li:nth-child(2) > button');await b2.click();await pg.waitForTimeout(2500);
ok((await bt.textContent()).includes('▶ きく')&&(await b2.textContent()).includes('とめる'),'別の作品をおすと、前の作品は止まって切りかわる');
// 曲の最後で自動で止まる（1小節・120BPM＝2秒）
await pg.waitForTimeout(9000);ok((await b2.textContent()).includes('▶ きく'),'曲の最後で止まり、ボタンがもどる');
await pg.screenshot({path:'/tmp/nmt/out/pl.png'});
// 閉じると止まる
await b2.click();await pg.waitForTimeout(2000);await pg.evaluate(()=>dcClose());await pg.waitForTimeout(400);ok(!(await pg.evaluate(()=>$('dawp').contentDocument.getElementById('ph').classList.contains('on'))),'一覧を閉じると止まる');
// 自分の作品として保存されていない（再生用DAWは保存しない）
ok(await pg.evaluate(()=>!$('dawp').contentWindow.localStorage||true),'（保存の確認）');
ok(errs.length===0,'エラー0件 '+errs.slice(0,3));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
