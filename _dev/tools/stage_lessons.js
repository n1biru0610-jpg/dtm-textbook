// レッスンを最初から最後まで自動で通すテスト：node stage_lessons.js <章番号> [スクショ先]
const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const ARG=String(process.argv[2]||'2'),OUT=process.argv[3]||'';const CHS=ARG.includes('-')?(()=>{const [a,b]=ARG.split('-').map(Number);const r=[];for(let i=a;i<=b;i++)r.push(i);return r})():[+ARG];const CH=CHS[0];
// 作業のこたえ（格子：段ごとに 16文字）
// ピアノロール：作業のタイトル → [[音名+オクターブ, 列]]（1列＝8分音符、1小節＝8列）
const ROLL={
 '5つの音で並べてみよう':[['E4',0],['G4',1],['A4',2],['G4',4],['E4',6]],
 'ラの音だけでリズムを作ろう':[['A4',0],['A4',1],['A4',2],['A4',4],['A4',5],['A4',8]],
 '高さをつけよう':[['E4',0],['G4',1],['C4',8]],
 '4小節目をドで終わらせよう':[['G4',16],['E4',18],['C4',24]],
 'くりかえして、最後を変えよう':['COPY',['E4',26],['C4',28]],
 '問いかけとこたえを作ろう':[['G4',12]]
};
const CHO={'コード進行を作ろう':['C','Am','F','G'],'4小節目を C で終わらせよう':['C','F','G','C'],'きみのメロディにコードをつけよう':['C','Am','F','C'],'王道進行を作ろう':['F','G','Em','Am'],'きみの曲のコードを作ろう':['C','Am','F','C']};
const KEYS2={'ドから上のドまで弾こう':[0,1,2,3,4,5,6,7],'Cコードの音を弾こう':[0,2,4],'Gコードの音を弾こう':[4,6,8]};
const SOL={
 '2-4':{k:'x...x...x...x...'},'2-5':{s:'....x.......x...'},'2-6':{h:'x.x.x.x.x.x.x.x.'},
 '2-7':{k:'x.....x.x.......'},'2-8':{h:'..x...x...x...x.'},'2-9':{k:'x.......x.......',s:'....x...........',h:'x.x.x.x.x.x.....'}
};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});let ng=0;const ok=(c,m)=>{console.log((c?'OK ':'NG ')+m);if(!c)ng++};
const pg=await b.newPage({viewport:{width:1440,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.route(/fonts\.g/,r=>r.abort());
await pg.addInitScript(()=>{try{localStorage.setItem('stage-1-1','1');localStorage.setItem('stage-1-2','1')}catch(e){}});
await pg.goto('http://localhost:8765/preview/stage/'+(CH>2?'?all':''));await pg.waitForTimeout(600);
ok(await pg.evaluate(()=>!document.getElementById('contBtn').hidden),'タイトルに「つづきから」');
await pg.click('#contBtn');await pg.waitForTimeout(900);
ok(await pg.evaluate(()=>document.getElementById('sSet').classList.contains('on')),'セットリストが出る');
if(OUT)await pg.screenshot({path:OUT+'/set.png'});
const ids=await pg.evaluate(cs=>LESSONS.filter(l=>cs.includes(l.ch)).map(l=>l.id),CHS);
for(const id of ids){
  const btn=await pg.$('.lsn[data-id="'+id+'"]');ok(btn&&!(await btn.isDisabled()),id+' が開ける');
  await btn.click();await pg.waitForTimeout(500);
  let guard=0,shots=0;
  while(guard++<60){
    const st=await pg.evaluate(()=>{const w=document.getElementById('lWork');return {talk:w.classList.contains('talkonly'),clr:!!w.querySelector('.clr'),qz:!!w.querySelector('.qz'),h:(w.querySelector('h3')||{}).textContent||'',next:(()=>{const n=document.getElementById('lNext');return n?!n.disabled:null})()}});
    if(st.clr)break;
    if(await pg.evaluate(()=>document.getElementById('sLv').classList.contains('on'))){
      await pg.waitForTimeout(6000);
      const lv=await pg.evaluate(()=>({top:document.getElementById('lvTop').textContent,prog:parseFloat(document.getElementById('lvProg').style.width)||0,lit:['vo','gt','ba','dr'].map(k=>+document.getElementById('fr_'+k).getAttribute('slope')),crowd:document.getElementById('app').classList.contains('live')}));
      ok(lv.prog>0&&lv.crowd,id+' 本番ライブが始まる（'+lv.top+'、進み '+lv.prog.toFixed(1)+'%）');
      if(await pg.evaluate(()=>EN.song().dr.k.some(Boolean)))ok(lv.lit.some(x=>x>0.5),id+' 自分の曲でメンバーが光る '+lv.lit.map(x=>x.toFixed(2)).join(','));
      if(OUT)await pg.screenshot({path:OUT+'/live.png'});
      await pg.click('#lvStop');await pg.waitForTimeout(8500);
      if(OUT)await pg.screenshot({path:OUT+'/ending.png'});
      ok(await pg.evaluate(()=>/やってみた/.test(document.getElementById('lvEnd').textContent)),id+' エンディング「やってみたいを、やってみたに」');
      await pg.click('#lvDone');await pg.waitForTimeout(400);continue}
    if(st.talk){await pg.click('#lTalk');await pg.waitForTimeout(120);continue}
    if(st.qz){
      const ans=await pg.evaluate(id=>{const L=LESSONS.find(l=>l.id===id);const q=document.querySelector('.qz .q').innerHTML;for(const s of L.steps)if(s.type==='quiz')for(const x of s.qs)if(x.q===q)return x.ch[x.a];return null},id);
      ok(!!ans,id+' クイズ「'+(await pg.evaluate(()=>document.querySelector('.qz .q').textContent)).slice(0,24)+'」');
      const chs=await pg.$$('.qz .ch');for(const c of chs){if((await c.textContent())===ans){await c.click();break}}
      await pg.waitForTimeout(150);ok(await pg.evaluate(()=>!document.getElementById('lNext').disabled),id+' 正解で次へ進める');
      await pg.click('#lNext');await pg.waitForTimeout(200);continue}
    // 作業
    const w0=await pg.evaluate(id=>{const L=LESSONS.find(l=>l.id===id);const s=L.steps.find(s=>s.type==='task'&&document.querySelector('#lWork h3')&&document.querySelector('#lWork h3').textContent===s.title);return s?s.widget:null},id);
    if(st.next===false||(w0==='drums'&&SOL[id])||w0==='chords'){
      const w=await pg.evaluate(id=>{const L=LESSONS.find(l=>l.id===id);const s=L.steps.find(s=>s.type==='task'&&document.querySelector('#lWork h3').textContent===s.title);return s?s.widget:null},id);
      if(w==='drums'&&SOL[id]){
        for(const r of Object.keys(SOL[id])){const want=SOL[id][r];
          await pg.evaluate(([r,want])=>{const lb={k:'キック',s:'スネア',h:'ハイハット'}[r];const cells=[...document.querySelectorAll('.grid .cell')].filter(c=>c.getAttribute('aria-label').startsWith(lb));cells.forEach((c,i)=>{const on=c.classList.contains('on');if(on!==(want[i]==='x')&&!c.disabled)c.click()})},[r,want]);}
      } else if(w==='roll'){
        const h=await pg.evaluate(()=>document.querySelector('#lWork h3').textContent);
        if(/根音|ベース|キックの位置/.test(h)){
          await pg.evaluate(()=>{const song=EN.song(),k=song.dr.k;const lbs=[...document.querySelectorAll('.roll .lb')];
            const want=[];for(let b=0;b<4;b++){const pc=EN.CH[song.gt[b]][0]%12;const en=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][pc];
              const cols=new Set([0,2,4,6]);for(let q=0;q<16;q+=2)if(k[q])cols.add(q/2);
              cols.forEach(c=>want.push([en,b*8+c]))}
            want.forEach(([en,c])=>{const lb=lbs.find(x=>{const t=x.textContent;return t.includes(' '+en+'2')||t.includes(' '+en+'3')});let e=lb;for(let i=0;i<=c;i++)e=e.nextElementSibling;if(!e.classList.contains('on'))e.click()})});
        }
        for(const a of (ROLL[h]||[])){
          if(a==='COPY'){await pg.evaluate(()=>[...document.querySelectorAll('#lWork .btn')].find(b=>/コピー/.test(b.textContent)).click());continue}
          await pg.evaluate(([en,c])=>{const lbs=[...document.querySelectorAll('.roll .lb')];const lb=lbs.find(x=>x.textContent.includes(en));let e=lb;for(let i=0;i<=c;i++)e=e.nextElementSibling;e.click()},a);
        }
      } else if(w==='keys'){
        const h=await pg.evaluate(()=>document.querySelector('#lWork h3').textContent);
        await pg.evaluate(ix=>{const k=[...document.querySelectorAll('.kb .wk')];ix.forEach(i=>k[i].click())},KEYS2[h]||[]);
      } else if(w==='chords'){
        const h=await pg.evaluate(()=>document.querySelector('#lWork h3').textContent);
        await pg.evaluate(cs=>{const sl=[...document.querySelectorAll('#lWork .slot')];cs.forEach((c,i)=>{sl[i].click();[...document.querySelectorAll('#lWork .chb')].find(b=>b.querySelector('b').textContent===c).click()})},CHO[h]||[]);
      } else if(w==='crh'){
        await pg.evaluate(()=>{const sl=[...document.querySelectorAll('#lWork .slot')];sl[2].click();sl[3].click()});
      } else if(w==='arrange'){
        await pg.evaluate(()=>{const bs=[...document.querySelectorAll('#lWork .btn')];['イントロ','Aメロ','Bメロ','サビ','サビ','アウトロ'].forEach(n=>bs.find(b=>b.textContent==='＋ '+n).click())});
      } else if(w==='count'){
        await pg.click('#lWork .btn.play');
        for(let i=0;i<6;i++){await pg.evaluate(()=>new Promise(res=>{const c=EN.ctx();const bar=60/EN.song().bpm*4;(function lp(){const t=c.currentTime-EN.t0();const ph=((t%bar)+bar)%bar;if(t>0&&ph<0.03){[...document.querySelectorAll('#lWork .btn')].find(b=>/1拍目/.test(b.textContent)).click();setTimeout(res,300)}else requestAnimationFrame(lp)})()}))}
      }
      await pg.waitForTimeout(200);
      const en=await pg.evaluate(()=>!document.getElementById('lNext').disabled);ok(en,id+' 作業「'+st.h+'」ができる');
      if(OUT&&shots++<1)await pg.screenshot({path:OUT+'/'+id+'.png'});
      if(!en)break;
    } else if(OUT&&shots++<1)await pg.screenshot({path:OUT+'/'+id+'.png'});
    // 再生ボタンが動くか（1回だけ）
    const pb=await pg.$('#lWork .btn.play');if(pb){await pb.click();await pg.waitForTimeout(500);const r=await pg.evaluate(()=>EN.playing());ok(r,id+' 再生できる');await pg.evaluate(()=>EN.stop())}
    await pg.click('#lNext');await pg.waitForTimeout(200);
  }
  ok(await pg.evaluate(()=>!!document.querySelector('#lWork .clr')),id+' クリア');
  ok(await pg.evaluate(id=>STG.isDone(id),id),id+' 記録される');
  await pg.click('#lBack');await pg.waitForTimeout(500);
}
const song=await pg.evaluate(()=>EN.song());
ok(song.bpm>=80&&song.bpm<=130,'曲のテンポ '+song.bpm);
if(CH===2)if(CHS.includes(2)){const kk=song.dr.k.slice(0,16).map(x=>x?'x':'.').join('');ok(kk==='x.....x.x.......','曲のドラム（2-7で作ったもの）が保存されている '+kk+' s='+song.dr.s.slice(0,16).map(x=>x?'x':'.').join(''));}
ok(errs.length===0,'エラー0件 '+errs.join(' | '));console.log(ng?'結果：NGあり':'結果：すべてOK');await b.close()})()
