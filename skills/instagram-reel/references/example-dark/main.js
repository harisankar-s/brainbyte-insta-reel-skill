// "I don't know how to edit videos": reel v3.1, four dopamine loops (stakes, question, head fake, re-hook).
// Every beat is anchored to word times: W(i) = start of word i, WE(i) = its end.
import {VOICE,PATH,DUR,ICON} from './data.js';
import {$,W,WE,ic,im,chip,scene,vis,card,pop,headlines,blueWipe,rings,ripple,bits,burst,cta,
  cl,mix,out,io,inn,lin,seg,spr,pulse,el,st,rnd} from './kit.js';
import {makeGL} from './gl.js';
import {I,spark,cursorHTML,folderSVG,docSVG,CC,ccWin,ccType,spinner,okDot,iphone} from './mac.js';
const G=makeGL($('#gl'));
const CHK=(sz=30,sw=4)=>ICON.check.replace('<svg',`<svg width="${sz}" height="${sz}"`).replace(/stroke-width="[^"]*"/,`stroke-width="${sw}"`);
const tickEl=(sz=56)=>el(`<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:linear-gradient(160deg,#6ff5bb,#22c07e);color:#062a18;border:5px solid #0d0d13;display:flex;align-items:center;justify-content:center;box-shadow:0 0 34px -2px rgba(61,220,151,.85)">${CHK(sz*.54,4)}</div>`);
const claudeSvg=(sz,c='#e8703f')=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}"><path d="${PATH.claude}" fill="${c}"/></svg>`;
const PHOTO=sz=>`<div style="width:${sz}px;height:${sz}px;border-radius:50%;overflow:hidden;flex:none;box-shadow:0 0 0 4px #101016,0 0 0 6.5px rgba(255,122,69,.85),0 0 30px rgba(255,122,69,.5)">${im('photo')}</div>`;
const DOTS='background:radial-gradient(420px 520px at 50% 58%,rgba(255,122,69,.28),transparent 70%),#0b0b10;background-image:radial-gradient(420px 520px at 50% 58%,rgba(255,122,69,.28),transparent 70%),radial-gradient(circle,rgba(255,255,255,.09) 1.4px,transparent 1.9px);background-size:auto,18px 18px';
const GT='background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent';
const outro=(t,end)=>seg(t,end-.38,.35,inn); // the shared exit: blur up and away
// two red bars that strike a card out (drawn inside the card, sized from it)
function xBars(c){c.style.position='relative';const b=[0,1].map(()=>{const d=document.createElement('i');d.style.cssText='position:absolute;left:50%;top:50%;height:18px;margin-top:-9px;border-radius:9px;background:#ff3b4f;box-shadow:0 0 24px 2px rgba(255,59,79,.8);z-index:4';c.appendChild(d);return d});
  return(t,a)=>{const w=c.offsetWidth,h=c.offsetHeight,L=Math.hypot(w,h)*.9,an=Math.atan2(h,w)*57.3;b.forEach((d,k)=>{d.style.width=L+'px';d.style.marginLeft=-L/2+'px';d.style.transform=`rotate(${k?-an:an}deg) scaleX(${seg(t,a+k*.1,.18)})`})}}

/* ---------- headlines ---------- */
const CTA_WORD=138, CTA=W(CTA_WORD)-.15;
const BLUE0=W(96)-.35, BLUE1=W(106)-.12; // the blue world: the skill reveal
const ROWS=[
 [0,6,"I don't know|how to *edit* *videos.*",430],
 [7,13,'So how did I|make *this* *one?*',440],
 [14,18,"You're thinking a|*CapCut* *template.*",440],
 [19,22,'Or some|*paid* *course.*',440],
 [23,23,'*Nope.*',450,{big0:1,hot:1}],
 [24,29,'I typed *one*|*sentence* to Claude.',440],
 [30,40,'It wrote the *script*|and *animated* every|scene to my *voice.*',430],
 [41,47,'But AI always|gets something|*wrong,* right?',430,{hot:1}],
 [48,54,"So you'd end up|*fixing* it yourself.",440],
 [55,55,'*Nope.*',450,{big0:1,hot:1}],
 [56,59,'You just|*tell* *it.*',440],
 [60,66,'"Make the hook|*bigger."* And it *does.*',440],
 [67,74,"You'd guess|setting this up|takes a *week.*",430],
 [75,77,"It's *three*|*things.*",440],
 [78,81,'The *Claude*|*desktop* *app.*',440],
 [82,86,'A *folder* on|your computer.',440],
 [87,95,'And the *third* one|is what makes|it *work.*',430],
 [96,98,'My *reel* *skill.*',440,{inv:1}],
 [99,105,"It's why *one*|*sentence* turns|into *this.*",430,{inv:1}],
 [106,109,'Does it|*actually* *work?*',440],
 [110,116,"You've been|watching it for|*35* *seconds.*",430],
 [117,123,'People *sell*|setups like this|as *courses.*',430],
 [124,128,"I'm giving you|mine *free.*",440],
 [129,137,'The *skill,* my|*voice* *settings,* and|*50* reel ideas.',430],
];
const HEAD=headlines(ROWS,{endAt:CTA});

/* ---------- the 3D Claude mark: spins in this reel's own phone on the first frame ---------- */
const mark=G.ext(PATH.claude,100,3.2,G.mat('#e8703f',{roughness:.35}),.09);
const A_END=W(14)-.1;
const loopT=t=>t>DUR-.5?t-DUR:t; // the last half second replays the first: the reel loops seamlessly
function sMark(t){const u=loopT(t);
  if(u<A_END){const ex=outro(u,A_END),q=pulse(u,W(12)-.05,.5);
    G.put(mark,{x:540,y:1240+Math.sin(u*2)*10-ex*60,s:2.15*spr(u,-.5,1.6,.6)*(1-ex*.97)*(1+.1*q),ry:mix(-.5,.2,seg(u,-.5,1.2))+Math.sin(u*1.7)*.2+seg(u,W(9)-.1,1,x=>1-Math.pow(1-x,3))*Math.PI*2,rx:.14+Math.sin(u*1.3)*.06});return}
  G.put(mark,{on:false})}

/* ---------- A. hook: this reel on a phone, "edit" gets struck, a "?" drops ---------- */
const A=scene();
const ph0=el(iphone(420,800,`<div style="position:absolute;inset:0;background:radial-gradient(330px 330px at 50% 56%,rgba(255,140,80,.75),rgba(255,90,60,.25) 55%,transparent 75%),radial-gradient(700px 500px at 50% 0%,rgba(139,108,255,.35),transparent 70%),#0b0b10">
  <div style="position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.12) 1.5px,transparent 2px);background-size:18px 18px"></div>
  <div style="position:absolute;top:96px;left:0;right:0;text-align:center;color:#fff;font-weight:800;font-size:42px;line-height:1.06;letter-spacing:-.05em">One sentence.<br>This reel.</div>
  <div style="position:absolute;left:30px;right:30px;bottom:36px;height:8px;border-radius:4px;background:rgba(255,255,255,.18)"><i class="pb" style="display:block;height:100%;width:0;border-radius:4px;background:var(--grad);box-shadow:0 0 12px rgba(255,122,69,.9)"></i></div></div>`));
