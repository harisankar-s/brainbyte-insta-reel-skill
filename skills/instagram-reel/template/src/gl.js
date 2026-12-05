// 3D accents (three.js) drawn on a transparent canvas between the card layer and the headline layer.
// Everything is placed in screen pixels (x,y = centre, 1080x1920 frame) through put(), like st() in lib.js.
import * as T from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export function makeGL(canvas){
  const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
  r.setPixelRatio(1);r.setSize(1080,1920,false);r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.05;
  const scene=new T.Scene();const fov=22,dist=960/Math.tan(fov*Math.PI/360); // 1 unit = 1 px at z=0
  const cam=new T.PerspectiveCamera(fov,1080/1920,10,dist*2.2);cam.position.z=dist;
  const pm=new T.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=.75;
  const k=new T.DirectionalLight(0xffffff,2.1);k.position.set(-500,900,1200);scene.add(k);
  const f=new T.DirectionalLight(0xbcd0ff,.7);f.position.set(900,-200,600);scene.add(f);

  // glossy toy-plastic look: clearcoat, low roughness
  const mat=(c,o={})=>new T.MeshPhysicalMaterial({color:c,metalness:.05,roughness:.28,clearcoat:1,clearcoatRoughness:.12,...o});

  // extrude any 24x24 SVG path (simple-icons, lucide-style filled paths) into a bevelled 3D badge
  const ext=(d,size,depth,m,bev=.06)=>{
    const shapes=new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths.flatMap(p=>SVGLoader.createShapes(p));
    const g=new T.ExtrudeGeometry(shapes,{depth,bevelEnabled:true,bevelThickness:bev*4,bevelSize:bev*2,bevelSegments:5,curveSegments:18});
    g.translate(-12,-12,-depth/2);const s=size/24;g.scale(s,-s,s);
    const p=g.attributes.position.array,n=g.attributes.normal.array; // y flip reverses winding: swap verts 2/3
    for(let i=0;i<p.length;i+=9)for(let c=0;c<3;c++){[p[i+3+c],p[i+6+c]]=[p[i+6+c],p[i+3+c]];[n[i+3+c],n[i+6+c]]=[n[i+6+c],n[i+3+c]]}
    const mesh=new T.Mesh(g,m);scene.add(mesh);return mesh};

  // two-faced coin (e.g. "then vs now", "A vs B"): flip it with ry += PI per side
  const coin=({front='#f2202c',back='#f7931a',frontPath,backPath,R=285,H=34})=>{
    const grp=new T.Group();
    const half=(c,isBack)=>{const pts=[[0,H-12],[R-52,H-12],[R-44,H-4],[R-40,H],[R-10,H],[R-3,H-3],[R,H-10],[R,0]].map(a=>new T.Vector2(...a)).reverse();
      const m=new T.Mesh(new T.LatheGeometry(pts,128),mat(c,{metalness:.35,roughness:.3,side:T.DoubleSide}));m.rotation.x=isBack?-Math.PI/2:Math.PI/2;return m};
    grp.add(half(front),half(back,true));
    const face=(d,z,flip)=>{if(!d)return;const m=ext(d,R*1.45,1.1,mat('#ffffff'),.08);scene.remove(m);m.position.z=z;if(flip)m.rotation.y=Math.PI;grp.add(m)};
    face(frontPath,H+2);face(backPath,-H-2,true);scene.add(grp);return grp};

  const put=(m,{x=540,y=960,s=1,rx=0,ry=0,rz=0,on=true})=>{m.visible=on&&s>.003;m.position.set(x-540,960-y,0);m.scale.setScalar(Math.max(s,.001));m.rotation.set(rx,ry,rz)};
  return{T,mat,ext,coin,put,render:()=>r.render(scene,cam)}}
