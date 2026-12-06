// One reel = this file. It runs as a draft out of the box (auto headlines, demo scenes spread over the voice);
// replace ROWS and the scenes with hand-made beats anchored to word times: W(i) = start of word i, WE(i) = its end.
import {VOICE,PATH,DUR} from './data.js';
import {$,W,WE,DARK,ACC,ic,im,chip,head,scene,vis,card,pop,kenBurns,typeWords,typeOn,headlines,autoRows,blueWipe,rings,ripple,bits,burst,bars,cta,world,
  cl,mix,out,io,inn,lin,seg,spr,pulse,el,st,rnd} from './kit.js';
import {makeGL} from './gl.js';
const G=makeGL($('#gl'));
const N=VOICE.words.length, at=f=>W(Math.floor(f*(N-1))); // draft helper: time at a fraction of the script

/* ---------- beats ---------- */
const CTA_WORD=Math.max(0,N-8);           // first word of the call to action ("Comment ...")
const CTA=W(CTA_WORD)-.15;
const ROWS=autoRows(0,CTA_WORD-1);         // replace with hand-written rows, e.g. [0,4,'Starting a|*YouTube* channel|today',410], [9,9,'*Nope.*',450,{big0:1,hot:1}]
const HEAD=headlines(ROWS,{endAt:CTA});

/* A. hook: a 3D object that acts out the first sentence (here: a coin that flips) */
const A=scene();
const coin=G.coin({front:'#f2202c',back:DARK?'#ff7a45':'#2563eb',frontPath:PATH.youtube,backPath:PATH.claude});
const aSh=el('','sh','width:560px;height:70px');
const aBits=bits(16);
const A1=at(.12);
function sA(t){if(!vis(A,t,-1,A1)){G.put(coin,{on:false});return}
  const flip=seg(t,at(.05),1.05,x=>1-Math.pow(1-x,3.2)),ex=seg(t,A1-.5,.45,inn);
  const bob=Math.sin(t*2)*10-pulse(t,at(.05)-.05,.8)*90;
  G.put(coin,{x:540,y:1000+bob-ex*260,s:mix(.93,1,spr(t,0,1.6,.6))*(1-ex*.96),ry:mix(-.42,.1,seg(t,0,1.4))+Math.sin(t*1.7)*.1+flip*Math.PI*3,rx:.12+Math.sin(t*1.3)*.05});
  st(aSh,{x:540,y:1340,s:(1-.25*pulse(t,at(.05)-.05,.8))*(1-ex),o:1-ex});burst(aBits,t,{at:at(.05)+.3,y:1000})}

/* B. a product / proof card that rises in */
const B=scene();const B0=A1,B1=at(.3);
const bCard=el(`<div class="card" style="width:880px;padding:44px 48px 48px">${head('file-text','your-thing',chip('New','s'))}
  <div style="height:420px;border-radius:26px;overflow:hidden;margin-top:30px;background:var(--pic)"></div>
  <div class="ct" style="font-size:36px;line-height:1.36;font-weight:560;margin-top:30px"></div></div>`);
const bWords=typeWords(bCard.querySelector('.ct'),'One sentence that types on, word by word, while the voice keeps going.');
function sB(t){if(!vis(B,t,B0-.1,B1+.1))return;card(bCard,t,{at:B0,end:B1,y:1120});typeOn(bWords,t,B0+.3)}

/* C. a grid of tiles that pop in one by one */
const C=scene();const C0=B1,C1=at(.5);
const TL=[['file-text','script'],['image','thumbnail'],['scissors','edit'],['upload','upload'],['chart-line','review'],['trending-up','growth']];
const tiles=TL.map(([i,n],k)=>el(`<div class="card tile">${ic(i,k==5?'':'k')}<div class="n mono">${n}</div></div>`));
function sC(t){if(!vis(C,t,C0-.1,C1+.1))return;const x=seg(t,C1-.38,.35,inn);
  tiles.forEach((e,k)=>{const a=C0+k*.085,p=spr(t,a,2.2,.58);const gx=540+(k%3-1)*318,gy=k<3?900:1218;
    st(e,{x:mix(540,gx,p),y:mix(1060,gy,p)-x*60,s:p*(1-x*.25),r:mix((rnd(k)-.5)*40,0,p),o:seg(t,a,.12)*(1-x),b:x*8})})}

