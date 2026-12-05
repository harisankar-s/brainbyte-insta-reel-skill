// node render.mjs stills 0,1.5,3 sheet.png     contact sheet of frames at those times (COLS=6 SW=400 to change the grid)
// node render.mjs frame 12.4 frame.png         one full-size frame
// node render.mjs video silent.mp4 [subframes]  every frame, 30 fps; subframes 2-4 adds motion blur (slower)
// node render.mjs mux silent.mp4 reel.mp4       adds audio/voice.mp3 + audio/sfx.wav
import puppeteer from 'puppeteer-core';import http from 'http';import fs from 'fs';import path from 'path';import {spawn} from 'child_process';import os from 'os';
const root=path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.woff2':'font/woff2','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const ff=args=>new Promise((res,rej)=>spawn('ffmpeg',['-v','error','-y',...args],{stdio:'inherit'}).on('close',c=>c?rej(new Error('ffmpeg failed')):res()));
const [,,mode,a1,a2]=process.argv;

if(mode==='mux'){ // voice at full level, effects under it, limiter on the sum
  await ff(['-i',a1,'-i','audio/voice.mp3','-i','audio/sfx.wav','-filter_complex','[1:a]aresample=48000,apad[v];[2:a]aresample=48000[s];[v][s]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]',
    '-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',a2]);process.exit(0)}

const CHROME=process.env.CHROME||['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Chromium.app/Contents/MacOS/Chromium','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(p=>fs.existsSync(p));
if(!CHROME){console.error('No Chrome found. Set CHROME=/path/to/chrome');process.exit(1)}
const srv=http.createServer((q,r)=>{const f=path.normalize(path.join(root,decodeURIComponent(q.url.split('?')[0])));if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[path.extname(f).toLowerCase()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0,'127.0.0.1');
await new Promise(r=>srv.once('listening',r));const url=`http://127.0.0.1:${srv.address().port}/src/index.html`;
const open=async()=>{const b=await puppeteer.launch({executablePath:CHROME,headless:true,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars','--force-color-profile=srgb'],defaultViewport:{width:1080,height:1920,deviceScaleFactor:1}});
  const p=await b.newPage();p.on('console',m=>{if(['error','warn'].includes(m.type()))console.log('page:',m.text())});p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto(url);await p.waitForFunction('window.ready',{timeout:30000});return[b,p]};

if(mode==='stills'||mode==='frame'){const[b,p]=await open();
  if(mode==='frame'){await p.evaluate(t=>seek(t),+a1);await p.screenshot({path:a2})}
  else{const dir=fs.mkdtempSync(os.tmpdir()+'/st');const ts=a1.split(',');for(let i=0;i<ts.length;i++){await p.evaluate(t=>seek(t),+ts[i]);await p.screenshot({path:`${dir}/${String(i).padStart(3,'0')}.png`})}
    const cols=Math.min(ts.length,+(process.env.COLS||6));await ff(['-i',`${dir}/%03d.png`,'-vf',`scale=${process.env.SW||400}:-1,tile=${cols}x${Math.ceil(ts.length/cols)}:padding=8:color=gray`,'-frames:v','1',a2]);fs.rmSync(dir,{recursive:true})}
  await b.close()}
else if(mode==='video'){const sub=+(a2||1),FPS=30;const[b0,p0]=await open();const DUR=await p0.evaluate('window.DUR');await b0.close();
  const N=Math.round(DUR*FPS),P=Math.max(1,Math.min(7,os.cpus().length-1));const dir=fs.mkdtempSync(os.tmpdir()+'/fr');let next=0,done=0;const t0=Date.now();
  await Promise.all(Array.from({length:P},async()=>{const[b,p]=await open();while(next<N){const f=next++;for(let s=0;s<sub;s++){const t=f/FPS+(s/sub)*(.5/FPS);await p.evaluate(t=>seek(t),t);await p.screenshot({path:`${dir}/${String(f*sub+s).padStart(6,'0')}.jpg`,type:'jpeg',quality:96})}if(++done%150==0)console.log(`${done}/${N} frames, ${((Date.now()-t0)/1000).toFixed(0)}s`)}await b.close()}));
  const vf=(sub>1?`tmix=frames=${sub},select='eq(mod(n\\,${sub})\\,${sub-1})',setpts=N/${FPS}/TB,`:'')+'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p';
  await ff(['-framerate',String(FPS*sub),'-i',`${dir}/%06d.jpg`,'-vf',vf,'-r',String(FPS),'-c:v','libx264','-crf','14','-preset','slow','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',a1]);fs.rmSync(dir,{recursive:true})}
else{console.error('modes: stills | frame | video | mux');process.exit(1)}
srv.close();process.exit(0);
