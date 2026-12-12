// サビの演出とライトのちらつきのテスト（?t=62 から再生）
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1440,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.route(/fonts\.g/,r=>r.abort());
await pg.goto('http://localhost:8765/preview/stage/?t=62');await pg.click('#startBtn');await pg.waitForTimeout(400);await pg.click('#skip');await pg.click('#goBtn');await pg.waitForTimeout(1500);await pg.click('#listenBtn');
await pg.waitForTimeout(4500);ok(!(await pg.evaluate(()=>document.getElementById('app').classList.contains('sabi'))),'サビ前は後ろライトなし');
const dk=await pg.evaluate(()=>+document.getElementById('dark').style.opacity);ok(dk>0.2,'ビルドアップ後半でゆっくり暗くなる（暗さ '+dk+'）');
const xs=[];for(let i=0;i<20;i++){xs.push(await pg.evaluate(()=>+document.getElementById('fr_vo').getAttribute('slope')));await pg.waitForTimeout(100)}
ok(Math.max(...xs)-Math.min(...xs)<0.15,'ボーカルのライトがちらつかない（2秒間の幅 '+(Math.max(...xs)-Math.min(...xs)).toFixed(2)+'）');
await pg.waitForTimeout(2500);
ok(await pg.evaluate(()=>document.getElementById('app').classList.contains('sabi')),'サビで後ろのライトがつく');
ok(/サビ/.test(await pg.evaluate(()=>document.getElementById('msg').textContent)),'サビの字幕');
ok(await pg.evaluate(()=>+document.getElementById('dark').style.opacity===0),'サビでパッと明るくなる');
await pg.waitForTimeout(1200);if(process.argv[2])await pg.screenshot({path:process.argv[2]});
const up=await pg.evaluate(()=>[...document.querySelectorAll('#crowd .aB')].filter(g=>+/translate\(26 (-?[0-9.]+)/.exec(g.getAttribute('transform'))[1]<110).length);ok(up>=2,'サビで観客の手が上がる（'+up+'人）');
await pg.waitForTimeout(2500);ok(await pg.evaluate(()=>!/scale\(2\.4\)/.test(document.getElementById('stage').style.transform)),'サビ1回し目はみんなを引きで見る');
await pg.waitForTimeout(6500);ok(await pg.evaluate(()=>/scale\(2\.4\)/.test(document.getElementById('stage').style.transform)&&document.getElementById('inWho').textContent==='ドラム'),'サビ2回し目でドラムの顔にアップ');
if(process.argv[3])await pg.screenshot({path:process.argv[3]});
ok(await pg.evaluate(()=>+document.getElementById('fr_dr').getAttribute('slope')>0.8&&+document.getElementById('fr_vo').getAttribute('slope')<0.3),'ドラム紹介中はドラムの人だけ明かり');
ok(await pg.evaluate(()=>document.getElementById('intro').classList.contains('on')),'アップ中は説明がずっと出ている');
await pg.waitForTimeout(5000);ok(await pg.evaluate(()=>document.getElementById('inWho').textContent==='ドラム'&&/scale\(2\.4\)/.test(document.getElementById('stage').style.transform)),'サビの終わりまでドラム');
ok(errs.length===0,'エラー0件 '+errs.join(' | '));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