const aSh=el('','sh','width:460px;height:60px');
const scis=el(`<div style="position:relative;width:150px;height:150px;border-radius:50%;background:linear-gradient(180deg,#2c2b36,#15151c);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.18),0 0 0 1.5px rgba(255,255,255,.08),0 30px 50px -14px rgba(0,0,0,.8)">${I('scissors',74,2.4,'#f5f4f8')}<i class="sk" style="position:absolute;left:14px;right:14px;top:50%;height:14px;margin-top:-7px;border-radius:7px;background:#ff3b4f;box-shadow:0 0 18px rgba(255,59,79,.9);transform:rotate(-40deg) scaleX(0)"></i></div>`);
const qB=el(`<div style="width:170px;height:170px;border-radius:50%;background:linear-gradient(160deg,#a58dff,#7652ff 55%,#5230e0);color:#fff;display:flex;align-items:center;justify-content:center;font-size:124px;font-weight:850;box-shadow:inset 0 3px 0 rgba(255,255,255,.4),0 0 0 6px rgba(139,108,255,.25),0 0 90px -6px rgba(139,108,255,.9)">?</div>`);
const thisChip=el(chip(`${ICON.play.replace('<svg','<svg width="30" height="30"')} this reel`,'s','font-size:34px;padding:16px 32px'));
function sA(t){const u=loopT(t);if(!vis(A,u,-1,A_END))return;const ex=outro(u,A_END),p=spr(u,-.5,1.8,.6);
  st(ph0,{x:540,y:mix(1400,1190,p)-ex*60,s:mix(.8,1,p)*(1+.05*pulse(u,W(12)-.05,.45))*(1-ex*.25),rx:mix(26,0,p),ry:Math.sin(u*1.2)*3,o:seg(u,-.5,.15)*(1-ex),b:ex*8});
  ph0.querySelector('.pb').style.width=mix(4,100,seg(u,0,DUR,lin))+'%';
  st(aSh,{x:540,y:1620,s:p*(1-ex),o:.8*(1-ex)});
  const sc=spr(u,W(5)-.12,2.3,.5);st(scis,{x:235,y:905-ex*60,s:sc*(1-ex*.25),r:-8,o:sc>0?1-ex:0,b:ex*8});scis.querySelector('.sk').style.transform=`rotate(-40deg) scaleX(${seg(u,W(5)+.12,.2)})`;
  const q=spr(u,W(9)-.08,2.3,.5),sh=Math.sin(u*40)*10*pulse(u,W(12)-.05,.6);st(qB,{x:845+sh,y:930-ex*60,s:q*(1-ex*.25),r:12+sh*.6,o:q>0?1-ex:0,b:ex*8});
  pop(thisChip,u,{at:W(12)-.08,end:A_END,x:780,y:1610,r:5})}

/* ---------- B. head fake: a template, a paid course... "Nope." strikes both out ---------- */
const B=scene();
const tplC=el(`<div class="card" style="width:430px;padding:26px 26px 30px">
  <div style="display:flex;align-items:center;gap:14px;font-size:31px;font-weight:750">${ic('layout-template','k','width:62px;height:62px;border-radius:18px')}Template</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:20px">${['#ff7a45','#8b6cff','#2c2b38','#ffb47a','#b7a6ff','#3c3b4a'].map(c=>`<div style="height:150px;border-radius:16px;background:${c};position:relative"><i style="position:absolute;left:12px;right:18px;top:18px;height:9px;border-radius:5px;background:rgba(255,255,255,.8)"></i><i style="position:absolute;left:12px;right:40px;top:34px;height:9px;border-radius:5px;background:rgba(255,255,255,.5)"></i></div>`).join('')}</div></div>`);
const payC=el(`<div class="card" style="width:450px;padding:26px 28px 28px">
  <div style="display:flex;align-items:center;gap:14px;font-size:31px;font-weight:750">${ic('graduation-cap','o','width:62px;height:62px;border-radius:18px')}Paid course</div>
  ${[0,1,2].map(()=>`<div style="display:flex;align-items:center;gap:14px;margin-top:18px">${I('lock',26,2.4,'#77758a')}<i style="flex:1;height:16px;border-radius:8px;background:rgba(255,255,255,.1);filter:blur(1.5px)"></i></div>`).join('')}
  <div class="buy" style="margin-top:24px;height:74px;border-radius:20px;background:#fff;color:#111;font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:12px">${I('lock',28,2.6,'#111')}Buy now</div></div>`);
const xT=xBars(tplC.firstElementChild),xP=xBars(payC.firstElementChild);
function sB(t){if(!vis(B,t,A_END-.1,W(24)))return;const nope=W(23)-.08,fall=seg(t,nope+.32,.42,inn);
  [[tplC,A_END-.12,280,1150,-5,'left',xT],[payC,W(19)-.2,800,1290,5,'right',xP]].forEach(([e,a,x,y,r,from,xb],k)=>{
    const i=spr(t,a,1.8,.62),d=from=='right'?1:-1;
    st(e,{x:mix(x+d*900,x,i)+fall*d*80,y:y+fall*fall*900,ry:mix(d*28,0,i)+Math.sin(t*1.2)*3,r:r+fall*d*24,s:1-fall*.1,o:seg(t,a,.12)*(1-seg(t,nope+.62,.12)),b:fall*4});
    xb(t,nope+k*.06)});
  payC.querySelector('.buy').style.transform=`scale(${1-.06*pulse(t,W(22)-.1,.3)})`}

