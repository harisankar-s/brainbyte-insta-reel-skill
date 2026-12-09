// Blackline kit: the pieces a blackline reel is built from. main.js imports what it needs.
// Pure black stage, glossy ceramic 3D objects mapped to screen pixels, SVG lines and packets, full-screen word slams,
// kinetic headline blocks, karaoke captions, a camera with impacts, and a white follow card with a verified tick and a mascot.
// Everything is drawn from t alone: every update function takes t and sets the frame; nothing carries over between frames.
import {VOICE,DUR,ICON} from './data.js';
import {cl,mix,out,io,inn,lin,seg,spr,pulse,el,st,rnd} from './lib.js';
import * as T3 from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {VOICE,DUR,ICON,cl,mix,out,io,inn,lin,seg,spr,pulse,el,st,rnd,T3,RoundedBoxGeometry};

export const $=s=>document.querySelector(s);
/* ---------- time from words: W(i) start of word i, WE(i) its end, T('phrase') start of a phrase ---------- */
export const WD=VOICE.words,NW=WD.length;
export const W=i=>WD[Math.max(0,Math.min(i,NW-1))][1],WE=i=>WD[Math.max(0,Math.min(i,NW-1))][2];
export const NORM=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const WN=WD.map(w=>NORM(w[0]));
export function F(ph,from=0){const p=ph.split(' ').map(NORM);for(let i=from;i<WN.length;i++)if(p.every((x,k)=>WN[i+k]===x))return i;console.error('phrase not found: '+ph);return from}
export const T=(ph,o=0,from=0)=>W(F(ph,from))+o;
export const bk=x=>{const c=1.70158,c3=c+1;return 1+c3*(x-1)**3+c*(x-1)**2};
export const fN=n=>Math.round(n).toLocaleString('en-US');
export const I=(n,sz=26,sw=2.4)=>(ICON[n]||'').replace('<svg',`<svg width="${sz}" height="${sz}"`).replace(/stroke-width="[^"]*"/,`stroke-width="${sw}"`);
// tag pill: c = '' | 'o' orange | 'r' red | 'g' green | 'w' white, plus 'sm'
export const tag=(txt,c='',icon='',ex='')=>`<div class="tag ${c}" style="${ex}">${icon?I(icon,c.includes('sm')?20:26,2.6):''}${txt}</div>`;

/* ---------- palette: black, ceramic white, one orange accent, lime = healthy, red = failing. No teal. ---------- */
export const WH='#e2e5eb',ACC='#ff7a2f',GRN='#a3e635',RED='#ff4757',DEAD='#2a2b31',AMB='#ffb020';
export const REG=['#5b8cff','#ffb020','#c084fc','#ff5fa2'];   // four group colours (regions, tenants, shards...)
export const cm=(a,b,p)=>new T3.Color(a).lerp(new T3.Color(b),cl(p));

/* ---------- layers and scenes ---------- */
export const LY={back:$('#back'),front:$('#front'),hud:$('#hud'),top:$('#top'),cap:$('#cap')};
const SCENES=[];
// a scene lives from a to b; its three containers (bk behind the 3D, fr in front of it, tp above the HUD) are shown only then
export function SCN(a,b){const mkC=p=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0';p.appendChild(d);return d};
  const s={a,b,bk:mkC(LY.back),fr:mkC(LY.front),tp:mkC(LY.top)};SCENES.push(s);return s}
// an element that stays hidden until an update function places it
export const mk=(html,parent,style='')=>{const e=el(html,'',style,parent);e.style.visibility='hidden';return e};
// spring an element in at a, blur it out at b
export function ap(e,t,a,b,{x=540,y=960,s=1,r=0,dy=26,o=1,f=2.4,z=.62}={}){
  if(t<a||t>b+.01){st(e,{o:0});return 0}
  const p=spr(t,a,f,z),q=seg(t,b-.28,.28,inn);
  st(e,{x,y:y+dy*(1-Math.min(1,p)),s:s*mix(.72,1,Math.min(1.08,p)),r,o:o*cl(p*2.5)*(1-q),b:q*8});return p}
export const at=(L,t)=>{let r=L[0];for(const x of L)if(t>=x[0])r=x;return r};

