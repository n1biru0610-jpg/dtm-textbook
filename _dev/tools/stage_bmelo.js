// Bメロ〜ギター、ラスサビの解説のテスト
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const zoom=p=>p.evaluate(()=>/scale\(2\.4\)/.test(document.getElementById('stage').style.transform));
const who=p=>p.evaluate(()=>document.getElementById('inWho').textContent);
async function open(t){const pg=await b.newPage({viewport:{width:1440,height:900}});pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));await pg.route(/fonts\.g/,r=>r.abort());
 await pg.goto('http://localhost:8765/preview/stage/?t='+t);await pg.click('#startBtn');await pg.waitForTimeout(400);await pg.click('#skip');await pg.click('#goBtn');await pg.waitForTimeout(1500);await pg.click('#listenBtn');return pg}
// 28秒から：ボーカル→引き→ベース（ベースが入るところ）、53秒で引き→ギター
let pg=await open(34);await pg.waitForTimeout(1300+2500);ok(await zoom(pg)&&await who(pg)==='ボーカル','Aメロ前半はボーカル');
await pg.waitForTimeout(2800);ok(!(await zoom(pg)),'ボーカルのあと一度引く（39.1秒）');
await pg.waitForTimeout(5000);ok(await zoom(pg)&&await who(pg)==='ベース','Bメロの頭（44.65秒）でベースにアップ');
const ph=await pg.evaluate(()=>{const r=[];document.querySelectorAll('#crowd > g').forEach(g=>{if(g.querySelector('.aB rect[fill="#CFE8FF"]')){const m=/translate\((\d+)/.exec(g.getAttribute('transform'));r.push(+m[1])}});return r});
ok(ph.every(x=>x<420||x>860),'スマホは端の人だけ（x='+ph.join(',')+'）');
await pg.waitForTimeout(11800);ok(await zoom(pg)&&await who(pg)==='ギター','ギターが入るところでギター');
ok(pg.errs.length===0,'エラー0件 '+pg.errs.join('|'));await pg.close();
// 88秒から：ラスサビは引きで解説
let pg2=await open(88);pg=pg2;await pg.waitForTimeout(1300+3500);ok(!(await zoom(pg)),'ラスサビは引き');
const t1=await pg.evaluate(()=>document.getElementById('outro').textContent);ok(/4つの要素/.test(t1),'解説「'+t1+'」');
await pg.waitForTimeout(4500);const t2=await pg.evaluate(()=>document.getElementById('outro').textContent);ok(/このアプリでは/.test(t2),'解説「'+t2+'」');
if(process.argv[2])await pg.screenshot({path:process.argv[2]});
ok(pg.errs.length===0,'エラー0件 '+pg.errs.join('|'));await pg.close();
console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