/* D. climax: wipe to the climax world (blue, or orange with light rays in the dark look), the hero number climbs past the rest,
   then the bar fills the screen and the reel is back in its own world */
const D=scene();const D0=C1,D1=at(.78);
const rs=rings(3);const stat=bars([3.1,7.3,48.5,3.6,3.2],{hi:2});
const dNote=el('<div style="width:940px;text-align:center;color:#fff;font-size:34px;font-weight:650">Label what the number means, and where it came from</div>');
function sD(t){blueWipe(t,{at:D0,end:D1+.5});if(!vis(D,t,D0,D1+.6))return;ripple(rs,t,{at:D0+.3});
  stat(t,{at:D0+.6,up:D0+1.6,fill:D1,gone:D1+.46});st(dNote,{x:540,y:1600,o:seg(t,D0+2.3,.35)*(1-seg(t,D1-.12,.2))})}
// headlines over the climax world must be white
HEAD.HL.forEach(h=>{if(h.a>=D0-.1&&h.a<D1)h.d.classList.add('inv')});

/* E. "what you get next": a highlighted result card */
const E=scene();const E0=D1+.3,E1=CTA;
const eCard=el(`<div style="width:920px;padding:22px 22px 42px;border-radius:50px;color:#fff;background:var(--hero);box-shadow:var(--hero-sh)"><div style="height:330px;border-radius:32px;background:rgba(255,255,255,.16);margin-bottom:28px"></div><div style="font-size:33px;font-weight:650;opacity:.88;padding:0 24px">The takeaway</div><div style="padding:0 24px;font-size:58px;font-weight:800;letter-spacing:-.045em;line-height:1.1;margin-top:10px">One line the viewer remembers</div></div>`);
function sE(t){if(!vis(E,t,E0-.1,E1+.1))return;card(eCard,t,{at:E0,end:E1,y:1180})}

/* F. call to action */
const F=scene();
const ctaUpd=cta({keyword:'GUIDE',line:"I'll send you *the link*",handle:'yourhandle',sub:'The free thing you promised',icons:[['file-text'],['image'],['scissors'],['upload'],['chart-line'],['trending-up','']]});
const spark=G.ext(PATH.claude,100,3.2,G.mat(DARK?'#ff7a45':'#e8703f',{roughness:.35}),.09);
function sF(t){if(!vis(F,t,CTA-.1,DUR+1)){G.put(spark,{on:false});return}
  ctaUpd(t,{comment:CTA+.15,word:W(CTA_WORD+1),line:W(CTA_WORD+3),dm:W(Math.min(N-1,CTA_WORD+5)),end:DUR});
  const s=spr(t,CTA,1.7,.5);G.put(spark,{x:540,y:430,s:1.5*s*(1-seg(t,DUR-.6,.3,inn)),ry:Math.sin(t*1.8)*.4+mix(-2,0,seg(t,CTA,1)),rz:t*.4})}

/* ---------- the world: camera rush at each scene change, shake + flash on the beats that hit, and (dark look) the mood light ---------- */
const BOUNDS=[A1,B1,E0,CTA];
const IMPACTS=[[D0,.75,DARK?'#ffd6b0':'#ffffff'],[D1,.5,'#ffffff'],[W(CTA_WORD+1)-.1,.45,ACC]];
const MOOD=[[-9,'#ff6a3d','#6d4cff'],[B0-.2,'#7c5cff','#1fb8e0'],[C0-.2,'#7c5cff','#ff6a3d'],[E0-.2,'#ffb347','#ff6a3d'],[CTA-.2,'#ff6a3d','#6d4cff']];

/* ---------- frame ---------- */
window.DUR=DUR;
window.seek=t=>{world(t,{bounds:BOUNDS,impacts:IMPACTS,mood:MOOD,dur:DUR});
  sA(t);sB(t);sC(t);sD(t);sE(t);sF(t);HEAD.update(t);G.render();return true};
await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>console.error('image failed',i.src))));
await Promise.all([document.fonts.load('800 80px Inter'),document.fonts.load('700 30px Mono')]);
window.seek(0);window.ready=true;
const q=new URLSearchParams(location.search);if(q.has('t'))window.seek(+q.get('t'));
