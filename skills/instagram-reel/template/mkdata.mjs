// node mkdata.mjs   ->  src/data.js  (voice word times + loudness envelope + icons + brand logos + DUR)
// Needs audio/voice.mp3 and audio/words.json ([[word,start,end],...], from scripts/transcribe.py).
import fs from 'fs';import {execFileSync} from 'child_process';

// lucide icon names (https://lucide.dev/icons) used by ic() and ICON[...]
const ICONS=['file-text','image','scissors','upload','chart-line','trending-up','lock','lock-open','check','captions','clapperboard','play','send',
  'mouse-pointer-2','lightbulb','star','list','smartphone','eye','mouse-pointer-click','sparkles','zap','message-circle','heart','arrow-right','x'];
// simple-icons slugs (https://simpleicons.org) for brand logos: PATH[slug] is a 24x24 path, usable in <svg> or G.ext()
const BRANDS=['claude','youtube','github','instagram','bitcoin'];

const L=n=>fs.readFileSync(`node_modules/lucide-static/icons/${n}.svg`,'utf8').replace(/<!--.*?-->/gs,'').replace(/<svg[^>]*>/,m=>m.replace(/\s(class|width|height)="[^"]*"/g,'')).replace(/\n\s*/g,' ').trim();
const P=n=>fs.readFileSync(`node_modules/simple-icons/icons/${n}.svg`,'utf8').match(/ d="([^"]*)"/)[1];
const miss=[...ICONS.filter(n=>!fs.existsSync(`node_modules/lucide-static/icons/${n}.svg`)),...BRANDS.filter(n=>!fs.existsSync(`node_modules/simple-icons/icons/${n}.svg`))];
if(miss.length){console.error('not found:',miss.join(', '));process.exit(1)}

const words=JSON.parse(fs.readFileSync('audio/words.json','utf8'));
// loudness envelope every 25 ms, 0..1 (drives waveforms / audio-reactive bits)
const pcm=execFileSync('ffmpeg',['-v','error','-i','audio/voice.mp3','-ac','1','-ar','16000','-f','f32le','-'],{maxBuffer:1<<30});
const f=new Float32Array(pcm.buffer,pcm.byteOffset,pcm.length/4),hop=400,env=[];
for(let i=0;i<f.length;i+=hop){let s=0;const e=Math.min(f.length,i+hop);for(let j=i;j<e;j++)s+=f[j]*f[j];env.push(Math.sqrt(s/(e-i)))}
const sorted=[...env].sort((a,b)=>a-b),ref=sorted[Math.floor(sorted.length*.97)]||1;
const dur=f.length/16000,DUR=Math.ceil(dur+2.7); // ~2.5 s after the last word for the end card
const voice={words,env:env.map(v=>+Math.min(1,v/ref).toFixed(3)),dur:+dur.toFixed(2)};
fs.writeFileSync('src/data.js',`export const VOICE=${JSON.stringify(voice)};\nexport const DUR=${DUR};\nexport const ICON=${JSON.stringify(Object.fromEntries(ICONS.map(n=>[n,L(n)])))};\nexport const PATH=${JSON.stringify(Object.fromEntries(BRANDS.map(n=>[n,P(n)])))};\n`);
console.log(`src/data.js: ${words.length} words, voice ${dur.toFixed(2)}s, reel ${DUR}s`);
