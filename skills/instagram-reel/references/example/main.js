import {VOICE,ICON,PATH} from './data.js';
import {cl,mix,out,io,inn,lin,seg,spr,pulse,into,el,st,rnd} from './lib.js';
import {makeGL} from './gl.js';
const $=s=>document.querySelector(s), W=i=>VOICE.words[i][1], WE=i=>VOICE.words[i][2];
const stage=$('#stage'),front=$('#front'),heads=$('#heads');
const G=makeGL($('#gl'));
export const DUR=50;
const ic=(n,c='',s='')=>`<div class="ic ${c}" style="${s}">${ICON[n]}</div>`;
const im=(n,st='',c='')=>`<img class="${c}" decoding="sync" src="/src/img/${n}.jpg" style="display:block;width:100%;height:100%;object-fit:cover;${st}">`;
const scene=(p=stage)=>{const d=document.createElement('div');d.className='scene';p.appendChild(d);into(d);return d};
const vis=(s,t,a,b)=>{const v=t>=a&&t<b;s.style.visibility=v?'visible':'hidden';s.style.display=v?'block':'none';return v};

/* ---------- headlines: [first,last,html lines, y, opts] ; tokens: plain | *blue* | [boxed] | ~red~ */
const H=[
 [0,4,'Starting a|*YouTube* channel|today',410],
 [5,10,'is like buying|*Bitcoin* in *2010.*',440],
 [11,19,'So I built the|[BrainByte] [YouTube]|skills for Claude.',420],
 [20,24,'Six of them,|*all* *free.*',440],
 [25,29,'The last one|is *crazy.*',440],
 [30,33,'One writes|your *script.*',500],
 [34,37,'One *edits*|your video.',500],
 [38,41,'It cuts|the *silences,*',500],
 [42,43,'the...|~um...~',500],
 [44,49,'and the lines you|*started* *twice.*',500],
 [50,54,'You get a|*rough* *cut,*',500],
 [55,59,'*captions,* and a|*Premiere* *timeline.*',500],
 [60,63,'But the|*crazy* one?',440],
 [64,67,'The viral|finder skill.',440,{inv:1}],
 [68,72,'I gave it|five channels,',440,{inv:1}],
 [73,78,'and it found|a video with',440,{inv:1}],
 [79,83,'48 times|the usual views.',440,{inv:1,big0:1}],
 [84,92,'It shows what the|winners have *in* *common,*',440],
 [93,97,'and turns it|into *ideas*',440],
 [98,101,'only *you*|could make.',440],
 [102,108,'Pick one, and the|others *take* *over.*',440],
 [109,111,'*Script,* *edit,*|*chapters,*',440],
 [112,117,'even the *Shorts*|hiding inside it.',440],
 [118,121,'And after|you *post,*',440],
 [122,125,'another reads|your *numbers*',440],
 [126,132,'and tells you|what to *fix* *next.*',440],
];
H[17][2]='It shows you what|the winners have|*in* *common,*';H[17][3]=410;
const HL=H.map(([a,b,txt,y,o={}],k)=>{const d=document.createElement('div');d.className='h'+(o.inv?' inv':'');const lines=txt.split('|');let i=a;const ws=[];
  for(const ln of lines){const l=document.createElement('span');l.className='l';if(o.big0&&ln===lines[0])l.style.cssText='font-size:190px;line-height:1';d.appendChild(l);
    for(const tok of ln.split(' ')){const s=document.createElement('span');s.className='w';let x=tok;
      if(x[0]=='*'){s.classList.add('b');x=x.slice(1,-1)}else if(x[0]=='~'){s.classList.add('r');x=x.slice(1,-1);s.innerHTML=`<i class="strike"></i>`}else if(x[0]=='['){s.classList.add('b');x=x.slice(1,-1)}
      s.insertBefore(document.createTextNode(x),s.firstChild);l.appendChild(s);ws.push({s,t:W(i)});i++}}
  if(i!==b+1)console.error('headline words mismatch',k,txt,i,b+1);
  heads.appendChild(d);d.style.top=y+'px';d.style.transform='translateY(-50%)';
  return{d,ws,a:W(a)-.09,lines:lines.length}});
HL.forEach((h,k)=>{h.e=k<HL.length-1?HL[k+1].a:44.95});
HL[4].e=10.95;HL[11].e=22.7;HL[16].e=30.3;HL[0].a=-1; // first frame already shows the headline start
// blue selection box round "BrainByte YouTube"
const bxh=document.createElement('i');bxh.className='bx';HL[2].d.children[1].style.position='relative';HL[2].d.children[1].style.display='table';HL[2].d.children[1].style.margin='8px auto';HL[2].d.children[1].appendChild(bxh);
function headlines(t){HL.forEach((h,k)=>{const on=t>=h.a&&t<h.e+.2;h.d.style.visibility=on?'visible':'hidden';if(!on)return;
  const x=seg(t,h.e-.1,.16,inn);h.d.style.opacity=1-x;h.d.style.filter=x>0?`blur(${x*14}px)`:'none';h.d.style.transform=`translateY(calc(-50% - ${x*46}px)) scale(${1-.04*x})`;
  h.ws.forEach(({s,t:w},j)=>{let a=w-.08;if(k==0&&j<3)a=-.5+j*.1;const p=seg(t,a,.3);s.style.opacity=p;s.style.filter=p<.99?`blur(${(1-p)*10}px)`:'none';s.style.transform=`translateY(${(1-p)*34}px)`})});
  bxh.style.transform=`scaleX(${seg(t,W(16)+.1,.45)})`;bxh.style.opacity=t>W(16)+.1?1:0;
  // the "um" wobbles, is struck out and drops
  const um=HL[8].ws[1].s,sk=um.querySelector('.strike');const wob=t>UM0&&t<SNIP?Math.sin(t*34)*2.2*seg(t,UM0,.3):0;const f=seg(t,SNIP+.08,.4,inn);
  sk.style.transform=`scaleX(${seg(t,SNIP-.12,.14)})`;if(t>W(43)+.25){um.style.transform=`translateY(${f*260}px) rotate(${wob+f*16}deg)`;um.style.opacity=1-f}}
const UM0=W(43),UM1=17.28,SNIP=17.36;

