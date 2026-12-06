// The reusable parts of the reel style. main.js composes these; it should rarely need to change this file.
import {VOICE,ICON} from './data.js';
import {cl,mix,out,io,inn,lin,seg,spr,pulse,into,el,st,rnd} from './lib.js';
export const $=s=>document.querySelector(s);
// the look, set on <html data-theme> in index.html: 'light' (white, royal blue) or 'dark' (night studio, Claude orange + violet)
export const THEME=document.documentElement.dataset.theme||'light', DARK=THEME==='dark';
export const ACC=DARK?'#ff7a45':'#2563eb';
const NW=VOICE.words.length;
export const W=i=>VOICE.words[Math.min(i,NW-1)][1];   // start time of word i
export const WE=i=>VOICE.words[Math.min(i,NW-1)][2];  // end time of word i

/* ---------- markup helpers ---------- */
export const ic=(n,c='',s='')=>`<div class="ic ${c}" style="${s}">${ICON[n]||''}</div>`;      // gradient icon badge; c: '' blue (violet in dark) | k black | o orange
export const im=(n,s='',c='')=>`<img class="${c}" decoding="sync" src="/src/img/${n.includes('.')?n:n+'.jpg'}" style="display:block;width:100%;height:100%;object-fit:cover;${s}">`;
export const chip=(txt,c='',s='')=>`<span class="chip ${c}" style="${s}">${txt}</span>`;   // c: '' pale accent | s solid accent | g grey | k black | r red
export const head=(icon,label,right='')=>`<div class="hd">${ic(icon)}<span class="mono" style="font-weight:700">${label}</span><span class="sp"></span>${right}</div>`;

/* ---------- scenes: a layer that is only laid out while it is on screen ---------- */
export const scene=(parent=$('#stage'))=>{const d=document.createElement('div');d.className='scene';parent.appendChild(d);into(d);return d};
export const vis=(s,t,a,b)=>{const v=t>=a&&t<b;s.style.visibility=v?'visible':'hidden';s.style.display=v?'block':'none';return v};

/* ---------- THE card move: rise in on a spring with a 3D tilt, leave by blurring away ----------
   at: entrance start, end: when it must be gone (usually the next headline's start), from: bottom | right | left | pop */
export function card(e,t,{at,end=1e9,x=540,y=1100,from='bottom',tilt=34,sway=3,extra={}}){
  const i=spr(t,at,1.8,.62),xo=seg(t,end-.38,.35,inn);
  const p={x,y:y-xo*60,s:mix(.8,1,i)-xo*.25,o:seg(t,at,.15)*(1-xo),b:xo*8,rx:0,ry:Math.sin(t*1.2)*sway*(1-xo),r:0};
  if(from=='bottom'){p.y=mix(y+420,y,i)-xo*60;p.rx=mix(tilt,0,i)}
  else if(from=='right'||from=='left'){const d=from=='right'?1:-1;p.x=mix(x+d*960,x,i);p.ry+=mix(d*28,0,i);p.s=1-xo*.25}
  else if(from=='pop'){p.s=mix(.4,1,i)*(1-xo*.5);p.r=mix(-6,0,i)}
  const c=e.firstElementChild;if(c&&c.classList&&c.classList.contains('card')){const sh=seg(t,at+.18,.75,io);c.style.setProperty('--sh',sh.toFixed(3));c.style.setProperty('--sho',sh>0&&sh<1?1:0)}
  st(e,{...p,...extra});return i}

/* small things (chips, badges, ticks, stickers): spring pop, fade out at end */
export function pop(e,t,{at,end=1e9,x=540,y=960,r=0,f=2.3,z=.55,s=1}){const p=spr(t,at,f,z);st(e,{x,y,s:p*s,r,o:p>0?1-seg(t,end-.2,.2):0});return p}

/* slow push-in on any photo inside a card (call every frame) */
export const kenBurns=(img,t,at,d=3,amt=.07)=>{img.style.transform=`scale(${1.02+amt*seg(t,at,d,lin)})`};

/* text that types on word by word, each word flashing blue as it lands */
export function typeWords(node,text){node.innerHTML=text.split(' ').map(x=>`<span>${x} </span>`).join('');return[...node.children]}
export function typeOn(spans,t,at,rate=.0185){spans.forEach((s,n)=>{const p=seg(t,at+n*rate,.18);s.style.opacity=mix(.08,1,p);s.style.color=p>0&&p<.9?ACC:''})}