/* ---------- C. one sentence typed to Claude, then script, scenes, voice tick off ---------- */
const C=scene();
const PROMPT='make a reel about making reels with AI';
const prompt=el(`<div style="width:940px;border-radius:60px;background:linear-gradient(180deg,#2a2933,#15151c);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.18),0 0 0 2px rgba(255,122,69,.45),0 0 0 10px rgba(255,122,69,.07),0 60px 100px -30px rgba(0,0,0,.9),0 0 140px -20px rgba(255,122,69,.6);padding:34px 34px 34px 40px;display:flex;align-items:center;gap:26px"><div style="width:92px;height:92px;border-radius:28px;background:rgba(255,122,69,.15);display:flex;align-items:center;justify-content:center;flex:none">${spark(56,'#ff8a55')}</div>
  <div style="flex:1;font-size:44px;font-weight:700;line-height:1.2;letter-spacing:-.03em;min-height:106px;display:flex;align-items:center"><span><span class="pt"></span><i class="pc" style="display:inline-block;width:5px;height:50px;background:#ff7a45;box-shadow:0 0 10px #ff7a45;margin-left:4px;vertical-align:middle"></i></span></div>
  <div class="snd" style="width:96px;height:96px;border-radius:28px;background:linear-gradient(160deg,#ff9a5e,#ff6a3a);box-shadow:0 0 30px -4px rgba(255,106,58,.9);color:#fff;display:flex;align-items:center;justify-content:center;flex:none">${ICON['arrow-up'].replace('<svg','<svg width="52" height="52"').replace(/stroke-width="[^"]*"/,'stroke-width="3"')}</div></div>`);
const PIPE=[['file-text','Script',W(31)-.1,W(33)+.3],['clapperboard','Scenes',W(35)-.1,W(37)+.2],['mic','Voice sync',W(39)-.12,WE(40)]];
const pipe=PIPE.map(([i,n],k)=>el(`<div class="card" style="width:300px;padding:30px 24px 28px;display:flex;flex-direction:column;align-items:center;gap:16px">${ic(i,k==2?'o':'','width:112px;height:112px;border-radius:34px')}<span class="mono" style="font-size:32px;font-weight:700">${n}</span>
  <div class="sv" style="width:220px;height:64px;display:flex;align-items:center;justify-content:center">${k==0?`<div style="width:100%;display:flex;flex-direction:column;gap:9px">${[1,.8,.92].map(w=>`<i class="ln" style="height:11px;border-radius:6px;background:linear-gradient(90deg,#a58dff,#ff8a55);box-shadow:0 0 10px rgba(165,141,255,.6);width:0;max-width:${w*100}%"></i>`).join('')}</div>`
   :k==1?`<span style="font-size:34px;font-weight:800;color:#ffa070"><span class="nS">0</span> <span style="color:var(--mut);font-weight:650;font-size:28px">scenes</span></span>`
   :`<div style="display:flex;align-items:center;gap:7px;height:64px">${Array.from({length:11},()=>'<i class="wb" style="width:9px;border-radius:5px;background:#ec6f3c;height:10px"></i>').join('')}</div>`}</div></div>`));
const pipeT=PIPE.map(()=>tickEl(60));
const beams=PIPE.map(()=>el('','beam','width:8px;height:300px'));
function sC(t){if(!vis(C,t,W(24)-.25,W(41)))return;const a=W(24)-.15,e=W(41)-.1,xo=outro(t,e),up=seg(t,W(30)-.15,.5,io);
  const i=spr(t,a,1.7,.55),sent=W(29)+.1,sp=pulse(t,sent,.35);
  st(prompt,{x:540,y:mix(1500,1080,i)-up*330-xo*60,rx:mix(30,0,i),s:mix(.6,1,i)*(1+.05*sp)*mix(1,.88,up)*(1-xo*.25),o:seg(t,a,.15)*(1-xo),b:xo*8});
  const n=Math.round(PROMPT.length*seg(t,W(25)-.08,WE(28)-W(25)+.1,lin));prompt.querySelector('.pt').textContent=PROMPT.slice(0,n);
  prompt.querySelector('.pc').style.opacity=t>sent?0:Math.sin(t*12)>0?1:.15;prompt.querySelector('.snd').style.transform=`scale(${1+.25*sp})`;
  PIPE.forEach(([, ,at,tk],k)=>{const p=spr(t,at,2.1,.58);st(pipe[k],{x:220+k*320,y:mix(1500,1250,cl(p))-xo*60,s:mix(.4,1,p)*(1+.06*pulse(t,tk,.3))*(1-xo*.25),r:mix((k-1)*10,0,cl(p)),o:p>0?1-xo:0,b:xo*8});
    const q=spr(t,tk,2.6,.5);st(pipeT[k],{x:220+k*320+118,y:1100-xo*60,s:q*(1-xo*.25),o:q>0?1-xo:0});
    const bm=seg(t,at-.2,.2,io);st(beams[k],{x:220+k*320,y:820+150-xo*60,sx:1,sy:Math.max(.001,bm),o:bm>0?(1-seg(t,at+.15,.5))*(1-xo):0})});
  pipe[0].querySelectorAll('.ln').forEach((l,j)=>{l.style.width=seg(t,PIPE[0][2]+.25+j*.2,.4,lin)*100+'%'});
  pipe[1].querySelector('.nS').textContent=Math.round(12*seg(t,PIPE[1][2]+.2,PIPE[1][3]-PIPE[1][2]-.15,lin));
  pipe[2].querySelectorAll('.wb').forEach((b,j)=>{const v=VOICE.env[Math.max(0,Math.floor((t-j*.04)/.025))]||0;b.style.height=Math.max(10,v*60)*seg(t,PIPE[2][2],.3)+'px'})}

/* ---------- D. AI gets the hook wrong; fixing it by hand (timeline) "Nope"; you just tell it ---------- */
const D=scene();
const fr=el(iphone(400,760,`<div style="position:absolute;inset:0;${DOTS}">
  <div class="hk" style="position:absolute;left:50%;top:300px;width:300px;margin-left:-150px;padding:30px 24px;border-radius:30px;background:linear-gradient(180deg,#2c2b36,#18181f);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.16),0 20px 40px -14px rgba(0,0,0,.7);text-align:center;font-weight:800;font-size:38px;line-height:1.08;letter-spacing:-.05em;outline:6px solid #ff3b4f;outline-offset:6px;transform-origin:50% 50%">I don't know how to <span style="${GT}">edit</span> videos.</div>
  <div style="position:absolute;left:24px;right:24px;bottom:28px;height:6px;border-radius:3px;background:rgba(255,255,255,.14)"><i class="pb" style="display:block;height:100%;width:0;border-radius:3px;background:var(--grad)"></i></div></div>`));