/* ---------- SVG: lines, leader lines, packets (pooled, reset every frame) ---------- */
const NS='http://www.w3.org/2000/svg';
export function mkSvg(parent){const d=mk(`<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="display:block;overflow:visible"></svg>`,parent);d.style.visibility='visible';const s=d.firstElementChild;const P=[],C=[];let np=0,nc=0;
  return{reset(){for(let i=0;i<np;i++)P[i].style.display='none';for(let i=0;i<nc;i++)C[i].style.display='none';np=nc=0},
    path(dd,{c='#fff',w=3,o=1,dash=null,draw=1,glow=0}={}){if(o<=.005||draw<=.002)return;let p=P[np++];
      if(!p){p=document.createElementNS(NS,'path');p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');s.appendChild(p);P.push(p)}
      p.style.display='';p.setAttribute('d',dd);p.setAttribute('stroke',c);p.setAttribute('stroke-width',w);p.style.opacity=o;
      if(draw<1){p.setAttribute('pathLength','1');p.setAttribute('stroke-dasharray','1 2');p.setAttribute('stroke-dashoffset',String(1-cl(draw)))}
      else{p.removeAttribute('pathLength');p.removeAttribute('stroke-dashoffset');if(dash)p.setAttribute('stroke-dasharray',dash);else p.removeAttribute('stroke-dasharray')}
      p.style.filter=glow?`drop-shadow(0 0 ${glow}px ${c})`:'none'},
    dot(x,y,{r=7,c='#fff',o=1,glow=12}={}){if(o<=.005)return;let k=C[nc++];if(!k){k=document.createElementNS(NS,'circle');s.appendChild(k);C.push(k)}
      k.style.display='';k.setAttribute('cx',x.toFixed(1));k.setAttribute('cy',y.toFixed(1));k.setAttribute('r',r);k.setAttribute('fill',c);k.style.opacity=o;k.style.filter=glow?`drop-shadow(0 0 ${glow}px ${c})`:'none'}}}
export const BS=mkSvg(LY.back),FS=mkSvg(LY.front);   // BS behind the 3D objects, FS in front
export const ctrl=(A,B,bend)=>[(A[0]+B[0])/2-(B[1]-A[1])*bend,(A[1]+B[1])/2+(B[0]-A[0])*bend];
export const qpt=(A,C,B,p)=>[(1-p)**2*A[0]+2*(1-p)*p*C[0]+p*p*B[0],(1-p)**2*A[1]+2*(1-p)*p*C[1]+p*p*B[1]];
export const qd=(A,B,bend=0)=>{const C=ctrl(A,B,bend);return`M${A[0]} ${A[1]} Q${C[0]} ${C[1]} ${B[0]} ${B[1]}`};
// a stream of glowing packets along A→B between times a and b (requests, writes, replication)
export function stream(S,A,B,t,a,b,{bend=0,per=.7,n=2,c='#fff',r=7,ph=0,line=.16,lw=2.5,o=1}={}){
  if(t<a||t>b+per)return;const fo=o*(1-seg(t,b,.35));const C=ctrl(A,B,bend);
  if(line)S.path(qd(A,B,bend),{c,w:lw,o:line*fo*seg(t,a,.3)});
  for(let k=0;k<n;k++){const u=(t-a)/per-k/n-ph;if(u<0)continue;const em=a+(Math.floor(u)+k/n+ph)*per;if(em>b)continue;const f=u%1;
    const [x,y]=qpt(A,C,B,io(f));S.dot(x,y,{r,c,o:fo*Math.min(1,f*6,(1-f)*6),glow:14})}}
// leader line: a dot on the object, an elbow, out to a label
export function leader(S,A,B,p,{c='rgba(255,255,255,.55)'}={}){if(p<=0)return;const M=[B[0],A[1]];S.path(`M${A[0]} ${A[1]} L${M[0]} ${M[1]} L${B[0]} ${B[1]}`,{c,w:2,draw:p});S.dot(A[0],A[1],{r:6,c:'#fff',o:cl(p*3),glow:8})}
// viewfinder corners round a box
export function corners(S,cx,cy,w,h,o,{c='rgba(255,255,255,.35)',L=26}={}){if(o<=0)return;const x0=cx-w/2,x1=cx+w/2,y0=cy-h/2,y1=cy+h/2;
  S.path(`M${x0} ${y0+L}V${y0}H${x0+L}M${x1-L} ${y0}H${x1}V${y0+L}M${x1} ${y1-L}V${y1}H${x1-L}M${x0+L} ${y1}H${x0}V${y1-L}`,{c,w:3,o})}

/* ---------- three.js: camera mapped to screen pixels (1 unit = 1 px at z 0), studio light for ceramic objects ---------- */
export const R=new T3.WebGLRenderer({canvas:$('#gl'),alpha:true,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(1.5);R.setSize(1080,1920,false);R.toneMapping=T3.NeutralToneMapping;R.toneMappingExposure=1.0;
export const SC=new T3.Scene();const fov=22,dist=960/Math.tan(fov*Math.PI/360);
export const CAM=new T3.PerspectiveCamera(fov,1080/1920,10,dist*3);CAM.position.z=dist;
const pm=new T3.PMREMGenerator(R);SC.environment=pm.fromScene(new RoomEnvironment(),.04).texture;SC.environmentIntensity=.42;
const key=new T3.DirectionalLight(0xffffff,2.7);key.position.set(-700,1000,900);SC.add(key);
const rimW=new T3.DirectionalLight(0xffa36b,2.2);rimW.position.set(900,300,-500);SC.add(rimW);
const rimC=new T3.DirectionalLight(0x9db0ff,1.1);rimC.position.set(-900,0,-500);SC.add(rimC);
export const mat=(c,o={})=>new T3.MeshPhysicalMaterial({color:c,metalness:.04,roughness:.26,clearcoat:1,clearcoatRoughness:.12,...o});
const gcv=document.createElement('canvas');gcv.width=gcv.height=128;{const g=gcv.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}
const GTX=new T3.CanvasTexture(gcv);
const glowMesh=()=>{const m=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({map:GTX,transparent:true,blending:T3.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};
// every 3D thing goes in ALL: seek hides them all, then each update function shows what this frame needs
export const ALL=[];
export const DBR=70,DBH=130,RX=.36,CR=Math.cos(RX),SR=Math.sin(RX);   // RX tilts objects so their tops show
const GEO={body:new T3.CylinderGeometry(DBR,DBR,1,72,1,true),cap:new T3.CylinderGeometry(DBR,DBR,4,72),ring:new T3.TorusGeometry(DBR+.6,2.2,10,96),
  led:new T3.TorusGeometry(DBR+1.4,3.2,10,96),pl:new RoundedBoxGeometry(210,30,210,4,10),pled:new T3.SphereGeometry(5,12,8),disc:new T3.CylinderGeometry(DBR,DBR,1,72)};
function mkDB(){const g=new T3.Group();const body=mat(WH),cap=mat('#ffffff',{roughness:.16}),ring=mat('#8e95a3',{metalness:.75,roughness:.22}),led=new T3.MeshBasicMaterial({color:GRN});
  const B=new T3.Mesh(GEO.body,body);g.add(B);const top=new T3.Mesh(GEO.cap,cap);g.add(top);const bot=new T3.Mesh(GEO.cap,body);g.add(bot);
  const r1=new T3.Mesh(GEO.ring,ring),r2=new T3.Mesh(GEO.ring,ring);[r1,r2].forEach(r=>{r.rotation.x=Math.PI/2;g.add(r)});
  const L=new T3.Mesh(GEO.led,led);L.rotation.x=Math.PI/2;L.position.y=11;g.add(L);
  const pl=new T3.Mesh(GEO.pl,mat('#17181d',{roughness:.45,clearcoat:.5}));pl.position.y=-17;g.add(pl);
  const pled=[-1,0,1].map(k=>{const s=new T3.Mesh(GEO.pled,led);s.position.set(62+k*18,-17,106);g.add(s);return s});
  const gl=glowMesh();gl.position.y=-34;g.add(gl);
  g.userData={body,cap,ring,led,B,top,r1,r2,L,pl,pled,gl};g.visible=false;SC.add(g);ALL.push(g);return g}
export const POOL=Array.from({length:32},mkDB);
// D(i,{...}): show pooled cylinder i this frame. (x,y) = screen position of its base centre.
// s scale, h height (1 = full, .2 = a disc), col body, cap top, led ring colour, o opacity, pl plinth 0..1, glow, gc glow colour, rx/ry/rz, z depth
export function D(i,o){const g=POOL[i],u=g.userData,op=o.o??1,s=o.s??1,h=o.h??1;if(op<=.01||s<=.01)return;g.visible=true;
  g.position.set((o.x??540)-540,960-(o.y??960),o.z??0);g.rotation.set(o.rx??RX,o.ry??0,o.rz??0);g.scale.setScalar(s);
  u.B.scale.y=DBH*h;u.B.position.y=DBH*h/2;u.top.position.y=DBH*h;u.r1.position.y=DBH*h*.38;u.r2.position.y=DBH*h*.72;u.r1.visible=u.r2.visible=h>.5;
  u.body.color.set(o.col||WH);u.cap.color.set(o.cap||'#ffffff');u.led.color.set(o.led||GRN);
  [u.body,u.cap,u.ring].forEach(m=>{m.transparent=op<.999;m.opacity=op;m.depthWrite=op>.6});
  const pl=o.pl??0;u.pl.visible=pl>.01;u.pl.scale.setScalar(Math.max(.001,pl));u.pled.forEach(p=>p.visible=pl>.5);
  u.gl.material.color.set(o.gc||o.led||GRN);u.gl.material.opacity=(o.glow??.35)*op;u.gl.scale.set(400,400,1)}
export const dbTop=(y,s,h=1)=>y-DBH*h*s*CR-DBR*s*SR*.9;   // screen y of the top of an object at base y
// a stack of 8 discs (one table sliced into partitions). gap opens the slices, hi lifts and lights the top one.
const DG=new T3.Group();DG.visible=false;SC.add(DG);ALL.push(DG);
const DISC=Array.from({length:8},()=>{const g=new T3.Group();const m=mat(WH);const c=new T3.Mesh(GEO.disc,m);g.add(c);
  const em=new T3.MeshBasicMaterial({color:ACC,transparent:true,opacity:0});const r=new T3.Mesh(GEO.led,em);r.rotation.x=Math.PI/2;g.add(r);g.userData={m,c,em};DG.add(g);return g});
export function discStack(x,base,s,H,gap,o=1,hi=0){DG.visible=o>.01;DG.position.set(x-540,960-base,0);DG.rotation.set(RX,0,0);DG.scale.setScalar(s);const dh=H/8;
  DISC.forEach((g,k)=>{const u=g.userData;g.visible=o>.01;g.position.set(k===7?40*hi:0,k*(dh+gap)+dh/2,0);u.c.scale.y=Math.max(1,dh-2.5);
    u.m.color.copy(cm(WH,'#ffc49c',k===7?hi:0));u.m.transparent=o<.999;u.m.opacity=o;u.m.depthWrite=o>.6;u.em.opacity=k===7?hi*o:0})}
// a standalone plinth with its glow
const PLN=new T3.Mesh(GEO.pl,mat('#17181d',{roughness:.45,clearcoat:.5}));PLN.visible=false;SC.add(PLN);ALL.push(PLN);
const PGL=glowMesh();PGL.visible=false;SC.add(PGL);ALL.push(PGL);
export function plinth(x,y,s,o=1,gc=GRN,glow=.35){PLN.visible=o>.01;PLN.position.set(x-540,960-y-17*s*CR,-17*s*SR);PLN.rotation.set(RX,0,0);PLN.scale.setScalar(s*Math.max(.001,o));
  PGL.visible=o>.01;PGL.position.copy(PLN.position);PGL.position.y-=17*s*CR;PGL.rotation.set(RX-Math.PI/2,0,0);PGL.scale.set(420*s,420*s,1);PGL.material.color.set(gc);PGL.material.opacity=glow*o}
// one cylinder cut into four quarter wedges. split4(x,y,s,br): br 0 = whole, 1 = pieces pushed apart. QU[k] to fly a piece on its own.
export const QU=[0,1,2,3].map(k=>{const g=new T3.Group(),inner=new T3.Group();g.add(inner);const m=mat(WH,{side:T3.DoubleSide}),fm=mat('#b9bdc7',{side:T3.DoubleSide,roughness:.4});
  const th=k*Math.PI/2+Math.PI/4;const w=new T3.Mesh(new T3.CylinderGeometry(DBR,DBR,DBH,24,1,false,th,Math.PI/2),m);w.position.y=DBH/2;inner.add(w);
  const cp=new T3.Mesh(new T3.CylinderGeometry(DBR,DBR,3,24,1,false,th,Math.PI/2),mat('#ffffff',{roughness:.16}));cp.position.y=DBH;inner.add(cp);
  [th,th+Math.PI/2].forEach(a=>{const p=new T3.Mesh(new T3.PlaneGeometry(DBR,DBH),fm);p.position.set(Math.sin(a)*DBR/2,DBH/2,Math.cos(a)*DBR/2);p.rotation.y=a-Math.PI/2;inner.add(p)});
  const mid=th+Math.PI/4;g.userData={inner,m,cp,dir:[Math.sin(mid),Math.cos(mid)]};g.visible=false;SC.add(g);ALL.push(g);return g});
export function split4(x,y,s,br,{ry=.35}={}){QU.forEach(g=>{const u=g.userData;g.visible=true;g.position.set(x-540,960-y,0);g.rotation.set(RX,ry*br,0);g.scale.setScalar(s);
  u.inner.position.set(u.dir[0]*95*br,0,u.dir[1]*95*br);u.m.color.set(WH)})}

/* ---------- scrambled text (labels that glitch when things get mixed up) ---------- */
const GLY='#%&@$*+=?/<>{}01';
export const scr=(s,p,seed)=>s.split('').map((ch,i)=>ch===' '||i<p*s.length?ch:GLY[Math.floor(rnd(i*7.3+seed)*GLY.length)]).join('');
export const setT=(e,s)=>{if(e._t!==s){e.textContent=s;e._t=s}};

/* ---------- hook: full-screen word slams ----------
   slams({words:['SHARDING',...], at:[t0,t1,...], end, y, form(k,t,{a,b,S,o,X,Y})})
   Each word fills the width (fitted after fonts load), rolls in letter by letter, gets an orange underline, a "01 / 04" counter and a
   huge outlined number behind. form() draws the object that acts the word out: S is its scale, o its opacity, (X,Y) its base. */
const READY=[];
export function slams({words,at:AT,end,y=520,form,layer}){const L=layer||SCN(0,end+.5);const n=words.length;
  const E=words.map(w=>mk(`<div class="hwm"><div class="hw">${[...w].map(c=>`<span>${c}</span>`).join('')}</div></div>`,L.tp));
  const bar=mk(`<div style="width:560px;height:12px;border-radius:6px;background:linear-gradient(90deg,#ffa265,#ff7a2f,#f25a14);box-shadow:0 0 34px rgba(255,122,47,.8);transform-origin:0 50%"></div>`,L.tp);
  const num=words.map((_,k)=>mk(`<div class="mono" style="font-size:32px;font-weight:800;letter-spacing:.24em;color:${ACC}">${String(k+1).padStart(2,'0')}<span style="color:#55555f"> / ${String(n).padStart(2,'0')}</span></div>`,L.tp));
  const ghost=words.map((_,k)=>mk(`<div style="font-size:620px;font-weight:900;letter-spacing:-.07em;line-height:1;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,.08)">${String(k+1).padStart(2,'0')}</div>`,L.bk));
  const FS_=[];READY.push(()=>E.forEach((e,k)=>{const h=e.querySelector('.hw');h.style.fontSize='100px';FS_[k]=Math.min(205,100*940/h.offsetWidth);h.style.fontSize=FS_[k].toFixed(1)+'px'}));
  return t=>{for(let k=0;k<n;k++){const a=AT[k],b=k<n-1?AT[k+1]:end;
      if(t<a-.3||t>b+.3){st(E[k],{o:0});st(num[k],{o:0});st(ghost[k],{o:0});continue}
      const first=a<=.05;st(E[k],{x:540,y,o:1,s:1+.035*seg(t,a,b-a+.3,lin)});
      [...E[k].firstElementChild.children].forEach((s,i)=>{const din=first?seg(t,-.3+i*.018,.32,out):seg(t,a+i*.018,.32,out),dout=seg(t,b-.03+i*.01,.2,inn);
        s.style.transform=`translateY(${((1-din)*115-dout*115).toFixed(1)}%)`});
      ap(num[k],t,first?-.2:a,b+.1,{x:540,y:y-190,dy:16});
      ap(ghost[k],t,first?-.2:a,b+.15,{x:540+40*seg(t,a,1.2,lin),y:y+610,dy:0,f:1.6,z:.8});
      if(form&&t>=a-.3&&t<=b+.28){const pin=first?1:spr(t,a,2.4,.6),po=seg(t,b-.04,.26,inn);
        form(k,t,{a,b,S:mix(.72,1,Math.min(1.04,pin))*(1-.3*po),o:1-po,X:540-300*po,Y:y+690})}}
    const k=AT.findLastIndex(a=>t>=a-.01);
    if(k>=0&&t<end+.1){const a=AT[k],b=k<n-1?AT[k+1]:end,fs=FS_[k]||150;st(bar,{x:540,y:y+fs*.56+22,sx:seg(t,a+.12,.38,io)*(1-seg(t,b-.06,.16,inn)),sy:1,o:1})}else st(bar,{o:0})}}

/* ---------- kinetic headline blocks: big centred lines, each word lands as it is spoken ----------
   headlines([{from:4,to:9,br:3,cl:{6:'r',8:'o'},pulse:6,a,b}], {y, layer})
   from..to word indices; br = index (within the block) where the second line starts; cl colours words ('o' orange, 'r' red);
   pulse = word index that gives the block a beat; a/b default to the first word and the next block. */
export function headlines(blocks,{y=425,layer}={}){const L=layer||SCN(0,DUR);
  blocks.forEach((h,n)=>{const ids=[];for(let i=h.from;i<=h.to;i++)ids.push(i);h.ids=ids;h.a??=W(h.from)-.1;h.b??=(blocks[n+1]?W(blocks[n+1].from)-.1:WE(h.to)+.6);
    h.e=mk(`<div class="hl">${ids.map((i,j)=>(j===h.br?'<br>':'')+`<span class="${(h.cl||{})[i]||''}">${WD[i][0]}</span>`).join('')}</div>`,L.tp);h.s=[...h.e.querySelectorAll('span')]});
  return t=>blocks.forEach(h=>{if(t<h.a-.05||t>h.b+.2){st(h.e,{o:0});return}const q=seg(t,h.b-.12,.2,inn);
    st(h.e,{x:540,y:y-40*q,o:1-q,b:q*8,s:1+.08*(h.pulse!=null?pulse(t,W(h.pulse),.35):0)});
    h.s.forEach((s,j)=>{const p=seg(t,W(h.ids[j])-.07,.2,out);s.style.opacity=p;s.style.transform=`translateY(${((1-p)*50).toFixed(1)}px) scale(${mix(1.25,1,p).toFixed(3)})`;s.style.filter=p<1?`blur(${((1-p)*10).toFixed(1)}px)`:'none'})})}

/* ---------- captions: short phrases at the bottom, karaoke reveal, key terms in orange ----------
   captions({from, until, key:['word',...], y}) */
export function captions({from=0,until=DUR,key=[],y=1525}={}){const KEY=new Set(key.map(NORM));
  const CH=[];{let cur=[];for(let i=0;i<NW;i++){const prev=WD[i-1];if(cur.length&&(cur.length>=6||/[.?!]$/.test(prev[0])||(/,$/.test(prev[0])&&cur.length>=3)||W(i)-WE(i-1)>.5)){CH.push(cur);cur=[]}cur.push(i)}CH.push(cur)}
  const e=mk('',LY.cap);e.className='a cap';e.style.left='40px';let ci=-1,cs=[];
  return t=>{if(t<from-.15||t>until){e.style.visibility='hidden';return}let k=-1;for(let j=0;j<CH.length;j++)if(t>=W(CH[j][0])-.08)k=j;
    if(k<0){e.style.visibility='hidden';return}const ch=CH[k],endT=k+1<CH.length?W(CH[k+1][0])-.08:WE(NW-1)+.6;
    if(t>endT){e.style.visibility='hidden';return}
    if(ci!==k){ci=k;e.innerHTML=ch.map(i=>`<span class="${KEY.has(NORM(WD[i][0]))?'k':''}">${WD[i][0]}</span>`).join('');cs=[...e.children];e.style.transform='none';e.style.top=(y-e.offsetHeight/2)+'px'}
    e.style.visibility='visible';e.style.opacity=1-seg(t,endT-.12,.12);
    cs.forEach((s,n)=>{const p=seg(t,W(ch[n])-.06,.16);s.style.opacity=mix(.22,1,p);s.style.transform=`translateY(${(1-p)*14}px)`})}}

/* ---------- camera: a slow push after every cut, a small rush into it, shake + flash on impacts, focus dim ----------
   camera(t,{cuts:[t...], impacts:[[t,amount]...], dim:0..1, tint:'#ff4757'|null}) */
const camE=$('#cam'),flash=$('#flash'),tintE=$('#tint');
export function camera(t,{cuts=[0],impacts=[],dim=0,tint=null,tintO=.45}={}){let cs=0;for(const c of cuts)if(t>=c)cs=c;
  let z=1+.015*seg(t,cs,9,lin)+.03*(1-seg(t,cs,.9,out))*(cs>0?1:0),sx=0,sy=0,fl=0;
  for(const [ti,a] of impacts){if(t<ti)continue;const d=t-ti;if(d>.8)continue;const e=Math.exp(-d*7)*a;sx+=Math.sin(d*83)*14*e;sy+=Math.cos(d*71)*10*e;fl=Math.max(fl,.35*a*Math.exp(-d*9))}
  camE.style.transform=`translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${z.toFixed(4)})`;camE.style.opacity=1-.7*dim;camE.style.filter=dim>.02?`blur(${(dim*7).toFixed(1)}px)`:'none';
  flash.style.opacity=fl;tintE.style.background=tint?`radial-gradient(closest-side,${tint}22,transparent)`:'none';tintE.style.opacity=tint?tintO:0}

/* ---------- mascot: a glossy block with googly eyes, an antenna bulb and a face label ---------- */
export function mascot({label='BB',body='#2a4fd6',feet='#132459',bulb='#ff7a2f',dot='#ff7a2f'}={}){const g=new T3.Group();
  g.add(new T3.Mesh(new RoundedBoxGeometry(150,140,120,6,32),mat(body,{roughness:.28})));
  const cv=document.createElement('canvas');cv.width=256;cv.height=160;const tex=new T3.CanvasTexture(cv);tex.colorSpace=T3.SRGBColorSpace;tex.anisotropy=4;
  const face=new T3.Mesh(new T3.PlaneGeometry(100,62.5),new T3.MeshBasicMaterial({map:tex,transparent:true}));face.position.set(0,-24,60.6);g.add(face);
  READY.push(()=>{const c=cv.getContext('2d');c.clearRect(0,0,256,160);c.fillStyle='#fff';c.font=`800 ${label.length>2?96:132}px Inter`;c.textAlign='center';c.textBaseline='middle';c.fillText(label,116,86);
    if(dot){c.fillStyle=dot;c.fillRect(214,112,28,28)}tex.needsUpdate=true});
  const eyeM=mat('#ffffff',{roughness:.12}),pupM=mat('#0d0d16',{roughness:.2});
  const eyes=[-1,1].map(s=>{const e=new T3.Group();const w=new T3.Mesh(new T3.SphereGeometry(21,32,24),eyeM);const p=new T3.Mesh(new T3.SphereGeometry(10.5,24,16),pupM);p.position.z=15;e.add(w,p);e.position.set(s*33,30,50);g.add(e);return{e,p}});
  const fm=mat(feet,{roughness:.35});[-1,1].forEach(s=>{const f=new T3.Mesh(new T3.CapsuleGeometry(15,22,8,16),fm);f.rotation.x=Math.PI/2;f.position.set(s*38,-76,18);g.add(f)});
  const ant=new T3.Mesh(new T3.CylinderGeometry(3.2,3.2,36,12),fm);ant.position.set(0,86,0);g.add(ant);
  const bl=new T3.Mesh(new T3.SphereGeometry(13,24,16),mat(bulb,{emissive:bulb,emissiveIntensity:.8}));bl.position.set(0,110,0);g.add(bl);
  g.visible=false;SC.add(g);ALL.push(g);
  // put(x,y = screen position of its centre, s, squash, look [dx,dy] -1..1, blink 0..1, glow pulse)
  return{g,put(x,y,{s=1,sq=0,look=[0,0],blink=0,ry=-.35,rx=.12,rz=0,bulb:bp=0}={}){g.visible=s>.01;g.position.set(x-540,960-y,40);g.rotation.set(rx,ry,rz);g.scale.set(s*(1+sq*.5),s*(1-sq),s);
    eyes.forEach(({e,p})=>{p.position.set(look[0]*8,look[1]*8,15);e.scale.set(1,1-.88*blink,1)});bl.scale.setScalar(1+.35*bp)}}}

/* ---------- end: SAVE / SHARE / FOLLOW icons, then a white follow card ----------
   followCard({name, handle, photo:'/src/img/photo.png'|null, badge:'/src/img/logo.png'|null, verified:true, mascot:{label}|null,
               save, share, follow (times of those words), press (when the cursor taps Follow), y}) */
const TICK=(()=>{const P=[];for(let i=0;i<32;i++){const a=i/32*Math.PI*2,r=i%2?10.2:12;P.push(`${(12+r*Math.sin(a)).toFixed(2)},${(12-r*Math.cos(a)).toFixed(2)}`)}
  return`<svg width="58" height="58" viewBox="0 0 24 24"><polygon points="${P.join(' ')}" fill="#2f86f6" stroke="#2f86f6" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.6 12.3l3 3 5.8-6.2" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`})();
export function followCard({name='Your Name',handle='@yourhandle',photo=null,badge=null,verified=true,mascot:mo={},save,share,follow,press,y=1090,from}){
  const a0=from??Math.min(save??follow,follow)-.2,L=SCN(a0,DUR+1);
  const ini=name.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
  const btn=[['bookmark','SAVE',save],['send','SHARE',share],['user-plus','FOLLOW',follow]].filter(b=>b[2]!=null).map(([i,n,tm])=>({tm,e:mk(`<div style="display:flex;flex-direction:column;align-items:center;gap:16px"><div class="glass" style="width:170px;height:170px;border-radius:48px;display:flex;align-items:center;justify-content:center;color:${ACC}">${I(i,78,2.1)}</div><div class="lab" style="font-size:26px;letter-spacing:.14em">${n}</div></div>`,L.fr)}));
  const card=mk(`<div style="width:880px;padding:74px 56px 60px;border-radius:64px;background:#fff;color:#111;display:flex;flex-direction:column;align-items:center;box-shadow:0 70px 120px -30px rgba(0,0,0,.95),0 0 180px -40px rgba(255,255,255,.28)">
    <div style="position:relative;width:270px;height:270px">
      <div style="width:270px;height:270px;border-radius:50%;padding:13px;background:#fff;box-shadow:inset 0 0 0 5px #e27d50">${photo?`<img src="${photo}" style="display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;filter:grayscale(1) contrast(1.06)">`:`<div style="width:100%;height:100%;border-radius:50%;background:#1b1b20;color:#fff;display:flex;align-items:center;justify-content:center;font-size:96px;font-weight:850;letter-spacing:-.05em">${ini}</div>`}</div>
      ${badge?`<div style="position:absolute;right:-22px;bottom:-4px;width:108px;height:108px;border-radius:28px;overflow:hidden;box-shadow:0 0 0 7px #fff,0 14px 26px -8px rgba(0,0,0,.35)"><img src="${badge}" style="display:block;width:100%;height:100%"></div>`:''}</div>
    <div style="display:flex;align-items:center;gap:12px;margin-top:36px"><span class="nm" style="font-size:58px;font-weight:850;letter-spacing:-.055em;white-space:nowrap">${name}</span>${verified?`<span class="tk" style="display:inline-block">${TICK}</span>`:''}</div>
    <div style="font-size:38px;color:#7c7c84;margin-top:8px;letter-spacing:-.01em">${handle}</div>
    <div class="fb" style="margin-top:46px;width:100%;height:120px;border-radius:32px;display:flex;align-items:center;justify-content:center;gap:16px;font-size:46px;font-weight:800;letter-spacing:-.03em"></div></div>`,L.bk);
  READY.push(()=>{const nm=card.querySelector('.nm');const w=nm.offsetWidth;if(w>680)nm.style.fontSize=(58*680/w).toFixed(1)+'px'});
  const fb=card.querySelector('.fb'),tk=card.querySelector('.tk');
  const cur=mk(`<svg width="74" height="74" viewBox="0 0 24 24"><path d="M4 3l16 8-7 2-3 7z" fill="#111" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>`,L.fr);
  const MS=mo?mascot(mo):null;const cIn=follow+.45;press??=cIn+1.6;
  return t=>{if(t<a0)return;const x=seg(t,DUR-.6,.4,inn),bx=seg(t,cIn-.05,.45,io);
    btn.forEach(({e,tm},k)=>{const p=spr(t,tm-.08,2.4,.52);st(e,{x:540+(k-(btn.length-1)/2)*260,y:mix(960,520,bx),s:p*(1+.14*pulse(t,tm,.35))*mix(1,.8,bx),o:(p>0?1:0)*(1-bx),b:bx*10})});
    const fc=spr(t,cIn,1.8,.62);st(card,{x:540,y:mix(1750,y,fc),rx:mix(-28,0,Math.min(1,fc)),s:mix(.82,1,Math.min(1.04,fc))*(1-x*.3),o:seg(t,cIn,.15)*(1-x),b:x*10});
    if(tk)tk.style.transform=`scale(${seg(t,cIn+.45,.35,bk)}) rotate(${(1-seg(t,cIn+.45,.5,out))*-90}deg)`;
    const done=t>=press,h=done?'Following '+I('check',44,3):'Follow';if(fb._h!==h){fb.innerHTML=h;fb._h=h}
    fb.style.background=done?'#ececea':'#2f86f6';fb.style.color=done?'#111':'#fff';fb.style.transform=`scale(${1-.08*pulse(t,press-.1,.28)})`;
    const cm_=seg(t,press-.9,.7,io);st(cur,{x:mix(980,600,cm_),y:mix(1700,y+256,cm_),s:1-.15*pulse(t,press-.1,.25),o:seg(t,press-.9,.2)*(1-seg(t,press+.6,.3))*(1-x)});
    if(MS){const m0=cIn+.55;if(t>m0){const p=spr(t,m0,1.5,.45),land=m0+.35,ly=t<press+.4;
      MS.put(855,mix(-300,y-418,Math.min(1,p))+Math.sin(t*2.6)*5,{s:1.02*(1-x),sq:.22*pulse(t,land,.3)+.12*pulse(t,press+.05,.3),look:ly?[-.6,-.7]:[0,-.1],
        blink:((t+.4)%2.6)<.12?1:0,ry:-.35+.1*Math.sin(t*1.3),rz:.05*Math.sin(t*2),bulb:pulse(t,press,.4)})}}}}

/* ---------- boot: run the scenes, wait for fonts and pictures, expose seek(t) for the renderer ----------
   start([[scene, update], ...], every(t)) — every(t) runs each frame after the scenes (HUD, captions, camera). */
export async function start(RUN,every=()=>{}){
  window.DUR=DUR;
  window.seek=t=>{ALL.forEach(g=>g.visible=false);BS.reset();FS.reset();
    for(const s of SCENES){const on=t>=s.a&&t<s.b,v=on?'':'none';if(s.bk.style.display!==v){s.bk.style.display=v;s.fr.style.display=v;s.tp.style.display=v}}
    for(const [s,fn] of RUN)if(!s||(t>=s.a&&t<s.b))fn(t);
    every(t);R.render(SC,CAM)};
  await document.fonts.ready;READY.forEach(f=>f());await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
  window.seek(0);window.ready=true;
  const q=new URLSearchParams(location.search);if(q.has('t'))window.seek(+q.get('t'))}