/* ---------- kinetic headline = the captions ----------
   rows: [firstWord, lastWord, 'line one|line *two*', y, opts]
   tokens: *accent*  [boxed]  ~red strike~   opts: {inv:1} white text (over the climax world), {big0:1} huge first line, {hot:1} accents in red
   ("Nope.", "wrong"), {end:t} hold until t. Accent words land with a small spring pop; in the dark look they also glow and shimmer. */
export function headlines(rows,{endAt}){
  const box=[];
  const HL=rows.map(([a,b,txt,y,o={}],k)=>{const d=document.createElement('div');d.className='h'+(o.inv?' inv':'')+(o.hot?' hot':'');const lines=txt.split('|');let i=a;const ws=[];
    for(const ln of lines){const l=document.createElement('span');l.className='l';if(o.big0&&ln===lines[0])l.style.cssText='font-size:190px;line-height:1';d.appendChild(l);
      for(const tok of ln.split(' ')){const s=document.createElement('span');s.className='w';let x=tok;
        if(x[0]=='*'){s.classList.add('b');x=x.slice(1,-1)}
        else if(x[0]=='~'){s.classList.add('r');x=x.slice(1,-1);s.innerHTML='<i class="strike"></i>'}
        else if(x[0]=='['){s.classList.add('b');x=x.slice(1,-1);box.push({k,s})}
        s.insertBefore(document.createTextNode(x),s.firstChild);l.appendChild(s);ws.push({s,t:W(i),i});i++}}
    if(i!==b+1)console.error(`headline ${k} has ${i-a} words but covers words ${a}-${b}: "${txt}"`);
    $('#heads').appendChild(d);d.style.top=y+'px';d.style.transform='translateY(-50%)';
    return{d,ws,a:W(a)-.09,o}});
  HL.forEach((h,k)=>{h.e=h.o.end??(k<HL.length-1?HL[k+1].a:endAt)});
  HL[0].a=-1; // the first frame already shows the first words: no blank opening frame
  // one selection box round each line that holds [boxed] words
  const boxes=[...new Set(box.map(b=>b.s.parentNode))].map(line=>{const k=HL.findIndex(h=>h.d.contains(line));line.style.cssText+=';position:relative;display:table;margin:8px auto';const i=document.createElement('i');i.className='bx';line.appendChild(i);return{i,at:HL[k].ws.find(w=>line.contains(w.s)).t}});
  const update=t=>{HL.forEach((h,k)=>{const on=t>=h.a&&t<h.e+.2;h.d.style.visibility=on?'visible':'hidden';if(!on)return;
      const x=seg(t,h.e-.1,.16,inn);h.d.style.opacity=1-x;h.d.style.filter=x>0?`blur(${x*14}px)`:'none';h.d.style.transform=`translateY(calc(-50% - ${x*46}px)) scale(${1-.04*x})`;
      h.ws.forEach(({s,t:w},j)=>{let a=w-.08;if(k==0&&j<3)a=-.5+j*.1;const p=seg(t,a,.3),acc=s.classList.contains('b')&&!h.o.inv;s.style.opacity=p;
        const gl=acc&&DARK?` drop-shadow(0 0 ${22+40*pulse(t,a+.05,.5)}px ${h.o.hot?'rgba(255,45,74,.75)':'rgba(255,112,70,.55)'})`:'';s.style.filter=(p<.99?`blur(${(1-p)*10}px)`:'')+gl||'none';
        if(!s._own)s.style.transform=`translateY(${(1-p)*34}px)`+(acc?` scale(${1+.24*(1-spr(t,a,2.3,.5))})`:'');if(acc&&DARK)s.style.backgroundPosition=`${50+50*Math.sin(t*1.6+j*.7)}% 0`;const sk=s.querySelector('.strike');if(sk&&!s._own)sk.style.transform=`scaleX(${seg(t,w+.35,.14)})`})});
    boxes.forEach(b=>{b.i.style.transform=`scaleX(${seg(t,b.at+.3,.45)})`;b.i.style.opacity=t>b.at+.3?1:0})};
  return{HL,update}}

/* draft rows from the transcript: breaks at punctuation, pauses over .35s, or 6 words; two balanced lines.
   Only a starting point: hand-written rows with *emphasis* are what make the reel. */
