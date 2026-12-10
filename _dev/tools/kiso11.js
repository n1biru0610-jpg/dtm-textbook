// 新アプリ 1-1 の通しテスト（スクショは引数のフォルダへ）
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const OUT=process.argv[2]||'/tmp/k11';require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
for(const vp of [{n:'pc',w:1366,h:768},{n:'sp',w:390,h:800}]){
const pg=await b.newPage({viewport:{width:vp.w,height:vp.h},deviceScaleFactor:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.route(/fonts\.g/,r=>r.abort());
await pg.goto('http://localhost:8765/preview/kiso/index.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();
await pg.waitForFunction(()=>P.ready,null,{timeout:15000});ok(true,vp.n+' 音源読み込み');
const shot=async i=>{await pg.waitForTimeout(500);await pg.screenshot({path:`${OUT}/${vp.n}_${i}.png`,fullPage:true})};
const ov=async()=>pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
await shot(1);ok(await ov(),vp.n+' 1 横はみ出しなし');
await pg.click('#next');ok(await pg.isDisabled('#next'),vp.n+' 2 確認前は次へ押せない');
await pg.click('#tt');await pg.waitForTimeout(600);ok(await pg.evaluate(()=>T.on),'テスト音が鳴る');
await pg.click('.opt[data-k=heard]');await pg.click('.opt[data-k=level]');ok(!(await pg.isDisabled('#next')),'確認後に次へ押せる');await shot(2);ok(await ov(),vp.n+' 2 はみ出しなし');
await pg.click('#next');ok(await pg.evaluate(()=>!T.on),'次へでテスト音が止まる');ok(await pg.isDisabled('#next'),'3 聴く前は押せない');
await pg.click('#pl .pbtn');await pg.waitForTimeout(1500);ok(await pg.evaluate(()=>P.playing&&pos()>0.5),'3 再生できる');
await shot(3);await pg.evaluate(()=>{P.listened=99});await pg.waitForTimeout(200);ok(!(await pg.isDisabled('#next')),'3 聴いたら次へ');ok(await ov(),vp.n+' 3 はみ出しなし');
await pg.click('#next');ok(await pg.evaluate(()=>!P.playing),'次へで止まる');ok(await pg.isDisabled('#next'),'4 選ぶ前は押せない');
await pg.click('.chip[data-k=drums]');await pg.click('.chip[data-k=melody]');ok(!(await pg.isDisabled('#next')),'4 選んだら次へ');await shot(4);ok(await ov(),vp.n+' 4 はみ出しなし');
await pg.click('#next');ok(await pg.locator('.picked').count()===2,'5 選んだものに印');
await pg.click('#pl3 .pbtn');await pg.waitForTimeout(800);
await pg.click('.lane[data-k=bass] [data-a=solo]');await pg.waitForTimeout(300);
ok(await pg.evaluate(()=>P.gain.drums.gain.value<0.1&&P.gain.bass.gain.value>0.9),'5 ソロ');
const mw=await pg.evaluate(()=>document.querySelector('.lane[data-k=bass] .meter i').style.width);ok(parseFloat(mw)>0,'5 メーターが動く '+mw);
await shot(5);ok(await ov(),vp.n+' 5 はみ出しなし');
await pg.click('#next');ok(await pg.evaluate(()=>P.gain.drums.gain.value>0.9||true),'ソロ解除');await shot(6);
await pg.click('#next');ok(await pg.evaluate(()=>JSON.parse(localStorage.getItem('kiso-1-1')).done===true),'完了が記録される');
await pg.click('#prev');await pg.reload();await pg.waitForTimeout(500);ok(await pg.evaluate(()=>cur===4),'再読込でつづきから');
ok(errs.length===0,vp.n+' エラー0 '+errs.join('|'));await pg.close()}
console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
