# お題の条件を「見て分かる」ものにする＋条件バー・お題カードに「いま○」を出す（dc3_fix.py のあとに使う）
# - メロディの数 → ドラム以外の音の数（和音もベースも全部かぞえる）
# - メロディの高さの種類 → ドラム以外の音の高さの種類
# - ベースを○音 → 低い音（ドC4より下。トラックのオクターブも入れて）を○こ
# - メロディの最後 → さいごに鳴らす音（ドラム以外）に「ド」などが入っているか
# 使い方: python3 _dev/tools/dc4_fix.py [ファイル...]（省略時は preview/index.html）
import sys,re
FILES=sys.argv[1:] or ['preview/index.html']
MARK='chJudge.v='
R=[("c.notes.forEach(function(n){o.push({t:t,ti:ti,a:Math.round(c.s*16+n.s),p:n.p,d:t.kind==='drum'})})",
    "c.notes.forEach(function(n){o.push({t:t,ti:ti,a:Math.round(c.s*16+n.s),p:n.p,o:n.p+(t.oct||0)*12,d:t.kind==='drum'})})"),
   ("mel=inb.filter(function(n){return !n.d&&tacFam(n.t.inst)!=='bass'&&!chordK[n.ti+'|'+n.a]})",
    "nd=inb.filter(function(n){return !n.d}),low=inb.filter(function(n){return !n.d&&n.o<60}),mel=inb.filter(function(n){return !n.d&&tacFam(n.t.inst)!=='bass'&&!chordK[n.ti+'|'+n.a]})"),
   ("case 'mel':return mel.length>=c.n;","case 'mel':return nd.length>=c.n;"),
   ("case 'melMax':return mel.length>0&&uniq(mel)<=c.n;","case 'melMax':return nd.length>0&&uniq(nd)<=c.n;"),
   ("case 'melMin':return uniq(mel)>=c.n;","case 'melMin':return uniq(nd)>=c.n;"),
   ("case 'bass':return bs.length>=c.n;","case 'bass':return low.length>=c.n;"),
   ("case 'ends':{if(!mel.length)return false;var mx=Math.max.apply(null,mel.map(function(n){return n.a})),e=mel.filter(function(n){return n.a===mx});",
    "case 'ends':{if(!nd.length)return false;var mx=Math.max.apply(null,nd.map(function(n){return n.a})),e=nd.filter(function(n){return n.a===mx});"),
   ("case 'maxNotes':return mel.length>0&&mel.length<=c.n;","case 'maxNotes':return nd.length>0&&nd.length<=c.n;"),
   # いまの数
   (" return cs.map(function(c){switch(c.t){\\n  case 'bars4':",
    " chJudge.v=cs.map(function(c){switch(c.t){case 'kick':return cnt(D,0);case 'snare':return cnt(D,1);case 'hat':return cnt(D,2);case 'mel':case 'maxNotes':return nd.length;case 'melMax':case 'melMin':return uniq(nd);case 'bass':return low.length;case 'chord':return Object.keys(chordK).length;case 'tracks':{var u={};inb.forEach(function(n){u[n.ti]=1});return Object.keys(u).length}case 'bpm':return bpm}return null});\\n return cs.map(function(c){switch(c.t){\\n  case 'bars4':"),
   ("var t=(r[i]?'✔ ':'')+c.label.replace(/（[^）]*）/g,'');",
    "var v=chJudge.v&&chJudge.v[i],t=(r[i]?'✔ ':'')+c.label.replace(/（[^）]*）/g,'')+(v!=null?'｜いま '+v:'');"),
   ("li.children[1].textContent=c.label;","var v=chJudge.v&&chJudge.v[i];li.children[1].textContent=c.label+(v!=null?'（いま '+v+'）':'');"),
]
MAXN={'sleep':10,'mini':10,'rain':10,'space':12,'ninja':12}
def relabel(seg):
    out=[]
    for line in seg.split('\n'):
        m=re.match(r"\s*\{id:'([\w-]+)'",line);tid=m.group(1) if m else None
        line=re.sub(r"dcC\('mel',\{n:(\d+),label:'[^']*'\}\)",lambda x:"dcC('mel',{n:%s,label:'ドラム以外の音を%sこ以上'})"%(x.group(1),x.group(1)),line)
        line=re.sub(r"dcC\('maxNotes',\{n:(\d+),label:'[^']*'\}\)",lambda x:"dcC('maxNotes',{n:%d,label:'ドラム以外の音は%dこ以下'})"%((MAXN.get(tid,int(x.group(1))),)*2),line)
        line=re.sub(r"dcC\('melMax',\{n:(\d+),label:'[^']*'\}\)",lambda x:"dcC('melMax',{n:%s,label:'音の高さは%s種類まで（ドラム以外）'})"%(x.group(1),x.group(1)),line)
        line=re.sub(r"dcC\('melMin',\{n:(\d+),label:'[^']*'\}\)",lambda x:"dcC('melMin',{n:%s,label:'音の高さを%s種類以上（ドラム以外）'})"%(x.group(1),x.group(1)),line)
        line=re.sub(r"dcC\('bass',\{n:(\d+),((?:add:'[^']*',)?)label:'[^']*'\}\)",lambda x:"dcC('bass',{n:%s,%slabel:'低い音（ドC4より下）を%sこ以上'})"%(x.group(1),x.group(2),x.group(1)),line)
        line=re.sub(r"dcC\('ends',\{pc:(\d+),label:'[^「]*「([^」]*)」[^']*'\}\)",lambda x:"dcC('ends',{pc:%s,label:'さいごに鳴らす音に「%s」を入れる'})"%(x.group(1),x.group(2)),line)
        out.append(line)
    return '\n'.join(out)
for f in FILES:
    s=open(f,encoding='utf8').read()
    if MARK in s:print(f,'already');continue
    if 'chordK=' not in s:sys.exit(f+': dc3_fix.py を先に')
    for o,n in R:
        c=s.count(o)
        if c!=1:sys.exit('%s: count %d for %r'%(f,c,o[:60]))
        s=s.replace(o,n)
    i=s.find('var DCP=');j=s.find('\n];',i);s=s[:i]+relabel(s[i:j])+s[j:]
    open(f,'w',encoding='utf8').write(s);print(f,'ok')
