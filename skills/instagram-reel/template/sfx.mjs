// node sfx.mjs  ->  audio/sfx.wav   Synthesised sound effects, placed from src/sfx.json. No samples, no Python.
// Each cue: [time, kind, gain, {options}]   time: seconds, or "w:12" (start of word 12), "we:12" (its end), with "+0.1" / "-0.2" offsets
// kinds: whoosh {d,lo,hi,peak}  pop {f,d}  tick {f}  thud {f,d}  ding {f,d}  rise {d}  snip {}
//        pops / ticks {n,gap,f,step,spread}: a run of n, each f+i*step, panned across `spread`
// option pan: -1 left .. 1 right
import fs from 'fs';
const SR=48000,V=JSON.parse(fs.readFileSync('src/data.js','utf8').match(/VOICE=(\{.*\});\nexport const DUR/s)[1]),DUR=+fs.readFileSync('src/data.js','utf8').match(/DUR=(\d+)/)[1];
const cues=JSON.parse(fs.readFileSync('src/sfx.json','utf8'));
const L=new Float64Array(SR*DUR),R=new Float64Array(SR*DUR);
let seed=4;const rand=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=()=>Math.sqrt(-2*Math.log(rand()+1e-12))*Math.cos(2*Math.PI*rand());
const T=d=>Array.from({length:Math.floor(d*SR)},(_,i)=>i/SR);
function bp(x,lo,hi){ // 2nd-order band-pass (RBJ), run twice for a steeper skirt
  const f0=Math.sqrt(lo*hi),bw=Math.log2(hi/lo),w=2*Math.PI*f0/SR,al=Math.sin(w)*Math.sinh(Math.LN2/2*bw*w/Math.sin(w));
  const b0=al,b2=-al,a0=1+al,a1=-2*Math.cos(w),a2=1-al;let y=x;
  for(let pass=0;pass<2;pass++){const o=new Float64Array(y.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<y.length;i++){const v=(b0*y[i]+b2*x2-a1*y1-a2*y2)/a0;x2=x1;x1=y[i];y2=y1;y1=v;o[i]=v}y=o}return y}
const norm=x=>{let m=0;for(const v of x)m=Math.max(m,Math.abs(v));return x.map(v=>v/(m||1))};
const S={
  whoosh({d=.5,lo=300,hi=3500,peak=.55}){const n=Math.floor(d*SR),x=Float64Array.from({length:n},gauss),y=new Float64Array(n),k=24;
    for(let j=0;j<k;j++){const c=lo*(hi/lo)**(j/(k-1)),b=bp(x,c*.75,Math.min(c*1.35,20000));for(let i=0;i<n;i++){const p=i/n;y[i]+=b[i]*Math.exp(-(((p-j/(k-1))/.09)**2))}}
    for(let i=0;i<n;i++){const p=i/n;y[i]*=p<peak?(p/peak)**2:((1-p)/(1-peak))**1.6}return norm(y)},
  pop({f=520,d=.11}){return T(d).map(t=>Math.sin(2*Math.PI*(f*t+f*.5*.02*(1-Math.exp(-t/.02))))*Math.exp(-t/.025)*Math.min(1,t/.002))},
  tick({f=2600}){return T(.035).map(t=>(Math.sin(2*Math.PI*f*t)*.6+gauss()*.25)*Math.exp(-t/.005))},
  thud({f=62,d=.55}){return T(d).map(t=>Math.sin(2*Math.PI*(f*t+70*.035*(1-Math.exp(-t/.035))))*Math.exp(-t/.14))},
  ding({f=1046,d=1.1}){return T(d).map(t=>[[1,1],[2.01,.35],[3.02,.15]].reduce((a,[m,g])=>a+g*Math.sin(2*Math.PI*f*m*t)*Math.exp(-t/(.32/m)),0)*Math.min(1,t/.002)/1.5)},
  rise({d=.8}){let ph=0;const w=S.whoosh({d,lo:300,hi:5000,peak:.95});return T(d).map((t,i)=>{ph+=2*Math.PI*180*5.5**(t/d)/SR;return Math.sin(ph)*(t/d)**1.5*.5+w[i]*.5})},
  snip(){const x=new Float64Array(Math.floor(.2*SR));for(const[o,g]of[[0,.7],[.075,1]]){const n=Math.floor(.06*SR),c=bp(Float64Array.from({length:n},gauss),3500,11000);for(let i=0;i<n;i++)x[Math.floor(o*SR)+i]+=c[i]*Math.exp(-i/SR/.01)*g}return norm(x)}};
function when(v){if(typeof v=='number')return v;const m=String(v).match(/^(w|we):(\d+)\s*([+-]\s*[\d.]+)?$/);if(!m)throw new Error('bad time '+v);const w=V.words[+m[2]];if(!w)throw new Error('no word '+m[2]);return w[m[1]=='w'?1:2]+(m[3]?+m[3].replace(/\s/g,''):0)}
function add(t,x,g=1,pan=0){const i0=Math.floor(t*SR);for(let i=0;i<x.length&&i0+i<L.length;i++){if(i0+i<0)continue;L[i0+i]+=x[i]*g*(1-Math.max(0,pan));R[i0+i]+=x[i]*g*(1+Math.min(0,pan))}}
for(const[tv,kind,g=.2,o={}]of cues){const t=when(tv);
  if(kind=='pops'||kind=='ticks'){const n=o.n||5,gap=o.gap||.08,base=kind=='pops'?'pop':'tick',f=o.f||(base=='pop'?420:2400),st=o.step||0,sp=o.spread||0;
    for(let i=0;i<n;i++)add(t+i*gap,S[base]({...o,f:f+i*st}),g,n>1?(i/(n-1)-.5)*2*sp:0)}
  else{if(!S[kind])throw new Error('unknown sound '+kind);add(t,S[kind](o),g,o.pan||0)}}
const buf=Buffer.alloc(44+L.length*4);const h=(o,s)=>buf.write(s,o);
h(0,'RIFF');buf.writeUInt32LE(36+L.length*4,4);h(8,'WAVE');h(12,'fmt ');buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);buf.writeUInt32LE(SR,24);buf.writeUInt32LE(SR*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);h(36,'data');buf.writeUInt32LE(L.length*4,40);
for(let i=0;i<L.length;i++){buf.writeInt16LE(Math.round(Math.tanh(L[i]*1.1)*32000),44+i*4);buf.writeInt16LE(Math.round(Math.tanh(R[i]*1.1)*32000),46+i*4)}
fs.mkdirSync('audio',{recursive:true});fs.writeFileSync('audio/sfx.wav',buf);console.log(`audio/sfx.wav: ${cues.length} cues, ${DUR}s`);