const bang=el(`<div style="width:96px;height:96px;border-radius:50%;background:linear-gradient(160deg,#ff6b7c,#ff2d4a);color:#fff;border:6px solid #0d0d13;display:flex;align-items:center;justify-content:center;font-size:62px;font-weight:900;box-shadow:0 0 50px rgba(255,45,74,.9)">!</div>`);
const CLIPS=[[0,10,150,'#7652ff'],[0,170,330,'#a58dff'],[1,240,480,'#f7925f'],[2,0,490,'#5fbf73']];
const tl=el(`<div style="width:540px;border-radius:30px;background:#1f1e1c;color:#ece9e2;padding:22px 22px 26px;box-shadow:0 40px 80px -20px rgba(0,0,0,.5);font-family:Inter">
  <div style="display:flex;align-items:center;gap:12px;font-size:25px;font-weight:700">${I('film',28,2.2,'#8f8a80')}Timeline<span style="flex:1"></span>${I('clock',24,2.2,'#f0b49c')}<span class="tm" style="font-family:Mono;font-size:24px;color:#f0b49c">0h 00m</span></div>
  <div style="position:relative;margin-top:20px;height:236px">${[0,1,2].map(r=>`<i style="position:absolute;left:0;right:0;top:${r*82}px;height:66px;border-radius:12px;background:#2a2926"></i>`).join('')}
   ${CLIPS.map(([r,a,b,c])=>`<i style="position:absolute;top:${r*82+6}px;left:${a}px;width:${b-a}px;height:54px;border-radius:10px;background:${c};opacity:.9"></i>`).join('')}
   <i class="dc" style="position:absolute;top:88px;left:30px;width:190px;height:54px;border-radius:10px;background:#ec6f3c;box-shadow:0 0 0 3px #fff"></i>
   <i class="ph" style="position:absolute;top:-10px;bottom:-10px;width:4px;border-radius:2px;background:#ef3e2e;left:0"></i></div></div>`);
const xTL=xBars(tl.firstElementChild);
const curD=el(cursorHTML);
const ASK='make the hook bigger';
const ccD=el(ccWin({w:560,h:420,fs:.82,title:'AI Video Editor',body:`<div style="position:absolute;inset:0;padding:22px 24px;font-size:24px">
  <div class="iu" style="display:flex;justify-content:flex-end;opacity:0"><span style="padding:10px 18px;border-radius:16px;background:#3a3936;font-size:22px">${ASK}</span></div>
  <div class="iw" style="display:flex;align-items:center;gap:12px;margin-top:24px;opacity:0"><span class="is_" style="display:flex">${spinner(26,'#d97757')}</span><span class="it">Making the hook bigger…</span></div></div>`}));
const fixT=tickEl(92);
function sD(t){if(!vis(D,t,W(41)-.25,W(67)))return;const a=W(41)-.15,e=W(67)-.1,xo=outro(t,e);
  const sl=spr(t,W(48)-.3,1.6,.75),PX=mix(540,255,sl),PS=mix(1,.9,sl),pi=spr(t,a,1.8,.62);
  card(fr,t,{at:a,end:e,x:PX,y:1190,tilt:28,extra:{s:(mix(.8,1,pi)-xo*.25)*PS}});fr.querySelector('.pb').style.width=mix(5,90,seg(t,a,e-a,lin))+'%';
  const off=seg(t,W(46)-.08,.3),fix=spr(t,W(64)-.05,2.2,.5),hk=fr.querySelector('.hk'),sh=Math.sin(t*36)*5*pulse(t,W(46)-.05,.6);
  hk.style.transform=`rotate(${mix(mix(0,12,off),0,cl(fix))+sh}deg) translate(${mix(mix(0,34,off),0,cl(fix))}px,${mix(mix(0,30,off),0,cl(fix))}px) scale(${mix(mix(1,.78,off),1.2,fix)})`;
  hk.style.outlineColor=fix>.5?'#3ddc97':'#ff3b4f';fr.firstElementChild.style.setProperty('--pglow',fix>.5?'rgba(61,220,151,.6)':off>0?'rgba(255,45,74,.6)':'rgba(255,122,69,.45)');hk.style.outlineWidth=(off>0?6:0)+'px';
  const bp=spr(t,W(46)-.05,2.4,.5);st(bang,{x:PX+155*PS,y:1190-210*PS,s:bp*(1-seg(t,W(64),.2)),r:10,o:bp>0?1-seg(t,W(64),.2):0});
  // fixing it yourself: the timeline slides in, a clip gets dragged back and forth, hours tick by... "Nope."
  const ta=W(48)-.15,nope=W(55)-.08,fall=seg(t,nope+.25,.36,inn),ti=spr(t,ta,1.8,.62);
  st(tl,{x:mix(1700,795,ti)+fall*80,y:1170+fall*fall*900,s:.9,ry:mix(28,0,ti),r:fall*24,o:seg(t,ta,.12)*(1-seg(t,nope+.55,.1)),b:fall*4});xTL(t,nope);
  const dr=seg(t,W(50)-.1,.2)*(1-seg(t,nope-.1,.15)),dx=30+90*Math.sin((t-W(50))*4.2)*dr;tl.querySelector('.dc').style.left=dx+'px';
  tl.querySelector('.ph').style.left=((t-ta)*140%480)+'px';
  const mins=200*seg(t,W(49),nope-W(49),lin);tl.querySelector('.tm').textContent=`${Math.floor(mins/60)}h ${String(Math.floor(mins%60)).padStart(2,'0')}m`;
  st(curD,{x:795+(-270+22+dx+110)*.9,y:1170+(-150+20+88+66)*.9,o:dr*(1-fall),r:-6});
  // you just tell it
  card(ccD,t,{at:W(56)-.12,end:e,x:785,y:1110,from:'right',extra:{s:.9*(1-xo*.25)}});
  const sent=W(63)+.28;ccType(ccD,ASK,t<sent?seg(t,W(60)-.12,W(63)-W(60)+.35,lin)*ASK.length:0,t);ccD.querySelector('.snd').style.transform=`scale(${1+.25*pulse(t,sent-.1,.3)})`;
  ccD.querySelector('.iu').style.opacity=seg(t,sent,.2);ccD.querySelector('.iw').style.opacity=seg(t,sent+.2,.2);
  const ok=t>W(66)-.05,is_=ccD.querySelector('.is_');if(is_.dataset.s!==String(ok)){is_.dataset.s=String(ok);is_.innerHTML=ok?okDot(26,'#5fbf73'):spinner(26,'#d97757');ccD.querySelector('.it').textContent=ok?'Done. The hook is 20% bigger.':'Making the hook bigger…'}
  if(!ok)is_.querySelector('.spn').style.transform=`rotate(${t*400}deg)`;
  const k=spr(t,W(66)-.02,2.6,.48);st(fixT,{x:PX+155*PS,y:1190-230*PS-xo*60,s:k*(1-xo*.25),o:k>0?1-xo:0})}

