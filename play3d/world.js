import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
try {
const api=window.kopitiam3D, host=document.querySelector('.scene');
const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.1,450);
camera.position.set(18,19,23);
const r=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
r.domElement.id='worldCanvas';r.setPixelRatio(Math.min(devicePixelRatio||1,1.45));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.25;host.prepend(r.domElement);
const controls=new OrbitControls(camera,r.domElement);controls.target.set(0,0,0);controls.enableDamping=true;controls.maxPolarAngle=1.35;controls.minPolarAngle=.35;controls.minDistance=7;controls.maxDistance=100;controls.update();
scene.add(new T.HemisphereLight(0xfff4dc,0x657e62,2.2));const sun=new T.DirectionalLight(0xffe1ae,3);sun.position.set(-12,20,9);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:100});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.035;scene.add(sun);
const mat=new Map();function mesh(g,c,x,y,z,p=scene){if(!mat.has(c))mat.set(c,new T.MeshStandardMaterial({color:c,roughness:.88,flatShading:true}));let m=new T.Mesh(g,mat.get(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m}function box(x,y,z,w,h,d,c,p){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p)}function ball(x,y,z,a,b,d,c,p,detail=1){let m=mesh(new T.IcosahedronGeometry(1,detail),c,x,y,z,p);m.scale.set(a,b,d);return m}function cyl(x,y,z,a,b,h,c,p,n=12){return mesh(new T.CylinderGeometry(a,b,h,n),c,x,y,z,p)}let seed=83;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
const cream=0xf3dfae,teal=0x39786b,wood=0x8d5635;
function groupNew(fn){const previous=new Set(scene.children);fn();let g=new T.Group();scene.add(g);for(let o of [...scene.children])if(o!==g&&!previous.has(o))g.add(o);return g}
const roadGroup=groupNew(()=>{
box(0,-.72,7,36,1,22,0x91ad72);box(0,-.19,7,36,.15,22,0x91ad72);
box(0,.03,10.1,36,.16,5.8,0x777a77);for(let i=-17;i<18;i+=3)box(i,.125,10.1,1.5,.012,.09,0xe6d8a5);
for(let z of [6.65,13.55]){box(0,.06,z,36,.15,.8,0x555c58);for(let x=-17;x<18;x+=2){box(x,.15,z,1.8,.1,.55,0x9c9c8e);for(let k=0;k<4;k++)box(x-.65+k*.4,.207,z,.055,.015,.48,0x555c58)}}
for(let z of [5.95,14.3])box(0,.15,z,36,.28,.65,0xc7b79c);
});
function shop(x,col,roof){box(x,.2,-.5,5.6,.4,8,0xbda98b);box(x,2.1,-.5,5.5,3.8,7.7,col);box(x,4.15,-.5,5.85,.32,8,roof);for(let j=0;j<11;j++)box(x-2.5+j*.5,4.38,-.5,.47,.18,8.1,roof);box(x,1.4,3.39,3.7,2.6,.1,0x6c5846);for(let k=0;k<8;k++)box(x-1.6+k*.45,1.4,3.47,.05,2.5,.05,0xa18c70);for(let a of [-1,1]){box(x+a*2.4,1.65,4.3,.35,3,.35,col);box(x+a*1.35,3.35,3.43,.95,.7,.12,0x9ab3a4)}box(x,3.2,4.05,5.7,.25,1.65,roof);box(x,.25,4.2,5.7,.3,1.5,0xcdbda3)}
const leftShop=groupNew(()=>shop(-13,0xd6bd91,0xa86e51));const rightShop=groupNew(()=>shop(13,0xd5c7aa,0x698679));
const streetDetails=groupNew(()=>{
for(let x of [-15,-8,8,15]){cyl(x,1.7,5.7,.065,.09,3.3,0x565b54);box(x,3.3,6.05,.1,.1,.8,0x565b54);box(x,3.23,6.42,.28,.16,.35,0xe8d5a1)}
function bike(x,z){let g=new T.Group();scene.add(g);g.position.set(x,.12,z);for(let a of [-1,1]){let w=cyl(a*.52,.32,0,.31,.31,.13,0x353735,g,16);w.rotation.x=Math.PI/2;let h=cyl(a*.52,.32,.08,.15,.15,.04,0xb8b6a6,g,12);h.rotation.x=Math.PI/2}box(0,.58,0,.75,.25,.3,0x9c4936,g);box(-.12,.79,0,.48,.12,.29,0x403b35,g);box(.43,.91,0,.08,.5,.08,0x777b75,g);box(.43,1.13,0,.1,.08,.45,0x444842,g);return g}bike(-4,6.9);bike(-2.5,6.9);
});
const van=new T.Group();scene.add(van);box(0,.65,0,2.1,.8,.95,0x83a99e,van);box(-.3,1.2,0,1.15,.55,.88,0x83a99e,van);box(-.3,1.23,.45,.86,.32,.04,0xb8d4d4,van);for(let x of [-.65,.65])for(let z of [-.48,.48]){let w=cyl(x,.35,z,.28,.28,.14,0x343a37,van);w.rotation.x=Math.PI/2}van.position.set(-15,.1,11.4);
scene.background=new T.Color(0xb7dcef);scene.fog=new T.FogExp2(0xb7dcef,.013);
camera.far=450;camera.updateProjectionMatrix();
const worldGround=mesh(new T.PlaneGeometry(800,800),0x91ae72,0,-.20,0);worldGround.rotation.x=-Math.PI/2;worldGround.castShadow=false;
const sky=new T.Mesh(new T.SphereGeometry(380,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color(0x78b7e5)},bottom:{value:new T.Color(0xe1e8d4)}},vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vP;uniform vec3 top;uniform vec3 bottom;void main(){float h=clamp(normalize(vP).y*1.7,0.,1.);gl_FragColor=vec4(mix(bottom,top,pow(h,.65)),1.);}'}));scene.add(sky);
for(let i=0;i<32;i++){let a=i*Math.PI*2/32,rad=85+rand()*35;let h=8+rand()*15;let m=ball(Math.cos(a)*rad,-2,Math.sin(a)*rad,15+rand()*14,h,15+rand()*12,[0x8aa899,0x9ab5a5,0x789b91][i%3]);m.castShadow=false;}
for(let i=0;i<45;i++){let a=rand()*6.283,rad=29+rand()*42;let x=Math.cos(a)*rad,z=Math.sin(a)*rad;let h=2.5+rand()*3;let trunk=cyl(x,h*.5-1.2,z,.13,.24,h,0x8b765a);trunk.castShadow=false;let crown=ball(x,h-1,z,1.8+rand(),2+rand()*1.4,1.8+rand(),[0x789d58,0x65934f,0x91ae63][i%3]);crown.castShadow=false;}
for(let i=0;i<18;i++){let x=(i%9-4)*8,z=i<9?-17:24;let h=3+rand()*2;box(x,h/2-.2,z,5.8,h,5.5,[0xd6bd91,0xd5c7aa,0xb9c6a2][i%3]);box(x,h-.05,z,6.2,.35,5.9,[0xa86e51,0x698679,0x927e68][i%3]);for(let j of [-1,1])box(x+j*1.4,h*.65,z+2.78,.9,1,.08,0x8ca59e);}const clouds=[];for(let i=0;i<12;i++){let a=i*6.283/12,rad=55+rand()*75;let g=new T.Group();g.position.set(Math.cos(a)*rad,23+rand()*15,Math.sin(a)*rad);scene.add(g);for(let j=0;j<5;j++){let m=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:0xf8faf5}));m.position.set((j-2)*3.2,rand()*1.4,rand()*2);m.scale.set(4+rand()*2,1.6+rand()*1.1,2.7+rand()*2);g.add(m)}clouds.push({g,x:g.position.x});}
const roadFar=groupNew(()=>{
box(0,.025,10.1,180,.14,5.8,0x777a77);
for(let i=-87;i<88;i+=4){if(Math.abs(i)<18)continue;box(i,.01,10.1,1.6,.012,.09,0xe6d8a5)}
});
function tree(x,z){let g=new T.Group();scene.add(g);g.position.set(x,0,z);cyl(0,1.25,0,.17,.32,2.5,wood,g,7);for(let i=0;i<11;i++){let a=rand()*6.28,rad=rand()*1.4;ball(Math.cos(a)*rad,2.6+rand()*1.1,Math.sin(a)*rad,1.1,1.05,1.05,[0x739d3b,0x9ab94b,0x527e39,0xb2c85a][i%4],g)}}
const leftTrees=groupNew(()=>{tree(-9,-6);tree(-9,3)});const rightTrees=groupNew(()=>{tree(9,-6);tree(9,3)});const rearTree=groupNew(()=>tree(0,-7.2));
function cat(x,z,c,stripe,s,tail){let g=new T.Group();scene.add(g);g.position.set(x,.365,z);g.scale.setScalar(s);let body=new T.Group();g.add(body);ball(0,.76,0,.43,.51,.36,c,body,2);ball(0,1.36,.06,.46,.4,.38,c,body,2);let legs=[],arms=[];for(let a of [-1,1]){let e=mesh(new T.ConeGeometry(.18,.35,5),c,a*.29,1.72,.04,body);e.rotation.z=-a*.2;ball(a*.18,1.39,.4,.048,.065,.035,0x302c25,body,2);for(let j=0;j<2;j++)ball(a*.32,1.43-j*.13,.32,.1,.035,.045,stripe,body);let leg=new T.Group();g.add(leg);leg.position.set(a*.21,.43,0);ball(0,-.17,0,.14,.23,.14,c,leg,2);ball(0,-.35,.07,.16,.08,.21,c,leg,2);legs.push({leg,a});let arm=new T.Group();body.add(arm);arm.position.set(a*.39,.98,.02);ball(a*.04,-.18,0,.13,.25,.14,c,arm,2);arms.push({arm,a});}ball(0,1.27,.44,.065,.04,.035,0xb77c70,body);for(let j=0;j<3;j++)ball((j-1)*.12,1.65,.25,.035,.07,.045,stripe,body);let tg=new T.Group();body.add(tg);tg.position.set(0,.64,-.32);if(tail==='short')ball(0,0,-.08,.18,.18,.19,c,tg);else for(let j=0;j<8;j++)ball(.025*j,j*.075,-j*.065,.105,.11,.11,j%2?stripe:c,tg);g.userData={legs,arms,body,tg};return g}
// Actual game world: every owned tile, fixture, and guest corresponds to the saved simulation.
const CELL=3.5, X=x=>(x-2)*CELL, Z=y=>(y-1.5)*CELL, cellX=x=>Math.floor(x/CELL+2),cellY=z=>Math.floor(z/CELL+1.5);
const shopGroup=new T.Group(), actorGroup=new T.Group();scene.add(shopGroup,actorGroup);
let bounds={minX:0,maxX:3,minY:0,maxY:2},realLand=new Set(),obstacles=[],picks=[],shopKey='',layoutRevision=0;
const pick=(o,x,y,h)=>{o.userData.pick={x,y,h};picks.push(o);return o};
function clearGroup(g){while(g.children.length){const o=g.children[0];o.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material?.userData?.disposable)n.material.dispose()});g.remove(o)}}
function tile(x,y,color,owned,preview=false){let cx=X(x+.5),cz=Z(y+.5);let base=box(cx,owned?.12:.03,cz,CELL-.025,owned?.34:.08,CELL-.025,color,shopGroup);pick(base,x,y,null);if(owned){for(let a=0;a<3;a++)for(let b=0;b<3;b++){let c=box(X(x+(a+.5)/3),.315,Z(y+(b+.5)/3),CELL/3-.025,.07,CELL/3-.025,color,shopGroup);pick(c,x,y,null);}}if(preview){let m=new T.MeshBasicMaterial({color:0xffd76b,transparent:true,opacity:.45,depthWrite:false});m.userData.disposable=true;let a=new T.Mesh(new T.BoxGeometry(CELL-.08,.035,CELL-.08),m);a.position.set(cx,.38,cz);shopGroup.add(a);pick(a,x,y,null)}}
function wall(x,y,side,col){let cx=X(x+.5),cz=Z(y+.5),horizontal=side==='back';let g=new T.Group();shopGroup.add(g);g.position.set(horizontal?cx:X(x),0,horizontal?Z(y):cz);if(!horizontal)g.rotation.y=Math.PI/2;box(0,1.8,0,CELL,2.9,.22,col,g);box(0,.75,.13,CELL,.8,.12,teal,g);box(0,3.34,0,CELL+.05,.28,.55,wood,g);box(-CELL/2+.1,1.8,0,.16,3,.2,wood,g);
 if(horizontal){box(0,2,0.14,2.2,1.25,.10,wood,g);box(0,2,.205,1.98,1.02,.08,0x7ca99c,g);for(let k=-2;k<=2;k++)box(k*.34,2,.27,.055,1.05,.07,wood,g);box(0,2,.28,2.1,.07,.08,wood,g);box(0,1.32,.26,2.45,.13,.38,wood,g)}
 for(let i=0;i<7;i++)box(-1.5+i*.5,3.55,0,.47,.22,.85,i%3===0?0x9e5338:0xb36a48,g)}