/* ---------- A. hook: coin flips, year rolls back ---------- */
const A=scene();
const aSh=el('','sh','width:560px;height:70px');
const aYear=el(`<div class="card" style="border-radius:48px;padding:0 54px;height:176px;display:flex;align-items:center;font-weight:800;font-size:132px;letter-spacing:-.05em;font-variant-numeric:tabular-nums">20<div style="height:160px;overflow:hidden;-webkit-mask:linear-gradient(transparent,#000 18%,#000 82%,transparent)"><div id="roll">${Array.from({length:17},(_,i)=>`<div style="height:160px;line-height:160px">${26-i}</div>`).join('')}</div></div></div>`);
const aRing=[0,1].map(()=>el('','','width:640px;height:640px;border-radius:50%;border:5px solid #f7931a'));
const aBits=Array.from({length:16},(_,i)=>el('','',`width:${14+rnd(i)*14}px;height:${14+rnd(i)*14}px;border-radius:${i%2?'50%':'5px'};background:${['#f7931a','#2563eb','#f2202c','#111'][i%4]}`));
function sA(t){const endc=t>DUR-.6;if(!vis(A,t,-1,4.5)&&!endc){G.put(G.coin,{on:false});return}
  if(endc){A.style.visibility='hidden';G.put(G.coin,{x:540,y:980,s:mix(0,.93,seg(t,DUR-.45,.42)),ry:-.42,rx:.12});return}
  const fl=seg(t,W(8)-.12,1.05,x=>1-Math.pow(1-x,3.2));const ex=seg(t,3.85,.45,inn);const base=mix(-.42,.1,seg(t,0,1.4))+Math.sin(t*1.7)*.1;
  const bob=Math.sin(t*2)*10-pulse(t,W(8)-.15,.8)*90;
  const s=mix(.93,1,spr(t,0,1.6,.6))*(1-ex*.96);G.put(G.coin,{x:540,y:980+bob-ex*260,s,ry:base+fl*Math.PI*3,rx:.12+Math.sin(t*1.3)*.05,rz:pulse(t,W(8)-.1,1)*-.12});
  st(aSh,{x:540,y:1318,s:(1-.25*pulse(t,W(8)-.15,.8))*(1-ex),o:1-ex});
  const ro=seg(t,W(9)-.3,.75,io);$('#roll').style.transform=`translateY(${-160*16*ro}px)`;$('#roll').style.filter=ro>0&&ro<1?`blur(${3*Math.sin(Math.PI*ro)}px)`:'none';
  st(aYear,{x:540,y:1450+ex*80,s:mix(.8,1,spr(t,-.2))*(1+.1*pulse(t,W(10)+.28,.3)),o:seg(t,-.3,.3)*(1-ex)});
  aRing.forEach((e,i)=>{const p=seg(t,W(8)+.25+i*.14,.9);st(e,{x:540,y:980,s:mix(.85,1.75,p),o:p>0?(1-p)*.6:0})});
  aBits.forEach((e,i)=>{const p=seg(t,W(8)+.22,1.2);const an=i/16*6.283+rnd(i+9);const d=mix(250,520+rnd(i+3)*130,p);st(e,{x:540+Math.cos(an)*d,y:980+Math.sin(an)*d+p*p*90,r:p*260*(rnd(i)-.5),s:1-p*.5,o:p>0&&p<1?1-p**3:0})})}

/* ---------- B. product card, then six tiles ---------- */
const SK=[['file-text','video-script'],['image','title-thumbnail'],['scissors','video-edit'],['upload','video-finish'],['chart-line','channel-review'],['trending-up','viral-finder']];
const B=scene();
const bCard=el(`<div class="card" style="width:880px;padding:54px 56px"><div style="display:flex;align-items:center;gap:26px"><svg viewBox="0 0 24 24" width="78" height="78"><path d="${PATH.github}" fill="#16181d"/></svg><div><div class="mono" style="font-size:29px;color:#6b7280">harisankar-s /</div><div class="mono" style="font-size:46px;font-weight:700;letter-spacing:-.05em">brainbyte-youtube</div></div></div>
 <div style="font-size:37px;line-height:1.36;color:#3c424d;margin:34px 0 36px;font-weight:480">Six skills that take a YouTube video from an idea to a finished upload, inside Claude.</div><div style="display:flex;gap:16px"><span class="chip s">Free</span><span class="chip g">Open source</span><span class="chip g">MIT licence</span></div></div>`);
const bSh=el('','sh','width:260px;height:36px');
const T=scene(); // tiles live above everything in their own layer
const tiles=SK.map(([i,n],k)=>el(`<div class="card tile" style="position:relative">${ic(i,k==5?'':'k')}<div class="n mono">${n}</div><div class="ph" style="position:absolute;inset:0;border-radius:64px;background:#fff;overflow:hidden;padding:14px 14px 0"><div style="height:200px;border-radius:50px 50px 22px 22px;overflow:hidden">${im(['script','robots','cut','shorts','review','rocket'][k],k==5?'object-position:62% 0':'')}</div><div class="mono" style="text-align:center;font-size:27px;font-weight:650;line-height:66px;white-space:nowrap">${n}</div></div></div>`));
const tFree=tiles.map(()=>el('<span class="chip s" style="font-size:27px;padding:8px 20px">Free</span>'));
const lockHalo=el('','','width:560px;height:560px;border-radius:50%;background:radial-gradient(closest-side,rgba(37,99,235,.42),transparent)');T.insertBefore(lockHalo,T.firstChild);
const lock=el(`<div class="ic" style="width:104px;height:104px;border-radius:34px;border:7px solid #fff">${ICON.lock}</div>`);
const lockO=el(`<div class="ic" style="width:104px;height:104px;border-radius:34px;border:7px solid #fff">${ICON['lock-open']}</div>`);
const grid=k=>[540+(k%3-1)*318,k<3?860:1178], track=k=>[540+(k-2.5)*118,300];
const TG=10.92; // tiles fly to the tracker
const F0=22.8,WIPE=23.93;
function sB(t){if(vis(B,t,3.9,8)){const i=spr(t,4.15,1.7,.62),x=seg(t,7.1,.35,inn);st(bCard,{x:540,y:mix(1500,1120,i)+x*60,rx:mix(38,0,i),ry:Math.sin(t*1.2)*3.5,s:mix(.8,1,i)-x*.35,o:seg(t,4.15,.25)*(1-x),b:x*10});st(bSh,{x:540,y:868,o:0})}
  const sp=spr(t,4.0,1.6,.5),sx=seg(t,7.05,.35,inn);
  if(t>3.95&&t<7.5)G.put(G.spark,{x:540,y:mix(1000,720,sp),s:2.05*sp*(1-sx),ry:mix(-2.6,0,seg(t,4,1.5))+Math.sin(t*1.8)*.35,rz:t*.35,rx:.1});
  else if(!(t>32.7&&t<35.4)&&!(t>45&&t<DUR-.3))G.put(G.spark,{on:false})}
