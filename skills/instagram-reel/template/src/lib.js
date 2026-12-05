export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const mix=(a,b,p)=>a+(b-a)*p;
export const out=x=>1-Math.pow(1-x,4), io=x=>x<.5?8*x**4:1-Math.pow(-2*x+2,4)/2, inn=x=>x**3, lin=x=>x;
export const seg=(t,a,d,e=out)=>e(cl((t-a)/d));
export const spr=(t,a,f=2.1,z=.55)=>{const x=t-a;if(x<=0)return 0;const w=2*Math.PI*f,d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*x)*(Math.cos(d*x)+z*w/d*Math.sin(d*x))};
export const pulse=(t,a,d)=>{const x=(t-a)/d;return x<=0||x>=1?0:Math.sin(Math.PI*x)};
let root=null;export const into=r=>{root=r};
export function el(html,cls='',style='',parent){const d=document.createElement('div');d.className='a '+cls;d.style.cssText=style;d.innerHTML=html;(parent||root).appendChild(d);d._w=0;return d}
// x,y are the centre of the element
export function st(e,{x=540,y=960,z=0,s=1,sx,sy,r=0,rx=0,ry=0,o=1,b=0}){
  if(!e._w){e._w=e.offsetWidth;e._h=e.offsetHeight}
  if(o<=.002){e.style.visibility='hidden';return} e.style.visibility='visible';
  e.style.opacity=o;e.style.filter=b>.05?`blur(${b.toFixed(2)}px)`:'none';
  e.style.transform=`translate3d(${(x-e._w/2).toFixed(2)}px,${(y-e._h/2).toFixed(2)}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${r}deg) scale(${sx??s},${sy??s})`}
export const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