function furnitureModel(t,g){
 const B=(x,y,z,w,h,d,c)=>box(x,y,z,w,h,d,c,g), C=(x,y,z,a,b,h,c)=>cyl(x,y,z,a,b,h,c,g), A=(x,y,z,a,b,d,c)=>ball(x,y,z,a,b,d,c,g);
 switch(t){
 case 0:C(0,.85,0,.12,.32,1,wood);C(0,1.36,0,.83,.83,.13,0xe7d8bf);C(.32,1.44,0,.19,.19,.035,0xf2e8d4);B(-.35,1.48,0,.22,.18,.2,0xb97545);for(let a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){let x=Math.cos(a)*1.18,z=Math.sin(a)*1.18;C(x,.56,z,.32,.28,.16,0xb84d35);for(let k=0;k<3;k++)C(x+.2*Math.cos(k*2.094),.36,z+.2*Math.sin(k*2.094),.035,.045,.4,wood)}break;
 case 1:C(0,.65,0,.46,.38,.14,0xb84d35);for(let k=0;k<4;k++)C(Math.cos(k*Math.PI/2)*.3,.36,Math.sin(k*Math.PI/2)*.3,.045,.06,.55,wood);B(0,1.04,-.34,.75,.73,.12,0xb84d35);break;
 case 2:B(0,.9,0,2.5,1.1,1.25,wood);B(0,1.49,0,2.6,.13,1.35,0xc3b6a1);for(let x of [-.65,.65]){C(x,1.59,0,.39,.39,.08,0x393d39);C(x,1.7,0,.31,.24,.2,0x7a827e);C(x,1.82,0,.32,.32,.045,0x9a9c91);C(x,1.88,0,.055,.055,.09,0x454b45)}break;
 case 3:B(0,1.45,0,1.15,2.2,1.2,teal);B(0,1.75,.63,.93,1.3,.07,0xa9c6b4);B(.35,1.6,.70,.08,.35,.07,wood);break;
 case 4:C(0,.46,0,.32,.44,.25,0x507469);C(0,1.35,0,.07,.09,1.5,0x697b6f);let m=C(0,2.2,0,.54,.54,.17,0x688d7c);m.rotation.x=Math.PI/2;for(let k=0;k<3;k++){let a=k*2.094;let blade=B(Math.cos(a)*.19,2.2+Math.sin(a)*.19,.12,.43,.17,.06,cream);blade.rotation.z=a}break;
 case 5:C(0,.65,0,.40,.25,.65,0xb86b47);for(let k=0;k<7;k++){let a=k*.897;A(Math.cos(a)*.3,1.2,Math.sin(a)*.3,.18,.48,.14,0x477e42)}break;
 case 6:B(0,.9,0,2,1.1,1.15,wood);B(0,1.5,0,2.1,.14,1.2,0xe5c79a);B(0,1.72,0,.65,.32,.48,0x605c49);B(0,1.84,.248,.47,.18,.03,0x9ab99d);break;
 case 7:B(0,1.12,0,1.6,1.6,.85,wood);for(let y of [.65,1.15,1.65])B(0,y,.44,1.45,.08,.045,cream);break;
 case 8:C(0,.45,0,.35,.4,.25,wood);C(0,1.3,0,.09,.12,1.5,wood);let f=C(0,2.15,0,.48,.48,.16,wood);f.rotation.x=Math.PI/2;let d=C(0,2.15,.10,.4,.4,.035,cream);d.rotation.x=Math.PI/2;B(0,2.29,.13,.05,.27,.04,0x4a4b40);B(.10,2.15,.13,.2,.05,.04,0x4a4b40);break;
 case 9:C(0,.48,0,.25,.35,.25,wood);C(0,1.53,0,.065,.08,2.4,wood);A(0,2.55,0,.38,.48,.38,0xb84d35);C(0,2.91,0,.22,.22,.10,wood);C(0,2.10,0,.19,.19,.1,wood);break;
 case 10:B(0,.85,0,1.4,1.05,.65,wood);for(let x of [-.43,0,.43]){C(x,1.53,0,.17,.13,.3,0xb86b47);A(x,1.78,0,.21,.24,.23,0x85a657)}break;
 case 11:B(0,.65,0,1.6,.6,.85,wood);B(0,1.32,0,1.6,.75,.85,0x93c7c1);B(0,1.72,0,1.72,.08,.94,teal);A(.27,1.34,.25,.24,.10,.08,0xf3b264);A(-.33,1.45,-.18,.19,.08,.07,0xf3e3af);break;
 }
}
function footprint(t,r){let dims=[[1.52,1.52],[.5,.5],[1.3,.68],[.6,.65],[.55,.55],[.42,.42],[1.08,.62],[.83,.48],[.5,.45],[.4,.4],[.72,.38],[.85,.48]][t]||[.6,.6];return r%2?[dims[1],dims[0]]:dims}
function addFurniture(i,ghost=false,selected=false){const g=new T.Group();g.position.set(X(i.x+.5),0,Z(i.y+.5));g.rotation.y=(i.r||0)*Math.PI/2;shopGroup.add(g);furnitureModel(i.t,g);
 if(ghost){g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.52;o.material.depthWrite=false;o.material.userData.disposable=true;o.castShadow=false}})}
 else{pick(g,i.x,i.y,{kind:'item',id:i.id});let [w,d]=footprint(i.t,i.r);obstacles.push([g.position.x,g.position.z,w,d]);}
 if(ghost||selected){let m=new T.MeshBasicMaterial({color:0xffd464,transparent:true,opacity:.35,depthWrite:false});m.userData.disposable=true;let circle=new T.Mesh(new T.CircleGeometry(1.56,28),m);circle.rotation.x=-Math.PI/2;circle.position.y=.38;g.add(circle)}
}
function fit(reset=false){let b=bounds,center=new T.Vector3(X((b.minX+b.maxX+1)/2),0,Z((b.minY+b.maxY+1)/2));let d=Math.max(1,(b.maxX-b.minX+1)/4,(b.maxY-b.minY+1)/3);controls.target.copy(center);camera.position.copy(center).add(new T.Vector3(18*d,19*d,23*d));controls.update()}
function rebuild(st){let s=st.s;if(!s)return;let key=JSON.stringify([s.land,s.items.map(i=>[i.id,i.x,i.y,i.t,i.r]),s.floor,s.wall,st.tab,st.buildPreview,st.selection]);if(key===shopKey)return;
 const previous=shopKey;shopKey=key;clearGroup(shopGroup);picks=[];obstacles=[];realLand=new Set(s.land);layoutRevision++;
 const land=s.land.map(k=>k.split(',').map(Number)),old=bounds;bounds={minX:Math.min(...land.map(a=>a[0])),maxX:Math.max(...land.map(a=>a[0])),minY:Math.min(...land.map(a=>a[1])),maxY:Math.max(...land.map(a=>a[1]))};
 const p=st.tab==='build'?st.buildPreview:null,floor=api.getFloorColors()[p?.kind==='floor'?p.t:s.floor],w=api.getWallColors()[p?.kind==='wall'?p.t:s.wall][1];
 for(const [x,y] of land){tile(x,y,(x+y)%2?floor[1]:floor[2],true);if(!realLand.has(x+','+(y-1)))wall(x,y,'back',w);if(!realLand.has((x-1)+','+y))wall(x,y,'left',w);
  if(!realLand.has(x+','+(y+1))){for(let n=0;n<4;n++){let a=box(X(x+(n+.5)/4),3.25,Z(y+1)-.16,CELL/4-.02,.13,1.05,n%2?cream:teal,shopGroup);a.rotation.x=.18}}}
 if(st.tab==='build'){let extras=new Set();for(const [x,y] of land)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){let u=x+a,v=y+b,k=u+','+v;if(!realLand.has(k)&&u>=-7&&u<=10&&v>=-7&&v<=10)extras.add(k)}for(const k of extras){let [x,y]=k.split(',').map(Number);tile(x,y,0xa4c58a,false,p?.kind==='land'&&p.x===x&&p.y===y)}}
 for(let i of s.items)addFurniture(i,false,st.tab==='build'&&st.selection===i.id);
 if(p?.kind==='furniture'&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&realLand.has(p.x+','+p.y)&&!s.items.some(i=>i.x===p.x&&i.y===p.y))addFurniture({...p,r:0},true);
 const left=Math.min(0,bounds.minX)*CELL,right=Math.max(0,bounds.maxX-3)*CELL,front=Math.max(0,bounds.maxY-2)*CELL,back=Math.min(0,bounds.minY)*CELL;
 leftShop.position.x=left;rightShop.position.x=right;leftTrees.position.x=left;rightTrees.position.x=right;rearTree.position.z=back;roadGroup.position.z=front;roadFar.position.z=front;streetDetails.position.z=front;
 if(!previous)fit(); // keep current view after a build, letting players zoom out themselves
}
// Original clay cat atlas — no new character artwork. Transparent billboards keep the approved appearance.
const catTextures=new Map(),iconTextures=new Map(),actors=new Map(),fixtureMarks=new Map();
const img=new Image();img.onload=()=>{for(let i=0;i<16;i++){let cv=document.createElement('canvas'),cw=Math.floor(img.width/4),ch=Math.floor(img.height/4);cv.width=cw;cv.height=ch;let c=cv.getContext('2d');c.drawImage(img,(i%4)*cw,Math.floor(i/4)*ch,cw,ch,0,0,cw,ch);let d=c.getImageData(0,0,cw,ch).data,l=cw,r=0,t=ch,b=0;for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(d[(y*cw+x)*4+3]>190){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}if(r<=l||b<=t)continue;let crop=document.createElement('canvas');crop.width=r-l+1;crop.height=b-t+1;crop.getContext('2d').drawImage(cv,l,t,crop.width,crop.height,0,0,crop.width,crop.height);let tex=new T.CanvasTexture(crop);tex.colorSpace=T.SRGBColorSpace;catTextures.set(i,{tex,ratio:crop.width/crop.height})}};img.src=new URL('../assets/cats.webp',import.meta.url).href;
function iconTex(text){if(iconTextures.has(text))return iconTextures.get(text);let cv=document.createElement('canvas');cv.width=cv.height=128;let c=cv.getContext('2d');c.fillStyle='#fff9e7';c.beginPath();c.arc(64,58,51,0,Math.PI*2);c.fill();c.strokeStyle='#b6a483';c.lineWidth=5;c.stroke();c.font='bold 56px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#41674a';c.fillText(text,64,58);let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;iconTextures.set(text,tex);return tex}
const stageIcons={new:'!',accepted:'🍳',cook:'♨',manual:'♨',ready:'✓',deliver:'🍽',eat:'🍜',pay:'RM',cash:'RM',dirty:'🧹',clean:'🧹'};
function actor(key,index,guest=false){if(actors.has(key))return actors.get(key);let color=[0xb7b9b7,0x8d7964,0xe5a05a][index]||0xb9ac96,scale=[.93,1.25,.72][index]||.88;
 let root=new T.Group();actorGroup.add(root);let model=cat(0,0,color,0x775c48,scale,index===0?'short':'long');root.add(model);model.position.set(0,0,0);let h=guest?1.35:[1.75,1.65,1.5][index]||1.55,rad=guest?.42:[.60,.76,.48][index]||.53;
 let sprite=new T.Sprite(new T.SpriteMaterial({transparent:true,alphaTest:.16,depthWrite:true,toneMapped:false}));sprite.center.set(.5,0);sprite.visible=false;root.add(sprite);let shadow=new T.Mesh(new T.CircleGeometry(rad*.8,22),new T.MeshBasicMaterial({color:0x51412e,transparent:true,opacity:.17,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.005;root.add(shadow);
 let icon=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false,toneMapped:false}));icon.scale.set(.86,.86,1);icon.position.y=h+.40;icon.renderOrder=4;icon.visible=false;root.add(icon);
 const a={key,index,guest,root,model,sprite,icon,shadow,h,rad,x:NaN,z:NaN,path:[],lastPlan:0,goal:null,phase:0,revision:-1};actors.set(key,a);return a}