/* ---------- E. "takes a week": a calendar flips 7 days, shatters into three things; the third is locked ---------- */
const E=scene();
const cal=el(`<div class="card" style="width:500px;overflow:hidden">
  <div style="height:104px;background:linear-gradient(165deg,#f2584a,#ef3e2e);color:#fff;display:flex;align-items:center;justify-content:center;gap:14px;font-size:40px;font-weight:800">${I('calendar',40,2.4,'#fff')}Setup</div>
  <div style="height:290px;display:flex;flex-direction:column;align-items:center;justify-content:center"><span style="font-size:44px;font-weight:700;color:var(--mut)">Day</span><span class="dn" style="font-size:200px;font-weight:850;line-height:.95;letter-spacing:-.05em;display:inline-block">1</span></div>
  <div style="display:flex;gap:14px;justify-content:center;padding:0 0 34px">${Array.from({length:7},()=>'<i class="dd" style="width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.1)"></i>').join('')}</div></div>`);
const cBits=bits(18,['#ff3b4f','#ff7a45','#ffffff','#8b6cff']);
const TX=[220,540,860],TY=1210;
const tile=(h)=>el(`<div class="card" style="width:296px;height:340px;border-radius:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">${h}</div>`);
const tiles=[tile(`<div style="width:132px;height:132px;border-radius:38px;background:rgba(255,122,69,.15);display:flex;align-items:center;justify-content:center">${claudeSvg(84,'#ff8a55')}</div><div style="font-size:31px;font-weight:750">Claude app</div>${chip('Pro plan','g','font-size:22px;padding:6px 16px')}`),
  tile(`<div style="height:132px;display:flex;align-items:center">${folderSVG(150)}</div><div style="font-size:31px;font-weight:750">A folder</div><div style="height:38px"></div>`),
  tile(`<div class="qq" style="width:132px;height:132px;border-radius:38px;border:5px dashed rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;font-size:84px;font-weight:850;color:#a7a5b8">?</div><div style="font-size:31px;font-weight:750">Third one</div><div style="height:38px"></div>`)];
const tTk=[tickEl(64),tickEl(64)];
const lockB=el(`<div style="width:118px;height:118px;border-radius:50%;background:linear-gradient(160deg,#ffae6e,#ff6a3a);border:6px solid #0d0d13;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px rgba(255,122,69,.4),0 0 70px rgba(255,122,69,.9)"><span class="l1" style="display:flex">${I('lock',58,2.4,'#fff')}</span><span class="l2" style="display:none">${I('lock-open',58,2.4,'#fff')}</span></div>`);
const UNLOCK=W(96)-.62;
function sE(t){if(!vis(E,t,W(67)-.25,BLUE0+.35))return;
  const sh=seg(t,W(75)-.08,.24),ci=card(cal,t,{at:W(67)-.12,end:1e9,y:1190});
  if(sh>0)st(cal,{x:540,y:1190,s:1+sh*.3,o:1-sh,b:sh*14});
  const p=seg(t,W(68)-.05,W(74)-W(68)+.05,lin),n=1+Math.floor(p*6.999),fr_=(p*6.999)%1;
  cal.querySelector('.dn').textContent=n;cal.querySelector('.dn').style.transform=`translateY(${-30*(1-out(Math.min(1,fr_*4)))*(p>0&&p<1?1:0)}px) scale(${1+.12*pulse(t,W(74)-.05,.35)})`;
  cal.querySelectorAll('.dd').forEach((d,k)=>{d.style.background=k<n&&p>0?'#ff3b4f':'rgba(255,255,255,.1)';d.style.boxShadow=k<n&&p>0?'0 0 16px rgba(255,59,79,.8)':'none'});
  burst(cBits,t,{at:W(75)-.05,x:540,y:1190,r0:120,r1:560});
  const blur=seg(t,W(91)-.1,.35),bw=seg(t,BLUE0-.05,.3);
  tiles.forEach((e,k)=>{const q=spr(t,W(76)-.12+k*.08,2.2,.55),hi=k==0?pulse(t,W(79)-.05,.45):k==1?pulse(t,W(83)-.05,.45):0;
    const shake=k==2?Math.sin(t*38)*7*pulse(t,W(89)-.05,.7):0,big=k==2?seg(t,W(93)-.1,.4,io):0;
    st(e,{x:TX[k]+shake,y:mix(1520,TY,cl(q)),s:mix(.4,1,q)*(1+.08*hi)*(k<2?1-blur*.12:1+big*.14),r:mix((k-1)*12,0,cl(q))+shake*.4,o:q>0?(k<2?1-blur*.6:1)*(1-bw):0,b:k<2?blur*5:0})});
  [W(81)+.05,W(86)+.08].forEach((a,k)=>{const q=spr(t,a,2.6,.5);st(tTk[k],{x:TX[k]+112,y:TY-150,s:q*(1-blur*.12),o:q>0?(1-blur*.6)*(1-bw):0,b:blur*5})});
  const lp=spr(t,W(89)-.1,2.4,.5),open=t>UNLOCK,jump=pulse(t,UNLOCK,.4),lx=Math.sin(t*38)*7*pulse(t,W(89)-.05,.7);
  st(lockB,{x:TX[2]+lx+mix(0,20,seg(t,UNLOCK,.3)),y:TY-62-jump*50,s:lp*(1+seg(t,W(93)-.1,.4,io)*.14)*(1-seg(t,UNLOCK+.15,.3)),r:mix(0,18,seg(t,UNLOCK,.3)),o:lp>0?1-seg(t,UNLOCK+.2,.25):0});
  const ql=seg(t,UNLOCK+.1,.25);tiles[2].querySelector('.qq').style.opacity=1-ql;tiles[2].firstElementChild.style.setProperty('--cg',`rgba(255,${Math.round(mix(122,170,ql))},80,${mix(.55,1,ql)})`);tiles[2].firstElementChild.style.background=ql>0?`radial-gradient(closest-side,rgba(255,150,90,${.7*ql}),transparent),linear-gradient(180deg,rgba(40,39,50,.94),rgba(17,17,24,.96))`:'';
  lockB.querySelector('.l1').style.display=open?'none':'flex';lockB.querySelector('.l2').style.display=open?'flex':'none'}

/* ---------- F. blue world: the reel skill, then one sentence turns into this reel ---------- */
const F=scene();
const rsF=rings(3);
const skill=el(`<div class="card light" style="width:800px;padding:36px 40px">
  <div style="display:flex;align-items:center;gap:26px">${folderSVG(130)}<div><div class="mono" style="font-size:50px;font-weight:800">reel-skill/</div><div style="font-size:28px;color:#6b7280;margin-top:4px">a Claude Skill</div></div></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:26px">${['SKILL.md','style.md','beats.md','sound.md'].map(n=>`<div class="sf" style="display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:18px;background:#f4f6fa;opacity:0">${docSVG(44,'md')}<span class="mono" style="font-size:28px;font-weight:700">${n}</span></div>`).join('')}</div></div>`);