function sT(t){if(!vis(T,t,7,25))return;const foc=seg(t,W(25)-.05,.5,io)*(1-seg(t,TG-.15,.4,io));
  tiles.forEach((e,k)=>{const a=W(20)-.08+k*.085,p=spr(t,a,2.2,.58);const g=grid(k),q=track(k),m=seg(t,TG+(5-k)*.035,.55,io);let x=mix(mix(540,g[0],p),q[0],m),y=mix(mix(1020,g[1],p),q[1],m)-Math.sin(Math.PI*m)*60;let s=mix(p,.31,m),o=seg(t,a,.12),b=0,r=mix((rnd(k)-.5)*40,0,p);
    if(k<5){s*=1-.1*foc;o*=1-.72*foc;b=7*foc}else{const c=foc;x=mix(x,540,c*(1-m));y=mix(y,1010,c*(1-m));s*=1+.5*c;r+=c*Math.sin(t*30)*1.7*(pulse(t,W(29)-.1,.75))}
    // tracker states
    const on=(k==0?seg(t,W(30),.25)*(1-seg(t,W(34)-.1,.25)):k==2?seg(t,W(34)-.05,.25)*(1-seg(t,F0-.1,.25)):0);
    if(m>=1){s=.31*(1+.2*on);if(k!=5)o=mix(.5,1,Math.max(on,k==0&&t>W(34)?.0:0));}
    const z=e.firstElementChild;z.style.boxShadow=on>0?`0 0 0 ${on*16}px rgba(37,99,235,.95),0 60px 90px -30px rgba(17,24,39,.3)`:'';
    // last tile grows from the tracker and becomes the blue screen
    if(k<5&&t>F0){const ex=seg(t,F0+k*.03,.3,inn);o*=1-ex;y-=ex*70}
    if(k==5&&t>F0-.1){const c=spr(t,F0-.05,1.5,.6);x=mix(q[0],540,c);y=mix(q[1],1000,c);s=mix(.31,1.55,c)*(1+.07*pulse(t,W(63)+.2,.35));r=Math.sin(t*42)*2.6*seg(t,23.15,.2)*(1-seg(t,23.75,.1));o=1-seg(t,WIPE+.12,.1)}
    st(e,{x,y,s,o,b,r});e._x=x;e._y=y;e._s=s;{const big=m*(k==5?1-seg(t,F0,.35):1);z.firstElementChild.style.transform=`translateY(${big*25}px) scale(${1+.5*big})`}e.querySelector('.ph').style.opacity=1-seg(t,TG+.1,.3)+(k==5?seg(t,F0+.05,.25):0);e.querySelector('.n').style.opacity=1-seg(t,TG,.25)+(k==5?seg(t,F0,.3):0);
    const f=spr(t,W(23)+k*.055,2.6,.5),fx=seg(t,W(25)-.15,.2);st(tFree[k],{x:g[0]+96,y:g[1]-132,s:f*(1-fx),r:7,o:f>0?1-fx:0})});
  const L=tiles[5],ls=spr(t,W(26),2.4,.45)*(L._s/1.5),op=t>23.74;const lx=L._x+118*L._s,ly=L._y-118*L._s;const lo=t>W(26)&&t<WIPE+.2?1:0;
  const sh=Math.sin(t*40)*9*(pulse(t,W(29)-.1,.75)+seg(t,23.15,.2)*(1-seg(t,23.72,.05)));
  st(lock,{x:lx,y:ly,s:Math.max(ls,t>11.4?L._s/1.5*1.25:0),r:sh,o:lo&&!op?1:0});st(lockO,{x:lx,y:ly,s:(L._s/1.5)*(1+.55*pulse(t,23.72,.3)),o:lo&&op?1-seg(t,WIPE+.1,.1):0});
  st(lockHalo,{x:L._x,y:L._y,s:L._s*(1+.07*Math.sin(t*5))*.95,o:Math.max(foc,seg(t,TG+.5,.4)*.9)*(1-seg(t,WIPE,.2))})}

/* ---------- C. script ---------- */
const C=scene();const rows=[['0:00',"This total is wrong. I'm going to ask for help twice. One of them will tell me how to fix it, and one of them will fix it."],['0:11','First, a normal chatbot. I paste the code and ask, can you fix this bug?'],].filter(Boolean);
const cCard=el(`<div class="card" style="width:900px;padding:44px 48px 48px"><div class="hd">${ic('file-text')}<span class="mono" style="font-weight:700">video-script</span><span class="sp"></span><span class="chip g" style="font-size:26px">1:18 long</span></div>
 <div style="height:370px;border-radius:26px;overflow:hidden;margin-top:30px">${im('script','','cp1')}</div>${rows.map((r,i)=>`<div class="cr" style="display:flex;gap:30px;margin-top:26px;padding-top:26px;border-top:2px solid var(--line)"><span class="mono" style="font-size:31px;color:var(--blue);font-weight:700">${r[0]}</span><span class="ct" style="font-size:36px;line-height:1.36;font-weight:560"></span></div>`).join('')}</div>`);
const cw=rows.map((r,i)=>{const n=cCard.querySelectorAll('.ct')[i];n.innerHTML=r[1].split(' ').map(x=>`<span>${x} </span>`).join('');return[...n.children]});
function sC(t){if(!vis(C,t,11,12.95))return;const i=spr(t,11.12,1.9,.62),x=seg(t,12.55,.3,inn);st(cCard,{x:540-x*700,y:mix(1500,1080,i),rx:mix(35,4,i),ry:mix(-14,0,i)-x*25,s:mix(.8,1,i),o:seg(t,11.12,.15)*(1-x*.6)});
  cCard.querySelector('.cp1').style.transform=`scale(${1.02+.07*seg(t,11.1,1.8,lin)})`;let n=0;cw.forEach(r=>r.forEach(s=>{const p=seg(t,11.3+n*.0185,.18);s.style.opacity=mix(.08,1,p);s.style.color=p>0&&p<.9?'#2563eb':'';n++}))}

