// Real-looking screens drawn in code: MacBook, Finder, Chrome, the Claude Code desktop window, iPhone, macOS cursor.
// Markup builders only; main.js animates them from t (seek stays pure).
import {ICON,PATH} from './data.js';
import {cl,mix,io,seg,pulse,st} from './lib.js';

export const I=(n,sz,sw=2,c='currentColor')=>(ICON[n]||'').replace('<svg',`<svg width="${sz}" height="${sz}" style="display:block;flex:none;color:${c}"`).replace(/stroke-width="[^"]*"/,`stroke-width="${sw}"`);
export const spark=(sz,c='#d97757')=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" style="display:block;flex:none"><path d="${PATH.claude}" fill="${c}"/></svg>`;
const dots=(c=['#ff5f57','#febc2e','#28c840'],r=11)=>`<span style="display:flex;gap:${r*.8}px">${c.map(x=>`<i style="width:${r*2}px;height:${r*2}px;border-radius:50%;background:${x};display:block"></i>`).join('')}</span>`;

/* ---------- macOS arrow cursor + click ring ---------- */
export const cursorHTML=`<svg width="58" height="74" viewBox="0 0 16 20.4" style="display:block;filter:drop-shadow(0 4px 5px rgba(0,0,0,.35))"><path d="M1.2 1 L1.2 16.2 L4.9 12.8 L7.3 18.6 L9.8 17.6 L7.4 11.9 L12.4 11.9 Z" fill="#111" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
export const ringHTML=`<div style="width:110px;height:110px;border-radius:50%;border:6px solid #2563eb;background:rgba(37,99,235,.12)"></div>`;
/* keys: [[t,x,y],...] (stage px, the tip). clicks: [t,...]. o: overall opacity */
export function cursor(e,ring,t,keys,clicks=[],o=1){
  let x=keys[0][1],y=keys[0][2];
  for(let i=1;i<keys.length;i++){const a=keys[i-1],b=keys[i];if(t>=a[0]&&t<b[0]){const p=io(cl((t-a[0])/(b[0]-a[0])));x=mix(a[1],b[1],p);y=mix(a[2],b[2],p);break}if(t>=b[0]){x=b[1];y=b[2]}}
  const pr=Math.max(0,...clicks.map(c=>pulse(t,c-.06,.2)));
  st(e,{x:x+27*.92,y:y+35*.92,s:.92*(1-.14*pr),o});
  let rc=null;for(const c of clicks)if(t>=c&&t<c+.5)rc=c;
  if(ring){if(rc===null)st(ring,{o:0});else{const p=seg(t,rc,.5);st(ring,{x,y,s:mix(.25,1.25,p),o:(1-p)*o})}}
  return [x,y]}

/* ---------- macOS folder + documents ---------- */
let fid=0;
export const folderSVG=(w=150,hl=false)=>{const id='fb'+(++fid);return `<svg viewBox="0 0 150 118" width="${w}" height="${w*118/150}" style="display:block;overflow:visible">
 <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8fd"/><stop offset="1" stop-color="#6db7f2"/></linearGradient></defs>
 <path d="M8 14 Q8 6 16 6 L52 6 Q58 6 61 11 L65 18 L134 18 Q142 18 142 26 L142 40 L8 40 Z" fill="#5aa5e8"/>
 <rect x="8" y="20" width="134" height="20" fill="#fff" opacity=".9" rx="3"/>
 <path d="M4 34 Q4 28 10 28 L140 28 Q146 28 146 34 L146 106 Q146 114 138 114 L12 114 Q4 114 4 106 Z" fill="url(#${id})"/>
 <path d="M4 34 Q4 28 10 28 L140 28 Q146 28 146 34 L146 38 L4 38 Z" fill="#fff" opacity=".35"/>
 <path d="M52 80 L98 80" stroke="#4f9be0" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>`};
export const docSVG=(w=92,kind='txt')=>{const tag={pdf:['PDF','#e5483d'],md:['MD','#7652ff'],mp4:['MP4','#ec6f3c'],png:null,txt:null}[kind];
 return `<svg viewBox="0 0 80 100" width="${w}" height="${w*1.25}" style="display:block;overflow:visible;filter:drop-shadow(0 3px 4px rgba(0,0,0,.18))">
 <path d="M6 4 L54 4 L74 24 L74 96 L6 96 Z" fill="#fff" stroke="#cfd3da" stroke-width="1.6"/><path d="M54 4 L54 24 L74 24" fill="#eef0f3" stroke="#cfd3da" stroke-width="1.6"/>
 ${kind=='png'?`<rect x="14" y="34" width="52" height="40" rx="3" fill="#dce9fb"/><path d="M16 70 L32 52 L44 64 L52 56 L64 70 Z" fill="#7fb0ee"/><circle cx="54" cy="44" r="5" fill="#f5b84a"/>`
 :kind=='mp4'?`<rect x="14" y="34" width="52" height="40" rx="4" fill="#1d1f25"/><path d="M34 46 L48 54 L34 62 Z" fill="#fff"/>`
 :[0,1,2,3,4,5].map(i=>`<rect x="15" y="${34+i*8}" width="${[48,40,50,34,46,28][i]}" height="3" rx="1.5" fill="#c9ced6"/>`).join('')}
 ${tag?`<rect x="10" y="78" width="${tag[0].length*13+10}" height="15" rx="3" fill="${tag[1]}"/><text x="15" y="90" font-family="Inter" font-weight="800" font-size="12" fill="#fff">${tag[0]}</text>`:''}</svg>`};

/* ---------- Finder window ----------
   .fz content area (position:relative, 690x... ) for icons placed by main.js; .ft title text; .fp path bar crumb */
export function finder({w=940,h=660,title='Desktop'}={}){
  const side=[['Favorites'],['radio','AirDrop'],['clock','Recents'],['layout-grid','Applications'],['monitor','Desktop',1],['file','Documents'],['download','Downloads'],['Locations'],['hard-drive','Macintosh HD'],['globe','Network']];
  return `<div style="width:${w}px;height:${h}px;border-radius:26px;overflow:hidden;background:#fff;display:flex;font-family:Inter;box-shadow:0 0 0 1.5px rgba(0,0,0,.12),0 30px 60px -10px rgba(0,0,0,.28),0 80px 120px -40px rgba(0,0,0,.3)">
  <div style="width:236px;background:#ececee;border-right:1.5px solid #dcdce0;padding:26px 14px">${dots()}
   <div style="margin-top:34px">${side.map(([a,b,s])=>b?`<div style="display:flex;align-items:center;gap:12px;height:40px;padding:0 12px;border-radius:10px;font-size:21px;font-weight:500;color:#222;${s?'background:#d6d6db':''}">${I(a,24,2,'#2f7cf6')}${b}</div>`:`<div style="font-size:16px;font-weight:700;color:#9a9aa1;margin:14px 12px 6px">${a}</div>`).join('')}</div></div>
  <div style="flex:1;display:flex;flex-direction:column;min-width:0">
   <div style="height:76px;display:flex;align-items:center;gap:18px;padding:0 24px;border-bottom:1.5px solid #e6e6ea;color:#6b6b72">${I('chevron-left',30,2.4)}${I('chevron-right',30,2.4,'#c4c4ca')}<b class="ft" style="font-size:27px;color:#1d1d1f;font-weight:700">${title}</b><span style="flex:1"></span>
    <span style="display:flex;gap:4px;background:#ececef;border-radius:10px;padding:4px"><i style="display:flex;padding:5px 8px;background:#fff;border-radius:7px">${I('layout-grid',22,2.2)}</i><i style="display:flex;padding:5px 8px">${I('list',22,2.2)}</i></span>${I('share',26,2.2)}${I('search',26,2.2)}</div>
   <div class="fz" style="position:relative;flex:1"></div>
   <div style="height:48px;border-top:1.5px solid #e6e6ea;display:flex;align-items:center;gap:10px;padding:0 22px;font-size:18px;color:#55555c">${I('hard-drive',20,2)} Macintosh HD ${I('chevron-right',16,2.4,'#aaa')} you ${I('chevron-right',16,2.4,'#aaa')} ${I('monitor',20,2)} Desktop<span class="fp" style="display:flex;align-items:center;gap:10px"></span></div></div></div>`}
/* an icon in the Finder grid: art + label; .lb is the label (rename field when .edit) */
export const fItem=(art,label,{w=170}={})=>`<div style="width:${w}px;display:flex;flex-direction:column;align-items:center;gap:10px"><div class="ia" style="padding:8px 12px;border-radius:14px">${art}</div><div class="lb" style="font-size:20px;font-weight:500;color:#1d1d1f;padding:3px 10px;border-radius:7px;white-space:nowrap;text-align:center">${label}</div></div>`;
export const ctxMenu=items=>`<div style="width:300px;padding:8px;border-radius:16px;background:rgba(246,246,248,.97);box-shadow:0 0 0 1.2px rgba(0,0,0,.12),0 20px 40px -10px rgba(0,0,0,.35);font-size:21px;color:#1d1d1f">${items.map((x,i)=>x=='-'?`<div style="height:1.5px;background:#dcdce0;margin:6px 10px"></div>`:`<div class="mi${i}" style="height:40px;display:flex;align-items:center;padding:0 16px;border-radius:9px">${x}</div>`).join('')}</div>`;

/* ---------- Chrome window on claude.ai ---------- */
export function chrome({w=880,h=580}={}){
  return `<div style="width:${w}px;height:${h}px;border-radius:24px;overflow:hidden;background:#fff;font-family:Inter;box-shadow:0 0 0 1.5px rgba(0,0,0,.12),0 40px 80px -20px rgba(0,0,0,.35)">
  <div style="height:58px;background:#dfe3e9;display:flex;align-items:flex-end;gap:18px;padding:0 20px">${dots(undefined,9)}<span style="width:14px"></span>
   <div style="height:46px;width:290px;background:#fff;border-radius:14px 14px 0 0;display:flex;align-items:center;gap:12px;padding:0 18px;font-size:19px;font-weight:500;color:#333">${spark(22)}Claude<span style="flex:1"></span>${I('x',18,2.4,'#777')}</div>${I('plus',22,2.4,'#555')}</div>
  <div style="height:62px;display:flex;align-items:center;gap:20px;padding:0 22px;border-bottom:1.5px solid #e6e6ea;color:#5f6368">${I('chevron-left',26,2.4)}${I('chevron-right',26,2.4,'#bbb')}
   <div style="flex:1;height:42px;border-radius:21px;background:#f0f2f5;display:flex;align-items:center;gap:12px;padding:0 20px;font-size:20px;color:#333">${I('search',20,2.4,'#777')}claude.ai</div></div>
  <div style="height:${h-120}px;background:#faf9f5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px">
   <div style="display:flex;align-items:center;gap:18px;font-size:44px;font-weight:500;letter-spacing:-.02em;color:#3d3929;font-family:Georgia,serif">${spark(52)}How can I help you today?</div>
   <div style="width:600px;height:120px;border-radius:24px;background:#fff;box-shadow:0 0 0 1.5px #e5e2d9,0 8px 20px -8px rgba(0,0,0,.12);padding:20px 24px;font-size:20px;color:#a39e93;display:flex;flex-direction:column;justify-content:space-between">How can I help you today?<span style="display:flex;justify-content:space-between;align-items:center">${I('plus',24,2.2,'#777')}<i style="width:40px;height:40px;border-radius:10px;background:#d97757;display:flex;align-items:center;justify-content:center">${I('arrow-up',24,2.6,'#fff')}</i></span></div></div></div>`}

/* ---------- Claude Code desktop window (dark) ----------
   slots: .ttl title, .bd body (absolute fill), .ct composer text, .cph placeholder, .snd send button */
export const CC={bg:'#1f1e1c',bar:'#262523',line:'rgba(255,255,255,.08)',tx:'#ece9e2',mut:'#8f8a80',acc:'#d97757',box:'#2d2c29'};
export function ccWin({w=920,h=620,title='New session',body='',fs=1,composer=true}={}){const f=x=>Math.round(x*fs);
  return `<div style="width:${w}px;height:${h}px;border-radius:${f(26)}px;overflow:hidden;background:${CC.bg};color:${CC.tx};font-family:Inter;position:relative;box-shadow:0 0 0 1.5px rgba(0,0,0,.5),0 40px 80px -20px rgba(0,0,0,.5),0 90px 120px -50px rgba(0,0,0,.45)">
  <div style="height:${f(62)}px;display:flex;align-items:center;gap:${f(22)}px;padding:0 ${f(24)}px;border-bottom:1.5px solid ${CC.line}">${dots(['#4a4946','#4a4946','#4a4946'],f(9))}<b class="ttl" style="font-size:${f(25)}px;font-weight:650;display:flex;align-items:center;gap:${f(8)}px">${title}</b>${I('chevron-down',f(22),2.4,CC.mut)}</div>
  <div class="bd" style="position:absolute;left:0;right:0;top:${f(62)}px;bottom:${composer?f(150):0}px">${body}</div>
  ${composer?`<div style="position:absolute;left:${f(22)}px;right:${f(22)}px;bottom:${f(46)}px;height:${f(86)}px;border-radius:${f(20)}px;background:${CC.box};box-shadow:inset 0 0 0 1.5px ${CC.line};display:flex;align-items:center;gap:${f(16)}px;padding:0 ${f(16)}px 0 ${f(22)}px;font-size:${f(24)}px">${I('plus',f(28),2.2,CC.mut)}
   <span style="flex:1;position:relative;white-space:nowrap;overflow:hidden"><span class="ct"></span><i class="ccur" style="display:inline-block;width:${f(3)}px;height:${f(30)}px;background:${CC.tx};vertical-align:middle;margin-left:2px"></i><span class="cph" style="color:${CC.mut}">↵ to send, ⌘↵ to queue for later</span></span>
   <i class="snd" style="width:${f(46)}px;height:${f(46)}px;border-radius:50%;background:#4a4946;display:flex;align-items:center;justify-content:center">${I('arrow-up',f(26),2.6,'#1f1e1c')}</i></div>
  <div style="position:absolute;left:${f(30)}px;right:${f(30)}px;bottom:${f(12)}px;display:flex;font-size:${f(19)}px;color:${CC.mut}"><span>Auto</span><span style="flex:1"></span><b style="color:${CC.tx};font-weight:600;margin-right:${f(10)}px">Opus 5.5</b>Medium</div>`:''}</div>`}
/* set composer text; n chars shown; caret blinks */
export function ccType(e,text,n,t,hot=null){const ct=e.querySelector('.ct'),s=text.slice(0,Math.max(0,Math.round(n)));
  if(ct.dataset.v!==s){ct.textContent=s;ct.dataset.v=s}e.querySelector('.cph').style.display=s?'none':'inline';
  e.querySelector('.ccur').style.opacity=Math.sin(t*11)>0?1:.1;e.querySelector('.snd').style.background=s?CC.acc:'#4a4946'}
export const pill=(icon,txt,cls='')=>`<span class="${cls}" style="display:inline-flex;align-items:center;gap:10px;height:54px;padding:0 20px;border-radius:14px;background:${CC.box};box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);font-size:22px;font-weight:600;color:${CC.tx};white-space:nowrap">${icon}<span class="pt">${txt}</span></span>`;
export const spinner=(sz,c=CC.mut)=>`<svg class="spn" viewBox="0 0 24 24" width="${sz}" height="${sz}" style="display:block;flex:none"><circle cx="12" cy="12" r="9" fill="none" stroke="${c}" stroke-opacity=".25" stroke-width="2.6"/><path d="M12 3 A9 9 0 0 1 21 12" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/></svg>`;
export const okDot=(sz,c='#8f8a80')=>`<i style="width:${sz}px;height:${sz}px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;flex:none">${I('check',sz*.62,3.4,'#1f1e1c')}</i>`;
export const tag=(x,c='#3a3936',tc='#b9b4aa')=>`<span style="font-family:Mono;font-size:.72em;padding:3px 10px;border-radius:7px;background:${c};color:${tc};font-weight:600">${x}</span>`;

/* ---------- MacBook (front, slightly from above) with desktop: wallpaper, menu bar, dock ----------
   .scr screen (832x520, position:relative) for windows; .dk dock; .dock-claude the Claude dock icon */
const dockIcon=(bg,inner,cls='')=>`<i class="${cls}" style="width:52px;height:52px;border-radius:13px;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 4px 8px -3px rgba(0,0,0,.4)">${inner}</i>`;
export function macbook(){
  const keys=[];for(let r=0;r<5;r++){const y=18+r*17,w0=mix(690,770,r/4),n=14,kw=w0/n,x0=470-w0/2;for(let k=0;k<n;k++){if(r==4&&k>5&&k<9)continue;const ww=r==4&&k==5?kw*4-5:kw-5;keys.push(`<rect x="${(x0+k*kw).toFixed(1)}" y="${y}" width="${ww.toFixed(1)}" height="13" rx="3" fill="#26272b"/>`)}}
  return `<div style="width:940px;position:relative">
  <div style="margin:0 auto;width:860px;height:556px;border-radius:30px 30px 6px 6px;background:#0c0c0e;padding:14px 14px 22px;box-shadow:0 0 0 3px #c9cbd1,0 40px 70px -30px rgba(0,0,0,.5)">
   <div class="scr" style="position:relative;width:832px;height:520px;border-radius:16px 16px 2px 2px;overflow:hidden;background:radial-gradient(90% 70% at 78% 105%,#ffb36b 0,rgba(255,140,90,.55) 30%,transparent 62%),radial-gradient(70% 60% at 10% 100%,#ff7aa8 0,transparent 60%),linear-gradient(180deg,#1d2259 0,#4b3c9e 45%,#9b5aa8 75%,#e0789a 100%)">
    <svg viewBox="0 0 832 520" width="832" height="520" style="position:absolute;inset:0"><path d="M0 380 C150 320 260 410 420 360 S700 300 832 350 L832 520 L0 520Z" fill="#2a1f5e" opacity=".55"/><path d="M0 440 C180 400 330 470 520 430 S760 400 832 420 L832 520 L0 520Z" fill="#1a1540" opacity=".6"/></svg>
    <div style="position:absolute;left:0;right:0;top:0;height:26px;background:rgba(10,10,30,.28);display:flex;align-items:center;gap:16px;padding:0 16px;color:#fff;font-size:14px;font-weight:600">${spark(14,'#fff')}<b>Finder</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span><span style="flex:1"></span>${I('wifi',15,2.4,'#fff')}${I('battery-full',18,2,'#fff')}<span>Tue 9:41</span></div>
    <div style="position:absolute;left:50%;top:0;width:150px;height:24px;margin-left:-75px;background:#0c0c0e;border-radius:0 0 12px 12px"></div>
    <div class="dk" style="position:absolute;left:50%;bottom:10px;transform:translateX(-50%);height:70px;padding:0 10px;border-radius:20px;background:rgba(255,255,255,.22);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);display:flex;align-items:center;gap:9px">
     ${dockIcon('linear-gradient(90deg,#3d9bf7 50%,#e9f3ff 50%)',`<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="11" cy="13" r="2.4" fill="#123"/><circle cx="23" cy="13" r="2.4" fill="#123"/><path d="M9 22 Q17 28 25 22" stroke="#123" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`)}
     ${dockIcon('linear-gradient(#fff,#e8eef8)',I('compass',38,2,'#1a7cf5'))}${dockIcon('linear-gradient(#5ff07a,#18c23c)',I('message-circle',32,2.4,'#fff'))}${dockIcon('linear-gradient(#5fb0ff,#1a6cf5)',I('mail',30,2.4,'#fff'))}
     ${dockIcon('#fff',`<svg width="38" height="38" viewBox="-19 -19 38 38">${['#f9c80e','#f86624','#ea3546','#a14ef0','#3f8efc','#2ec4b6','#7bd389','#f9c80e'].map((c,i)=>`<ellipse rx="6" ry="11" transform="rotate(${i*45}) translate(0 -8)" fill="${c}" opacity=".85"/>`).join('')}</svg>`)}
     ${dockIcon('linear-gradient(#ff6b7d,#fa233b)',I('music',30,2.4,'#fff'))}${dockIcon('linear-gradient(#a8adb7,#6b717c)',I('settings-2',32,2.2,'#fff'))}
     <i style="width:2px;height:46px;background:rgba(255,255,255,.4)"></i>${dockIcon('#f3ede4',spark(36),'dock-claude')}</div>
   </div></div>
  <svg viewBox="0 0 940 160" width="940" height="160" style="display:block;margin-top:-4px">
   <defs><linearGradient id="dk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eaee"/><stop offset="1" stop-color="#c3c5cb"/></linearGradient></defs>
   <path d="M60 0 L880 0 L940 132 L0 132 Z" fill="url(#dk1)"/>${keys.join('')}
   <path d="M330 112 L610 112 L622 128 L318 128 Z" fill="#d3d5da" stroke="#bfc1c7"/>
   <path d="M0 132 L940 132 L930 148 Q928 152 920 152 L20 152 Q12 152 10 148 Z" fill="#a9acb3"/><rect x="400" y="132" width="140" height="7" rx="3" fill="#9a9da4"/></svg></div>`}

/* ---------- iPhone ---------- .is screen (position:relative) */
export const iphone=(w=380,h=780,inner='')=>`<div style="position:relative;width:${w}px;height:${h}px;border-radius:${w*.17}px;background:linear-gradient(160deg,#2a2b31,#0d0e10 40%);padding:${w*.032}px;box-shadow:0 0 0 2.5px #55565f,0 0 0 4px rgba(255,255,255,.06),inset 0 1.5px 0 rgba(255,255,255,.25),0 60px 100px -30px rgba(0,0,0,.9),0 0 140px -20px var(--pglow,rgba(255,122,69,.45))">
 <i style="position:absolute;right:-6px;top:${h*.24}px;width:5px;height:${h*.12}px;border-radius:3px;background:#55565f"></i><i style="position:absolute;left:-6px;top:${h*.2}px;width:5px;height:${h*.07}px;border-radius:3px;background:#55565f"></i><i style="position:absolute;left:-6px;top:${h*.3}px;width:5px;height:${h*.07}px;border-radius:3px;background:#55565f"></i>
 <div class="is" style="position:relative;width:100%;height:100%;border-radius:${w*.14}px;overflow:hidden;background:#0b0b10">${inner}
  <i style="position:absolute;left:50%;top:${w*.03}px;width:${w*.3}px;height:${w*.085}px;margin-left:${-w*.15}px;border-radius:99px;background:#000;z-index:5"></i></div></div>`;

/* ---------- permission prompt ---------- */
export const allowCard=(cmd)=>`<div style="width:660px;border-radius:26px;background:#fff;padding:28px 30px;font-family:Inter;box-shadow:0 0 0 1.5px rgba(0,0,0,.08),0 40px 70px -20px rgba(0,0,0,.35)">
 <div style="display:flex;align-items:center;gap:14px;font-size:27px;font-weight:700;color:#1d1d1f">${spark(32)}Claude wants to run a command</div>
 <div style="margin-top:18px;height:62px;border-radius:14px;background:#f3f2ee;display:flex;align-items:center;padding:0 20px;font-family:Mono;font-size:25px;color:#3d3929">$ ${cmd}</div>
 <div style="margin-top:20px;display:flex;gap:14px;justify-content:flex-end"><span style="height:56px;padding:0 26px;border-radius:14px;background:#eeede9;display:flex;align-items:center;font-size:23px;font-weight:650;color:#555">Deny</span><span class="al" style="height:56px;padding:0 30px;border-radius:14px;background:#1d1d1f;display:flex;align-items:center;font-size:23px;font-weight:650;color:#fff">Allow</span></div></div>`;
/* a cardboard parcel with a label */
export const parcel=(label,w=200)=>`<svg viewBox="0 0 200 190" width="${w}" height="${w*.95}" style="display:block;overflow:visible"><ellipse cx="100" cy="180" rx="90" ry="10" fill="rgba(0,0,0,.18)"/>
 <path d="M20 60 L100 30 L180 60 L180 160 L100 186 L20 160 Z" fill="#d9a066"/><path d="M20 60 L100 86 L100 186 L20 160 Z" fill="#c98d52"/><path d="M100 86 L180 60 L180 160 L100 186 Z" fill="#e2ae78"/><path d="M20 60 L100 30 L180 60 L100 86 Z" fill="#ecc08e"/>
 <path d="M58 45 L140 74 L140 104 L124 98 L124 80 L44 51 Z" fill="#c4874c" opacity=".7"/>
 <g transform="translate(112 118) skewY(-18)"><rect width="58" height="34" rx="4" fill="#fff"/><text x="29" y="22" text-anchor="middle" font-family="Mono" font-size="12" font-weight="700" fill="#222">${label}</text></g></svg>`;