const oneS=el(`<div style="display:flex;align-items:center;gap:16px;background:#fff;color:#e2522a;border-radius:99px;padding:18px 36px;font-size:46px;font-weight:850;letter-spacing:-.03em;box-shadow:0 30px 50px -20px rgba(90,20,0,.55)">${I('message-square',44,2.6,'#e2522a')}1 sentence</div>`);
const phF=el(iphone(380,740,`<div style="position:absolute;inset:0;${DOTS}">
  <div style="position:absolute;top:92px;left:0;right:0;text-align:center;font-weight:800;font-size:38px;line-height:1.06;letter-spacing:-.05em;color:#fff">I don't know how<br>to <span style="${GT}">edit</span> videos.</div>
  <div style="position:absolute;left:50%;top:400px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 30px rgba(255,122,69,.8))">${claudeSvg(150,'#ff8a55')}</div>
  <div style="position:absolute;left:24px;right:24px;bottom:28px;height:6px;border-radius:3px;background:rgba(255,255,255,.14)"><i class="pb" style="display:block;height:100%;width:0;border-radius:3px;background:var(--grad)"></i></div></div>`));
const rsF2=rings(2);
function sF(t){blueWipe(t,{at:BLUE0,end:BLUE1,x:TX[2],y:TY});if(!vis(F,t,BLUE0,BLUE1+.05))return;ripple(rsF,t,{at:BLUE0+.2,x:540,y:1120});
  const xo=outro(t,BLUE1+.05),a=BLUE0+.08,i=spr(t,a,1.8,.58),fly=seg(t,W(103)-.12,.42,io);
  st(skill,{x:mix(TX[2],540,cl(i)),y:mix(TY,1130,cl(i))+fly*170,s:mix(.35,1,i)*mix(1,.28,fly),r:mix(8,0,cl(i)),o:seg(t,a,.1)*(1-seg(t,W(103)+.15,.15)),b:fly*3});
  skill.querySelectorAll('.sf').forEach((s,k)=>{const q=seg(t,W(97)-.15+k*.1,.25);s.style.opacity=q;s.style.transform=`translateY(${(1-q)*20}px)`});
  const o1=spr(t,W(101)-.12,2.3,.5);st(oneS,{x:540,y:mix(760,710,cl(o1))-xo*60,s:o1*(1-xo*.3),r:-3,o:o1>0?1-xo:0,b:xo*8});
  const pp=spr(t,W(103)-.25,1.8,.6);st(phF,{x:540,y:mix(1800,1290,pp)-xo*60,s:(1+.06*pulse(t,W(105)-.05,.4))*(1-xo*.25),rx:mix(24,0,pp),o:seg(t,W(103)-.25,.12)*(1-xo),b:xo*8});
  phF.querySelector('.pb').style.width=mix(5,70,seg(t,W(103),2,lin))+'%';ripple(rsF2,t,{at:W(105)-.05,x:540,y:1290,from:.6,to:1.6})}

/* ---------- G. "Does it actually work?" a view counter spins... then it's your own watch time ---------- */
const Gs=scene();
const cnt=el(`<div class="card" style="width:820px;padding:38px 44px 42px">
  <div style="display:flex;align-items:center;gap:18px"><span class="c1" style="display:flex">${ic('eye','','width:76px;height:76px;border-radius:24px')}</span><span class="c2" style="display:none">${ic('timer','o','width:76px;height:76px;border-radius:24px')}</span><span class="cl" style="font-size:34px;font-weight:700;color:var(--mut)">views</span></div>
  <div class="cd" style="font-size:210px;font-weight:850;letter-spacing:-.05em;font-variant-numeric:tabular-nums;line-height:1.05;margin-top:6px">00,000</div>
  <div class="cs" style="font-size:210px;font-weight:850;letter-spacing:-.05em;font-variant-numeric:tabular-nums;line-height:1.05;margin-top:6px;white-space:nowrap;filter:blur(4px);color:rgba(255,255,255,.92)"><span class="col" style="display:inline-block;height:1.05em;overflow:hidden;vertical-align:top"><span class="strip" style="display:block">${[0,1,2,3,4,5,6,7,8,9,0].join('<br>')}</span></span><span class="col" style="display:inline-block;height:1.05em;overflow:hidden;vertical-align:top"><span class="strip" style="display:block">${[0,1,2,3,4,5,6,7,8,9,0].join('<br>')}</span></span><span style="display:inline-block;vertical-align:top">,</span><span class="col" style="display:inline-block;height:1.05em;overflow:hidden;vertical-align:top"><span class="strip" style="display:block">${[0,1,2,3,4,5,6,7,8,9,0].join('<br>')}</span></span><span class="col" style="display:inline-block;height:1.05em;overflow:hidden;vertical-align:top"><span class="strip" style="display:block">${[0,1,2,3,4,5,6,7,8,9,0].join('<br>')}</span></span><span class="col" style="display:inline-block;height:1.05em;overflow:hidden;vertical-align:top"><span class="strip" style="display:block">${[0,1,2,3,4,5,6,7,8,9,0].join('<br>')}</span></span></div>
  <div class="pw" style="margin-top:16px;height:20px;border-radius:10px;background:rgba(255,255,255,.1);overflow:hidden;opacity:0"><i class="pb" style="display:block;height:100%;width:0;background:var(--grad);border-radius:10px;box-shadow:0 0 14px rgba(255,122,69,.8)"></i></div></div>`);
const gBits=bits(14);
function sG(t){if(!vis(Gs,t,BLUE1-.1,W(117)))return;const a=BLUE1+.02,e=W(117)-.1,FL=W(110)-.18,fp=seg(t,FL,.32,io),me=fp>.5;
  card(cnt,t,{at:a,end:e,y:1170,extra:{sy:Math.max(.02,Math.abs(1-2*fp))*(1-outro(t,e)*.25)*mix(.8,1,spr(t,a,1.8,.62))}});
  cnt.querySelector('.c1').style.display=me?'none':'flex';cnt.querySelector('.c2').style.display=me?'flex':'none';
  cnt.querySelector('.cl').textContent=me?"you've watched this reel":'views';
  const cd=cnt.querySelector('.cd'),k=Math.floor(t*24);
  const cs=cnt.querySelector('.cs');cs.style.display=me?'none':'block';cd.style.display=me?'inline-block':'none';
  if(!me){cs.querySelectorAll('.strip').forEach((e,j)=>{const v=(t*(17+j*6.3)+rnd(j)*10)%10;e.style.transform=`translateY(${(-v*1.05).toFixed(3)}em)`})}
  else{const s=Math.floor(t);cd.textContent=`0:${String(s).padStart(2,'0')}`;const hot=t>W(115)-.05;cd.style.filter='none';cd.style.color=hot?'#ff9152':'#fff';cd.style.textShadow=hot?`0 0 ${40+60*pulse(t,W(115)-.05,.6)}px rgba(255,122,69,.85)`:'none';cnt.firstElementChild.style.setProperty('--cg',hot?'rgba(255,170,80,.75)':'rgba(34,195,238,.45)')}
  cd.style.transform=`scale(${1+.14*pulse(t,W(115)-.05,.45)})`;if(me)cd.style.display='inline-block';
  cnt.querySelector('.pw').style.opacity=me?1:0;cnt.querySelector('.pb').style.width=(t/DUR*100)+'%';
  burst(gBits,t,{at:W(115)+.05,x:540,y:1150,r0:200,r1:520})}

