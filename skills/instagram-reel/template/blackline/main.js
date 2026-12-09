// One blackline reel = this file. It runs as a draft with any voice: the first four words slam in full screen with an object
// each, the next words land as a big headline, a 3D hero acts out the middle with captions, and a white follow card closes it.
// Replace each part with beats anchored to word times: W(i) = start of word i, WE(i) = its end, T('a phrase') = start of a phrase.
// The full reel this look comes from is references/example-blackline/main.js: copy scenes from there (HUD, problem slabs, maps,
// replicas taking over, a cluster grid, a recap).
import {DUR,W,WE,T,NW,WD,SCN,mk,ap,tag,I,D,discStack,split4,plinth,dbTop,BS,FS,stream,leader,corners,slams,headlines,captions,camera,
  followCard,start,mix,seg,spr,pulse,io,out,cl,rnd,st,cm,WH,ACC,GRN,RED,REG} from './bl.js';

/* ---------- beats (draft: by word position; replace with your own) ---------- */
const N=NW,w=f=>Math.min(N-1,Math.max(0,Math.round(f)));
const HOOK=[0,1,2,3].map(k=>w(k));                          // the four words that slam in (use your four terms)
const SLAM=['SHARDING','REPLICATION','PARTITIONING','CLUSTERING']; // what each slam says (the term itself, in capitals)
const HS=HOOK.map((i,k)=>k?W(i)-.08:0);
let hb0=w(4),hb1=hb0;while(hb1<N-1&&hb1-hb0<6&&W(hb1+1)<W(hb0)+3.2)hb1++;  // one headline block (7 words at most) after the slams
const HEND=W(hb0)-.12;                                       // slams end when the headline starts
const M0=WE(hb1)+.4;                                          // the middle scene starts
const FOLLOW=w(N-3),END0=W(FOLLOW)-.6;                        // the end card starts a little before the last words

/* ---------- A. hook: full-screen word slams, each acted out by an object ---------- */
const hook=slams({words:SLAM,at:HS,end:HEND,form(k,t,{a,S,o,X,Y}){
  if(k===0){const f=seg(t,a-.12,.6,io);for(let j=0;j<4;j++)D(1+j,{x:X+(j-1.5)*236*f*S,y:Y,s:1.22*S,cap:cm('#ffffff',REG[j],f),led:cm(GRN,REG[j],f),gc:REG[j],glow:.55*f,o,pl:f})}
  if(k===1){const c=seg(t,a+.1,.5,io),sl=seg(t,a+.42,.3);D(5,{x:X,y:Y-20,s:1.5*S,led:ACC,glow:.6,o,pl:1,z:-30});
    [-1,1].forEach((d,j)=>{D(6+j,{x:X+d*310*c*S,y:Y+40,s:1.12*S,o:o*mix(.3,1,sl),pl:sl});if(c>0&&c<1)BS.path(`M${X} ${Y-90}L${X+d*310*c*S} ${Y-60}`,{c:'#fff',w:2.5,dash:'6 10',o:.6*o})})}
  if(k===2)discStack(X,Y+230,1.42*S,270,30*seg(t,a+.12,.45,io),o,seg(t,a+.5,.35,io));
  if(k===3){for(let j=0;j<6;j++){const c=j%3,r=Math.floor(j/3),f=seg(t,a+j*.035,.42,io),fx=X+(rnd(j+3)-.5)*1100,fy=Y-100+(rnd(j+11)-.5)*900;
      D(13+j,{x:mix(fx,X+(c-1)*250*S,f),y:mix(fy,Y-80+r*210*S,f),s:.95*S,o:o*cl(f*3),z:r?0:-60,glow:.35,pl:f})}
    const fr=seg(t,a+.3,.3);if(fr>0){BS.path(`M${X-390*S} ${Y-270}h${780*S}v${490*S}h${-780*S}z`,{c:ACC,w:3,dash:'10 10',o:.8*fr*o});corners(BS,X,Y-25,880*S,580*S,fr*o,{c:ACC})}}}});
const H=SCN(0,HEND+.5);