function showArt(a){let t=catTextures.get(a.index);if(t&&!a.sprite.visible){a.sprite.material.map=t.tex;a.sprite.material.needsUpdate=true;a.sprite.scale.set(a.h*t.ratio,a.h,1);a.sprite.visible=true;a.model.visible=false}}
function setIcon(a,text){a.icon.visible=!!text;if(text&&text!==a.iconText){a.iconText=text;a.icon.material.map=iconTex(text);a.icon.material.needsUpdate=true}}
function removeActor(k){let a=actors.get(k);a.root.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o===a.sprite||o===a.icon||o===a.shadow)o.material.dispose()});actorGroup.remove(a.root);actors.delete(k)}
// Visual navigation on the expanded tile grid: static footprints plus other cats. Walking follows actual tasks.
function staticClear(x,z,rad){if(!realLand.has(cellX(x)+','+cellY(z)))return false;for(let a of [0,Math.PI/2,Math.PI,Math.PI*1.5])if(!realLand.has(cellX(x+rad*Math.cos(a))+','+cellY(z+rad*Math.sin(a))))return false;return !obstacles.some(([a,b,w,d])=>Math.hypot(Math.max(0,Math.abs(x-a)-w),Math.max(0,Math.abs(z-b)-d))<rad)}
function actorClear(x,z,a,others=true){return staticClear(x,z,a.rad)&&(!others||[...actors.values()].every(b=>a===b||!Number.isFinite(b.x)||Math.hypot(x-b.x,z-b.z)>=a.rad+b.rad+.05))}
function sweep(x,z,x2,z2,a,others=true){let n=Math.max(1,Math.ceil(Math.hypot(x2-x,z2-z)/.15));for(let j=0;j<=n;j++)if(!actorClear(x+(x2-x)*j/n,z+(z2-z)*j/n,a,others))return false;return true}
const GRID=.35;
function nearestClear(tx,tz,a){let best=null,d=Infinity;for(const k of realLand){let [x,y]=k.split(',').map(Number);for(let i=1;i<10;i++)for(let j=1;j<10;j++){let u=X(x)+i*GRID,v=Z(y)+j*GRID,q=Math.hypot(u-tx,v-tz);if(q<d&&actorClear(u,v,a)){best=[u,v];d=q}}}return best}
function route(a,tx,tz){let start=[Math.round(a.x/GRID),Math.round(a.z/GRID)],startK=start.join(','),queue=[start],map=new Map([[startK,null]]),best=start,bestD=Infinity;
 // Pick the nearest grid point reachable from current position, not a point behind a fixture.
 let found=false,initial=Infinity;for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++){let x=start[0]+dx,z=start[1]+dz,d=Math.hypot(x*GRID-a.x,z*GRID-a.z);if(d<initial&&sweep(a.x,a.z,x*GRID,z*GRID,a)){best=[x,z];initial=d;found=true}}if(!found)return [];
 start=best;queue=[start];map=new Map([[start.join(','),null]]);
 for(let i=0;i<queue.length&&i<9000;i++){let p=queue[i],x=p[0]*GRID,z=p[1]*GRID,d=Math.hypot(x-tx,z-tz);if(d<bestD){bestD=d;best=p}if(d<.25)break;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){let q=[p[0]+u,p[1]+v],k=q.join(',');if(map.has(k)||!sweep(x,z,q[0]*GRID,q[1]*GRID,a))continue;map.set(k,p);queue.push(q)}}
 let path=[];for(let p=best;p;p=map.get(p.join(',')))path.unshift([p[0]*GRID,p[1]*GRID]);if(!path.length)return [];
 // Remove needless corners using the same swept clearance checks.
 let result=[],x=a.x,z=a.z;while(path.length){let i=path.length-1;while(i>0&&!sweep(x,z,...path[i],a))i--;if(!sweep(x,z,...path[i],a))break;let p=path[i];result.push(p);[x,z]=p;path=path.slice(i+1)}return result;
}
function placeActor(a,tx,tz){let p=nearestClear(tx,tz,a);if(p){[a.x,a.z]=p;a.root.visible=true;return true}a.root.visible=false;return false}
function updateActor(a,tx,tz,dt,now){showArt(a);if(!Number.isFinite(a.x)||!staticClear(a.x,a.z,a.rad)){if(!placeActor(a,tx,tz))return;a.path=[]}a.root.visible=true;
 let moved=0;
 if(!a.guest&&dt>0){
  if((a.revision!==layoutRevision||!a.goal||Math.hypot(a.goal[0]-tx,a.goal[1]-tz)>.65||(!a.path.length&&now-a.lastPlan>1800))&&now-a.lastPlan>550&&Math.hypot(a.x-tx,a.z-tz)>.38){a.path=route(a,tx,tz);a.lastPlan=now;a.goal=[tx,tz];a.revision=layoutRevision}
  let p=a.path[0];if(p){let dx=p[0]-a.x,dz=p[1]-a.z,d=Math.hypot(dx,dz),m=Math.min(d,dt*([2.0,1.8,2.4][a.index]||2));if(d<.035)a.path.shift();else if(sweep(a.x,a.z,a.x+dx/d*m,a.z+dz/d*m,a)){a.x+=dx/d*m;a.z+=dz/d*m;moved=m;a.model.rotation.y=Math.atan2(dx,dz);a.facing=Math.sign(dx+dz*.3)||1}else{a.path=[];}}
 }
 a.phase+=moved*9;a.root.position.set(a.x,.37,a.z);a.sprite.material.rotation=moved?Math.sin(a.phase)*.028:0;a.model.userData.legs?.forEach(({leg,a:side})=>{leg.rotation.x=moved?Math.sin(a.phase+(side>0?0:Math.PI))*.3:0});a.model.userData.arms?.forEach(({arm,a:side})=>arm.rotation.x=moved?-Math.sin(a.phase+(side>0?0:Math.PI))*.23:0);
}
function syncActors(st,dt,now){let s=st.s,live=new Set();if(!s){for(let k of actors.keys())removeActor(k);return}
 // Guests claim a chair-side position first; employees subsequently path around them.
 for(const o of s.orders){if(['dirty','clean'].includes(o.stage))continue;let item=s.items.find(i=>i.id===o.table);if(!item)continue;let key='g'+o.id,a=actor(key,3+(o.customer||0),true);live.add(key);a.hit={kind:'order',id:o.id};a.tile=[item.x,item.y];updateActor(a,X(item.x+.5)+1.6,Z(item.y+.5),0,now);setIcon(a,stageIcons[o.stage]);}
 for(let w of s.workers){let key='w'+w.id,a=actor(key,w.id<=3?w.id-1:3+(w.id%10));live.add(key);a.hit={kind:'worker',id:w.id};let p=api.getWorkerPosition(w);updateActor(a,X(p.x),Z(p.y),dt,now);a.tile=[cellX(a.x),cellY(a.z)];setIcon(a,w.task?.type==='cook'?'♨':w.task?.type==='deliver'?'🍽':w.task?.type==='cash'?'RM':w.task?.type==='clean'?'🧹':'');}
 for(let k of actors.keys())if(!live.has(k))removeActor(k)
}
function syncFixtures(st){
 let state=st.s,active=new Set();
 if(state&&st.tab!=='build'){
  for(const i of state.items){
   const o=i.t===2?state.orders.find(o=>o.stove===i.id&&['ready','cook','manual'].includes(o.stage)):i.t===6?state.orders.find(o=>o.stage==='pay'):i.t===0?state.orders.find(o=>o.table===i.id&&['dirty','clean'].includes(o.stage)):null;
   if(!o)continue;let key=i.id,text=i.t===2?(o.stage==='ready'?'✓':'♨'):i.t===6?'RM':'🧹';active.add(key);
   let mark=fixtureMarks.get(key);if(!mark){mark=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false,toneMapped:false}));mark.scale.set(.90,.90,1);mark.renderOrder=5;scene.add(mark);fixtureMarks.set(key,mark)}
   if(mark.userData.text!==text){mark.material.map=iconTex(text);mark.material.needsUpdate=true;mark.userData.text=text}
   mark.position.set(X(i.x+.5),2.35,Z(i.y+.5));mark.userData.pick={x:i.x,y:i.y,h:i.t===2?{kind:'stove',id:i.id}:i.t===6?{kind:'reg',id:i.id}:{kind:'order',id:o.id}};
  }
 }
 for(const [k,mark] of fixtureMarks)if(!active.has(k)){scene.remove(mark);mark.material.dispose();fixtureMarks.delete(k)}
}
// A tap raycasts a real floor, fixture or character; orbit and pinch never purchase anything.
const ray=new T.Raycaster(),mouse=new T.Vector2();let held=new Map(),tap=null;
r.domElement.addEventListener('pointerdown',e=>{held.set(e.pointerId,[e.clientX,e.clientY]);if(held.size===1)tap=[e.clientX,e.clientY];else tap=null});
r.domElement.addEventListener('pointermove',e=>{if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>8)tap=null});
r.domElement.addEventListener('pointercancel',()=>{held.clear();tap=null});
r.domElement.addEventListener('pointerup',e=>{held.delete(e.pointerId);if(!tap||held.size){tap=null;return}tap=null;const st=api.getState();if(!st.s)return;const rect=r.domElement.getBoundingClientRect();mouse.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(mouse,camera);
 let objects=picks.slice();if(st.tab!=='build'){for(let a of actors.values())if(a.root.visible)objects.push(a.root);objects.push(...fixtureMarks.values())}
 let hit=ray.intersectObjects(objects,true)[0];if(!hit)return;
 let node=hit.object;while(node&&node!==scene){if(node.userData.pick){let p=node.userData.pick;api.click(p.x,p.y,p.h);return}let a=[...actors.values()].find(a=>a.root===node);if(a){api.click(...a.tile,a.hit);return}node=node.parent}
});
let time=0,last=performance.now(),lastSize=[0,0];
function resize(){const w=host.clientWidth,h=host.clientHeight;if(w&&h&&(w!==lastSize[0]||h!==lastSize[1])){lastSize=[w,h];camera.aspect=w/h;camera.updateProjectionMatrix();r.setSize(w,h,false)}}
let cameraButtons=document.querySelectorAll('.camera button');cameraButtons[0].onclick=()=>camera.position.lerp(controls.target,.16);cameraButtons[1].onclick=()=>camera.position.lerp(controls.target,-.16);cameraButtons[2].onclick=()=>fit(true);
api.setActive();r.setAnimationLoop(now=>{try{resize();let st=api.getState(),dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(st.s){rebuild(st);syncActors(st,st.speed?dt:0,now);syncFixtures(st);if(st.speed)time+=dt;let night=st.s.dayPhase==='closed'||st.s.min>1140;sun.intensity=night?1.55:3;van.position.set(((time*1.8+15)%36)-18,.1,11.4+roadGroup.position.z);clouds.forEach(o=>o.g.position.x=o.x+Math.sin(time*.018)*5)}else{syncActors(st,0,now);syncFixtures(st);if(shopGroup.children.length){clearGroup(shopGroup);shopKey='';picks=[]}}controls.update();r.render(scene,camera)}catch(e){console.error('3D render fallback',e);r.setAnimationLoop(null);r.domElement.remove();window.world3DActive=false;document.getElementById('map').style.display='';document.getElementById('worldFallback').classList.remove('hidden');api.setFallback('3D 渲染错误：'+(e?.message||String(e))+'。请截图反馈。')}});

} catch (e) {
 console.error('3D world initialization failed:', e);
 const box=document.getElementById('worldFallback');
 if(box){box.classList.remove('hidden');box.textContent='3D 场景初始化错误：'+(e?.stack||e?.message||String(e));}
 const map=document.getElementById('map');if(map)map.style.display='';
}