/* ---------- D. live edit ---------- */
const D=scene();
const dCard=el(`<div class="card" style="width:960px;height:940px;padding:42px 46px"><div id="dPv" style="position:absolute;left:46px;top:126px;width:868px;height:360px;border-radius:26px;overflow:hidden;background:#111">${im('cut','object-position:50% 50%','m1')}<div class="m2" style="position:absolute;inset:0;border:10px solid var(--red);border-radius:26px;overflow:hidden"></div></div><div class="hd">${ic('scissors')}<span class="mono" style="font-weight:700">video-edit</span><span class="sp"></span><span class="mono" id="dT" style="font-size:38px;font-weight:700"></span></div></div>`);
const dCv=document.createElement('canvas');dCv.width=1920;dCv.height=600;dCv.style.cssText='position:absolute;left:0;top:492px;width:960px;height:300px';dCard.firstElementChild.style.position='relative';dCard.firstElementChild.appendChild(dCv);const g=dCv.getContext('2d');
const TR=[['ok',"I'll show you the difference."],['sil','silence'],['dup',"Let's start with an"],['ok',"Let's start with a normal chatbot."]];
const dRows=TR.map(([k,x],i)=>{const d=document.createElement('div');d.style.cssText='position:absolute;left:46px;right:46px;height:64px;display:flex;align-items:center;font-size:37px;font-weight:600;border-radius:16px;padding:0 20px';d.innerHTML=k=='sil'?`<span style="flex:1;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,currentColor 0 12px,transparent 12px 24px);opacity:.5"></span><span style="padding:0 22px;font-size:30px">${x}</span><span style="flex:1;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,currentColor 0 12px,transparent 12px 24px);opacity:.5"></span>`:`<span style="position:relative">${x}<i class="sk" style="position:absolute;left:-4px;right:-4px;top:52%;height:6px;border-radius:3px;background:var(--red);transform-origin:0 50%"></i></span>`;dCard.firstElementChild.appendChild(d);return d});
const dLab=el(`<span class="chip r" style="background:var(--red);color:#fff;font-size:34px">um</span>`),dSc=el(`<div class="ic" style="width:110px;height:110px;background:var(--red);box-shadow:0 14px 30px -8px rgba(239,62,46,.6);border-radius:34px">${ICON.scissors}</div>`);
const PX=250,HX=700,SILC=[13.88,14.1,14.98],CUTS=[[13.88,14.1,14.95],[16.15,16.42,17.45],[UM0-.02,17.3,SNIP+.06]];
const RED='#ef3e2e';
function wave(t){g.clearRect(0,0,1920,600);g.save();g.scale(2,2);const mid=140,hd=Math.min(t,19.15);
  const shift=u=>CUTS.reduce((a,[s,e,c])=>a+(u<(s+e)/2?(e-s)*PX*seg(t,c,.32,io):0),0);
  // silence highlight
  {const[s,e,c]=CUTS[0];const p=seg(t,W(41)-.02,.15),q=seg(t,c,.32,io);if(p>0&&q<1){const xr=HX-(hd-e)*PX+0,xl=xr-(e-s)*PX*(1-q);g.globalAlpha=p*(1-q*.4);g.fillStyle='#fdd9d4';g.beginPath();g.roundRect(xl-5,22,xr-xl+10,236,12);g.fill();g.globalAlpha=1}}
  {const[s,e]=CUTS[2];const p=seg(t,UM0+.03,.2),q=seg(t,SNIP+.06,.32,io);if(p>0&&q<1){const xr=HX-(hd-Math.min(hd,e))*PX,xl=xr-(Math.min(hd,e)-s)*PX*(1-q);g.globalAlpha=p*(1-q);g.fillStyle='#fdd9d4';g.beginPath();g.roundRect(xl-8,22,xr-xl+16,236,14);g.fill();g.globalAlpha=1}}
  const i0=Math.floor((hd-3.4)/.025),i1=Math.floor(hd/.025);
  for(let i=i0;i<=i1;i++){const u=i*.025;if(u<12.64)continue;let v=VOICE.env[i]||0;const um=u>=UM0&&u<=17.3,sil=u>=CUTS[0][0]&&u<CUTS[0][1];if(um)v=Math.max(v*3.1,.16+.1*Math.sin(i*1.7));
    let x=HX-(hd-u)*PX+shift(u),y=mid,al=1,ro=0;const age=seg(t,u,.18);let hh=Math.max(7,Math.pow(v,.75)*215)*age;
    if(um&&t>SNIP){const f=t-SNIP;x=HX-(hd-u)*PX;y+=1500*f*f-60*f;al=cl(1-f*2.4);ro=(rnd(i)-.5)*f*5}
    if(sil&&t>CUTS[0][2])continue;if(u>CUTS[1][0]&&u<CUTS[1][1]&&t>CUTS[1][2])continue;if(u>17.3&&u<17.6&&t>17.75&&hh<9)al=.4;
    if(x<30||al<=0)continue;al*=cl((x-30)/90);g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(ro);g.fillStyle=um?RED:(hd-u<.12?'#111':'#2563eb');g.beginPath();g.roundRect(-2.1,-hh/2,4.2,hh,2.1);g.fill();g.restore()}
  g.fillStyle='#111';g.fillRect(HX+5,14,4,252);g.beginPath();g.arc(HX+7,14,10,0,7);g.fill();g.fillStyle='#e7e9ef';for(let x=HX+26;x<925;x+=10)g.fillRect(x,mid-3,4,6);g.restore()}
const D1=18.62;
function sD(t){if(!vis(D,t,12.4,19.95))return;const i=spr(t,12.62,1.8,.62),x=seg(t,19.42,.35,inn);const jolt=pulse(t,SNIP,.22);
  st(dCard,{x:mix(1500,540,i),y:1096+jolt*10-x*60,ry:mix(28,0,i),s:1+jolt*.012-x*.25,o:1-x,b:x*8});wave(t);
  const c1=seg(t,CUTS[0][2],.35,io),c2=seg(t,D1+.1,.35,io);const mk1=seg(t,W(41)-.02,.15),mk2=seg(t,W(47),.15);
  dCard.querySelector('.m1').style.transform=`scale(${1.02+.07*seg(t,12.6,7,lin)+.05*pulse(t,SNIP-.05,.3)}) rotate(${Math.sin(t*60)*.8*pulse(t,SNIP-.05,.3)}deg)`;dCard.querySelector('.m2').style.opacity=seg(t,UM0-.02,.12)*(1-seg(t,SNIP+.05,.25));let y=766;dRows.forEach((d,k)=>{const hi=k==1?mk1:k==2?mk2:0,c=k<2?1:k==2?c2:0;d.style.top=y+'px';d.style.height=64*(1-c)+'px';d.style.opacity=1-c;d.style.overflow='hidden';d.style.background=hi?`rgba(253,217,212,${hi})`:(k==3&&c2>0?`rgba(234,240,254,${c2})`:'transparent');d.style.color=hi>.5?RED:(k==1?'#9aa1ad':(k==3&&c2>.5?'#2563eb':''));const s=d.querySelector('.sk');if(s)s.style.transform=`scaleX(${k==2?seg(t,W(48),.22):0})`;y+=76*(1-c)});
  const sv=8*(.35*seg(t,CUTS[0][2],.3)+.25*seg(t,SNIP,.3)+.4*seg(t,D1+.1,.35));const tot=Math.round(202-sv);$('#dT').innerHTML=`<span style="color:${sv>0?'#2563eb':'#9aa1ad'}">${Math.floor(tot/60)}:${String(tot%60).padStart(2,'0')}</span>`;
  const ux=540-480+HX-(Math.min(t,17.36)-UM0)*PX*.5;const lp=spr(t,UM0+.12,2.4,.5),lf=seg(t,SNIP,.35,inn);st(dLab,{x:ux,y:1126+lf*300,s:lp,r:lf*-25,o:lp>0?1-lf:0});
  const sp=spr(t,SNIP-.24,2.6,.6),se=seg(t,SNIP+.25,.25,inn);const sn=Math.sin(cl((t-SNIP+.1)/.2)*Math.PI*2)*16;st(dSc,{x:ux+mix(170,0,sp),y:1262+mix(-130,0,sp),s:mix(.4,1.1,sp)*(1-se*.6),r:-40+sn+sp*10,o:sp>0?1-se:0})}

