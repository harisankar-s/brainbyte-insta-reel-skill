import * as T from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {PATH} from './data.js';
export function makeGL(canvas){
  const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(1080,1920,false);r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.05;
  const scene=new T.Scene();const fov=22,dist=960/Math.tan(fov*Math.PI/360);
  const cam=new T.PerspectiveCamera(fov,1080/1920,10,dist*2.2);cam.position.z=dist;
  const pm=new T.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=.75;
  const k=new T.DirectionalLight(0xffffff,2.1);k.position.set(-500,900,1200);scene.add(k);
  const f=new T.DirectionalLight(0xbcd0ff,.7);f.position.set(900,-200,600);scene.add(f);
  const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,metalness:.05,roughness:.28,clearcoat:1,clearcoatRoughness:.12,...o});
  const ext=(d,size,depth,m,bev=.06)=>{const shapes=new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths.flatMap(p=>SVGLoader.createShapes(p));
    const g=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:true,bevelThickness:bev*4,bevelSize:bev*2,bevelSegments:5,curveSegments:18});
    g.translate(-12,-12,-depth/2);const s=size/24;g.scale(s,-s,s);
    const ix=g.index; // y flip reverses winding
    const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i+=9)for(let c=0;c<3;c++){[p[i+3+c],p[i+6+c]]=[p[i+6+c],p[i+3+c]];[n[i+3+c],n[i+6+c]]=[n[i+6+c],n[i+3+c]]}
    return new T.Mesh(g,m)};
  // coin: red YouTube side, orange Bitcoin side
  const coin=new T.Group();const R=285,H=34;
  const half=(c,back)=>{const pts=[[0,H-12],[R-52,H-12],[R-44,H-4],[R-40,H],[R-10,H],[R-3,H-3],[R,H-10],[R,0]].map(a=>new T.Vector2(...a)).reverse();
    const g=new T.LatheGeometry(pts,128);const m=new T.Mesh(g,mat(c,{metalness:.35,roughness:.3,side:T.DoubleSide}));m.rotation.x=back?-Math.PI/2:Math.PI/2;return m};
  coin.add(half('#f2202c'),half('#f7931a',true));
  const tri='M9.2 6.4 L18.6 12 L9.2 17.6 Z';
  const play=ext(tri,430,1.1,mat('#ffffff'),.1);play.position.z=H+2;play.position.x=-22;coin.add(play);
  const bt='M14.5 7.1c1.9.65 3.3 1.6 3 3.4-.2 1.35-.95 2-1.9 2.2 1.35.7 2 1.75 1.4 3.5-.8 2.2-2.6 2.4-5.1 1.95l-.6 2.4-1.45-.36.6-2.37-1.15-.3-.6 2.4-1.45-.37.6-2.4-2.9-.75.72-1.65s1.07.28 1.05.27c.4.1.6-.17.67-.36l1.65-6.6c.02-.32-.1-.72-.7-.87.02-.02-1.05-.26-1.05-.26l.39-1.55 3 .75.6-2.35 1.45.36-.58 2.3 1.15.28.58-2.3 1.45.36z M10.1 15.9c1.2.3 3.85.95 4.25-.75.42-1.7-2.15-2.1-3.4-2.4z M11.35 11c1 .25 3.2.8 3.6-.75.38-1.55-1.77-1.85-2.8-2.1z';
  const btc=ext(bt,420,1.1,mat('#ffffff'),.07);btc.position.z=-H-2;btc.rotation.y=Math.PI;btc.position.x=-5;coin.add(btc);
  scene.add(coin);
  const spark=ext(PATH.claude,100,3.2,mat('#e8703f',{roughness:.35}),.09);scene.add(spark);
  const arrow=ext('M1.2 17.1 L8.5 9.8 L13.5 14.8 L18.9 9.4 L16 9.4 L16 6 L23.6 6 L23.6 13.6 L20.4 13.6 L20.4 11.6 L13.5 18.6 L8.5 13.6 L3.4 18.9 Z',100,3.4,mat('#ffffff',{roughness:.2}),.14);scene.add(arrow);
  const put=(m,{x=540,y=960,s=1,rx=0,ry=0,rz=0,on=true})=>{m.visible=on&&s>.003;m.position.set(x-540,960-y,0);m.scale.setScalar(Math.max(s,.001));m.rotation.set(rx,ry,rz)};
  return{coin,spark,arrow,put,render:()=>r.render(scene,cam)}}
