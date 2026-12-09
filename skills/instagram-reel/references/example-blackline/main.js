// Sharding · Replication · Partitioning · Clustering, told with one IRCTC-style booking database.
// "Blackline" look: pure black stage, glossy ceramic 3D databases (three.js), a live system HUD, leader-line notes, small captions.
// One hero database carries the whole story: it grows, slices, copies, splits into four, and joins a cluster.
// Every beat is anchored to a spoken phrase. seek(t) is pure: each frame is computed from t alone.
import {VOICE,DUR,ICON} from './data.js';
import {cl,mix,out,io,inn,lin,seg,spr,pulse,el,st,rnd} from './lib.js';
import * as T3 from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const $=s=>document.querySelector(s);
const WD=VOICE.words,NW=WD.length;
const W=i=>WD[Math.min(i,NW-1)][1],WE=i=>WD[Math.min(i,NW-1)][2];
const NORM=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const WN=WD.map(w=>NORM(w[0]));
function F(ph,from=0){const p=ph.split(' ').map(NORM);for(let i=from;i<WN.length;i++)if(p.every((x,k)=>WN[i+k]===x))return i;console.error('phrase not found: '+ph);return from}
const T=(ph,o=0)=>W(F(ph))+o;
const bk=x=>{const c=1.70158,c3=c+1;return 1+c3*(x-1)**3+c*(x-1)**2};
const fN=n=>Math.round(n).toLocaleString('en-US'),fIN=n=>Math.round(n).toLocaleString('en-IN');
const I=(n,sz=26,sw=2.4)=>(ICON[n]||'').replace('<svg',`<svg width="${sz}" height="${sz}"`).replace(/stroke-width="[^"]*"/,`stroke-width="${sw}"`);
const tag=(txt,c='',icon='',ex='')=>`<div class="tag ${c}" style="${ex}">${icon?I(icon,c.includes('sm')?20:26,2.6):''}${txt}</div>`;

/* ---------- palette (no teal: black, ceramic white, BrainByte orange, lime = healthy, red = failing) ---------- */
const WH='#e2e5eb',ACC='#ff7a2f',GRN='#a3e635',RED='#ff4757',DEAD='#2a2b31',AMB='#ffb020';
const REG=['#5b8cff','#ffb020','#c084fc','#ff5fa2'],RNAME=['NORTH','SOUTH','EAST','WEST'];
const cm=(a,b,p)=>new T3.Color(a).lerp(new T3.Color(b),cl(p));

/* ---------- chapters ---------- */
const C0=T('say you build'),P1=T('problem 1'),P2=T('problem 2'),P3=T('problem 3'),P4=T('problem 4'),R0=T('so when a database'),E0=T('save this');
const CH=[P1,P2,P3,P4];
const TP=[T('so you partition'),T('so you replicate'),T('so you shard'),T('thats the job of')];

/* ---------- layers and scene containers ---------- */
const LY={back:$('#back'),front:$('#front'),hud:$('#hud'),top:$('#top'),cap:$('#cap')};
const SCENES=[];
function SCN(a,b){const mkC=p=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0';p.appendChild(d);return d};
  const s={a,b,bk:mkC(LY.back),fr:mkC(LY.front),tp:mkC(LY.top)};SCENES.push(s);return s}
const mk=(html,parent,style='')=>{const e=el(html,'',style,parent);e.style.visibility='hidden';return e};
// spring an element in at a, blur it out at b
function ap(e,t,a,b,{x=540,y=960,s=1,r=0,dy=26,o=1,f=2.4,z=.62}={}){
  if(t<a||t>b+.01){st(e,{o:0});return 0}
  const p=spr(t,a,f,z),q=seg(t,b-.28,.28,inn);
  st(e,{x,y:y+dy*(1-Math.min(1,p)),s:s*mix(.72,1,Math.min(1.08,p)),r,o:o*cl(p*2.5)*(1-q),b:q*8});return p}