export function autoRows(from=0,to=NW-1,y=440){const rows=[];let a=from;
  for(let i=from;i<=to;i++){const w=VOICE.words[i][0],n=i-a+1,gap=i<to?VOICE.words[i+1][1]-VOICE.words[i][2]:9;
    if(i==to||n>=6||(n>=2&&(/[.,?!:;]$/.test(w)||gap>.35))){const ws=VOICE.words.slice(a,i+1).map(x=>x[0]);let best=1,bd=1e9;
      for(let c=1;c<ws.length;c++){const d=Math.abs(ws.slice(0,c).join(' ').length-ws.slice(c).join(' ').length);if(d<bd){bd=d;best=c}}
      rows.push([a,i,ws.length>2?ws.slice(0,best).join(' ')+'|'+ws.slice(best).join(' '):ws.join(' '),y]);a=i+1}}
  return rows}

/* ---------- climax: circle wipe to the climax world (with ripple rings): royal blue in the light look, Claude orange with turning
   light rays in the dark look. Start it from the object that "opens" (x,y), e.g. an unlocked tile. ---------- */
export function blueWipe(t,{at,end,x=540,y=1000}){const b=$('#blue');const wp=seg(t,at,.5,io);b.style.visibility=t>=at&&t<end?'visible':'hidden';b.style.clipPath=`circle(${wp*1800}px at ${x}px ${y}px)`;$('#blue .dots').style.transform=`translateY(${-(t*14)%40}px)`;
  const r=$('#blue .rays');if(r)r.style.transform=`rotate(${t*9}deg) scale(${1+.08*Math.sin(t*1.3)})`}
export const revealWipe=blueWipe;
export function rings(n,color=DARK?'rgba(255,226,205,.85)':'rgba(255,255,255,.8)',size=560){return Array.from({length:n},()=>el('','',`width:${size}px;height:${size}px;border-radius:50%;border:4px solid ${color}`))}
export function ripple(rs,t,{at,x=540,y=1000,from=.5,to=2.1,gap=.17}){rs.forEach((e,i)=>{const p=seg(t,at+i*gap,1);st(e,{x,y,s:mix(from,to,p),o:p>0?(1-p)*.7:0})})}

/* confetti burst of small shapes (use on a landing beat) */
export function bits(n=16,colors=DARK?['#ffc24b','#ff7a45','#8b6cff','#ffffff']:['#f7931a','#2563eb','#f2202c','#111']){return Array.from({length:n},(_,i)=>el('','',`width:${14+rnd(i)*14}px;height:${14+rnd(i)*14}px;border-radius:${i%2?'50%':'5px'};background:${colors[i%colors.length]}`))}
export function burst(bs,t,{at,x=540,y=980,r0=250,r1=520}){bs.forEach((e,i)=>{const p=seg(t,at,1.2);const an=i/bs.length*6.283+rnd(i+9);const d=mix(r0,r1+rnd(i+3)*130,p);st(e,{x:x+Math.cos(an)*d,y:y+Math.sin(an)*d+p*p*90,r:p*260*(rnd(i)-.5),s:1-p*.5,o:p>0&&p<1?1-p**3:0})})}

/* ---------- stat bars: one hero bar counts up past the rest ----------
   vals: numbers, hi: index of the hero bar. On `fill` the hero bar grows to cover the screen (match-cut back to the reel's own world). */
export function bars(vals,{hi,unit='x',base=1385,ux=13.2,xs}){xs=xs||vals.map((_,i)=>540+(i-(vals.length-1)/2)*180);
  const B=vals.map((v,i)=>el('','',`width:116px;height:${v*ux}px;border-radius:18px 18px 6px 6px;background:${i==hi?'#fff':'rgba(255,255,255,.42)'}`));
  const L=vals.map((v,i)=>el(`<span style="font-weight:800;font-size:${i==hi?76:40}px;color:#fff;letter-spacing:-.04em;font-variant-numeric:tabular-nums">${v}${unit}</span>`,'',i==hi?'width:300px;text-align:center':''));
  return(t,{at,up,fill,gone})=>{const x=seg(t,fill-.12,.2);vals.forEach((v,i)=>{let p=i==hi?mix(1.4/v,1,seg(t,up,.85,u=>1-Math.pow(1-u,3.4)))*spr(t,at,2,.7):spr(t,at+i*.05,2,.6);const h=v*ux*p;let sx=1,sy=p,y=base-h/2,o=p>0?1:0;if(i!=hi)o*=1-x;
      if(i==hi){const q=seg(t,fill,.42,io);sx=mix(1,11,q);sy=mix(p,3.4,q);y=mix(y,960,q);o=t<gone?o:0;B[i].style.borderRadius=mix(18,0,q)+'px';if(DARK)B[i].style.background=`color-mix(in srgb,#ffffff,#07070b ${(seg(t,fill+.3,.25)*100).toFixed(0)}%)`}
      st(B[i],{x:xs[i],y,sx,sy:Math.max(sy,.001),o});if(i==hi)L[i].firstElementChild.textContent=(v*p).toFixed(v%1?1:0)+unit;
      st(L[i],{x:xs[i],y:base-h-(i==hi?58:34),o:(i==hi?seg(t,up-.05,.12):seg(t,at+.4,.25))*(1-x),s:1+(i==hi?.14*pulse(t,up+.7,.3):0)})})}}