/* ---------- E. what you get ---------- */
const E=scene();
const eV=el(`<div class="card" style="width:900px;padding:22px;border-radius:44px"><div style="position:relative;height:482px;border-radius:28px;overflow:hidden;background:linear-gradient(135deg,#1c2f5c,#14213d);color:#fff">
 ${im('robots','','ev')}
 <div id="eCap" style="position:absolute;left:0;right:0;bottom:56px;text-align:center"><span style="background:rgba(0,0,0,.78);padding:10px 24px;border-radius:14px;font-size:36px;font-weight:650">Let's start with a normal chatbot.</span></div>
 <div style="position:absolute;left:0;right:0;bottom:0;height:10px;background:rgba(255,255,255,.25)"><div id="eP" style="height:100%;background:#ff0033"></div></div></div></div>`);
const fl=[['clapperboard','rough-cut.mp4'],['captions','captions.srt'],['scissors','edit.edl']].map(([i,n])=>el(`<div class="card" style="border-radius:28px;display:flex;align-items:center;gap:16px;padding:16px 26px 16px 16px;font-size:29px;font-weight:650">${ic(i,'','width:56px;height:56px;border-radius:17px')}<span class="mono">${n}</span></div>`));
const clip=(w,c)=>`<div class="cp" style="width:${w}px;height:100%;border-radius:12px;background:${c=='#4a82f7'?'url(/src/img/robots.jpg) 0 50%/104px 58px':c};${c=='#4a82f7'?'border:3px solid #4a82f7':''}"></div>`;
const eT=el(`<div class="card" style="width:900px;height:260px;padding:26px 28px;background:#1b1d24;border-radius:36px;overflow:hidden">${[['#4a82f7',[196,120,250,150,86]],['#34a58e',[196,120,250,150,86]],['#f0a35c',[90,150,110,180,190,62]]].map(([c,w])=>`<div style="display:flex;gap:7px;height:58px;margin-bottom:12px">${w.map(x=>clip(x,c)).join('')}</div>`).join('')}<div id="eH" style="position:absolute;top:12px;bottom:12px;width:4px;background:#fff;left:0"></div></div>`);
function sE(t){if(!vis(E,t,19.4,23.1))return;const x=seg(t,22.62,.35,inn);const a=spr(t,19.6,1.8,.62);st(eV,{x:540,y:mix(1400,920,a)-x*60,rx:mix(30,0,a),s:mix(.75,1,a)-x*.2,o:seg(t,19.6,.15)*(1-x),b:x*8});
  eV.querySelector('.ev').style.transform=`scale(${1.03+.06*seg(t,19.5,3.3,lin)})`;const c=spr(t,W(55)-.03,2.4,.6);$('#eCap').style.transform=`translateY(${(1-c)*60}px) scale(${mix(.8,1,c)})`;$('#eCap').style.opacity=seg(t,W(55)-.03,.12);$('#eP').style.width=mix(8,62,seg(t,19.6,3.2,lin))+'%';
  const b=spr(t,W(57)-.02,1.9,.62);st(eT,{x:540,y:mix(1650,1350,b)-x*30,rx:mix(-35,0,b),s:mix(.85,1,b)-x*.15,o:seg(t,W(57)-.02,.15)*(1-x),b:x*8});$('#eH').style.left=mix(60,640,seg(t,W(57),1.6,lin))+'px';eT.querySelectorAll('.cp').forEach((e,k)=>{e.style.transform=`translateX(${(1-seg(t,W(57)+k*.02,.4))*500}px)`});
  [[290,1216,19.95],[780,1216,W(55)+.1],[540,1530,W(58)+.1]].forEach(([fx,fy,ft],k)=>{const p=spr(t,ft,2.2,.55);const yy=k<2?fy-seg(t,W(57)-.02,.4,io)*0:fy;st(fl[k],{x:fx,y:k<2?mix(yy,628,0):yy,s:p*(1-x*.5),o:p>0?(1-x)*(k<2?1-seg(t,W(57)-.12,.2):1):0})})}

/* ---------- F/G. blue reveal and the 48x bar ---------- */
const F=scene();
const fR=[0,1,2].map(()=>el('','','width:560px;height:560px;border-radius:50%;border:4px solid rgba(255,255,255,.8)'));
const fP=el(`<div style="width:900px;height:560px;border-radius:54px;overflow:hidden;border:14px solid #fff;box-shadow:0 70px 110px -30px rgba(4,20,80,.65)">${im('rocket','','rk')}</div>`);
const fChip=el(`<span class="chip mono" style="background:#fff;font-size:42px;padding:20px 40px;font-weight:700">viral-finder</span>`);
const ch=['chip','robot','laptop','dash','desk'].map(n=>el(`<div style="width:148px;height:148px;border-radius:50%;overflow:hidden;border:6px solid #fff;box-shadow:0 20px 40px -12px rgba(4,20,80,.5)">${im(n,n=='robot'?'object-position:62% 0':'')}</div>`));
const BV=[3.1,7.3,48.5,3.6,3.2],BX=[180,360,540,720,900],BASE=1385,UX=13.2;
const bars=BV.map((v,i)=>el('','',`width:116px;height:${v*UX}px;border-radius:18px 18px 6px 6px;background:${i==2?'#fff':'rgba(255,255,255,.42)'}`));
const bl=BV.map((v,i)=>el(`<span style="font-weight:800;font-size:${i==2?76:40}px;color:#fff;letter-spacing:-.04em;font-variant-numeric:tabular-nums">${v}x</span>`,'',i==2?'width:300px;text-align:center':''));
const uL=el(`<div style="width:940px;border-top:4px dashed rgba(255,255,255,.75)"></div>`),uT=el(`<span style="color:#fff;font-size:30px;font-weight:600">usual views for each channel</span>`);
const gT=el(`<div style="width:940px;text-align:center;color:#fff"><div style="font-size:38px;font-weight:700">1,200,012 views. Usually 24,743.</div><div style="font-size:28px;margin-top:10px;opacity:.8">Real result from my test, 4 December 2026</div></div>`);
const G0=W(68)-.1,UP=W(79)-.05,G1=30.28;
function sF(t){const bl_=$('#blue');const wp=seg(t,WIPE,.5,io);const on=t>=WIPE&&t<G1+.5;bl_.style.visibility=on?'visible':'hidden';bl_.style.clipPath=`circle(${wp*1300}px at 540px 1000px)`;$('#blue .dots').style.transform=`translateY(${-(t*14)%40}px)`;
  const a=spr(t,24.2,1.7,.48),ax=seg(t,25.42,.3,inn);G.put(G.arrow,{on:false});
  if(!vis(F,t,24,G1+.6))return;
  fR.forEach((e,i)=>{const p=seg(t,24.28+i*.17,1);st(e,{x:540,y:1000,s:mix(.5,2.1,p),o:p>0?(1-p)*.7:0})});
  st(fP,{x:540,y:1000-ax*300,s:mix(.3,1,a)*(1-ax*.5),ry:mix(-40,0,a)+Math.sin(t*2)*3,r:mix(-8,-2,a),o:seg(t,24.18,.12)*(1-ax),b:ax*8});fP.querySelector('.rk').style.transform=`scale(${1.02+.1*seg(t,24.2,1.4,lin)})`;const c=spr(t,24.62,2.2,.55);st(fChip,{x:540,y:1384+ax*60,s:c,o:c>0?1-ax:0});
  ch.forEach((e,i)=>{const p=spr(t,W(70)-.25+i*.08,2.3,.55),d=seg(t,W(73)-.1,.45,io);st(e,{x:BX[i],y:mix(1000,BASE+104,d),s:p*mix(1,.72,d),o:p>0?1-seg(t,G1-.1,.2):0})});
  const x=seg(t,G1-.12,.2);BV.forEach((v,i)=>{let p=i==2?mix(1.4/v,1,seg(t,UP,.85,u=>1-Math.pow(1-u,3.4)))*spr(t,W(74),2,.7):spr(t,W(74)+i*.05,2,.6);const h=v*UX*p;let sx=1,sy=p,y=BASE-h/2,o=p>0?1:0;if(i!=2)o*=1-x;
    if(i==2){const q=seg(t,G1,.42,io);sx=mix(1,11,q);sy=mix(p,3.4,q);y=mix(y,960,q);o=t<G1+.46?o:0;bars[i].style.borderRadius=mix(18,0,q)+'px'}
    st(bars[i],{x:BX[i],y,sx,sy:Math.max(sy,.001),o});
    const lb=bl[i];if(i==2)lb.firstElementChild.textContent=(v*p).toFixed(1)+'x';st(lb,{x:BX[i],y:BASE-h-(i==2?58:34),o:(i==2?seg(t,UP-.05,.12):seg(t,W(75)+.1,.25)*(1-x*1))*(1-x),s:1+(i==2?.14*pulse(t,UP+.7,.3):0)})});
  const u=seg(t,W(73)+.05,.5);st(uL,{x:540,y:BASE-UX,sx:u,sy:1,o:u>0?1-x:0});st(uT,{x:540,y:BASE+200,o:seg(t,W(74),.3)*(1-seg(t,UP-.05,.2))});st(gT,{x:540,y:BASE+214+(1-seg(t,UP+.5,.4))*30,o:seg(t,UP+.5,.35)*(1-x)})}