/* ---------- H. people sell setups as courses; FREE stamps through; the kit ---------- */
const H=scene();
const course=el(`<div class="card" style="width:820px;padding:34px 38px 36px">
  <div style="display:flex;align-items:center;gap:22px">${ic('graduation-cap','k','width:96px;height:96px;border-radius:28px')}<div><div style="font-size:42px;font-weight:800;letter-spacing:-.02em">AI reel course</div><div style="font-size:27px;color:var(--mut);margin-top:4px">Members only</div></div></div>
  ${[1,2,3].map(k=>`<div style="display:flex;align-items:center;gap:16px;margin-top:22px">${I('lock',30,2.4,'#77758a')}<span style="font-size:28px;font-weight:650;color:#77758a">Lesson ${k}</span><i style="flex:1;height:18px;border-radius:9px;background:rgba(255,255,255,.1);filter:blur(2px)"></i></div>`).join('')}
  <div class="buy" style="margin-top:28px;height:84px;border-radius:24px;background:#fff;color:#111;font-size:34px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:14px">${I('lock',32,2.6,'#111')}Enroll now</div></div>`);
const stamp=el(`<div style="padding:10px 44px;border:8px solid #fff;border-radius:34px;color:#fff;background:linear-gradient(160deg,#ffd27a,#ff8a4c 50%,#ff4f7b);font-size:150px;font-weight:900;letter-spacing:-.03em;text-shadow:0 6px 20px rgba(120,20,0,.35);box-shadow:0 0 0 4px rgba(255,194,75,.35),0 0 140px 10px rgba(255,140,70,.75),0 40px 60px -20px rgba(0,0,0,.6)">FREE</div>`);
const sRing=rings(2,'rgba(255,210,140,.9)',420);
const sBits=bits(16);
const kit=el(`<div class="card" style="width:880px;padding:38px 42px 30px"><div class="hd">${ic('folder')}<span class="mono" style="font-weight:700">reel-kit</span><span class="sp"></span>${chip('Free','s')}</div>
  ${[['folder','reel-skill/','the skill',''],['mic','voice-settings.md','ElevenLabs','k'],['lightbulb','reel-ideas.md','<span class="n50">0</span> ideas','o']].map(([i,n,r,c])=>`<div class="kr" style="display:flex;align-items:center;gap:22px;margin-top:22px;padding-top:22px;border-top:2px solid var(--line);opacity:0">${ic(i,c,'width:76px;height:76px;border-radius:24px')}<span class="mono" style="flex:1;font-size:34px;font-weight:700">${n}</span><span class="chip g" style="font-size:28px">${r}</span></div>`).join('')}</div>`);
const KT=[W(130)-.1,W(132)-.1,W(135)-.1],K0=W(129)-.12;
function sH(t){if(!vis(H,t,W(117)-.25,CTA+.05))return;
  card(course,t,{at:W(117)-.12,end:K0+.1,y:1180});course.querySelector('.buy').style.transform=`scale(${1+.06*pulse(t,W(118)-.05,.35)})`;
  const sa=W(128)-.1,p=spr(t,sa,2.4,.5),sx=outro(t,K0+.25);st(stamp,{x:560,y:1180-sx*60,s:mix(2.4,1,cl(p))*(1-sx*.25),r:-10,o:seg(t,sa,.06)*(1-sx),b:sx*8});
  burst(sBits,t,{at:sa+.1,x:560,y:1180,r0:80,r1:300});ripple(sRing,t,{at:sa+.02,x:560,y:1180,from:.6,to:2.6,gap:.12});
  card(kit,t,{at:K0,end:CTA,y:1180});
  kit.querySelectorAll('.kr').forEach((r,k)=>{const q=spr(t,KT[k],2.4,.55);r.style.opacity=cl(q*1.3);r.style.transform=`translateX(${(1-cl(q))*-60}px) scale(${mix(.9,1,cl(q))})`});
  kit.querySelector('.n50').textContent=Math.round(50*seg(t,W(135)-.05,.7,out))}

/* ---------- L. call to action, then who it's from ---------- */
const L=scene();
const ctaUpd=cta({keyword:'REEL',line:"I'll send you *the kit*",handle:'your.handle',photo:im('photo'),sub:'Reel Kit: skill, voice, 50 ideas',icons:[['folder'],['file-text'],['mic'],['lightbulb','o'],['sparkles']]});
const follow=el(`<div class="card" style="width:880px;border-radius:44px;padding:24px 28px;display:flex;align-items:center;gap:22px">${PHOTO(104)}<div style="flex:1;min-width:0"><div style="font-size:34px;font-weight:800;letter-spacing:-.02em">Your Name</div><div style="font-size:25px;font-weight:650;color:#ff9a6a;margin-top:2px">Your title</div></div>
  <div class="fb" style="display:flex;align-items:center;gap:10px;background:linear-gradient(160deg,#ff9a5e,#ff6a3a);color:#fff;border-radius:22px;padding:18px 28px;font-size:32px;font-weight:800;box-shadow:0 0 40px -6px rgba(255,106,58,.9)">${ICON['user-plus'].replace('<svg','<svg width="36" height="36"')}Follow</div></div>`);
function sL(t){if(!vis(L,t,CTA-.1,DUR))return;ctaUpd(t,{comment:CTA+.15,word:W(139),line:W(140),dm:W(142),end:DUR-.15});
  const fa=WE(145)+.25,f=spr(t,fa,2.4,.5),x=seg(t,DUR-.8,.3,inn);st(follow,{x:540,y:mix(1800,1650,cl(f))-x*40,s:mix(.8,1,f)*(1-x*.3),o:seg(t,fa,.12)*(1-x),b:x*10});
  follow.querySelector('.fb').style.transform=`scale(${1+.08*pulse(t,fa+.6,.35)})`}