/* ---------- call to action: "Comment KEYWORD" + the DM it triggers ---------- */
/* photo: optional markup for the avatar, e.g. im('me') */
export function cta({keyword,line,handle,sub,icons=[],photo=''}){
  const k1=el('<span style="font-size:112px;font-weight:800;letter-spacing:-.05em">Comment</span>');
  const k2=el(`<div class="kw" style="padding:0 70px;height:250px;border-radius:60px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:${keyword.length>8?130:170}px;font-weight:850;letter-spacing:-.05em;white-space:nowrap">${[...keyword].map(c=>`<span class="kc" style="display:inline-block">${c}</span>`).join('')}</div>`);
  const k3=el(`<span style="font-size:76px;font-weight:800;letter-spacing:-.045em;white-space:nowrap">${line.replace(/\*([^*]+)\*/g,'<span class="acc">$1</span>')}</span>`);
  const kD=el(`<div class="card" style="width:880px;border-radius:48px;padding:36px 40px"><div style="display:flex;align-items:center;gap:22px"><div class="av" style="width:84px;height:84px;border-radius:50%;overflow:hidden;flex:none;background:#16181d;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:40px">${photo||handle[0].toUpperCase()}</div><div style="flex:1"><div style="font-size:35px;font-weight:750">${handle}</div><div style="font-size:30px;color:var(--mut);margin-top:3px">${sub}</div></div><span style="font-size:28px;color:var(--mut)">now</span></div>${icons.length?`<div style="display:flex;justify-content:space-between;margin-top:32px">${icons.map(([i,c])=>`<div class="ki">${ic(i,c||'k','width:108px;height:108px;border-radius:32px')}</div>`).join('')}</div>`:''}</div>`);
  return(t,{comment,word,line:lt,dm,end})=>{const x=seg(t,end-.6,.3,inn),X={b:x*10};
    const a=seg(t,comment-.1,.3),b=spr(t,word-.16,2,.52);st(k1,{x:540,y:610+(1-a)*40-x*60,o:a*(1-x),b:(1-a)*10+x*10});
    st(k2,{x:540,y:800-x*40,s:mix(.5,1,b)*(1+.03*Math.sin((t-word-1.5)*4.2)*seg(t,word+1.5,.4))*(1-x*.3),o:seg(t,word-.16,.1)*(1-x),...X});
    k2.querySelectorAll('.kc').forEach((e,i)=>{const p=spr(t,word-.12+i*.035,2.6,.5);e.style.transform=`translateY(${(1-p)*120}px)`;e.style.opacity=cl(p*1.5)});
    const c=seg(t,lt-.08,.35);st(k3,{x:540,y:1012+(1-c)*36,o:c*(1-x),b:(1-c)*10+x*10});
    const d=spr(t,dm-.05,1.8,.58);st(kD,{x:540,y:mix(1600,1270,d),rx:mix(-30,0,d),s:mix(.8,1,d)*(1-x*.3),o:seg(t,dm-.05,.12)*(1-x),...X});
    kD.querySelectorAll('.ki').forEach((e,i)=>{e.style.transform=`scale(${spr(t,dm+.3+i*.06,2.6,.48)})`})}}

/* ---------- the world: background, camera and impacts. Call world(t) first thing in seek(t). ----------
   bounds:  scene changes. The camera rushes forward through each one (zoom into the old scene, the new one arrives from further back,
            a small roll), and the dark floor speeds up. Use the times where one scene's exit meets the next one's entrance.
   impacts: [[t, strength 0..1, colour]] beats that hit: "Nope.", a stamp, a number landing. Screen shake + a quick colour flash.
   mood:    dark look only. [[t, '#main', '#second']] the light behind the scene changes colour with the story
            (warm for the hook, red for "wrong", green for "fixed", gold for the payoff). Each change blends over 0.45 s.
   Everything is computed from t alone, like the rest of seek(). */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgba=(c,a)=>`rgba(${c.map(v=>Math.round(v)).join(',')},${a})`;
