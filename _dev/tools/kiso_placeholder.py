# 課題曲が届くまでの仮音源（4パート・8小節×2・BPM86・A♭メジャー）
import numpy as np, subprocess, sys
SR=44100;BPM=86;B=60/BPM;BARS=16;L=int(SR*B*4*BARS)+SR
def mid(n): return 440*2**((n-69)/12)
def env(n,a=0.005,d=0.3,s=0.0,r=0.05,dur=None):
    t=np.arange(n)/SR;e=np.minimum(1,t/a)*(s+(1-s)*np.exp(-t/d))
    if dur: rel=np.clip((t-dur)/r,0,1);e*=1-rel
    return e
def put(buf,x,t):
    i=int(t*SR);j=min(len(buf),i+len(x));buf[i:j]+=x[:j-i]
CH=[('Fm',[53,56,60]),('Db',[49,53,56]),('Ab',[56,60,63]),('Eb',[55,58,63]),('Fm',[53,56,60]),('Db',[49,53,56]),('Ab',[56,60,63]),('Eb',[51,55,58])]
ROOT={'Fm':29,'Db':37,'Ab':32,'Eb':39}
dr=np.zeros(L);ba=np.zeros(L);co=np.zeros(L);me=np.zeros(L)
rng=np.random.default_rng(1)
for bar in range(BARS):
    o=bar*4*B
    for k in range(4):  # kick 1,3 + 8ths hat, snare 2,4
        t=o+k*B
        if k in(0,2):
            n=int(.35*SR);tt=np.arange(n)/SR;f=50+90*np.exp(-tt*30);put(dr,0.9*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*9),t)
        else:
            n=int(.25*SR);put(dr,0.45*rng.standard_normal(n)*np.exp(-np.arange(n)/SR*18)+0.3*np.sin(2*np.pi*190*np.arange(n)/SR)*np.exp(-np.arange(n)/SR*25),t)
        for h in (0,.5):
            n=int(.06*SR);w=rng.standard_normal(n);w=np.diff(np.r_[0,w]);put(dr,0.12*w*np.exp(-np.arange(n)/SR*60),t+h*B)
    for half in range(2):
        name,notes=CH[(bar%4)*2+half];t=o+half*2*B
        r=ROOT[name];n=int(2*B*SR*.95)
        for q in range(2):
            m=int(B*SR*.9);tt=np.arange(m)/SR
            put(ba,0.55*np.tanh(2*np.sin(2*np.pi*mid(r+12*0)*tt))*env(m,d=.5,s=.3,dur=B*.8),t+q*B)
        for s in range(4):  # strum 8ths
            st=t+s*0.5*B;m=int(B*.5*SR)
            for i,p in enumerate(notes):
                tt=np.arange(m)/SR;x=sum(np.sin(2*np.pi*mid(p)*h*tt)/h**1.3 for h in range(1,7))
                put(co,0.09*x*env(m,d=.25,dur=B*.45),st+i*0.012)
MEL=[(72,0,1),(70,1,.5),(68,1.5,.5),(68,2,1.5),(65,3.5,.5),(67,4,1),(68,5,1),(70,6,2),(72,8,1),(75,9,.5),(72,9.5,.5),(70,10,1.5),(68,11.5,.5),(70,12,1),(67,13,1),(68,14,2)]
for rep in range(4):
    for p,b,d in MEL:
        if rep%2==1 and b>=12: p=[70,72,68][int(b-12)%3]
        t=(rep*16+b)*B;m=int(d*B*SR);tt=np.arange(m)/SR
        vib=np.sin(2*np.pi*5*tt)*0.004
        x=np.sin(2*np.pi*mid(p)*tt*(1+vib))+0.3*np.sin(4*np.pi*mid(p)*tt)
        put(me,0.28*x*env(m,a=.03,d=2,s=.6,r=.08,dur=d*B*.92),t)
out=sys.argv[1]
for name,x in (('drums',dr),('bass',ba),('chords',co),('melody',me)):
    x=x/ max(1e-9,np.abs(x).max())*0.7
    pcm=(np.clip(x,-1,1)*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-b:a','160k',f'{out}/{name}.mp3'],input=pcm,check=True)
print('ok',L/SR)