/* ---------- H. what they share, then your idea ---------- */
const HS=scene();const win=[['Vibe Coding vs. Agentic Coding:','Which Should You Use?','','48.5x'],['MCP','Explained Simply','— What It Is and Why It Exists','7.3x'],['7 AI Skills','You Actually Need','','3.6x'],['Transformers','Step-by-Step Explained','','3.1x']];
const hR=win.map((r,k)=>el(`<div class="card" style="width:920px;height:158px;border-radius:34px;padding:0 34px 0 18px;display:flex;align-items:center;gap:26px"><div style="width:216px;height:122px;border-radius:20px;overflow:hidden;flex:none">${im(['laptop','desk','robot','chip'][k])}</div><div style="flex:1;font-size:32px;line-height:1.36;font-weight:650">${r[0]} <span style="position:relative;white-space:nowrap"><i class="mk" style="position:absolute;inset:-3px -9px;border-radius:11px;background:#cfdefd;transform-origin:0 50%"></i><span class="mt" style="position:relative">${r[1]}</span></span> ${r[2]}</div><div style="font-weight:800;font-size:44px;color:var(--blue);letter-spacing:-.04em">${r[3]}</div></div>`));
const hC=el(`<span class="chip s" style="font-size:36px;padding:18px 36px">${ICON.check} A confusing AI topic, made simple</span>`);
const iCard=el(`<div class="card" style="width:880px;padding:24px 24px 44px;border-radius:50px"><div style="height:468px;border-radius:32px;overflow:hidden;margin-bottom:30px">${im('robots')}</div><div class="hd" style="padding:0 20px">${ic('lightbulb','o','width:84px;height:84px;border-radius:26px')}<span style="color:#6b7280;font-size:32px">Your next video</span></div><div style="font-size:58px;font-weight:800;line-height:1.12;letter-spacing:-.045em;margin-top:22px;padding:0 20px">I gave a chatbot and an AI agent the same bug</div></div>`);
const iCh=['Your own test','Your own voice'].map((x,i)=>el(`<span class="chip ${i?'k':'s'}" style="font-size:38px;padding:20px 38px">${ICON.check} ${x}</span>`));
const CO=W(93)+.02;
function sH(t){if(!vis(HS,t,30.4,36.1))return;hR.forEach((e,i)=>{const a=spr(t,30.62+i*.09,1.9,.62),q=seg(t,CO+i*.03,.36,io);st(e,{x:540,y:mix(mix(1500,720+i*184,a),1000,q),rx:mix(30,0,a),s:mix(1,.5,q),o:seg(t,30.62+i*.09,.15)*(1-seg(t,CO+.22,.14)),b:q*6});const m=seg(t,W(90)+i*.09,.3);e.querySelector('.mk').style.transform=`scaleX(${m})`;e.querySelector('.mt').style.color=m>.4?'#1d4fd0':''});
  const c=spr(t,W(92)+.02,2.3,.55);st(hC,{x:540,y:1462,s:c,o:c>0?1-seg(t,CO,.15):0});
  const i=spr(t,CO+.3,1.8,.55),x=seg(t,35.2,.5,io);st(iCard,{x:540,y:mix(1030,690,x),s:mix(.4,1,i)*mix(1,.5,x),r:mix(-6,0,i),ry:Math.sin(t*1.4)*3*(1-x),o:seg(t,CO+.28,.12)*(1-seg(t,35.65,.2))});
  iCh.forEach((e,k)=>{const p=spr(t,W(99)+k*.22,2.3,.5);st(e,{x:k?745:345,y:1490,s:p,r:k?2:-2,o:p>0?1-seg(t,35.1,.2):0})});
  if(t>CO+.2&&t<35.4){const s=spr(t,CO+.34,1.7,.5);G.put(G.spark,{x:950,y:668,s:1.5*s*(1-seg(t,35.05,.25,inn)),ry:Math.sin(t*2)*.4,rz:t*.5})}}