/* ---------- SVG layers: lines, leader lines, packets (pooled, reset every frame) ---------- */
const NS='http://www.w3.org/2000/svg';
function mkSvg(parent){const d=mk(`<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="display:block;overflow:visible"></svg>`,parent);d.style.visibility='visible';const s=d.firstElementChild;const P=[],C=[];let np=0,nc=0;
  return{reset(){for(let i=0;i<np;i++)P[i].style.display='none';for(let i=0;i<nc;i++)C[i].style.display='none';np=nc=0},
    path(dd,{c='#fff',w=3,o=1,dash=null,draw=1,glow=0}={}){if(o<=.005||draw<=.002)return;let p=P[np++];
      if(!p){p=document.createElementNS(NS,'path');p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');s.appendChild(p);P.push(p)}
      p.style.display='';p.setAttribute('d',dd);p.setAttribute('stroke',c);p.setAttribute('stroke-width',w);p.style.opacity=o;
      if(draw<1){p.setAttribute('pathLength','1');p.setAttribute('stroke-dasharray','1 2');p.setAttribute('stroke-dashoffset',String(1-cl(draw)))}
      else{p.removeAttribute('pathLength');p.removeAttribute('stroke-dashoffset');if(dash)p.setAttribute('stroke-dasharray',dash);else p.removeAttribute('stroke-dasharray')}
      p.style.filter=glow?`drop-shadow(0 0 ${glow}px ${c})`:'none'},
    dot(x,y,{r=7,c='#fff',o=1,glow=12}={}){if(o<=.005)return;let k=C[nc++];if(!k){k=document.createElementNS(NS,'circle');s.appendChild(k);C.push(k)}
      k.style.display='';k.setAttribute('cx',x.toFixed(1));k.setAttribute('cy',y.toFixed(1));k.setAttribute('r',r);k.setAttribute('fill',c);k.style.opacity=o;k.style.filter=glow?`drop-shadow(0 0 ${glow}px ${c})`:'none'}}}
const BS=mkSvg(LY.back),FS=mkSvg(LY.front);
const ctrl=(A,B,bend)=>[(A[0]+B[0])/2-(B[1]-A[1])*bend,(A[1]+B[1])/2+(B[0]-A[0])*bend];
const qpt=(A,C,B,p)=>[(1-p)**2*A[0]+2*(1-p)*p*C[0]+p*p*B[0],(1-p)**2*A[1]+2*(1-p)*p*C[1]+p*p*B[1]];
const qd=(A,B,bend=0)=>{const C=ctrl(A,B,bend);return`M${A[0]} ${A[1]} Q${C[0]} ${C[1]} ${B[0]} ${B[1]}`};
// a stream of packets along A→B between times a and b
function stream(S,A,B,t,a,b,{bend=0,per=.7,n=2,c='#fff',r=7,ph=0,line=.16,lw=2.5,o=1}={}){
  if(t<a||t>b+per)return;const fo=o*(1-seg(t,b,.35));const C=ctrl(A,B,bend);
  if(line)S.path(qd(A,B,bend),{c,w:lw,o:line*fo*seg(t,a,.3)});
  for(let k=0;k<n;k++){const u=(t-a)/per-k/n-ph;if(u<0)continue;const em=a+(Math.floor(u)+k/n+ph)*per;if(em>b)continue;const f=u%1;
    const [x,y]=qpt(A,C,B,io(f));S.dot(x,y,{r,c,o:fo*Math.min(1,f*6,(1-f)*6),glow:14})}}
// leader line: dot on the object, elbow, to a label
function leader(S,A,B,p,{c='rgba(255,255,255,.55)'}={}){if(p<=0)return;const M=[B[0],A[1]];S.path(`M${A[0]} ${A[1]} L${M[0]} ${M[1]} L${B[0]} ${B[1]}`,{c,w:2,draw:p});S.dot(A[0],A[1],{r:6,c:'#fff',o:cl(p*3),glow:8})}
function corners(S,cx,cy,w,h,o,{c='rgba(255,255,255,.35)',L=26}={}){if(o<=0)return;const x0=cx-w/2,x1=cx+w/2,y0=cy-h/2,y1=cy+h/2;
  S.path(`M${x0} ${y0+L}V${y0}H${x0+L}M${x1-L} ${y0}H${x1}V${y0+L}M${x1} ${y1-L}V${y1}H${x1-L}M${x0+L} ${y1}H${x0}V${y1-L}`,{c,w:3,o})}

/* ---------- three.js: camera mapped to screen pixels, studio light for ceramic objects ---------- */
const R=new T3.WebGLRenderer({canvas:$('#gl'),alpha:true,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(1.5);R.setSize(1080,1920,false);R.toneMapping=T3.NeutralToneMapping;R.toneMappingExposure=1.0;
const SC=new T3.Scene();const fov=22,dist=960/Math.tan(fov*Math.PI/360);
const CAM=new T3.PerspectiveCamera(fov,1080/1920,10,dist*3);CAM.position.z=dist;
const pm=new T3.PMREMGenerator(R);SC.environment=pm.fromScene(new RoomEnvironment(),.04).texture;SC.environmentIntensity=.42;
const key=new T3.DirectionalLight(0xffffff,2.7);key.position.set(-700,1000,900);SC.add(key);
const rimW=new T3.DirectionalLight(0xffa36b,2.2);rimW.position.set(900,300,-500);SC.add(rimW);
const rimC=new T3.DirectionalLight(0x9db0ff,1.1);rimC.position.set(-900,0,-500);SC.add(rimC);
const mat=(c,o={})=>new T3.MeshPhysicalMaterial({color:c,metalness:.04,roughness:.26,clearcoat:1,clearcoatRoughness:.12,...o});
const gcv=document.createElement('canvas');gcv.width=gcv.height=128;{const g=gcv.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}
const GTX=new T3.CanvasTexture(gcv);
const glowMesh=()=>{const m=new T3.Mesh(new T3.PlaneGeometry(1,1),new T3.MeshBasicMaterial({map:GTX,transparent:true,blending:T3.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};
const DBR=70,DBH=130,RX=.36,CR=Math.cos(RX),SR=Math.sin(RX);
const GEO={body:new T3.CylinderGeometry(DBR,DBR,1,72,1,true),cap:new T3.CylinderGeometry(DBR,DBR,4,72),ring:new T3.TorusGeometry(DBR+.6,2.2,10,96),
  led:new T3.TorusGeometry(DBR+1.4,3.2,10,96),pl:new RoundedBoxGeometry(210,30,210,4,10),pled:new T3.SphereGeometry(5,12,8),disc:new T3.CylinderGeometry(DBR,DBR,1,72)};
const ALL=[];
function mkDB(){const g=new T3.Group();const body=mat(WH),cap=mat('#ffffff',{roughness:.16}),ring=mat('#8e95a3',{metalness:.75,roughness:.22}),led=new T3.MeshBasicMaterial({color:GRN});
  const B=new T3.Mesh(GEO.body,body);g.add(B);const top=new T3.Mesh(GEO.cap,cap);g.add(top);const bot=new T3.Mesh(GEO.cap,body);bot.position.y=0;g.add(bot);
  const r1=new T3.Mesh(GEO.ring,ring),r2=new T3.Mesh(GEO.ring,ring);[r1,r2].forEach(r=>{r.rotation.x=Math.PI/2;g.add(r)});
  const L=new T3.Mesh(GEO.led,led);L.rotation.x=Math.PI/2;L.position.y=11;g.add(L);
  const pl=new T3.Mesh(GEO.pl,mat('#17181d',{roughness:.45,clearcoat:.5}));pl.position.y=-17;g.add(pl);
  const pled=[-1,0,1].map(k=>{const s=new T3.Mesh(GEO.pled,led);s.position.set(62+k*18,-17,106);g.add(s);return s});
  const gl=glowMesh();gl.position.y=-34;g.add(gl);
  g.userData={body,cap,ring,led,B,top,r1,r2,L,pl,pled,gl};g.visible=false;SC.add(g);ALL.push(g);return g}
const POOL=Array.from({length:32},mkDB);
// place pool database i. (x,y) = screen position of the base centre.
function D(i,o){const g=POOL[i],u=g.userData,op=o.o??1,s=o.s??1,h=o.h??1;if(op<=.01||s<=.01)return;g.visible=true;
  g.position.set((o.x??540)-540,960-(o.y??960),o.z??0);g.rotation.set(o.rx??RX,o.ry??0,o.rz??0);g.scale.setScalar(s);
  u.B.scale.y=DBH*h;u.B.position.y=DBH*h/2;u.top.position.y=DBH*h;u.r1.position.y=DBH*h*.38;u.r2.position.y=DBH*h*.72;u.r1.visible=u.r2.visible=h>.5;
  u.body.color.set(o.col||WH);u.cap.color.set(o.cap||'#ffffff');u.led.color.set(o.led||GRN);
  [u.body,u.cap,u.ring].forEach(m=>{m.transparent=op<.999;m.opacity=op;m.depthWrite=op>.6});
  const pl=o.pl??0;u.pl.visible=pl>.01;u.pl.scale.setScalar(Math.max(.001,pl));u.pled.forEach(p=>p.visible=pl>.5);
  u.gl.material.color.set(o.gc||o.led||GRN);u.gl.material.opacity=(o.glow??.35)*op;u.gl.scale.set(400,400,1)}
// hero discs (partition) under one tilted parent
const DG=new T3.Group();DG.visible=false;SC.add(DG);ALL.push(DG);
const DISC=Array.from({length:8},()=>{const g=new T3.Group();const m=mat(WH);const c=new T3.Mesh(GEO.disc,m);g.add(c);
  const em=new T3.MeshBasicMaterial({color:ACC,transparent:true,opacity:0});const r=new T3.Mesh(GEO.led,em);r.rotation.x=Math.PI/2;g.add(r);g.userData={m,c,em};DG.add(g);return g});
const PLN=new T3.Mesh(GEO.pl,mat('#17181d',{roughness:.45,clearcoat:.5}));PLN.visible=false;SC.add(PLN);ALL.push(PLN);
const PGL=glowMesh();PGL.visible=false;SC.add(PGL);ALL.push(PGL);
function plinth(x,y,s,o=1,gc=GRN,glow=.35){PLN.visible=o>.01;PLN.position.set(x-540,960-y-17*s*CR,-17*s*SR);PLN.rotation.set(RX,0,0);PLN.scale.setScalar(s*Math.max(.001,o));
  PGL.visible=o>.01;PGL.position.copy(PLN.position);PGL.position.y-=17*s*CR;PGL.rotation.set(RX-Math.PI/2,0,0);PGL.scale.set(420*s,420*s,1);PGL.material.color.set(gc);PGL.material.opacity=glow*o}
// hero split into four quarter wedges (shard)
const QU=[0,1,2,3].map(k=>{const g=new T3.Group(),inner=new T3.Group();g.add(inner);const m=mat(WH,{side:T3.DoubleSide}),fm=mat('#b9bdc7',{side:T3.DoubleSide,roughness:.4});
  const th=k*Math.PI/2+Math.PI/4;const w=new T3.Mesh(new T3.CylinderGeometry(DBR,DBR,DBH,24,1,false,th,Math.PI/2),m);w.position.y=DBH/2;inner.add(w);
  const cp=new T3.Mesh(new T3.CylinderGeometry(DBR,DBR,3,24,1,false,th,Math.PI/2),mat('#ffffff',{roughness:.16}));cp.position.y=DBH;inner.add(cp);
  [th,th+Math.PI/2].forEach(a=>{const p=new T3.Mesh(new T3.PlaneGeometry(DBR,DBH),fm);p.position.set(Math.sin(a)*DBR/2,DBH/2,Math.cos(a)*DBR/2);p.rotation.y=a-Math.PI/2;inner.add(p)});
  const mid=th+Math.PI/4;g.userData={inner,m,cp,dir:[Math.sin(mid),Math.cos(mid)]};g.visible=false;SC.add(g);ALL.push(g);return g});
const dbTop=(y,s,h=1)=>y-DBH*h*s*CR-DBR*s*SR*.9;

/* ---------- scrambled text ---------- */
const GLY='#%&@$*+=?/<>{}01';
const scr=(s,p,seed)=>s.split('').map((ch,i)=>ch===' '||i<p*s.length?ch:GLY[Math.floor(rnd(i*7.3+seed)*GLY.length)]).join('');
const setT=(e,s)=>{if(e._t!==s){e.textContent=s;e._t=s}};

/* =====================================================================================
   HOOK · four words, four shapes, then one database
   ===================================================================================== */
const H=SCN(0,C0+.6);
/* phase A: each term slams in full screen with its own object (0 → 3.2 s) */
const HW=['SHARDING','REPLICATION','PARTITIONING','CLUSTERING'];
const HS=[0,W(1)-.08,W(2)-.08,W(3)-.08],HEND=W(4)-.12;
const hwE=HW.map(w=>mk(`<div class="hwm"><div class="hw">${[...w].map(c=>`<span>${c}</span>`).join('')}</div></div>`,H.tp));
const hwBar=mk(`<div style="width:560px;height:12px;border-radius:6px;background:linear-gradient(90deg,#ffa265,#ff7a2f,#f25a14);box-shadow:0 0 34px rgba(255,122,47,.8);transform-origin:0 50%"></div>`,H.tp);
const hwN=HW.map((_,k)=>mk(`<div class="mono" style="font-size:32px;font-weight:800;letter-spacing:.24em;color:${ACC}">0${k+1}<span style="color:#55555f"> / 04</span></div>`,H.tp));
const ghost=HW.map((_,k)=>mk(`<div style="font-size:620px;font-weight:900;letter-spacing:-.07em;line-height:1;color:transparent;-webkit-text-stroke:3px rgba(255,255,255,.08)">0${k+1}</div>`,H.bk));
const HFS=[];
function fitHook(){hwE.forEach((e,k)=>{const h=e.querySelector('.hw');h.style.fontSize='100px';const w=h.offsetWidth;HFS[k]=Math.min(205,100*940/w);h.style.fontSize=HFS[k].toFixed(1)+'px';e._w=0})}
function discStack(x,base,s,H,gap,o,hi){DG.visible=o>.01;DG.position.set(x-540,960-base,0);DG.rotation.set(RX,0,0);DG.scale.setScalar(s);const dh=H/8;
  DISC.forEach((g,k)=>{const u=g.userData;g.visible=o>.01;g.position.set(k===7?40*hi:0,k*(dh+gap)+dh/2,0);u.c.scale.y=Math.max(1,dh-2.5);
    u.m.color.copy(cm(WH,'#ffc49c',k===7?hi:0));u.m.transparent=o<.999;u.m.opacity=o;u.m.depthWrite=o>.6;u.em.opacity=k===7?hi*o:0})}
function bigForm(k,t){const a=HS[k],b=k<3?HS[k+1]:HEND;if(t<a-.3||t>b+.28)return;
  const pin=k===0?1:spr(t,a,2.4,.6),po=seg(t,b-.04,.26,inn),S=mix(.72,1,Math.min(1.04,pin))*(1-.3*po),o=1-po,X=540-300*po,Y=1210;
  if(k===0){const f=seg(t,-.12,.6,io);for(let j=0;j<4;j++)D(1+j,{x:X+(j-1.5)*236*f*S,y:Y,s:1.22*S,cap:cm('#ffffff',REG[j],f),led:cm(GRN,REG[j],f),gc:REG[j],glow:.55*f,o,pl:f})}
  if(k===1){const c=seg(t,a+.1,.5,io),sl=seg(t,a+.42,.3);D(5,{x:X,y:Y-20,s:1.5*S,led:ACC,glow:.6,o,pl:1,z:-30});
    [-1,1].forEach((d,j)=>{D(6+j,{x:X+d*310*c*S,y:Y+40,s:1.12*S,o:o*mix(.3,1,sl),pl:sl});if(c>0&&c<1)BS.path(`M${X} ${Y-90}L${X+d*300*c*S} ${Y-60}`,{c:'#fff',w:2.5,dash:'6 10',o:.6*o})})}
  if(k===2){discStack(X,Y+230,1.42*S,270,30*seg(t,a+.12,.45,bk),o,seg(t,a+.5,.35,bk))}
  if(k===3){for(let j=0;j<6;j++){const c=j%3,r=Math.floor(j/3),f=seg(t,a+j*.035,.42,io),fx=X+(rnd(j+3)-.5)*1100,fy=Y-100+(rnd(j+11)-.5)*900;
      D(13+j,{x:mix(fx,X+(c-1)*250*S,f),y:mix(fy,Y-80+r*210*S,f),s:.95*S,o:o*cl(f*3),z:r?0:-60,glow:.35,pl:f})}
    const fr=seg(t,a+.3,.3);if(fr>0){BS.path(`M${X-390*S} ${Y-270}h${780*S}v${490*S}h${-780*S}z`,{c:ACC,w:3,dash:'10 10',o:.8*fr*o});corners(BS,X,Y-25,880*S,580*S,fr*o,{c:ACC})}}}
function sWords(t){
  for(let k=0;k<4;k++){const a=HS[k],b=k<3?HS[k+1]:HEND,e=hwE[k];
    if(t<a-.3||t>b+.3){st(e,{o:0});st(hwN[k],{o:0});st(ghost[k],{o:0});continue}
    st(e,{x:540,y:520,o:1,s:1+.035*seg(t,a,b-a+.3,lin)});
    [...e.firstElementChild.children].forEach((s,i)=>{const din=k===0?seg(t,-.3+i*.018,.32,out):seg(t,a+i*.018,.32,out),dout=seg(t,b-.03+i*.01,.2,inn);
      s.style.transform=`translateY(${((1-din)*115-dout*115).toFixed(1)}%)`});
    ap(hwN[k],t,k===0?-.2:a,b+.1,{x:540,y:330,dy:16});
    ap(ghost[k],t,k===0?-.2:a,b+.15,{x:540+40*seg(t,a,1.2,lin),y:1130,dy:0,f:1.6,z:.8});
    bigForm(k,t)}
  const k=HS.findLastIndex(a=>t>=a-.01);if(k>=0&&t<HEND+.1){const a=HS[k],b=k<3?HS[k+1]:HEND,fs=HFS[k]||150;
    st(hwBar,{x:540,y:520+fs*.56+22,sx:seg(t,a+.12,.38,io)*(1-seg(t,b-.06,.16,inn)),sy:1,o:1})}else st(hwBar,{o:0})}

/* phase B-D: big kinetic headline, the four shapes in a grid, chaos, order, then one database breaks into four */
const HB=[{i:[4,5,6,7,8,9],tx:['Most','devs','mix','these','4','up.'],cl:['','','r','','o',''],br:3,a:W(4)-.12,b:W(10)-.1},
  {i:[10,11,12,13,14,15,16],tx:['But','each','one','solves','a','different','problem.'],cl:['','','','','','o','o'],br:4,a:W(10)-.1,b:W(17)-.1},
  {i:[17,18,19,20,21,22,23],tx:['So',"let's",'break','one','database,','4','ways.'],cl:['','','r','','','o','o'],br:4,a:W(17)-.1,b:C0-.05}];
HB.forEach(h=>{h.e=mk(`<div class="hl">${h.tx.map((w,j)=>(j===h.br?'<br>':'')+`<span class="${h.cl[j]}">${w}</span>`).join('')}</div>`,H.tp);h.s=[...h.e.querySelectorAll('span')]});
const FQ=[[300,880],[780,880],[300,1290],[780,1290]];
const FNM=['SHARDING','REPLICATION','PARTITIONING','CLUSTERING'],FPR=['too many writes','too many reads','huge table','too many machines'];
const fLab=FNM.map(n=>mk(`<div class="lab big" style="font-size:40px">${n}</div>`,H.fr));
const fQ=FNM.map(()=>mk(tag('?','r'),H.fr));
const fPr=FPR.map(p=>mk(tag(p,'r sm'),H.fr));
const CALL=['01 PARTITION','02 REPLICATE','03 SHARD','04 CLUSTER'],callE=CALL.map(c=>mk(tag(c,'sm'),H.tp));
const CALLP=[[250,830],[830,830],[250,1330],[830,1330]];
const burst=mk(`<div style="width:900px;height:900px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,150,80,.55),rgba(255,122,47,.18) 45%,transparent)"></div>`,H.bk);
function formation(k,cx,cy,sc,op,t){if(sc<=.01||op<=.01)return;
  if(k===0)for(let j=0;j<4;j++)D(1+j,{x:cx+(j-1.5)*76*sc,y:cy,s:.5*sc,cap:REG[j],led:REG[j],o:op,glow:.45});
  if(k===1){D(5,{x:cx,y:cy-16*sc,s:.62*sc,o:op,led:ACC,glow:.55,z:-20});D(6,{x:cx-104*sc,y:cy+20*sc,s:.46*sc,o:op});D(7,{x:cx+104*sc,y:cy+20*sc,s:.46*sc,o:op})}
  if(k===2)for(let j=0;j<5;j++)D(8+j,{x:cx,y:cy-j*31*sc,s:.78*sc,h:.22,o:op,led:j==4?ACC:GRN,glow:j?0:.4});
  if(k===3)for(let j=0;j<6;j++){const c=j%3,r=Math.floor(j/3);D(13+j,{x:cx+(c-1)*76*sc,y:cy-26*sc+r*56*sc,s:.36*sc,o:op,z:r?0:-40,glow:.3})}}
const SW=[W(6)-.08,W(8)-.02,W(11)-.12];      // shuffle, shuffle again, back in order
function slotPos(k,t){const seq=[k,(k+1)%4,(k+3)%4,k];let x=FQ[k][0],y=FQ[k][1],arc=0;
  for(let i=0;i<3;i++){const f=seg(t,SW[i],.4,io);if(f<=0)break;const P=FQ[seq[i]],B=FQ[seq[i+1]];x=mix(P[0],B[0],f);y=mix(P[1],B[1],f);arc=Math.sin(Math.PI*f)*(i%2?-1:1)}
  return[x,y-120*arc]}
function sHook(t){
  sWords(t);
  // headline blocks, word by word
  HB.forEach((h,n)=>{if(t<h.a-.05||t>h.b+.2){st(h.e,{o:0});return}const q=seg(t,h.b-.12,.2,inn);
    st(h.e,{x:540,y:425-40*q,o:1-q,b:q*8,s:1+.08*pulse(t,W(h.i[h.tx.indexOf(n===0?'mix':n===1?'different':'break')]),.35)});
    h.s.forEach((s,j)=>{const p=seg(t,W(h.i[j])-.07,.2,out);s.style.opacity=p;s.style.transform=`translateY(${((1-p)*50).toFixed(1)}px) scale(${mix(1.25,1,p).toFixed(3)})`;s.style.filter=p<1?`blur(${((1-p)*10).toFixed(1)}px)`:'none'})});
  // the grid of four
  const chaos=t>SW[0]-.05&&t<W(11)+.1,mg=seg(t,W(17)+.15,.45,io),fade=1-seg(t,W(19)-.12,.18);
  if(t>=HEND-.05)for(let k=0;k<4;k++){let [x,y]=slotPos(k,t);if(chaos){x+=Math.sin(t*37+k*2)*7;y+=Math.cos(t*29+k)*6}
    x=mix(x,540,mg);y=mix(y,1080,mg);const sp=spr(t,HEND+k*.07,2.2,.55),sc=1.36*sp*(1-mg*.6);
    formation(k,x,y,sc,fade,t);
    corners(BS,x,y-70,400*Math.min(1,sp)*(1-mg),340*Math.min(1,sp)*(1-mg),(chaos?.8:.45)*cl(sp)*(1-mg),{c:chaos?RED:'rgba(255,255,255,.35)'});
    if(k===3&&sc>.02)BS.path(`M${x-140*sc} ${y-105*sc}h${280*sc}v${160*sc}h${-280*sc}z`,{c:ACC,w:2.5,dash:'8 9',o:.75*fade*(1-mg)});
    const L=fLab[k];let p=seg(t,HEND+k*.07,.45,lin);if(t>SW[0]-.05&&t<W(11))p=0;if(t>=W(11))p=seg(t,W(11),.5,lin);
    setT(L,scr(FNM[k],p,Math.floor(t*18)+k*31));L.style.color=chaos?'#ff8f99':'#fff';
    ap(L,t,HEND+k*.07,W(17)+.3,{x,y:y+118});
    ap(fQ[k],t,W(8)-.12+k*.06,W(11)+.12,{x:x+150,y:y-160,s:1+.15*pulse(t,W(8)+k*.06,.3)});
    ap(fPr[k],t,W(13)+k*.16,W(17)+.25,{x,y:y+176,dy:14})}
  // one database slams in, breaks into four on "four", snaps back on "ways"
  const tb=W(19)-.05;if(t>=tb&&t<C0+.05){const sl=spr(t,tb,2.6,.45),lv=seg(t,C0-.2,.8,io);
    const s=(1.5+.9*(1-Math.min(1.2,sl)))*mix(1,1.15/1.5,lv),x=mix(540,740,lv),y=mix(1080,1100,lv);
    const br=seg(t,W(22)-.06,.28,bk)*(1-seg(t,W(23)+.05,.35,io));
    if(br>.002){QU.forEach((g,r)=>{const u=g.userData;g.visible=true;g.position.set(x-540,960-y,0);g.rotation.set(RX,.35*br,0);g.scale.setScalar(s);
        u.inner.position.set(u.dir[0]*95*br,0,u.dir[1]*95*br);u.m.color.set(WH);[u.m,u.cp.material].forEach(m=>{m.transparent=false;m.opacity=1})});
      plinth(x,y,s,1,ACC,.5)}
    else D(0,{x,y,s,led:ACC,glow:.6+.4*pulse(t,tb,.5),pl:1});
    st(burst,{x,y:y-100,s:.6+.6*br+.5*pulse(t,tb,.5),o:Math.max(br,pulse(t,tb,.45))*.9})}else st(burst,{o:0});
  const fly=seg(t,C0-.5,.65,io),TR=[184,421,659,896];
  callE.forEach((e,k)=>{const a=W(22)-.02+k*.08;if(t<a){st(e,{o:0});return}const p=spr(t,a,2.4,.6);
    const P=CALLP[k],x=mix(P[0],TR[k],fly),y=mix(P[1],236,fly);
    st(e,{x,y,s:mix(.7,1.15,Math.min(1,p))*mix(1,.75,fly),o:cl(p*2)*(1-seg(t,C0+.05,.25))});
    if(fly<.05)leader(BS,[540+(k%2?75:-75),1010+(k>1?70:-70)],[P[0]+(k%2?-100:100),P[1]],seg(t,a,.35,io))})}

/* =====================================================================================
   SETUP · the app, one database, one machine, until Tatkal
   ===================================================================================== */
const S=SCN(C0-.3,P1+.9);
const phone=mk(`<div class="phone"><div class="sc"><div class="nt"></div>
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:4px"><div class="ib" style="width:52px;height:52px;color:${ACC}">${I('train-front',28,2.4)}</div><div style="font-size:27px;font-weight:800">Book train</div></div>
  <div class="fld"><i>FROM</i><b>Bengaluru</b></div><div class="fld"><i>TO</i><b>Kochi</b></div>
  <div style="display:flex;gap:10px"><div class="fld" style="flex:1"><i>DATE</i><b>Tomorrow</b></div><div class="fld" style="flex:1"><i>QUOTA</i><b style="color:${ACC}">Tatkal</b></div></div>
  <div style="flex:1"></div><div class="btn">Book Now</div></div></div>`,S.fr);
const TK=Array.from({length:10},(_,j)=>mk(`<div class="tkt">${I('ticket',20,2.6)}PNR ${4210+j*37}</div>`,S.fr));
const sMach=mk(tag('1 machine','sm','server'),S.fr),sWorks=mk(tag('it works','g sm','check'),S.fr),sTat=mk(tag('TATKAL OPENS 10:00','r','clock'),S.fr);
function heroSetup(t){const l0=seg(t,C0-.2,.8,io),lv=seg(t,P1-.05,.75,io);return{x:mix(mix(540,740,l0),540,lv),y:mix(mix(1080,1100,l0),1290,lv),s:mix(mix(1.5,1.15,l0),1.5,lv)}}
function sSetup(t){
  const pt=heroSetup(t),tat=t>W(45)-.1,fl=tat?.5+.5*Math.sin(t*28):0,pl=seg(t,W(39)-.15,.45,bk);
  if(t>=C0+.05&&t<P1+.75)D(0,{...pt,led:tat?cm(GRN,RED,fl):cm(ACC,GRN,seg(t,C0,.6)),gc:tat?RED:GRN,glow:tat?.6:.4,pl:mix(pl,1,seg(t,P1,.5)),col:tat?cm(WH,'#ffd2d2',.3*fl):WH});
  const pin=spr(t,W(28)-.2,1.6,.7),pex=seg(t,P1,.6,inn);
  if(t>W(28)-.2)st(phone,{x:mix(-260,290,Math.min(1.05,pin))-400*pex,y:990,r:mix(-8,0,cl(pin)),o:1-pex});else st(phone,{o:0});
  const A=[300,1240],B=[740,1040];
  if(t>W(33)-.3)BS.path(qd(A,B,-.35),{c:ACC,w:3,dash:'2 12',o:.6*seg(t,W(33)-.3,.4)*(1-seg(t,P1-.2,.4))});
  let landed=0;
  TK.forEach((e,j)=>{const a=W(33)-.1+j*.42,f=seg(t,a,.85,io);if(t>a+.85)landed++;if(t<a||t>a+.85){st(e,{o:0});return}
    const [x,y]=qpt(A,ctrl(A,B,-.35),B,f);st(e,{x,y,s:mix(1,.45,f),r:mix(-6,4,f),o:Math.min(1,f*8,(1-f)*5)})});
  S._landed=landed;
  ap(sMach,t,W(40)-.1,P1+.2,{x:740,y:1215});ap(sWorks,t,W(43)-.12,W(44)+.15,{x:740,y:890});ap(sTat,t,W(45)-.15,P1+.1,{x:700,y:870})}

/* =====================================================================================
   P1 · huge table → partition
   ===================================================================================== */
const P_1=SCN(P1,P2+1);
const yrs=['2021','2022','2023','2024','2025'].map(y=>mk(`<div class="lab">${y}</div>`,P_1.fr));
const MON=['JAN 2021','FEB 2021','MAR 2021','··· 54 more','SEP 2025','OCT 2025','NOV 2025','DEC 2025 · tomorrow'];
const monE=MON.map((m,k)=>mk(`<div class="lab" style="width:300px;${k==7?'color:'+ACC:''}">${m}</div>`,P_1.fr));
const qCard=mk(`<div class="glass" style="padding:26px 34px"><div class="code"><span class="kw">SELECT</span> seats <span class="kw">FROM</span> bookings
<span class="kw">WHERE</span> travel_date = <span class="s">'tomorrow'</span>;</div></div>`,P_1.fr);
const laser=mk(`<div style="width:340px;height:6px;border-radius:3px;background:linear-gradient(90deg,transparent,#ff5d6c 20%,#fff 50%,#ff5d6c 80%,transparent);box-shadow:0 0 24px 6px rgba(255,71,87,.6)"></div>`,P_1.fr);
const pBy=mk(tag('PARTITION BY travel_date','o sm'),P_1.fr),pOne=mk(tag('still 1 machine','g sm','check'),P_1.fr),pDrop=mk(tag('DROP PARTITION jan_2021','r sm','trash-2'),P_1.fr);
const pTag=mk(tag('PARTITIONED','o'),P_1.fr);
function sP1(t){
  if(t<P1+.7){D(0,{...heroSetup(t),led:RED,gc:RED,glow:.5,pl:1});return}
  const BX=540,mrg=seg(t,P2-.55,.9,io);
  const base=mix(1290,1060,seg(t,P2+.2,.7,io)),s=mix(1.5,1.15,seg(t,P2+.2,.7,io));
  const Hh=mix(mix(130,300,seg(t,W(51)-.05,1.3,io)),130*8/7,mrg),gap=22*seg(t,W(76)-.1,.7,bk)*(1-mrg);
  if(t>P2+.9)return;
  DG.visible=true;DG.position.set(BX-540,960-base,0);DG.rotation.set(RX,0,0);DG.scale.setScalar(s);plinth(BX,base,s,1,GRN,.3);
  const dh=Hh/8,scanA=t>W(66)-.1&&t<W(72)+.2,scanB=t>W(85)-.1&&t<W(90)+.2;
  const hi=seg(t,W(84)-.1,.45,bk)*(1-seg(t,W(92),.4,io)),dim=seg(t,W(90)-.15,.3)*(1-seg(t,W(92)-.1,.3));
  const drop=seg(t,W(94)-.05,.6,io),fall=seg(t,W(94)+.35,.6,inn),settle=seg(t,W(95)+.45,.5,io);
  const scrY=[];
  DISC.forEach((g,k)=>{const u=g.userData;let dx=0,ly=k*(dh+gap)+dh/2,o=1,col=WH;
    if(k===0){dx=-230*drop;ly-=380*fall;o=1-seg(t,W(94)+.55,.4);col=cm(WH,'#ff8a8a',seg(t,W(92)-.1,.4))}
    else ly-=(dh+gap)*settle;
    if(k===7){dx+=60*hi;col=cm(WH,'#ffc49c',hi)}
    if(scanA)col=cm(col,'#ffb3b3',.5);
    if(k!==7&&k!==0)o*=1-.7*dim;if(k===0)o*=1-.7*dim*(1-drop);
    if(mrg>0&&k===0)o=0;
    g.visible=o>.01;g.position.set(dx,ly,0);u.c.scale.y=Math.max(1,dh-2.5);u.m.color.copy(cm(col,col,0));u.m.transparent=o<.999;u.m.opacity=o;u.m.depthWrite=o>.6;
    u.em.opacity=k===7?hi:0;scrY.push([base-ly*s*CR,dx*s])});
  // years on the left, then month labels on the right
  const stackTop=base-(Hh+7*gap)*s*CR;
  yrs.forEach((e,k)=>{const y=mix(base-30,stackTop+20,k/4);ap(e,t,W(53)-.1+k*.08,W(76)-.1,{x:345,y,dy:0});
    if(t>W(53)-.1&&t<W(76)-.1)BS.path(`M${385} ${y}H${415}`,{c:'rgba(255,255,255,.4)',w:2,o:seg(t,W(53)-.1+k*.08,.3)})});
  monE.forEach((e,k)=>{const [y,dx]=scrY[k];const L=k===0?drop:0;
    ap(e,t,W(76)+.15+k*.06,P2-.5,{x:BX+300+dx-(k===0?60*L:0),y,dy:0,o:k===0?1-seg(t,W(94)+.3,.3):1});
    if(t>W(76)+.15+k*.06&&t<P2-.5&&k!==0)BS.path(`M${BX+112+dx} ${y}H${BX+145+dx}`,{c:k==7?ACC:'rgba(255,255,255,.3)',w:2,o:seg(t,W(76)+.15+k*.06,.3)})});
  ap(qCard,t,W(60)-.1,P2-.45,{x:540,y:560});
  // scan line
  if(scanA){const top=stackTop-20,u=((t-W(66)+.1)/.85)%1;st(laser,{x:540,y:mix(top,base,u),o:1})}
  else if(scanB){const [y]=scrY[7],u=((t-W(85)+.1)/.5)%1;st(laser,{x:540+60*hi*s,y:y+mix(-dh*s*CR/2,dh*s*CR/2,u),s:.8,o:1})}else st(laser,{o:0});
  ap(pTag,t,W(72)-.1,W(76)-.1,{x:540,y:stackTop-70});
  ap(pBy,t,W(77)-.05,W(80)-.05,{x:540,y:1385});ap(pOne,t,W(80)-.05,W(92)-.05,{x:540,y:1385});ap(pDrop,t,W(94)-.1,P2-.3,{x:540,y:1385})}

/* ---------- crowd (problem 2 and 3) ---------- */
const CRW=SCN(W(109)-.3,T('so you shard',.9));
const ppl=Array.from({length:70},(_,i)=>mk(`<div class="ppl"></div>`,CRW.fr));
const CPT=Array.from({length:10},(_,j)=>[170+j*82,660]);
function sCrowd(t){const a=W(109)-.15,ex=seg(t,T('so you shard'),.6);const btn=t>W(175)-.1;
  ppl.forEach((e,i)=>{const c=i%14,r=Math.floor(i/14),x=150+c*60,y=455+r*42,d=Math.hypot(c-6.5,r-2)*.035;
    const p=spr(t,a+d,2.6,.6);const blink=((t*2.2+rnd(i)*9)%1)<.16&&t>W(112)-.1;
    e.style.setProperty('--pc',blink?ACC:btn?'#55555f':'#9a9aa6');st(e,{x,y:y+10*(1-Math.min(1,p)),s:Math.min(1.1,p),o:cl(p*2)*(1-ex)})})}

/* =====================================================================================
   P2 · too many reads → replicate
   ===================================================================================== */
const P_2=SCN(P2,P3+.1);
const p2Clk=mk(tag('09:59 · 1 minute to Tatkal','r','clock'),P_2.fr);
const gP=mk(`<div class="gauge"><div class="k"><span>CPU</span><span class="v">0%</span></div><div class="t"><i></i></div></div>`,P_2.fr);
const gR=[0,1].map(()=>mk(`<div class="gauge"><div class="k"><span>CPU</span><span class="v">0%</span></div><div class="t"><i></i></div></div>`,P_2.fr));
const tPrim=mk(tag('primary','o sm','crown'),P_2.fr),tRep=[0,1].map(()=>mk(tag('replica','sm','copy'),P_2.fr)),tDown=mk(tag('down','r sm','x'),P_2.fr);
const tOuts=[0,1,2].map(()=>mk(tag('timeout','r sm'),P_2.fr)),tFun=mk(tag('every booking → 1 primary','r','triangle-alert'),P_2.fr);
const tPrim2=mk(tag('primary','o sm','crown'),P_2.fr);
function gauge(e,v,c){const tx=e.querySelector('.v');setT(tx,Math.round(v)+'%');tx.style.color=c;const b=e.querySelector('i');b.style.transform=`scaleX(${cl(v/100)})`;b.style.background=c}
const RP=[[270,1175],[810,1175]],PP=[540,1060];
function stress2(t){return cl(seg(t,W(112),2.6,lin))*(1-seg(t,W(148),.8,io))}
function sP2(t){if(t<P2+.85)return;
  const st2=stress2(t),dn=seg(t,W(153)-.05,.5,io),fo=seg(t,W(160),.5),mv=seg(t,W(160)+.15,.9,io),rs=seg(t,W(161)+.9,.6,io);
  const sk=st2>.5?Math.sin(t*70)*4*st2:0;
  // old primary (pool 0): stressed, then dies, then removed
  if(fo<1)D(0,{x:PP[0]+sk,y:PP[1]+18*dn,s:1.15,col:dn>0?cm(cm(WH,'#ff7b7b',st2),DEAD,dn):cm(WH,'#ff7b7b',st2*.85),led:dn>0?cm(RED,'#333',dn):cm(GRN,RED,st2),gc:cm(GRN,RED,Math.max(st2,dn)),glow:.45*(1-dn),pl:1,o:1-fo,rz:dn*.06});
  // clones slide out of the primary
  const cp=seg(t,W(128)-.05,.9,io),solid=seg(t,W(134)-.1,.5);
  [0,1].forEach(k=>{if(cp<=0)return;let x=mix(PP[0],RP[k][0],cp),y=mix(PP[1],RP[k][1],cp),s=mix(1.15,.95,cp);
    if(k===0){x=mix(x,PP[0],mv);y=mix(y,PP[1],mv);s=mix(s,1.15,mv)}
    const rel=seg(t,W(148)-.1,.6);D(1+k,{x,y,s,o:mix(.35,1,solid),pl:solid,led:k===0&&t>W(156)?ACC:GRN,glow:.35+.25*rel,col:WH})});
  // a new replica takes the empty seat
  if(rs>0)D(0,{x:RP[0][0],y:RP[0][1],s:.95,o:mix(.3,1,rs),pl:rs,glow:.35});
  if(cp>0&&cp<1)[0,1].forEach(k=>BS.path(qd([PP[0],PP[1]-60],[RP[k][0],RP[k][1]-60],.15*(k?1:-1)),{c:'#fff',w:2,dash:'6 10',o:.5}));
  // clock card
  ap(p2Clk,t,W(104)-.1,W(109),{x:540,y:560});
  // reads: crowd → primary, then crowd → replicas
  const rr=seg(t,W(148)-.1,.7,io),top=dbTop(PP[1],1.15);
  CPT.forEach((A,j)=>{const Rt=RP[j<5?0:1],B0=[PP[0]+(j-4.5)*12,top+20],B1=[Rt[0]+(j%5-2)*10,dbTop(Rt[1],.95)+18];
    const B=[mix(B0[0],B1[0],rr),mix(B0[1],B1[1],rr)];stream(BS,A,B,t,W(112)-.1,P3+.5,{per:.62,n:2,ph:j*.13,c:'#ffffff',r:5,line:.14,lw:2})});
  // stress gauges and timeouts
  const gv=t<W(148)?mix(22,100,st2):mix(100,34,seg(t,W(148),.8));
  if(t>W(115)&&t<W(153)){gauge(gP,gv,gv>80?RED:GRN);ap(gP,t,W(115),W(153),{x:PP[0],y:PP[1]+80})}else st(gP,{o:0});
  gR.forEach((e,k)=>{if(t>W(148)-.2&&t<W(160)){gauge(e,mix(0,38,seg(t,W(148),.8)),GRN);ap(e,t,W(148)-.2,W(160),{x:RP[k][0],y:RP[k][1]+122})}else st(e,{o:0})});
  tOuts.forEach((e,k)=>ap(e,t,W(120)+k*.18,W(126)+.2,{x:[230,560,840][k],y:[690,705,690][k],dy:12}));
  // labels
  tRep.forEach((e,k)=>ap(e,t,W(134)+.1+k*.1,k===0?W(156)+.1:P3+.2,{x:RP[k][0],y:RP[k][1]+75}));
  ap(tPrim,t,W(137)-.15,W(153)+.1,{x:PP[0],y:top-58});ap(tDown,t,W(153)+.1,W(160)+.4,{x:PP[0],y:top-50});
  // the crown moves to the left replica, which then takes the centre
  const cr=seg(t,W(156)+.05,.8,io);
  if(t>W(156)){const x0=mix(PP[0],RP[0][0],cr),y0=mix(top-58,dbTop(RP[0][1],.95)-55,cr)-80*Math.sin(Math.PI*cr);
    st(tPrim2,{x:mix(x0,PP[0],mv),y:mix(y0,top-58,mv),o:1,s:1+.15*pulse(t,W(156)+.8,.4)})}else st(tPrim2,{o:0});
  // writes: crowd → primary, then copies → replicas
  const PT=[PP[0],top+24];
  stream(BS,[540,650],PT,t,W(138)-.1,W(153),{per:.45,n:2,c:ACC,r:8,line:.3,lw:3});
  [0,1].forEach(k=>stream(BS,[PP[0]+(k?60:-60),PP[1]-50],[RP[k][0],dbTop(RP[k][1],.95)+30],t,W(142)-.1,W(153),{bend:k?-.2:.2,per:.45,n:2,c:GRN,r:7,line:.25}));
  // after failover: every booking funnels into one primary
  CPT.forEach((A,j)=>{if(j%2)return;stream(BS,A,PT,t,W(164)-.1,P3+.5,{per:.5,n:2,ph:j*.09,c:ACC,r:8,line:.35,lw:3})});
  stream(BS,[PP[0]-60,PP[1]-50],[RP[0][0],dbTop(RP[0][1],.95)+30],t,W(165),P3+.5,{bend:.2,per:.6,c:GRN,r:6,line:.2});
  stream(BS,[PP[0]+60,PP[1]-50],[RP[1][0],dbTop(RP[1][1],.95)+30],t,W(165),P3+.5,{bend:-.2,per:.6,c:GRN,r:6,line:.2});
  ap(tFun,t,W(168)-.1,P3,{x:540,y:1385})}

/* =====================================================================================
   P3 · too many writes, too much data → shard by region
   ===================================================================================== */
const P_3=SCN(P3,P4+.3);
const p3Clk=mk(tag('10:00 · TATKAL OPEN','r','clock'),P_3.fr);
const BNP=Array.from({length:10},(_,j)=>[150+(j%5)*175+(Math.floor(j/5)?85:0),Math.floor(j/5)?620:500]);
const bns=BNP.map(()=>mk(`<div class="btn" style="height:50px;font-size:21px;padding:0 20px;border-radius:14px">Book Now</div>`,P_3.fr));
const tPrim3=mk(tag('primary','o sm','crown'),P_3.fr),tRep3=[0,1].map(()=>mk(tag('replica','sm','copy'),P_3.fr));
const dkP=mk(`<div class="gauge" style="width:230px"><div class="k"><span>DISK</span><span class="v">0%</span></div><div class="t"><i></i></div></div>`,P_3.fr);
const dkR=[0,1].map(()=>mk(`<div class="gauge"><div class="k"><span>DISK</span><span class="v">0%</span></div><div class="t"><i></i></div></div>`,P_3.fr));
const tEach=mk(tag('every copy stores everything','r','copy'),P_3.fr);
// India as a dot matrix, split in four zones
const IND=[[68.2,23.6],[68.8,24.3],[70.5,25.7],[70.0,27.0],[71.9,27.9],[73.4,29.9],[74.5,31.0],[74.6,32.5],[73.8,34.3],[74.9,34.7],[76.8,35.4],[78.0,35.5],[79.5,34.3],[78.8,32.5],[79.2,31.3],[80.3,30.4],[81.1,30.0],[82.5,28.6],[84.1,27.5],[85.6,27.2],[88.1,26.6],[88.2,27.9],[88.9,27.0],[89.8,26.8],[92.1,26.9],[93.5,27.9],[95.4,29.0],[96.2,28.4],[97.3,28.0],[96.0,27.3],[95.2,26.6],[94.6,25.2],[94.2,23.8],[93.4,23.9],[93.3,22.0],[92.6,21.9],[92.3,23.6],[91.9,24.3],[92.2,25.0],[90.0,25.2],[89.8,25.9],[89.0,26.0],[88.4,26.3],[88.0,25.5],[88.7,24.2],[88.9,22.6],[89.0,21.7],[87.0,21.5],[86.5,20.2],[84.9,19.3],[83.3,17.6],[82.2,16.6],[81.2,15.8],[80.2,15.2],[80.3,13.6],[80.2,12.4],[79.9,11.0],[79.3,10.3],[78.4,9.0],[77.5,8.1],[76.6,8.9],[76.3,9.9],[75.7,11.4],[74.8,12.9],[74.4,14.5],[73.5,16.0],[72.8,19.2],[72.8,20.4],[72.6,21.4],[70.5,20.9],[69.2,22.1],[69.6,22.5]];
const inPoly=(x,y)=>{let c=false;for(let i=0,j=IND.length-1;i<IND.length;j=i++){const[a,b]=IND[i],[p,q]=IND[j];if((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a)c=!c}return c};
const zone=(lo,la)=>lo>=84?2:la>=24.5?0:la<17.5?1:lo<77.5?3:la>=21?0:1;
const MK=20.5,MCX=540,MCY=730,mp=(lo,la)=>[MCX+(lo-82.6)*MK,MCY-(la-21.8)*MK*1.08];
const mapE=mk(`<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="display:block;overflow:visible"></svg>`,P_3.bk);const mapS=mapE.firstElementChild;mapE.style.visibility='visible';
const ZG=[0,1,2,3].map(()=>{const g=document.createElementNS(NS,'g');mapS.appendChild(g);return g});const ZC=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];
for(let la=8.2;la<35.8;la+=.72)for(let lo=68.3;lo<97.3;lo+=.72){if(!inPoly(lo,la))continue;const z=zone(lo,la),[x,y]=mp(lo,la);const c=document.createElementNS(NS,'circle');c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1));c.setAttribute('r','5.2');ZG[z].appendChild(c);ZC[z][0]+=x;ZC[z][1]+=y;ZC[z][2]++}
const ZCEN=ZC.map(([x,y,n])=>[x/n,y/n]);
const SX=[210,430,650,870],SY=1300;
const rTag=RNAME.map((n,r)=>mk(tag(n,'sm','',`color:${REG[r]};box-shadow:inset 0 0 0 2px ${REG[r]}88`),P_3.fr));
const dkS=[0,1,2,3].map(()=>mk(`<div class="gauge" style="width:130px"><div class="k"><span>DISK</span><span class="v">0%</span></div><div class="t"><i></i></div></div>`,P_3.fr));
const catchS=mk(`<div class="stamp" style="font-size:44px;color:${AMB};border-color:${AMB};box-shadow:0 0 50px -10px ${AMB}">THE CATCH</div>`,P_3.fr);
const q2=mk(`<div class="glass" style="padding:24px 32px"><div class="code"><span class="kw">SELECT COUNT</span>(*) <span class="kw">FROM</span> bookings
<span class="kw">WHERE</span> date = <span class="s">today</span>;  <span style="color:#777">-- all India</span></div></div>`,P_3.fr);
const resB=mk(`<div style="display:flex;align-items:center;gap:16px"><div style="display:flex;gap:4px">${REG.map(c=>`<i style="display:block;width:90px;height:22px;border-radius:6px;background:${c};transform-origin:0 50%"></i>`).join('')}</div><div class="mono" style="font-size:28px;font-weight:800;color:#fff;width:230px">= 12,40,512</div></div>`,P_3.fr);
const last=mk(`<div class="stamp">LAST RESORT</div>`,P_3.fr);
const flyT=[W(218),W(223),W(226),W(228)].map(x=>x-.05);
const shPose=(r,t)=>({x:SX[r],y:SY,s:.8});
function sP3(t){
  const PT=[PP[0],dbTop(PP[1],1.15)+24],X=seg(t,W(208),.6),toC=seg(t,W(208)+.1,.8,io);
  const st3=Math.max(seg(t,W(179),3,lin)*.9,0);
  // primary (pool 1) takes the writes; replicas (pools 0, 2) hold full copies
  if(t<W(210)-.05){const sk=st3>.4?Math.sin(t*72)*4*st3*(1-X):0;
    D(1,{x:PP[0]+sk,y:mix(PP[1],1080,toC),s:mix(1.15,1.4,toC),col:cm(WH,'#ff7b7b',st3*.8*(1-toC)),led:cm(ACC,RED,st3*(1-toC)),gc:cm(GRN,RED,st3*(1-toC)),glow:.5,pl:1-toC});
    [0,2].forEach((i,k)=>D(i,{x:RP[k][0],y:RP[k][1],s:.95,pl:1,o:1-X,glow:.35}))}
  ap(tPrim3,t,P3-.05,W(208)+.3,{x:PP[0],y:PT[1]-82,dy:0});tRep3.forEach((e,k)=>ap(e,t,P3-.05,W(208)+.3,{x:RP[k][0],y:RP[k][1]+75,dy:0}));
  ap(p3Clk,t,W(174)-.15,W(179)+.3,{x:540,y:790});
  bns.forEach((e,j)=>{const a=W(175)-.1+j*.07;ap(e,t,a,W(208)+.3,{x:BNP[j][0],y:BNP[j][1],s:1-.12*pulse(t,a+.5+((j*.37)%1),.25)-.12*pulse(t,a+1.4+((j*.53)%1),.25)})});
  BNP.forEach((A,j)=>stream(BS,[A[0],A[1]+28],PT,t,W(179)-.15,W(208),{per:.42,n:2,ph:j*.11,c:ACC,r:8,line:.28,lw:3}));
  // rejected writes bounce back
  for(let j=0;j<4;j++){const a=W(184)+j*.33;if(t>a&&t<W(208)){const f=((t-a)/1.2)%1,x=PT[0]+(j-1.5)*70*f,y=PT[1]-30-200*f+260*f*f;FS.dot(x,y,{r:7,c:RED,o:(1-f)})}}
  [0,1].forEach(k=>stream(BS,[PP[0]+(k?60:-60),PP[1]-50],[RP[k][0],dbTop(RP[k][1],.95)+30],t,P3,W(208),{bend:k?-.2:.2,per:.6,c:GRN,r:6,line:.2}));
  const dv=seg(t,W(190)-.05,1.3,io)*104;
  if(t>W(190)-.1&&t<W(208)+.4){gauge(dkP,dv,dv>90?RED:dv>70?AMB:GRN);ap(dkP,t,W(190)-.1,W(208)+.4,{x:PP[0],y:PP[1]+82})}else st(dkP,{o:0});
  dkR.forEach((e,k)=>{const a=W(203)+k*.2;if(t>a&&t<W(208)+.4){gauge(e,seg(t,a,.8,io)*104,RED);ap(e,t,a,W(208)+.4,{x:RP[k][0],y:RP[k][1]+122})}else st(e,{o:0})});
  ap(tEach,t,W(205)-.1,W(208)+.3,{x:540,y:1385});
  // the map, the split, the flight to four zones
  const mo=seg(t,W(211)-.3,.6)*(1-.75*seg(t,W(262),.5))*(1-seg(t,P4+.1,.5));
  if(mo>0){mapE.style.opacity=mo;ZG.forEach((g,r)=>{const on=seg(t,flyT[r]+.25,.4);g.setAttribute('fill',on>0?`color-mix(in srgb,${REG[r]} ${Math.round(on*100)}%,#33333b)`:'#33333b');
    g.style.filter=on>.5?`drop-shadow(0 0 6px ${REG[r]})`:'none'})}else mapE.style.opacity=0;
  const sw=t>=W(210)-.05,spread=55*seg(t,W(211)-.1,.6,bk);
  QU.forEach((g,r)=>{if(!sw||t>flyT[r]+1.2)return;const f=seg(t,flyT[r],.75,io),u=g.userData,cx=mix(540,SX[r],f),cy=mix(1080,SY,f)-140*Math.sin(Math.PI*f),s=mix(1.4,.8,f);
    const o=1-seg(t,flyT[r]+.55,.3);if(o<=.01)return;g.visible=true;g.position.set(cx-540,960-cy,0);g.rotation.set(RX,f*1.2,0);g.scale.setScalar(s);
    u.inner.position.set(u.dir[0]*spread*(1-f),0,u.dir[1]*spread*(1-f));u.m.color.copy(cm(WH,REG[r],.25*f));[u.m,u.cp.material].forEach(m=>{m.transparent=o<.999;m.opacity=o})});
  for(let r=0;r<4;r++){const a=flyT[r]+.55,p=spr(t,a,2.2,.55);if(t<a||t>P4+.05)continue;const sp=shPose(r,t);
    const mr=seg(t,W(250)-.1+r*.1,.6,bk);
    D(3+r,{...sp,s:sp.s*Math.min(1.08,p),cap:REG[r],led:REG[r],gc:REG[r],glow:.55,pl:cl(p),col:cm(WH,REG[r],.12)});
    [0,1].forEach(a2=>{if(mr<=0)return;D(7+2*r+a2,{x:SX[r]+(a2?72:-72),y:SY-34,z:-90,s:.4*mr,cap:REG[r],led:REG[r],gc:REG[r],glow:.3,col:cm(WH,REG[r],.12)})});
    ap(rTag[r],t,a+.1,P4+.05,{x:SX[r],y:SY+82,dy:10});
    const top=dbTop(SY,.8)-6;
    if(t>a+.15){BS.path(`M${ZCEN[r][0]} ${ZCEN[r][1]}L${SX[r]} ${top}`,{c:REG[r],w:2.5,dash:'3 9',o:.55*seg(t,a+.15,.4)*(1-.7*seg(t,W(262),.5)),glow:0});BS.dot(ZCEN[r][0],ZCEN[r][1],{r:9,c:REG[r],o:seg(t,a+.15,.3)*(1-.7*seg(t,W(262),.5)),glow:16})}
    stream(BS,ZCEN[r],[SX[r],top+10],t,W(239)-.1,W(261),{per:W(243)<t?.36:.7,n:2,ph:r*.17,c:REG[r],r:7,line:0});
    const da=W(232)+r*.14;if(t>da&&t<W(262)){gauge(dkS[r],seg(t,da,.7,io)*26,GRN);ap(dkS[r],t,da,W(262),{x:SX[r],y:top-46})}else st(dkS[r],{o:0})}
  // the catch: a question for all of India asks every shard
  ap(catchS,t,W(261)-.12,W(263)+.2,{x:540,y:470,r:-4,s:1});
  ap(q2,t,W(263)-.1,P4+.1,{x:540,y:600});
  const fan=seg(t,W(275)-.15,.5,io),ans=W(279)-.1;
  for(let r=0;r<4;r++){const A=[540+(r-1.5)*40,690],B=[SX[r],dbTop(SY,.8)-20];
    if(fan>0&&t<P4)BS.path(qd(A,B,0),{c:'#fff',w:2,o:.4,draw:fan});
    stream(FS,A,B,t,W(275),W(278),{per:.55,n:1,c:'#fff',r:7,line:0,ph:r*.07});
    const f=seg(t,ans+r*.12,.6,io);if(f>0&&f<1){const [x,y]=qpt(B,ctrl(B,A,0),A,f);FS.dot(x,y,{r:9,c:REG[r],glow:16})}}
  if(t>ans){const bars=resB.querySelectorAll('i');bars.forEach((b,r)=>b.style.transform=`scaleX(${seg(t,ans+r*.12+.55,.25)})`)}
  ap(resB,t,ans,P4+.1,{x:540,y:722,dy:0});
  ap(last,t,W(287)-.1,P4+.1,{x:540,y:880,r:-7,s:mix(1.5,1,seg(t,W(287)-.1,.25,out))})}

/* =====================================================================================
   P4 · too many machines → cluster
   ===================================================================================== */
const P_4=SCN(P4,R0+1.2);
const GX=[225,435,645,855],GY=[870,1060,1250];
const findT=mk(tag('which one holds SOUTH?','sm','search'),P_4.fr);
const ret=mk(`<svg width="170" height="190" viewBox="0 0 170 190"><path d="M2 32V2H32M138 2H168V32M168 158V188H138M32 188H2V158" fill="none" stroke="${AMB}" stroke-width="5" stroke-linecap="round"/></svg>`,P_4.fr);
const crashT=mk(tag('crashed','r sm','x'),P_4.fr);
const frame=mk(`<div class="frame" style="width:930px;height:650px"></div>`,P_4.bk);
const clT=mk(tag('CLUSTER','o','network'),P_4.fr),oneT=mk(tag('= 1 database','w sm','database'),P_4.fr);
const appI=mk(`<div class="ib" style="width:96px;height:96px;border-radius:26px;color:#fff;background:linear-gradient(160deg,#2b2b31,#111);box-shadow:0 0 0 2px #45454d,0 0 60px -10px rgba(255,122,47,.6)">${I('smartphone',48,2.2)}</div>`,P_4.fr);
const appL=mk(`<div class="lab">your app</div>`,P_4.fr),addr=mk(tag('bookings-db:5432','sm','plug'),P_4.fr);
const hbT=mk(tag('heartbeat','g sm','heart-pulse'),P_4.fr),tookT=mk(tag('replica took over','g','check'),P_4.fr),crownT=mk(tag('','o sm','crown',`padding:0 10px`),P_4.fr);
// slot of each machine: shard r → middle row, its replicas above and below
const slot=i=>{if(i<4)return[i,1];const r=Math.floor((i-4)/2),a=(i-4)%2;return[r,a?2:0]};
const CRI=2,REPI=4+2*2;      // the East shard crashes; its replica (above it) takes over
function sP4(t){const mv=t-P4;
  for(let i=0;i<12;i++){const [c,rw]=slot(i),pool=i<4?3+i:7+(i-4),r=i<4?i:Math.floor((i-4)/2);
    const from=i<4?[SX[r],SY,.8]:[SX[r]+((i-4)%2?72:-72),SY-34,.4];const f=seg(mv,.9+i*.05,1.1,io);
    let x=mix(from[0],GX[c],f),y=mix(from[1],GY[rw],f)-90*Math.sin(Math.PI*f)*(i%2?1:-.4),s=mix(from[2],.62,f);
    let col=cm(WH,REG[r],.12),led=REG[r],gc=REG[r],glow=.4,o=1,z=0;
    const sync=t>W(322)-.1?pulse(((t-W(322))%.8)/.8,0,1):0;if(sync)led=cm(REG[r],'#ffffff',sync*.8);
    if(i===CRI){const cr=seg(t,W(314)-.15,.3),fl=cr>0&&t<W(346)?(.5+.5*Math.sin(t*30)):0,dd=seg(t,W(346)+.2,.5);
      col=cm(cm(col,'#ff7b7b',cr*.8),DEAD,dd);led=cm(cm(led,RED,cr),'#333',dd);gc=RED;glow=.5*cr*(0.6+.4*fl)*(1-dd)+.4*(1-cr);
      const gone=seg(t,W(349)+.1,.7,io);y+=40*gone;o=1-gone}
    if(i===REPI){const tk=seg(t,W(349)-.05,.8,io);y=mix(y,GY[1],tk);x=mix(x,GX[2],tk);col=cm(col,'#e9ffd0',tk*.6);led=cm(led,GRN,tk);gc=cm(REG[r],GRN,tk);glow=.4+.4*tk;z=tk*20}
    // recap: everything flows back into one database
    const rc=seg(t,R0-.05+i*.02,.7,io);x=mix(x,540,rc);y=mix(y,1040,rc);s*=1-rc*.7;o*=1-seg(t,R0+.35,.3);
    D(pool,{x,y,z,s,col,led,gc,glow,o,pl:i<4||f>.5?1:0})}
  // who has the south zone?
  ap(findT,t,W(303)-.12,W(309)+.2,{x:540,y:640});
  const seq=[0,5,10,3,8,1,6,11,4,9],hop=Math.floor(Math.max(0,t-W(303))/.27),cell=seq[hop%seq.length];
  if(t>W(303)&&t<W(309)+.1){st(ret,{x:GX[cell%4],y:GY[Math.floor(cell/4)]-50,o:1})}else st(ret,{o:0});
  ap(crashT,t,W(314)-.1,W(345),{x:GX[2],y:GY[1]+66,dy:10});
  // the cluster wraps them
  const fr=spr(t,W(321)-.25,1.8,.7);if(t>W(321)-.25&&t<R0+.3){st(frame,{x:540,y:1035,s:mix(1.08,1,Math.min(1,fr)),o:cl(fr*1.6)*(1-seg(t,R0-.1,.35))});corners(BS,540,1035,1000,720,.6*cl(fr)*(1-seg(t,R0-.1,.35)),{c:ACC})}else st(frame,{o:0});
  ap(clT,t,W(321)-.1,R0+.1,{x:540,y:710,dy:0});ap(oneT,t,W(326)-.1,R0+.1,{x:540,y:1360,dy:0});
  // your app sees one address
  ap(appI,t,W(329)-.15,R0+.1,{x:300,y:530});ap(appL,t,W(329)-.05,R0+.1,{x:175,y:530});ap(addr,t,W(331)-.1,R0+.1,{x:690,y:530});
  if(t>W(329)&&t<R0){BS.path(`M300 590 L300 640 Q300 690 350 690 L470 690`,{c:ACC,w:3,draw:seg(t,W(329),.5,io)});stream(BS,[300,595],[465,690],t,W(330),R0,{bend:.25,per:.7,c:ACC,r:7,line:0})}
  // heartbeats between neighbours
  if(t>W(335)-.15&&t<R0){const ho=seg(t,W(335)-.15,.5)*(1-seg(t,R0-.3,.3));
    for(let c=0;c<4;c++)for(let rw=0;rw<3;rw++){const nb=[[c+1,rw],[c,rw+1]];nb.forEach(([c2,r2],q)=>{if(c2>3||r2>2)return;
      const dead=(c===2&&rw===1)||(c2===2&&r2===1),A=[GX[c],GY[rw]-40],B=[GX[c2],GY[r2]-40],bad=dead&&t>W(345)-.1&&t<W(349);
      if(dead&&t>W(349)+.6)return;
      BS.path(`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`,{c:bad?RED:GRN,w:2.5,dash:bad?'6 10':null,o:(bad?.8:.35)*ho});
      const u=((t-W(335))/1.1+(c*3+rw+q)*.13)%1;if(!bad)BS.dot(mix(A[0],B[0],u),mix(A[1],B[1],u),{r:5,c:GRN,o:ho*Math.min(1,u*5,(1-u)*5),glow:10})})}}
  ap(hbT,t,W(336),W(349)-.1,{x:540,y:1420});
  ap(tookT,t,W(350)-.1,R0+.1,{x:540,y:1420});ap(crownT,t,W(350),R0+.1,{x:GX[2],y:GY[1]-150})}

/* =====================================================================================
   RECAP · four questions, four answers, four verbs
   ===================================================================================== */
const RC=SCN(R0,E0+.6);
const rStr=mk(tag('when a database struggles…','r','triangle-alert'),RC.fr);
const RQ=['One huge table?','Too many reads?','Too many writes or data?','Too many machines?'],RA=['Partition','Replicate','Shard','Cluster'],RV=['slice','copy','split','run as one'];
const RY=[770,945,1120,1295];
const rows=RQ.map((q,k)=>mk(`<div class="glass" style="width:940px;height:150px;display:flex;align-items:center;padding:0 34px 0 250px;gap:20px">
  <div style="flex:1;min-width:0"><div class="mono" style="font-size:23px;font-weight:700;color:#8a8a94">${q}</div><div class="ans" style="font-size:52px;font-weight:850;letter-spacing:-.04em;line-height:1.1">${RA[k]}</div></div>
  <div class="vb tag sm" style="font-size:22px">${RV[k]}</div></div>`,RC.bk));
const RAT=[F('one huge table'),F('too many reads'),F('too many writes'),F('too many machines')].map(i=>W(i)-.1);
const RFX=[F('partition it',300),F('replicate it'),F('shard it'),F('cluster them')].map(i=>W(i)-.05);
const RVB=[F('slice it'),F('copy it'),F('split it'),F('run it as one')].map(W);
function sRecap(t){
  const hp=spr(t,R0+.35,2,.6),up=seg(t,W(361)-.1,.7,io);
  if(t>R0+.3&&up<1){const sk=t>W(359)&&t<W(361)?Math.sin(t*70)*5:0;D(0,{x:540+sk,y:mix(1040,640,up),s:1.3*Math.min(1.1,hp)*(1-up),col:cm(WH,'#ff8a8a',seg(t,W(359),.3)),led:RED,gc:RED,glow:.6,o:1-up})}
  ap(rStr,t,W(361),E0+.2,{x:540,y:610});
  rows.forEach((e,k)=>{const a=RAT[k],hi=t>=RVB[k]-.05&&t<(k<3?RVB[k+1]-.05:E0);
    const p=ap(e,t,a,E0+.2,{x:540,y:RY[k],dy:40});
    const an=e.querySelector('.ans'),vb=e.querySelector('.vb');an.style.opacity=seg(t,RFX[k],.25);an.style.transform=`translateX(${(1-seg(t,RFX[k],.4,bk))*-20}px)`;an.style.color=hi?ACC:'#fff';
    vb.style.opacity=seg(t,RFX[k]+.1,.25);vb.className='vb tag sm'+(t>=RVB[k]-.05?' o':'');
    e.style.boxShadow=hi?'inset 0 0 0 2.5px rgba(255,122,47,.9),0 0 70px -14px rgba(255,122,47,.7),0 40px 80px -24px #000':'';
    if(t<a)return;const o=cl(p*2)*(1-seg(t,E0-.08,.28)),sp=Math.min(1,p),cx=170,cy=RY[k]+38,hv=hi?seg(t,RVB[k]-.05,.4,bk):0;
    if(k===0)for(let j=0;j<3;j++)D(15+j,{x:cx,y:cy-j*mix(30,44,hv)*sp,s:.62*sp,h:.24,o,led:j==2&&hv?ACC:GRN,glow:j?0:.3});
    if(k===1){D(18,{x:cx,y:cy-8,s:.42*sp*(1+.1*hv),o,led:ACC,z:-20});D(19,{x:cx-mix(54,66,hv),y:cy+8,s:.32*sp,o});D(20,{x:cx+mix(54,66,hv),y:cy+8,s:.32*sp,o})}
    if(k===2)for(let j=0;j<4;j++)D(21+j,{x:cx+(j-1.5)*mix(40,52,hv),y:cy,s:.27*sp,o,cap:REG[j],led:REG[j],glow:.35});
    if(k===3){for(let j=0;j<6;j++){const c=j%3,r=Math.floor(j/3);D(25+j,{x:cx+(c-1)*42,y:cy-18+r*32,s:.22*sp,o,z:r?0:-30,led:hv?ACC:GRN})}
      BS.path(`M${cx-75} ${cy-70}h150v95h-150z`,{c:ACC,w:2,dash:'6 7',o:o*(.4+.6*hv)})}})}

/* =====================================================================================
   END · save, share, follow
   ===================================================================================== */
const EN=SCN(E0-.1,DUR+1);
const btn3=[['bookmark','SAVE'],['send','SHARE'],['user-plus','FOLLOW']].map(([i,n])=>mk(`<div style="display:flex;flex-direction:column;align-items:center;gap:16px"><div class="glass" style="width:170px;height:170px;border-radius:48px;display:flex;align-items:center;justify-content:center;color:${ACC}">${I(i,78,2.1)}</div><div class="lab" style="font-size:26px;letter-spacing:.14em">${n}</div></div>`,EN.fr));
// verified tick: a 16-point rosette with a check
const TICK=(()=>{const P=[];for(let i=0;i<32;i++){const a=i/32*Math.PI*2,r=i%2?10.2:12;P.push(`${(12+r*Math.sin(a)).toFixed(2)},${(12-r*Math.cos(a)).toFixed(2)}`)}
  return`<svg width="58" height="58" viewBox="0 0 24 24"><polygon points="${P.join(' ')}" fill="#2f86f6" stroke="#2f86f6" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.6 12.3l3 3 5.8-6.2" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`})();
const fCard=mk(`<div style="width:880px;padding:74px 56px 60px;border-radius:64px;background:#fff;color:#111;display:flex;flex-direction:column;align-items:center;box-shadow:0 70px 120px -30px rgba(0,0,0,.95),0 0 180px -40px rgba(255,255,255,.28)">
  <div style="position:relative;width:270px;height:270px">
    <div style="width:270px;height:270px;border-radius:50%;padding:13px;background:#fff;box-shadow:inset 0 0 0 5px #e27d50"><img src="/src/img/photo.png" style="display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;filter:grayscale(1) contrast(1.06)"></div>
    <div style="position:absolute;right:-22px;bottom:-4px;width:108px;height:108px;border-radius:28px;overflow:hidden;box-shadow:0 0 0 7px #fff,0 14px 26px -8px rgba(0,0,0,.35)"><img src="/src/img/logo.png" style="display:block;width:100%;height:100%"></div></div>
  <div style="display:flex;align-items:center;gap:12px;margin-top:36px"><span style="font-size:58px;font-weight:850;letter-spacing:-.055em;white-space:nowrap">Your Name</span><span class="tk" style="display:inline-block">${TICK}</span></div>
  <div style="font-size:38px;color:#7c7c84;margin-top:8px;letter-spacing:-.01em">@yourhandle</div>
  <div class="fb" style="margin-top:46px;width:100%;height:120px;border-radius:32px;display:flex;align-items:center;justify-content:center;gap:16px;font-size:46px;font-weight:800;letter-spacing:-.03em"></div></div>`,EN.bk);
const fb=fCard.querySelector('.fb'),tk=fCard.querySelector('.tk');
const cursor=mk(`<svg width="74" height="74" viewBox="0 0 24 24"><path d="M4 3l16 8-7 2-3 7z" fill="#111" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>`,EN.fr);
// the BB mascot: a glossy blue block with eyes that drops onto the card's corner
const MSC=['#2a4fd6','#fff','#ff7a2f','#ff7a2f','#ff5a10','#132459'];
const MS=(()=>{const g=new T3.Group();g.add(new T3.Mesh(new RoundedBoxGeometry(150,140,120,6,32),mat(MSC[0],{roughness:.28})));
  const cv=document.createElement('canvas');cv.width=256;cv.height=160;const tex=new T3.CanvasTexture(cv);tex.colorSpace=T3.SRGBColorSpace;tex.anisotropy=4;
  const face=new T3.Mesh(new T3.PlaneGeometry(100,62.5),new T3.MeshBasicMaterial({map:tex,transparent:true}));face.position.set(0,-24,60.6);g.add(face);
  const draw=()=>{const c=cv.getContext('2d');c.clearRect(0,0,256,160);c.fillStyle=MSC[1];c.font='800 132px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText('BB',116,86);c.fillStyle=MSC[2];c.fillRect(214,112,28,28);tex.needsUpdate=true};
  const eyeM=mat('#ffffff',{roughness:.12}),pupM=mat('#0d0d16',{roughness:.2});
  const eyes=[-1,1].map(s=>{const e=new T3.Group();const w=new T3.Mesh(new T3.SphereGeometry(21,32,24),eyeM);const p=new T3.Mesh(new T3.SphereGeometry(10.5,24,16),pupM);p.position.z=15;e.add(w,p);e.position.set(s*33,30,50);g.add(e);return{e,p}});
  const fm=mat(MSC[5],{roughness:.35});[-1,1].forEach(s=>{const f=new T3.Mesh(new T3.CapsuleGeometry(15,22,8,16),fm);f.rotation.x=Math.PI/2;f.position.set(s*38,-76,18);g.add(f)});
  const ant=new T3.Mesh(new T3.CylinderGeometry(3.2,3.2,36,12),fm);ant.position.set(0,86,0);g.add(ant);
  const bulb=new T3.Mesh(new T3.SphereGeometry(13,24,16),mat(MSC[3],{emissive:MSC[4],emissiveIntensity:.8}));bulb.position.set(0,110,0);g.add(bulb);
  g.visible=false;SC.add(g);ALL.push(g);return{g,eyes,bulb,draw}})();
const FC={x:540,y:1090};
function sEnd(t){const x=seg(t,DUR-.6,.4,inn),at=[T('save this'),T('share it'),T('follow for')],cIn=at[2]+.45;
  const bx=seg(t,cIn-.05,.45,io);
  btn3.forEach((e,k)=>{const p=spr(t,at[k]-.08,2.4,.52);st(e,{x:540+(k-1)*260,y:mix(960,520,bx),s:p*(1+.14*pulse(t,at[k],.35))*mix(1,.8,bx),o:(p>0?1:0)*(1-bx),b:bx*10})});
  const fc=spr(t,cIn,1.8,.62);st(fCard,{x:FC.x,y:mix(1750,FC.y,fc),rx:mix(-28,0,Math.min(1,fc)),s:mix(.82,1,Math.min(1.04,fc))*(1-x*.3),o:seg(t,cIn,.15)*(1-x),b:x*10});
  tk.style.transform=`scale(${seg(t,cIn+.45,.35,bk)}) rotate(${(1-seg(t,cIn+.45,.5,out))*-90}deg)`;
  const press=WE(NW-1)+.9,done=t>=press;const h=done?'Following '+I('check',44,3):'Follow';if(fb._h!==h){fb.innerHTML=h;fb._h=h}
  fb.style.background=done?'#ececea':'#2f86f6';fb.style.color=done?'#111':'#fff';fb.style.transform=`scale(${1-.08*pulse(t,press-.1,.28)})`;
  const btnY=FC.y+356-60-60;
  const cmv=seg(t,press-.9,.7,io);st(cursor,{x:mix(980,600,cmv),y:mix(1700,btnY+20,cmv),s:1-.15*pulse(t,press-.1,.25),o:seg(t,press-.9,.2)*(1-seg(t,press+.6,.3))*(1-x)});
  // mascot: drops onto the top-right corner, squashes, looks at the button, then at you
  const m0=cIn+.55;if(t>m0){const p=spr(t,m0,1.5,.45),land=m0+.35;let y=mix(-300,FC.y-356-62,Math.min(1,p)),sq=.22*pulse(t,land,.3)+.12*pulse(t,press+.05,.3);
    const mx=FC.x+315,s=1.02*(1-x);y+=Math.sin(t*2.6)*5;const ly=t<press+.4;const dx=ly?-.6:0,dy=ly?-.7:-.1,bl=((t+.4)%2.6)<.12?.12:1;
    MS.g.visible=s>.01;MS.g.position.set(mx-540,960-y,40);MS.g.rotation.set(.12,-.35+.1*Math.sin(t*1.3),.05*Math.sin(t*2));MS.g.scale.set(s*(1+sq*.5),s*(1-sq),s);
    MS.eyes.forEach(({e,p:pp})=>{pp.position.set(dx*8,dy*8,15);e.scale.set(1,bl,1)});MS.bulb.scale.setScalar(1+.35*pulse(t,press,.4))}}

/* =====================================================================================
   HUD · the database's own monitor: status, story clock, step tracker, one live metric
   ===================================================================================== */
const hud=mk(`<div class="hud"><div class="r1"><span class="led"></span><span>bookings-db</span><span class="stt" style="margin-left:8px"></span><span class="sp"></span><span class="clk"></span></div>
  <div class="bar"><i></i></div><div class="trk">${['PARTITION','REPLICATE','SHARD','CLUSTER'].map((n,k)=>`<div><b>0${k+1}</b>${n}</div>`).join('')}</div></div>`,LY.hud);
const hLed=hud.querySelector('.led'),hSt=hud.querySelector('.stt'),hClk=hud.querySelector('.clk'),hBar=hud.querySelector('.bar i'),hTrk=[...hud.querySelectorAll('.trk div')];
const met=mk(`<div class="met" style="width:440px"><div class="k"></div><div class="v"></div></div>`,LY.hud);const mK=met.querySelector('.k'),mV=met.querySelector('.v');
const PRT=['HUGE TABLE','TOO MANY READS','TOO MANY WRITES','TOO MANY MACHINES'];
const badges=PRT.map((p,k)=>mk(`<div class="prob" style="width:470px"><div class="n">${k+1}</div><div class="t"><i>PROBLEM ${k+1}</i><span>${p.toLowerCase()}</span></div></div>`,LY.hud));
const slabs=PRT.map((p,k)=>mk(`<div class="slab"><i>PROBLEM ${k+1}</i><b>${p}</b></div>`,LY.top));
// status keyframes: [time, text, colour, health]
const STAT=[[C0,'HEALTHY',GRN,1],[W(66)-.1,'SLOW QUERY',AMB,.4],[W(85),'HEALTHY',GRN,1],[W(116),'OVERLOADED',RED,.08],[W(148),'HEALTHY',GRN,.95],[W(153),'PRIMARY DOWN',RED,.3],[W(157),'FAILOVER ✓',GRN,.9],
  [W(180),'WRITES QUEUED',RED,.12],[W(194),'DISK FULL',RED,.04],[W(243),'HEALTHY',GRN,1],[W(276),'SLOW QUERY',AMB,.5],[W(287),'HEALTHY',GRN,.9],[W(314),'NODE DOWN',RED,.4],[W(350),'AUTO FAILOVER ✓',GRN,1],[R0+.4,'STRUGGLING',RED,.2],[W(368),'HEALTHY',GRN,1]];
const at=(L,t)=>{let r=L[0];for(const x of L)if(t>=x[0])r=x;return r};
// metric keyframes: [time, label, value(t), colour]
const MET=[[C0+1.2,'BOOKINGS TODAY',t=>fIN(124000+(S._landed||0)*137),'#fff'],
  [W(49),'ROWS',t=>fN(48e6*seg(t,W(49),2.2,out)),'#fff'],[W(66)-.1,'QUERY TIME',t=>(4.8*seg(t,W(66),1.6,lin)).toFixed(1)+' s',RED],[W(85),'QUERY TIME',t=>(mix(4.8,.09,seg(t,W(85),.9,out))).toFixed(2)+' s',GRN],
  [W(109)-.1,'PEOPLE REFRESHING',t=>fIN(420000*seg(t,W(109),1.6,out)),'#fff'],[W(119)-.1,'PRIMARY CPU',t=>'100%',RED],[W(148),'PRIMARY CPU',t=>Math.round(mix(100,34,seg(t,W(148),.8)))+'%',GRN],
  [W(164),'WRITES GO TO',t=>'1 machine',AMB],
  [W(179)-.1,'WRITES / SEC',t=>fN(18400*seg(t,W(179),2,out)),RED],[W(190),'DISK',t=>Math.round(104*seg(t,W(190)-.05,1.3,io))+'%',RED],
  [W(211),'SHARDS',t=>String(Math.min(4,[W(218),W(223),W(226),W(228)].filter(x=>t>x+.5).length)),'#fff'],[W(243)-.1,'WRITES',t=>'4× parallel',GRN],
  [W(275)-.1,'ONE QUERY HITS',t=>'4 shards',AMB],
  [P4+.8,'MACHINES',t=>String(Math.round(4+8*seg(t,P4+.9,1.5))),'#fff'],[W(329),'YOUR APP SEES',t=>'1 database',GRN],[W(350)-.1,'DOWNTIME',t=>'0 s',GRN],[R0,'',t=>'','#fff']];
const CLK=[[0,9*3600+41*60+7],[W(104),9*3600+59*60],[W(174),10*3600],[P4,10*3600+42]];
const hms=s=>[Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s)%60].map(v=>String(v).padStart(2,'0')).join(':');
function sHUD(t){const ho=seg(t,C0-.1,.5)*(1-seg(t,E0-.2,.4));
  if(ho<=0){st(hud,{o:0});st(met,{o:0});badges.forEach(b=>st(b,{o:0}));slabs.forEach(b=>st(b,{o:0}));return}
  st(hud,{x:540,y:200,o:ho});
  const s=at(STAT,t);setT(hSt,s[1]);hSt.style.color=s[2];hLed.style.background=s[2];hLed.style.boxShadow=`0 0 14px ${s[2]}`;
  hBar.style.transform=`scaleX(${s[3]})`;hBar.style.background=s[2];
  const c=at(CLK,t);setT(hClk,hms(c[1]+(t-c[0])));const cf=[W(104),W(174)].some(x=>t>x-.1&&t<x+1.2);hClk.style.background=cf?'rgba(255,71,87,.25)':'';hClk.style.color=cf?'#ff9aa3':'';
  hTrk.forEach((e,k)=>{const end=k<3?CH[k+1]:R0,on=t>=TP[k]&&t<end,dn=t>=end;const cls=on?'on':dn?'dn':'';if(e._c!==cls){e.className=cls;e._c=cls}
    e.style.transform=`scale(${1+.08*pulse(t,TP[k],.4)})`});
  // live metric
  const m=at(MET,t);if(m[1]&&t>=MET[0][0]){setT(mK,m[1]);setT(mV,m[2](t));mV.style.color=m[3];st(met,{x:790,y:345,o:ho*seg(t,m[0],.25),s:1+.06*pulse(t,m[0],.3)})}else st(met,{o:0});
  // problem slab → badge
  CH.forEach((P,k)=>{const end=k<3?CH[k+1]:R0,sp=spr(t,P,2.2,.6),fly=seg(t,P+1.05,.45,io);
    if(t>=P&&fly<1)st(slabs[k],{x:mix(540,250,fly),y:mix(820,345,fly),s:mix(.75,1,Math.min(1.05,sp))*mix(1,.3,fly),o:cl(sp*2)*(1-seg(t,P+1.3,.2))});else st(slabs[k],{o:0});
    if(t>=P+1.3&&t<end)st(badges[k],{x:300,y:345,o:seg(t,P+1.3,.2)*(1-seg(t,end-.2,.2))});else st(badges[k],{o:0})})}

/* ---------- captions: short phrases, word by word, key terms in orange ---------- */
const KEY=new Set(['sharding','replication','partitioning','clustering','partition','replicate','shard','cluster','primary','replica','replicas','tatkal','irctc','slice','copy','split','run']);
const CHUNKS=[];{let cur=[];for(let i=0;i<NW;i++){const prev=WD[i-1];if(cur.length&&(cur.length>=6||/[.?!]$/.test(prev[0])||(/,$/.test(prev[0])&&cur.length>=3)||W(i)-WE(i-1)>.5)){CHUNKS.push(cur);cur=[]}cur.push(i)}CHUNKS.push(cur)}
const capE=mk('',LY.cap);capE.className='a cap';capE.style.left='40px';let capI=-1,capS=[];
function sCap(t){if(t<C0-.15){capE.style.visibility='hidden';return}let k=-1;for(let j=0;j<CHUNKS.length;j++){if(t>=W(CHUNKS[j][0])-.08)k=j}
  if(k<0){capE.style.visibility='hidden';return}const ch=CHUNKS[k],endT=k+1<CHUNKS.length?W(CHUNKS[k+1][0])-.08:WE(NW-1)+.6;
  if(t>endT||t>T('follow for',.4)){capE.style.visibility='hidden';return}
  if(capI!==k){capI=k;capE.innerHTML=ch.map(i=>`<span class="${KEY.has(NORM(WD[i][0]))?'k':''}">${WD[i][0]}</span>`).join('');capS=[...capE.children];capE.style.transform='none';
    capE.style.top=(1525-capE.offsetHeight/2)+'px'}
  capE.style.visibility='visible';capE.style.opacity=1-seg(t,endT-.12,.12);
  capS.forEach((s,n)=>{const p=seg(t,W(ch[n])-.06,.16);s.style.opacity=mix(.22,1,p);s.style.transform=`translateY(${(1-p)*14}px)`})}

/* ---------- camera, impacts, slab focus, grain ---------- */
const IMP=[[W(1)-.08,.35],[W(2)-.08,.35],[W(3)-.08,.35],[W(4)-.12,.3],[W(6)-.08,.5],[W(19)-.05,1.2],[W(22)-.06,.8],[W(45),.8],[P1,.5],[P2,.5],[W(119),.6],[P3,.5],[W(186),.6],[W(210),.9],[W(288),1],[P4,.5],[W(314),.7],[W(360),.6]];
const camE=$('#cam'),flash=$('#flash'),tint=$('#tint');
function sCam(t){const cuts=[0,W(1)-.08,W(2)-.08,W(3)-.08,W(4)-.12,W(19)-.05,C0,P1,P2,P3,P4,R0,E0];let cs=0;for(const c of cuts)if(t>=c)cs=c;
  let z=1+.015*seg(t,cs,9,lin)+.03*(1-seg(t,cs,.9,out))*(cs>0?1:0),sx=0,sy=0,fl=0;
  for(const [ti,a] of IMP){if(t<ti)continue;const d=t-ti;if(d>.8)continue;const e=Math.exp(-d*7)*a;sx+=Math.sin(d*83)*14*e;sy+=Math.cos(d*71)*10*e;fl=Math.max(fl,.35*a*Math.exp(-d*9))}
  let dim=0;CH.forEach(P=>{dim=Math.max(dim,seg(t,P-.05,.25)*(1-seg(t,P+1.05,.35)))});
  camE.style.transform=`translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) scale(${z.toFixed(4)})`;camE.style.opacity=1-.7*dim;camE.style.filter=dim>.02?`blur(${(dim*7).toFixed(1)}px)`:'none';
  flash.style.opacity=fl;
  // mood tint behind the stage: red when failing, lime when healed
  const s=at(STAT,t),bad=s[2]===RED?1:0;tint.style.background=`radial-gradient(closest-side,${s[2]}22,transparent)`;tint.style.opacity=t>C0?(bad?.9:.45):0}
function sGrain(t){}

/* ---------- seek ---------- */
const RUN=[[H,sHook],[S,sSetup],[P_1,sP1],[CRW,sCrowd],[P_2,sP2],[P_3,sP3],[P_4,sP4],[RC,sRecap],[EN,sEnd]];
window.DUR=DUR;
window.seek=t=>{ALL.forEach(g=>g.visible=false);BS.reset();FS.reset();
  for(const [s,fn] of RUN){const on=t>=s.a&&t<s.b;const v=on?'':'none';if(s.bk.style.display!==v){s.bk.style.display=v;s.fr.style.display=v;s.tp.style.display=v}if(on)fn(t)}
  sHUD(t);sCap(t);sCam(t);sGrain(t);R.render(SC,CAM)};
await document.fonts.ready;MS.draw();fitHook();await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
window.seek(0);window.ready=true;
const q=new URLSearchParams(location.search);if(q.has('t'))window.seek(+q.get('t'));