/* ---------- B. headline block: big words land as spoken; one database slams in under it and breaks into four ---------- */
const B=SCN(HEND-.1,M0+.3);
const heads=headlines([{from:hb0,to:hb1,br:Math.ceil((hb1-hb0+1)/2),cl:{[hb1]:'o'},pulse:hb1,b:M0}],{layer:B});
const burst=mk(`<div style="width:900px;height:900px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,150,80,.55),rgba(255,122,47,.18) 45%,transparent)"></div>`,B.bk);
const bTags=['01 SLICE','02 COPY','03 SPLIT','04 GROUP'].map(c=>mk(tag(c,'sm'),B.tp));
function sB(t){const tb=HEND+.1,sl=spr(t,tb,2.6,.45),s=1.5+.9*(1-Math.min(1.2,sl)),x=540,y=1150,ex=seg(t,M0-.3,.4,io);
  const br=seg(t,W(hb1)-.06,.28,io);
  if(br>.002){split4(x,y,s*(1-ex*.3),br);plinth(x,y,s,1-ex,ACC,.5)}else D(0,{x,y,s,led:ACC,glow:.6+.4*pulse(t,tb,.5),pl:1,o:1-ex});
  st(burst,{x,y:y-100,s:.6+.6*br+.5*pulse(t,tb,.5),o:Math.max(br,pulse(t,tb,.45))*.9*(1-ex)});
  const P=[[250,900],[830,900],[250,1400],[830,1400]];
  bTags.forEach((e,k)=>{const a=W(hb1)+k*.08;if(t<a){st(e,{o:0});return}ap(e,t,a,M0,{x:P[k][0],y:P[k][1],s:1.1});
    leader(BS,[x+(k%2?75:-75),y-140+(k>1?140:0)],[P[k][0]+(k%2?-100:100),P[k][1]],seg(t,a,.35,io)*(1-ex))})}

/* ---------- C. middle (draft): the hero database takes traffic; a tag and a leader line on each sentence ---------- */
const C=SCN(M0-.2,END0+.2);
const SENT=[];for(let i=hb1+1,s=hb1+1;i<FOLLOW;i++)if(/[.?!]$/.test(WD[i][0])||i===FOLLOW-1){SENT.push([s,i]);s=i+1}
const cTags=SENT.map(([a,b])=>mk(tag(WD.slice(a,Math.min(b+1,a+3)).map(x=>x[0].replace(/[.,?!]$/,'')).join(' ').toLowerCase(),''),C.fr));
function sC(t){const p=spr(t,M0,2,.6),ex=seg(t,END0-.4,.4,io),x=540,y=1150,s=1.6*Math.min(1.05,p)*(1-ex*.4);
  const k=SENT.findLastIndex(([a])=>t>=W(a)-.1),hot=k>=0&&k%3===1;
  D(0,{x,y,s,led:hot?RED:GRN,glow:.5+.4*pulse(t,k>=0?W(SENT[k][0]):M0,.5),pl:1,o:1-ex});
  const top=dbTop(y,s);
  [[110,560],[970,560],[90,1500],[990,1500]].forEach((A,j)=>stream(BS,A,[x,top+60],t,M0+.3+j*.2,END0-.5,{bend:j%2?.15:-.15,c:hot&&j<2?RED:'#fff',per:.8,n:2,ph:j*.13,o:1-ex}));
  SENT.forEach(([a,b],n)=>{const e=cTags[n],t0=W(a)-.05,t1=n+1<SENT.length?W(SENT[n+1][0])-.1:END0;const side=n%2?1:-1;
    const P=ap(e,t,t0,t1,{x:540+side*230,y:top-150});if(P>0)leader(FS,[x+side*60,top+40],[540+side*230,top-120],seg(t,t0,.35,io))})}

/* ---------- D. end: SAVE / SHARE / FOLLOW, then the white follow card with the verified tick and the mascot ---------- */
const end=followCard({name:'Your Name',handle:'@yourhandle',photo:null,badge:null,mascot:{label:'BB'},
  save:W(FOLLOW),share:W(w(FOLLOW+1)),follow:W(w(FOLLOW+2)),press:WE(N-1)+.9});

/* ---------- every frame: captions from the middle on, camera with impacts ---------- */
const cap=captions({from:M0,until:END0+.4,key:['sharding','replication','partitioning','clustering']});
const CUTS=[0,...HS.slice(1),HEND,M0,END0];
const IMP=[...HS.slice(1).map(x=>[x,.35]),[HEND+.1,1.1],[W(hb1)-.06,.8]];
start([[H,hook],[B,t=>{heads(t);sB(t)}],[C,sC],[null,end]],t=>{cap(t);camera(t,{cuts:CUTS,impacts:IMP})});