/* ---------- I. the others take over, then Shorts ---------- */
const I=scene();const ST=[['lightbulb','Idea','o'],['file-text','Script',''],['scissors','Edit',''],['list','Chapters','']];
const iL=el('<div style="width:720px;height:8px;border-radius:4px;background:#e3e7f0"></div>'),iLf=el('<div style="width:720px;height:8px;border-radius:4px;background:linear-gradient(90deg,#ec6f3c,#2563eb 35%)"></div>');
const iN=ST.map(([a,b,c])=>el(`<div class="card" style="width:200px;height:236px;border-radius:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px">${ic(a,c,'width:104px;height:104px;border-radius:32px')}<span style="font-size:33px;font-weight:700">${b}</span></div>`));
const iK=ST.map(()=>el(`<div style="width:56px;height:56px;border-radius:50%;background:#18a058;color:#fff;border:5px solid #fff;display:flex;align-items:center;justify-content:center">${ICON.check.replace('<svg','<svg width="30" height="30"').replace(/stroke-width="[^"]*"/,'stroke-width="4"')}</div>`));
const CHP=[[0,25,'What is agentic AI?'],[25,54,'A chatbot fixes a bug'],[54,87,'An agent fixes the same bug'],[87,124,'LLM + tools + a loop'],[124,150,'Where agents go wrong'],[150,163,'Recap'],[163,187,'What agents forget']];const TW=900,tx=s=>90+s/187*TW;
const iB=CHP.map(([a,b,n],k)=>el(`<div style="width:${(b-a)/187*TW-7}px;height:104px;border-radius:18px;border:4px solid ${k%2?'#2563eb':'#8fb0f8'};background:url(/src/img/${['laptop','robots','robots','chip','desk','dash','robot'][k]}.jpg) ${k==1?'0':k==2?'100%':'50%'} 50%/cover"></div>`));
const iBt=CHP.slice(0,5).map(([a,b,n])=>el(`<span class="mono" style="font-size:27px;font-weight:700;color:#444a55">${Math.floor(a/60)}:${String(a%60).padStart(2,'0')}</span>`));
const iLb=el(`<div style="width:900px;display:flex;justify-content:space-between;font-size:31px;font-weight:650;color:#444a55"><span class="mono" style="color:var(--blue);font-weight:700">video-finish</span><span class="mono">3:07</span></div>`);
const SH=[[54,87,'Watch an agent fix a bug by itself','33s',['robots','100% 50%']],[87,124,'What is an AI agent? The simple version','36s',['robot','62% 50%']],[124,150,'AI agents are not magic','25s',['robots','0% 50%']]];
const iS=SH.map(([a,b,n,d,c])=>el(`<div style="width:286px;height:508px;border-radius:42px;background:linear-gradient(rgba(10,14,28,.35),transparent 22%,transparent 42%,rgba(10,14,28,.9) 80%),url(/src/img/${c[0]}.jpg) ${c[1]}/cover;color:#fff;padding:34px 28px;display:flex;flex-direction:column;border:8px solid #fff;box-shadow:0 0 0 1.5px rgba(17,24,39,.08),0 40px 70px -20px rgba(17,24,39,.45)"><span style="font-size:27px;font-weight:700;opacity:.85;display:flex;justify-content:space-between"><span>Short</span><span class="mono">${d}</span></span><span style="flex:1"></span><span style="font-size:41px;font-weight:800;line-height:1.14;letter-spacing:-.04em">${n}</span><span style="height:8px;border-radius:4px;background:rgba(255,255,255,.3);margin-top:26px"><i class="pr" style="display:block;height:100%;border-radius:4px;background:#fff"></i></span></div>`));
function sI(t){if(!vis(I,t,35.1,41.3))return;const x=seg(t,40.72,.35,inn),up=seg(t,W(112)-.1,.45,io);const nx=i=>180+i*240,ny=790;const tm=[35.55,W(109),W(110),W(111)];
  const prog=[0,.333,.667,1].reduce((a,v,i)=>i?mix(a,v,seg(t,tm[i]-.22,.3,io)):0,0);const la=seg(t,35.6,.4);
  st(iL,{x:540,y:ny,sx:la,sy:1,o:la*(1-up)});st(iLf,{x:540-360*(1-prog),y:ny,sx:Math.max(prog,.001),sy:1,o:prog>0?1-up:0});
  iN.forEach((e,i)=>{const p=spr(t,35.45+i*.09,2,.58),on=seg(t,tm[i],.2);st(e,{x:nx(i),y:ny-up*120,s:p*(1+.13*pulse(t,tm[i]-.05,.35))*mix(.94,1,on),o:(p>0?mix(.45,1,on):0)*(1-up),b:up*8});const k=spr(t,tm[i]+.1,2.6,.5);st(iK[i],{x:nx(i)+84,y:ny-104-up*120,s:k,o:k>0?1-up:0})});
  const by=mix(1210,850,up);CHP.forEach(([a,b],i)=>{const c=spr(t,W(111)-.02+i*.045,2.2,.6),pre=seg(t,36.0,.4);st(iB[i],{x:(tx(a)+tx(b))/2,y:by-(1-c)*0,s:1,sx:1,sy:mix(.16,1,c)*pre,o:pre*(1-x)});if(i<5)st(iBt[i],{x:tx(a)+32,y:by+88,o:c*(1-x)*(1-up*(i>=2?1:.0)),s:Math.max(c,.01)})});
  st(iLb,{x:540,y:by-92,o:seg(t,36.1,.3)*(1-x)});
  SH.forEach(([a,b],i)=>{const p=spr(t,W(114)-.12+i*.13,1.65,.56),sx0=(b-a)/187*TW/286;const mid=(tx(a)+tx(b))/2;const px=mix(mid,212+i*328,p),py=mix(by,1240+(i==1?-18:22),p);st(iS[i],{x:px,y:py+Math.sin(t*2+i)*5-x*70,sx:mix(sx0,1,p)*(1-x*.2),sy:mix(104/508,1,p)*(1-x*.2),r:(i-1)*3*p,o:p>0?1-x:0,b:x*8});iS[i].querySelector('.pr').style.width=mix(5,95,seg(t,W(114)+i*.1,2,lin))+'%'})}