let dust=null;
export function world(t,{bounds=[],impacts=[],mood=[[0,'#ff6a3d','#6d4cff']],dur=1e9}={}){
  // camera: slow push inside a scene, a rush through every scene change
  let run=t*70,cs=1,cr=0,prev=0;bounds.forEach((b,k)=>{run+=520*seg(t,b-.3,.7,io);
    if(t>=b-.3&&t<b)cs*=1+.2*inn((t-b+.3)/.3);else if(t>=b&&t<b+.5)cs*=mix(.86,1,out((t-b)/.5));
    cr+=(k%2?1:-1)*1.6*pulse(t,b-.3,.8);if(t>=b)prev=b});
  const nxt=bounds.find(b=>b>t)??dur;if(nxt<1e8)cs*=1+.035*cl((t-prev)/(nxt-prev));
  let sx=0,sy=0,sr=0,fl=0,fc='#fff';impacts.forEach(([a,A,c='#ffffff'],i)=>{const x=t-a;if(x<0||x>.8)return;const e=Math.exp(-x/.13)*A;sx+=e*30*Math.sin(x*64+i);sy+=e*24*Math.cos(x*53+i*2);sr+=e*1.3*Math.sin(x*47+i);
    const f=A*(DARK?.5:.22)*Math.exp(-x/.09);if(f>fl){fl=f;fc=c}});
  $('#cam').style.transform=`translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) rotate(${(cr+sr).toFixed(2)}deg) scale(${cs.toFixed(4)})`;
  $('#heads').style.transform=`translate(${(sx*.55).toFixed(1)}px,${(sy*.55).toFixed(1)}px) rotate(${(sr*.4).toFixed(2)}deg)`;
  const fe=$('#flash');fe.style.opacity=fl.toFixed(3);fe.style.background=`radial-gradient(120% 80% at 50% 55%,${fc},transparent 75%)`;
  if(!DARK){$('#bgdots').style.transform=`translate(${Math.sin(t*.25)*14}px,${-(t*14+run*.15)%40}px)`;$('#glow').style.transform=`translate(${Math.sin(t*.5)*80}px,${Math.cos(t*.4)*60}px)`;return}
  // dark: mood light behind the hero object, a cool accent light up top, floor grid, dust
  let c1=hex(mood[0][1]),c2=hex(mood[0][2]);for(let k=1;k<mood.length;k++){const[a,x,y]=mood[k];const p=seg(t,a,.45,io);if(p<=0)break;const X=hex(x),Y=hex(y);c1=c1.map((v,i)=>mix(v,X[i],p));c2=c2.map((v,i)=>mix(v,Y[i],p))}
  const lift=impacts.length?.14*Math.max(...impacts.map(([a,A])=>A*pulse(t,a,.6))):0;
  $('#aur1').style.background=`radial-gradient(closest-side,${rgba(c1,.58+lift)},${rgba(c1,.2+lift*.5)} 45%,transparent)`;$('#aur2').style.background=`radial-gradient(closest-side,${rgba(c2,.4+lift)},transparent)`;
  $('#aur1').style.transform=`translate(${Math.sin(t*.37)*110}px,${200+Math.cos(t*.29)*70}px) scale(${.8+.05*Math.sin(t*.5)})`;
  $('#aur2').style.transform=`translate(${360+Math.cos(t*.33)*120}px,${-640+Math.sin(t*.41)*90}px) scale(${.9+.06*Math.cos(t*.45)})`;
  $('#horizon').style.background=`radial-gradient(closest-side,${rgba(c1,.55)},transparent)`;
  $('#floor .grid').style.backgroundPosition=`0 ${(run%140).toFixed(1)}px`;
  if(!dust)dust=Array.from({length:44},(_,i)=>{const z=.25+.75*rnd(i+50),d=document.createElement('div');d.className='dust';const sz=2+6*z;d.style.cssText=`width:${sz}px;height:${sz}px`;$('#dustL').appendChild(d);return{d,z,x:rnd(i)*1080,y0:rnd(i+100)*2300,tw:rnd(i+7)*6}});
  dust.forEach(({d,z,x,y0,tw})=>{const y=((y0-run*z*.9-t*30*z)%2300+2300)%2300-190;st(d,{x:x+Math.sin(t*.6+tw)*30*z,y,o:(.12+.5*z)*(.6+.4*Math.sin(t*2+tw)),b:(1-z)*2.5})})}

export {cl,mix,out,io,inn,lin,seg,spr,pulse,el,st,rnd};