/* ---------- the world: mood light, floor, dust, camera, impacts ---------- */
[[tplC,'139,108,255'],[payC,'255,122,69'],[cal,'255,59,79'],[course,'150,150,175'],[kit,'255,122,69'],...pipe.map(e=>[e,'139,108,255']),...tiles.map((e,k)=>[e,k==2?'255,122,69':'139,108,255'])]
  .forEach(([e,c])=>e.firstElementChild.style.setProperty('--cg',`rgba(${c},.55)`));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const MOOD=[[-9,'#ff6a3d','#6d4cff'],[A_END-.1,'#4f63ff','#ff6a3d'],[W(23)-.12,'#ff2d4a','#6d4cff'],[W(24)-.2,'#7c5cff','#1fb8e0'],[W(41)-.2,'#7c5cff','#ff6a3d'],
  [W(46)-.1,'#ff2d4a','#7c5cff'],[W(56)-.2,'#7c5cff','#1fb8e0'],[W(64)-.1,'#1fcf86','#1fb8e0'],[W(67)-.2,'#ff2d4a','#ff8a3d'],[W(75)-.1,'#7c5cff','#ff6a3d'],
  [W(89)-.1,'#ff6a3d','#ffb347'],[BLUE1-.2,'#1fb8e0','#7c5cff'],[W(115)-.1,'#ffb347','#ff6a3d'],[W(117)-.2,'#5d5d78','#7c5cff'],[W(128)-.15,'#ffb347','#ff4f7b'],[CTA-.2,'#ff6a3d','#6d4cff'],[DUR-.5,'#ff6a3d','#6d4cff']];
function mood(t){let c1=hex(MOOD[0][1]),c2=hex(MOOD[0][2]);for(let k=1;k<MOOD.length;k++){const[a,x,y]=MOOD[k];const p=seg(t,a,.45,io);if(p<=0)break;const X=hex(x),Y=hex(y);c1=c1.map((v,i)=>mix(v,X[i],p));c2=c2.map((v,i)=>mix(v,Y[i],p))}return[c1,c2]}
const rgba=(c,a)=>`rgba(${c.map(v=>Math.round(v)).join(',')},${a})`;
const BND=[A_END,W(24)-.15,W(41)-.1,W(67)-.1,BLUE1,W(117)-.1,CTA,DUR-.5];
const IMP=[[W(23)-.08,1,'#ff2d4a'],[W(46)-.05,.45,'#ff2d4a'],[W(55)-.08,1,'#ff2d4a'],[W(64)-.05,.4,'#3ddc97'],[W(75)-.08,.8,'#ff5a3d'],[BLUE0,.75,'#ffd6b0'],
  [W(105)-.05,.35,'#ffffff'],[W(115)-.05,.85,'#ffc24b'],[W(128)-.1,1,'#ffc24b'],[W(139)-.1,.45,'#ff7a45']];
const dust=Array.from({length:44},(_,i)=>{const z=.25+.75*rnd(i+50),d=document.createElement('div');d.className='dust';const sz=2+6*z;d.style.cssText=`width:${sz}px;height:${sz}px;filter:blur(${((1-z)*2.5).toFixed(1)}px)`;$('#dustL').appendChild(d);return{d,z,x:rnd(i)*1080,y0:rnd(i+100)*2300,tw:rnd(i+7)*6}});
const grid=$('#floor .grid'),aur1=$('#aur1'),aur2=$('#aur2'),hor=$('#horizon'),camE=$('#cam'),headE=$('#heads'),flash=$('#flash');
function world(t){const u=loopT(t),[c1,c2]=mood(u<0?t:u);
  // travel: steady drift + a rush forward at every scene change
  let run=t*70,cs=1,cr=0,prev=0;BND.forEach((b,k)=>{run+=520*seg(t,b-.3,.7,io);
    if(t>=b-.3&&t<b)cs*=1+.2*inn((t-b+.3)/.3);else if(t>=b&&t<b+.5)cs*=mix(.86,1,out((t-b)/.5));
    cr+=(k%2?1:-1)*1.6*pulse(t,b-.3,.8);if(t>=b)prev=b});
  const nxt=BND.find(b=>b>t)??DUR;cs*=1+.035*cl((t-prev)/(nxt-prev));
  let sx=0,sy=0,sr=0,fl=0,fc='#fff';IMP.forEach(([a,A,c],i)=>{const x=t-a;if(x<0||x>.8)return;const e=Math.exp(-x/.13)*A;sx+=e*30*Math.sin(x*64+i);sy+=e*24*Math.cos(x*53+i*2);sr+=e*1.3*Math.sin(x*47+i);
    const f=A*.5*Math.exp(-Math.max(0,x)/.09);if(f>fl){fl=f;fc=c}});
  camE.style.transform=`translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) rotate(${(cr+sr).toFixed(2)}deg) scale(${cs.toFixed(4)})`;
  headE.style.transform=`translate(${(sx*.55).toFixed(1)}px,${(sy*.55).toFixed(1)}px) rotate(${(sr*.4).toFixed(2)}deg)`;
  flash.style.opacity=fl.toFixed(3);flash.style.background=`radial-gradient(120% 80% at 50% 55%,${fc},transparent 75%)`;
  const lift=.14*Math.max(...IMP.map(([a,A])=>A*pulse(t,a,.6)));
  aur1.style.background=`radial-gradient(closest-side,${rgba(c1,.58+lift)},${rgba(c1,.2+lift*.5)} 45%,transparent)`;aur2.style.background=`radial-gradient(closest-side,${rgba(c2,.4+lift)},transparent)`;
  aur1.style.transform=`translate(${Math.sin(t*.37)*110}px,${200+Math.cos(t*.29)*70}px) scale(${.8+.05*Math.sin(t*.5)})`;
  aur2.style.transform=`translate(${(Math.sin(t*.12)>0?1:-1)*0+360+Math.cos(t*.33)*120}px,${-640+Math.sin(t*.41)*90}px) scale(${.9+.06*Math.cos(t*.45)})`;
  hor.style.background=`radial-gradient(closest-side,${rgba(c1,.55)},transparent)`;
  grid.style.backgroundPosition=`0 ${(run%140).toFixed(1)}px`;
  dust.forEach(({d,z,x,y0,tw})=>{const y=((y0-run*z*.9-t*30*z)%2300+2300)%2300-190;st(d,{x:x+Math.sin(t*.6+tw)*30*z,y,o:(.12+.5*z)*(.6+.4*Math.sin(t*2+tw)),b:(1-z)*2.5})})}

/* ---------- frame ---------- */
window.DUR=DUR;
window.seek=t=>{world(t);
  sA(t);sB(t);sC(t);sD(t);sE(t);sF(t);sG(t);sH(t);sL(t);sMark(t);HEAD.update(loopT(t));G.render();return true};
await document.fonts.ready;
await Promise.all([document.fonts.load('800 80px Inter'),document.fonts.load('700 30px Mono')]);
window.seek(0);window.ready=true;
const q=new URLSearchParams(location.search);if(q.has('t'))window.seek(+q.get('t'));