/* ---------- J. numbers ---------- */
const J=scene();const JR=[['This AI tool changes everything',9.2,16],['Kubernetes probes live demo',1.9,57],['I broke production on purpose',7.4,53]];
const jb=(v,m,c)=>`<div style="width:140px"><div style="font-weight:800;font-size:36px;letter-spacing:-.03em">${v}%</div><div style="height:12px;border-radius:6px;background:#edeff4;margin-top:8px"><i class="jb" data-w="${v/m*100}" style="display:block;height:100%;border-radius:6px;background:${c}"></i></div></div>`;
const jH=el(`<div style="width:920px;display:flex;align-items:center;gap:24px"><div class="hd" style="flex:1">${ic('chart-line')}<span class="mono" style="font-weight:700">channel-review</span></div><span class="chip g" style="font-size:26px">Example numbers</span></div>`);
const jL=el(`<div style="width:840px;display:flex;gap:34px;color:#6b7280;font-size:29px;font-weight:600"><span style="flex:1">Video</span><span style="width:132px">Clicked</span><span style="width:132px">Watched</span></div>`);
const jR=JR.map(([n,c,w],i)=>el(`<div class="card" style="width:920px;height:176px;border-radius:36px;padding:0 34px 0 20px;display:flex;align-items:center;gap:26px"><div style="width:214px;height:130px;border-radius:20px;overflow:hidden;flex:none">${im(['robot','laptop','desk'][i])}</div><div style="flex:1;font-size:32px;line-height:1.25;font-weight:700">${n}</div>${jb(c,12,i==1?'#ef3e2e':'#2563eb')}${jb(w,70,i==0?'#ef3e2e':'#2563eb')}</div>`));
const jS=el('<div style="width:980px;height:130px;background:linear-gradient(transparent,rgba(37,99,235,.2));border-bottom:5px solid #2563eb;border-radius:6px"></div>');
const jF=el(`<div style="width:920px;padding:22px 22px 42px;border-radius:50px;color:#fff;background:linear-gradient(160deg,#3b78ff,#2563eb 60%,#1c50ce);box-shadow:0 50px 80px -30px rgba(37,99,235,.7)"><div style="height:310px;border-radius:32px;overflow:hidden;margin-bottom:28px">${im('review')}</div><div style="font-size:33px;font-weight:650;opacity:.88;padding:0 24px">Fix this next</div><div style="padding:0 24px;font-size:58px;font-weight:800;letter-spacing:-.045em;line-height:1.1;margin:10px 0 14px">Change the title and thumbnail</div><div style="padding:0 24px;font-size:35px;font-weight:520;opacity:.92">People who click stay. Too few people click.</div></div>`);
function sJ(t){if(!vis(J,t,40.8,45.4))return;const x=seg(t,44.72,.32,inn),f=seg(t,W(126)-.12,.5,io);const a0=41.0;
  st(jH,{x:540,y:670,o:seg(t,a0,.3)*(1-x)});st(jL,{x:540,y:768,o:seg(t,a0+.1,.3)*(1-f)});
  jR.forEach((e,i)=>{const a=spr(t,a0+.1+i*.1,1.9,.62);const y0=890+i*200;let y=mix(1500,y0,a),o=seg(t,a0+.1+i*.1,.15),s=1,b=0;if(i!=1){o*=1-f;b=f*8;s=1-.1*f}else y=mix(y,860,f);st(e,{x:540,y:y-x*50,rx:mix(30,0,a),s,o:o*(1-x),b:b+x*8});e.firstElementChild.style.boxShadow=i==1&&f>0?`0 0 0 ${5*f}px #2563eb,0 40px 70px -30px rgba(17,24,39,.3)`:'';e.querySelectorAll('.jb').forEach(q=>q.style.width=q.dataset.w*seg(t,a0+.35+i*.1,.7)+'%')});
  const sc=seg(t,W(122)+.05,.9,io);st(jS,{x:540,y:mix(770,1320,sc),o:pulse(t,W(122),1.05)});
  const p=spr(t,W(127)+.02,1.8,.55);st(jF,{x:540,y:mix(1550,1270,p)-x*50,rx:mix(-30,0,p),s:mix(.7,1,p)*(1+.025*pulse(t,W(131),.4)),o:seg(t,W(127)+.02,.12)*(1-x),b:x*8})}

/* ---------- K. call to action ---------- */
const K=scene();
const k1=el('<span style="font-size:112px;font-weight:800;letter-spacing:-.05em">Comment</span>');
const k2=el(`<div style="width:880px;height:250px;border-radius:60px;background:linear-gradient(165deg,#3f7bff,#2563eb 55%,#1c50ce);box-shadow:inset 0 3px 0 rgba(255,255,255,.35),0 60px 90px -34px rgba(37,99,235,.75);display:flex;align-items:center;justify-content:center;color:#fff;font-size:170px;font-weight:850;letter-spacing:-.05em">${[...'YOUTUBE'].map(c=>`<span class="kc" style="display:inline-block">${c}</span>`).join('')}</div>`);
const k3=el('<span style="font-size:76px;font-weight:800;letter-spacing:-.045em">I\'ll send you <span style="color:#2563eb">all six</span></span>');
const kD=el(`<div class="card" style="width:880px;border-radius:48px;padding:36px 40px"><div style="display:flex;align-items:center;gap:22px"><div style="width:84px;height:84px;border-radius:50%;background:#16181d;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:40px">B</div><div style="flex:1"><div style="font-size:35px;font-weight:750">brainbytebyhari</div><div style="font-size:30px;color:#6b7280;margin-top:3px">BrainByte YouTube skills, free</div></div><span style="font-size:28px;color:#6b7280">now</span></div><div style="display:flex;justify-content:space-between;margin-top:32px">${SK.map(([i],k)=>`<div class="ki">${ic(i,k==5?'':'k','width:108px;height:108px;border-radius:32px')}</div>`).join('')}</div></div>`);
function sK(t){if(!vis(K,t,44.9,DUR+1))return;const x=seg(t,DUR-.6,.3,inn),X={b:x*10};
  const a=seg(t,W(133)-.1,.3),b=spr(t,W(134)-.16,2,.52);st(k1,{x:540,y:610+(1-a)*40-x*60,o:a*(1-x),b:(1-a)*10+x*10});
  st(k2,{x:540,y:800-x*40,s:mix(.5,1,b)*(1+.03*Math.sin((t-47.3)*4.2)*seg(t,47.3,.4))*(1-x*.3),o:seg(t,W(134)-.16,.1)*(1-x),...X});K.querySelectorAll('.kc').forEach((e,i)=>{const p=spr(t,W(134)-.12+i*.035,2.6,.5);e.style.transform=`translateY(${(1-p)*120}px)`;e.style.opacity=cl(p*1.5)});
  const c=seg(t,W(136)-.08,.35);st(k3,{x:540,y:1012+(1-c)*36,o:c*(1-x),b:(1-c)*10+x*10});
  const d=spr(t,W(139)-.05,1.8,.58);st(kD,{x:540,y:mix(1600,1270,d),rx:mix(-30,0,d),s:mix(.8,1,d)*(1-x*.3),o:seg(t,W(139)-.05,.12)*(1-x),...X});K.querySelectorAll('.ki').forEach((e,i)=>{const p=spr(t,W(140)+i*.06,2.6,.48);e.style.transform=`scale(${p})`});
  const s=spr(t,45.1,1.7,.5);if(t<DUR-.3)G.put(G.spark,{x:540,y:430,s:1.5*s*(1-x),ry:Math.sin(t*1.8)*.4+mix(-2,0,seg(t,45.1,1)),rz:t*.4})}

window.seek=t=>{const c=t;$('#bgdots').style.transform=`translate(${Math.sin(t*.25)*14}px,${-(t*14)%40}px)`;$('#glow').style.transform=`translate(${Math.sin(t*.5)*80}px,${Math.cos(t*.4)*60}px)`;
  sA(c);sB(c);sT(c);sC(c);sD(c);sE(c);sF(c);sH(c);sI(c);sJ(c);sK(c);headlines(c);G.render();return true};
await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));await Promise.all(['robots','robot','laptop','chip','desk','dash'].map(n=>{const i=new Image();i.src=`/src/img/${n}.jpg`;return i.decode()}));await Promise.all([document.fonts.load('800 80px Inter'),document.fonts.load('700 30px Mono')]);
window.seek(0);window.ready=true;
const q=new URLSearchParams(location.search);if(q.has('t'))window.seek(+q.get('t'));
