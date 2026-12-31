/* 禮盒立體預覽：閉盒、開盒、爆炸圖、俯視。單位 mm */
(()=>{
const cv=document.getElementById('v3'),lay=document.getElementById('lb'),stage=document.getElementById('stage');if(!window.THREE||!cv)return;
let R3;try{R3=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true})}catch{stage.classList.add('no3d');return}
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=(x,y=0,z=0)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z,'YXZ')),PI=Math.PI;
R3.outputEncoding=THREE.sRGBEncoding;R3.physicallyCorrectLights=false;R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFShadowMap;R3.setPixelRatio(Math.min(devicePixelRatio||1,2));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,1,20,9000);
/* 攝影棚環境光：上方與左側柔光箱，讓玻璃和燙金有反光 */
{const e=new THREE.Scene(),b=(w,h,d,c,x,y,z,k=1)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));q.position.set(x,y,z);e.add(q)};
b(40,40,40,'#4a2a22',0,0,0,.55);b(14,.2,8,'#fff2df',-3,14,2,4.6);b(.2,12,5,'#fff6ea',-15,3,3,5);b(.2,10,2,'#ffe3c4',15,4,-3,3.2);b(9,5,.2,'#ffe9d2',2,8,17,2.2);b(40,.2,40,'#c8351f',0,-9,0,.5);
const g=new THREE.PMREMGenerator(R3);sc.environment=g.fromScene(e,.035).texture}
sc.add(new THREE.HemisphereLight(0xfff1e2,0x8a2418,.36));
const key=new THREE.DirectionalLight(0xffecd6,.86);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=5;key.shadow.bias=-.0008;key.shadow.normalBias=1.6;sc.add(key,key.target);const fil=new THREE.DirectionalLight(0xfff0de,0);fil.position.set(-300,260,900);sc.add(fil);
const fm=new THREE.ShadowMaterial({color:0x3a0204,opacity:.34}),fl=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000),fm);fl.rotation.x=-PI/2;fl.position.y=-3;fl.receiveShadow=true;sc.add(fl);
const leaf=new THREE.Group();
/* 紙紋與絨布紋 */
const grain=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);let s=n;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<65536;i++){const v=f(r,i%256,i>>8);d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const PAP=grain(7,r=>150+r()*70+r()*30),VEL=grain(99,r=>90+r()*165);PAP.repeat.set(3,2.4);VEL.repeat.set(5,4);
const lin=h=>new THREE.Color(h).convertSRGBToLinear(),mat=(h,o={})=>{const m=new THREE.MeshStandardMaterial({roughness:.62,side:THREE.DoubleSide,envMapIntensity:.32,bumpMap:PAP,bumpScale:.35,...o});m.color=lin(h);return m};
const TC={},tex=k=>TC[k]||(TC[k]=(()=>{const t=new THREE.TextureLoader().load(window.TEX[k],()=>rend());t.encoding=THREE.sRGBEncoding;t.anisotropy=R3.capabilities.getMaxAnisotropy();return t})());
const pm=(k,o={})=>new THREE.MeshStandardMaterial({map:tex(k),roughness:.52,envMapIntensity:.5,...o});
const box=(w,h,d,m,x=0,y=0,z=0)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q};
const face=(w,d,m,up=1,u0=0,u1=1)=>{const g=new THREE.PlaneGeometry(w,d),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)?u1:u0);const q=new THREE.Mesh(g,m);q.rotation.x=up>0?-PI/2:PI/2;q.receiveShadow=true;return q};
/* 圓角商品盒 */
function rbox(w,h,d,m){const s=new THREE.Shape(),r=1.6,a=w/2-1,b=d/2-1;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const g=new THREE.ExtrudeGeometry(s,{depth:h-2,bevelEnabled:true,bevelSize:1,bevelThickness:1,bevelSegments:3,curveSegments:5});g.translate(0,0,-(h-2)/2);const q=new THREE.Mesh(g,m);q.rotation.x=-PI/2;q.castShadow=q.receiveShadow=true;return q}
const SIL={diff:[.765,.5,.468],cand:[.862,.471,.14],spray:[.7,.5,.275]};
/* 瓶子：直立建模，正面朝 +z */
function bottle(t){const[top,b,c]=SIL[t.k],w=t.rot?t.l:t.w,h=t.rot?t.w:t.l,P=[[0,0],[b*w-2.6,0],[b*w-.8,.8],[b*w,2.8]];
 if(t.k==='spray')for(let i=0;i<=12;i++){const v=i/12;P.push([(c+(.5-c)*Math.sqrt(1-v*v))*w,(top-.15+.15*v)*h])}else P.push([.5*w,top*h-2.4],[.5*w-.7,top*h-.6],[.5*w-2.4,top*h]);
 if(t.k==='cand')for(let i=0;i<=14;i++){const a=i/14,k=a<.22?.095-.03*Math.sin(a/.22*PI):.14*Math.sqrt(Math.max(0,1-Math.pow((a-.61)/.4,2)))+.004;P.push([k*w,(top+(1-top)*a)*h])}else if(t.k==='diff')for(let i=0;i<=10;i++){const a=i/10;P.push([(.3+.168*Math.sqrt(1-(1-a)*(1-a)))*w,(top+(1-top)*(.03+.93*a))*h])}
 if(t.k==='diff')P.push([c*w-.4,h-.6],[c*w-1.6,h]);if(t.k==='spray')P.push([c*w,top*h],[c*w,h-1.4],[c*w-.5,h-.4],[c*w-1.6,h]);
 P.push([0,h]);const g=new THREE.LatheGeometry(P.map(p=>new THREE.Vector2(Math.max(0,p[0]),p[1])),72),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,Math.min(.985,Math.max(.015,p.getX(i)/w+.5)),Math.min(.995,Math.max(.005,p.getY(i)/h)));const N=g.attributes.normal,tp={cand:[0.64,0.66],diff:[.3,.9],spray:[.42,.93]}[t.k];for(let i=0;i<p.count;i++)if(N.getY(i)>.72&&!(t.k==='spray'&&p.getY(i)<h*.8)&&!(t.k==='cand'&&p.getY(i)>h*.88))u.setXY(i,tp[0],tp[1]);
 const q=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({map:tex(t.k),roughness:.34,clearcoat:t.k==='diff'?.35:.5,clearcoatRoughness:.1,envMapIntensity:.36}));q.castShadow=q.receiveShadow=true;q.position.y=-h/2;const o=new THREE.Group();o.add(q);o.userData.H=h;o.quaternion.copy(Q(0,t.rot?-PI/2:0).multiply(Q(-PI/2)));return o}
function item(t){if(SIL[t.k])return bottle(t);const g=new THREE.Group();if(t.k==='reed'){const m=mat('#201815',{roughness:.8,bumpMap:null}),b=mat('#c9a66b',{roughness:.3,metalness:.9,bumpMap:null});for(let i=0;i<9;i++){const q=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,t.w,12),m);q.rotation.z=PI/2;q.position.set((i*7%5)-2,(i%3)*2.9-2.9,((i/3|0)-1)*3.4);q.castShadow=true;g.add(q)}g.add(box(6,10.6,11.4,b));g.userData.H=9;return g}
 const k=t.k==='box'?'coil':'inc';g.add(rbox(t.w,t.h,t.l,mat(k==='coil'?'#8d1220':'#8a1a26')));const f=face(t.w-1.6,t.l-1.6,pm(k));f.position.y=t.h/2+.12;g.add(f);
 if(k==='coil'){const r=mat('#b01c2b',{roughness:.35,bumpMap:null});g.add(box(t.w-7,.5,.4,mat('#3d0810'),0,0,t.l/2+.1));const q=box(10,7,.8,r,0,-3,t.l/2+3);q.rotation.x=.35;g.add(q)}g.userData.H=t.h;return g}
const quat=r=>{const s=new THREE.Shape(),d=.328,q=1-d;let f=1;for(let k=0;k<4;k++){const c=k*PI/2,a=Math.acos((.61-d)/q);for(let i=0;i<=28;i++){const e=c-a+2*a*i/28;s[f?'moveTo':'lineTo']((d*Math.cos(c)+q*Math.cos(e))*r,(d*Math.sin(c)+q*Math.sin(e))*r);f=0}}s.closePath();return s};
/* 燙金／立體扣：金屬反光 */
function medal(r,h){const g=new THREE.ExtrudeGeometry(quat(r),{depth:h,bevelEnabled:true,bevelSize:.6,bevelThickness:.6,bevelSegments:3}),q=new THREE.Mesh(g,mat('#d2a558',{roughness:.26,metalness:1,envMapIntensity:1.1,bumpMap:null}));q.castShadow=q.receiveShadow=true;const o=new THREE.Group(),f=new THREE.Mesh(new THREE.PlaneGeometry(2*r,2*r),pm('foil',{alphaTest:.5,roughness:.36,metalness:.32,envMapIntensity:.75}));f.position.z=h+.85;f.receiveShadow=true;o.add(q,f);o.rotation.x=-PI/2;return o}
let root=null,O=null,PT=[],LB=[],mode='open',a=1,x=0,yaw=-.3,pit=1,cur={a:1,x:0,yaw:-.3,pit:1};
const part=(o,p,q)=>{PT.push({o,p0:o.position.clone(),q0:o.quaternion.clone(),p1:p,q1:q||o.quaternion.clone()});return o};
const EN={diff:'Reed diffuser',cand:'Scented candle',spray:'Room spray',coil2:'Coil incense',coil4:'Coil incense',inc:'Stick incense',reed:'Reed sticks'},SZ={diff:'Ø60 × 108 mm',cand:'Ø87 × 118 mm',spray:'50 ml　Ø44 × 104 mm',coil2:'96 × 95 × 65 mm',coil4:'96 × 95 × 65 mm',inc:'225 × 64 × 25 mm',reed:'長 200 mm'};
function walls(g,W,D,H,t,m,y=0){g.add(box(W,H,t,m,0,y+H/2,D/2-t/2),box(W,H,t,m,0,y+H/2,-D/2+t/2),box(t,H,D-2*t,m,W/2-t/2,y+H/2,0),box(t,H,D-2*t,m,-W/2+t/2,y+H/2,0))}
function build(){if(root)sc.remove(root);root=new THREE.Group();PT=[];LB=[];const B=BOXES[O.box],W=B.W,D=B.D,H=B.H,pr=O.kind!=='s',door=O.kind==='d',drw=O.kind==='w',out=mat(pr?'#6f1220':'#a8121f'),inn=mat('#7d1424',{roughness:.8}),r=W*.19,hh=H*.5;
 const base=new THREE.Group();base.add(box(W-1,2,D-1,out,0,1,0));walls(base,W,D,H,2.4,out);root.add(base);
 /* 內襯 */
 const iH=H-46,items=O.items,L=layout(items,B),vm=mat('#651526',{roughness:.96,bumpMap:VEL,bumpScale:.5,envMapIntensity:.25}),dk=mat('#2c0911',{roughness:1,bumpMap:VEL,bumpScale:.5,envMapIntensity:.12}),ins=new THREE.Group(),s=new THREE.Shape(),X=v=>v-B.iw/2,Z=v=>v-B.id/2,ew=B.iw/2-.6,ed=B.id/2-.6;
 s.moveTo(-ew,-ed);s.lineTo(ew,-ed);s.lineTo(ew,ed);s.lineTo(-ew,ed);s.closePath();ins.position.y=2;root.add(ins);walls(ins,ew*2,ed*2,iH-1.2,1.2,vm);ins.add(box(ew*2-2.6,.8,ed*2-2.6,dk,0,.4,0));
 const ps=[];
 for(const t of L.it){const[w,l]=holeOf(t,items),px=X(t.x+t.w/2),pz=Z(t.y+t.l/2),p=new THREE.Path();p.moveTo(px-w/2,-pz-l/2);p.lineTo(px-w/2,-pz+l/2);p.lineTo(px+w/2,-pz+l/2);p.lineTo(px+w/2,-pz-l/2);p.closePath();s.holes.push(p);
  const bot=t.k==='reed'?iH-9:Math.max(2,iH-.6*t.h),d=Math.min(28,iH-(SIL[t.k]?2:bot));if(t.k!=='reed')for(const k of[-1,1])ins.add(box(.8,d,l,vm,px+k*w/2,iH-d/2,pz),box(w,d,.8,vm,px,iH-d/2,pz+k*l/2));ins.add(box(w-2,Math.max(1,bot),l-2,dk,px,Math.max(1,bot)/2,pz));
  const i=item(t);i.position.set(px,2+bot+(t.k==='reed'?4.6:t.h/2),pz);root.add(i);ps.push([t,i])}
 const pl=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false}),vm);pl.rotation.x=-PI/2;pl.position.y=iH-1.2;pl.castShadow=pl.receiveShadow=true;ins.add(pl);
 /* 爆炸位置：盒身 → 內襯 → 平放商品 → 直立商品 → 盒蓋 */
 const yI=H+H*.42,yT=yI+iH;part(ins,V(0,yI,0));
 ps.sort((p,q)=>(q[0].k==='reed')-(p[0].k==='reed'));const st=ps.filter(([t])=>SIL[t.k]||t.k==='box'),fl2=ps.filter(([t])=>!SIL[t.k]&&t.k!=='box'),fw=st.reduce((q,[t])=>q+(t.rot?t.l:t.w),0),gp=Math.max(16,Math.min(44,(W*1.02-fw)/(st.length+1)));let cx=-(fw+gp*(st.length-1))/2,yS=yT+34;
 for(const[t,i]of fl2){const inc=t.k==='strip';part(i,V(0,yS+(inc?26:4),inc?18:D*.36),Q(inc?.7:0,inc?-.12:0));yS+=inc?66:22}
 yS+=4;for(const[t,i]of st){const w=t.rot?t.l:t.w,h=t.k==='box'?95:i.userData.H;part(i,V(cx+w/2,yS+h/2,0),t.k==='box'?Q(0,-.34).multiply(Q(PI/2)):Q(0,-.34));cx+=w+gp}
 const yP=items.includes('cand')?118:items.includes('diff')?108:104,yL=yS+yP+D*.2+30;
 if(door){const e=2.6,mk=s=>{const w=new THREE.Group(),L=W/2+e,L2=L-.7,h=new THREE.Group();h.add(box(2.2,hh+1,D+2*e,out,-s*1.1,hh/2+.5,0),box(L2,2.2,D+2*e,out,-s*L2/2,hh+1.2,0));for(const k of[-1,1])h.add(box(L2,hh,2.2,out,-s*L2/2,hh/2,k*(D/2+e-1.1)));
   const f=face(L2,D+2*e,pm('bg'),1,s<0?0:.5,s<0?.5:1);f.position.set(-s*L2/2,hh+2.45,0);h.add(f);const b=face(L-3,D-2,inn,-1);b.position.set(-s*L/2,hh-.2,0);h.add(b);w.add(h);w.position.set(s*(W/2+e),H-hh,0);root.add(w);w.userData.h=h;part(w,V(s*(W/2+e+W*.09),yL,0),Q(.2,0,-s*.1));return w};
  walls(base,W+2*e,D+2*e,H-hh-.6,2.4,out);base.add(box(W+2*e,2,D+2*e,out,0,0,0));const l=mk(-1),q=mk(1),c=medal(r,4.5),cw=new THREE.Group();cw.add(c);cw.position.set(W/2+e,hh+2.7,0);l.userData.h.add(cw);part(cw,V(W/2+e+W*.09,hh+W*.2,10),Q(.42));root.userData.lids=[l,q];root.userData.f=v=>{l.userData.h.rotation.z=v*2.05;q.userData.h.rotation.z=-v*2.05};
  LB.push(['財神立體磁吸扣','Raised magnetic clasp','四葉金牌，藏磁鐵',cw,V(r*.7,3,0)],['對開盒蓋','Double-door lid','暴富顯化全版印刷',l,V(6,hh,D*.2)])}

 else if(drw){const e=3.2,sl=new THREE.Group(),SW=W+2*e,SH=H+2*e,SD=D+e;sl.position.set(0,SH/2-e,0);const k=mat('#2a0810',{roughness:.95,envMapIntensity:.1});
  sl.add(box(SW,2.2,SD,out,0,SH/2-1.1,-e/2),box(SW,2.2,SD,out,0,-SH/2+1.1,-e/2),box(2.2,SH-4.4,SD,out,SW/2-1.1,0,-e/2),box(2.2,SH-4.4,SD,out,-SW/2+1.1,0,-e/2),box(SW-4.4,SH-4.4,2.2,out,0,0,-SD/2-e/2+1.1));
  const f=face(SW,SD,pm('bg'));f.position.set(0,SH/2+.15,-e/2);sl.add(f);const c=medal(r,.25);c.position.set(0,SH/2+.2,-e/2);sl.add(c);
  for(const[w,d2,x,y,q]of[[SW-5,SD-4,0,SH/2-2.5,PI/2],[SW-5,SD-4,0,-SH/2+2.5,-PI/2]]){const g=new THREE.Mesh(new THREE.PlaneGeometry(w,d2),k);g.rotation.x=q;g.position.set(x,y,-e/2);sl.add(g)}
  /* 緞帶拉環 */
  const pt=new THREE.PlaneGeometry(22,1,1,22),p=pt.attributes.position;for(let i=0;i<p.count;i++){const u=(p.getY(i)+.5)*PI;p.setY(i,7*Math.cos(u)-1.5*Math.sin(u));p.setZ(i,17*Math.sin(u))}pt.computeVertexNormals();const rb=new THREE.Mesh(pt,mat('#cfa262',{roughness:.34,metalness:.35,envMapIntensity:.9,bumpMap:null}));rb.castShadow=true;rb.position.set(0,H*.5,D/2+.3);base.add(rb);
  root.add(sl);part(sl,V(0,yS+yP+34+SH/2+D*.1,0),Q(.2));const mv=[base,ins,...ps.map(q=>q[1])];root.userData.lids=[sl];root.userData.f=()=>{};root.userData.late=o=>{for(const q of mv)q.position.z+=o*D*.93};
  LB.push(['抽屜盒外套','Drawer sleeve','暴富顯化全版印刷＋燙金',sl,V(W*.36,SH/2,-D*.15)],['緞帶拉環','Ribbon pull','金色緞帶',rb,V(8,0,14)])}
 else{const lw=new THREE.Group(),ld=new THREE.Group(),L=D+5;lw.position.set(0,H+.4,0);ld.position.set(0,0,-D/2-2.6);lw.add(ld);ld.add(box(W+5,2.4,L,out,0,1.2,L/2));const f=face(W+5,L,pr?pm('bg'):out);f.position.set(0,2.55,L/2);ld.add(f);
  const m=pr?pm('inner',{side:THREE.DoubleSide,emissive:0xffffff,emissiveMap:tex('inner'),emissiveIntensity:.28}):inn,nn=new THREE.Mesh(new THREE.PlaneGeometry(W-2,D-6),m);if(pr){const g=nn.geometry,u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)>0?1:0,p.getY(i)>0?1:0)}nn.rotation.x=PI/2;nn.position.set(0,-.3,L/2);ld.add(nn);
  const c=medal(r,.25);c.position.set(0,2.6,L/2);ld.add(c);const fp=new THREE.Group(),fh=pr?H-5:H*.62;fp.position.set(0,1.2,L);fp.add(box(W+5,fh,2.2,out,0,-fh/2,1.1));ld.add(fp);root.add(lw);base.add(box(W+5,2.4,D+5,out,0,-1,0),box(W+5,H+2,2.2,out,0,H/2,-D/2-1.6));part(lw,V(0,yS+yP+30+D*.17+fh*.95,0),Q(.34));root.userData.lids=[lw];
  root.userData.f=v=>{ld.rotation.x=-v*1.95;fp.rotation.x=-v*.75};LB.push([pr?'磁吸盒蓋':'磁吸盒蓋（素面）','Magnetic lid',pr?'暴富顯化全版印刷＋燙金':'紅色素面＋燙金',lw,V(W*.44,3,-D*.2)])}
 for(const[t,i]of ps){const h=i.userData.H,w=t.rot?t.l:t.w,k=t.key;LB.push([k==='diff'?'沉香擴香':k==='reed'?'擴香藤條':ITEMS[k].n.replace(' 50ml',''),EN[k],SZ[k],i,t.k==='reed'?V(-88,0,3):t.k==='strip'?V(-100,13,18):t.k==='box'?V(34,h/2,20):V(0,h*(t.k==='spray'?.36:.33),w*.24)])}
 LB.push(['紙卡內襯','Paper insert','一片紙卡摺成，免膠',ins,V(-ew+4,iH*.55,ed)],[drw?'抽屜內盒':'盒身',drw?'Drawer tray':'Base box',B.n.split(' ')[1],base,V(W*.36,H*.42,D/2)]);
 root.userData.base=base;sc.add(root);const R=Math.max(W,D)*1.9;key.position.set(-W*1.1,H+W*2.3,W*1.2);key.target.position.set(0,H*.5,0);Object.assign(key.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:40,far:W*7});key.shadow.camera.updateProjectionMatrix()}
const ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function pose(){const v=ez(cur.x);root.userData.f(cur.a*(1-v));for(const p of PT){p.o.position.lerpVectors(p.p0,p.p1,v);p.o.quaternion.copy(p.q0).slerp(p.q1,v)}if(root.userData.late){root.userData.base.position.z=0;root.userData.late(cur.a*(1-v))}root.updateMatrixWorld(true);fm.opacity=.34-.12*v;leaf.visible=v<.4;fil.intensity=.27*v;const cs=v<.35;if(root.userData.cs!==cs){root.userData.cs=cs;for(const o of root.userData.lids)o.traverse(q=>{if(q.isMesh)q.castShadow=cs})}}
function rend(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||!O||!root)return;const p=R3.getPixelRatio();if(cv.width!==Math.floor(w*p)||cv.height!==Math.floor(h*p))R3.setSize(w,h,false);cam.aspect=w/h;pose();const X1=cur.x,nar=w<620;
 const b=new THREE.Box3().setFromObject(root),c=b.getCenter(V()),dir=V(Math.sin(cur.yaw)*Math.cos(cur.pit),Math.sin(cur.pit),Math.cos(cur.yaw)*Math.cos(cur.pit)),v=V(),mw=1.72-X1*(nar?.8:.6),mh=1.62+X1*.06;
 const at=d=>{cam.position.copy(c).addScaledVector(dir,d);cam.lookAt(c);cam.updateProjectionMatrix();cam.updateMatrixWorld();let x0=9,x1=-9,y0=9,y1=-9;for(let i=0;i<8;i++){v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).project(cam);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}return[x0,x1,y0,y1]};
 let lo=300,hi=8000,e;for(let i=0;i<16;i++){const d=(lo+hi)/2;e=at(d);if(e[1]-e[0]<mw&&e[3]-e[2]<mh)hi=d;else lo=d}
 for(let i=0;i<2;i++){e=at(hi);const t=Math.tan(12*PI/180)*hi,up=V(0,1,0).applyQuaternion(cam.quaternion),rt=V(1,0,0).applyQuaternion(cam.quaternion);c.addScaledVector(up,((e[2]+e[3])/2-.07-X1*.03)*t).addScaledVector(rt,(e[0]+e[1])/2*t*cam.aspect)}at(hi);R3.render(sc,cam);labels(w,h,nar)}
/* 編號標註 */
function labels(w,h,nar){const v=cur.x;lay.style.opacity=v>.75?(v-.75)*4:0;if(v<=.75){lay.innerHTML='';return}const P=LB.map((l,i)=>{const p=l[4].clone().applyMatrix4(l[3].matrixWorld).project(cam);return{l,x:(p.x+1)/2*w,y:(1-p.y)/2*h}}).sort((a,b)=>a.y-b.y);P.forEach((p,i)=>p.n=i+1);
 const bx=[...P].sort((a,b)=>a.x-b.x),nL=Math.ceil(P.length/2),S=[bx.slice(0,nL),bx.slice(nL)],gap=nar?52:74,pad=nar?44:58,cw=nar?w*.27:Math.min(210,w*.235),m=nar?10:Math.max(18,w*.03);let o='',t='';
 for(const p of[...S[0]])if(p.x>w*.53&&S[1].length<6){S[0].splice(S[0].indexOf(p),1);S[1].push(p)}
 S.forEach((A,k)=>{A.sort((a,b)=>a.y-b.y);const y=A.map(p=>Math.max(pad,Math.min(h-pad-(nar?64:70),p.y)));for(let i=1;i<y.length;i++)y[i]=Math.max(y[i],y[i-1]+gap);let ov=y[y.length-1]-(h-pad-(nar?64:70));if(ov>0){y[y.length-1]-=ov;for(let i=y.length-2;i>=0;i--)y[i]=Math.min(y[i],y[i+1]-gap)}
  A.forEach((p,i)=>{const x0=k?w-m:m,x1=k?w-m-cw:m+cw,s=k?1:-1,ex=p.x+s*Math.min(Math.abs(p.x-x1),Math.abs(p.y-y[i])*.7+6);o+=`<path d="M${x0} ${y[i]}H${ex}L${p.x} ${p.y}"/><circle cx="${p.x}" cy="${p.y}" r="3.4"/><circle cx="${x0}" cy="${y[i]}" r="2.6"/>`;
   t+=`<div class="lb${k?' r':''}" style="top:${y[i]+7}px;${k?'right':'left'}:${m}px;width:${cw}px"><b>${String(p.n).padStart(2,'0')}</b><span>${p.l[0]}<i>${p.l[1]}</i>${nar?'':`<em>${p.l[2]}</em>`}</span></div>`})});
 lay.innerHTML=`<svg width="${w}" height="${h}" aria-hidden="true">${o}</svg>${t}`}
const VW={closed:[0,0,-.52,.66],open:[1,0,-.3,.98],ex:[0,1,-.4,.36],top:[1,0,0,1.5]},still=matchMedia('(prefers-reduced-motion:reduce)');let raf=0;
function go(k,now){mode=k;stage.dataset.v=k;const T=VW[k],f={...cur},t={a:T[0],x:T[1],yaw:T[2],pit:T[3]},t0=performance.now(),du=k==='ex'||f.x>.1?1100:750;cancelAnimationFrame(raf);if(now||still.matches){Object.assign(cur,t);rend();return}const st=n=>{const u=Math.min(1,Math.max(0,(n-t0)/du)),e=ez(u);for(const q in t)cur[q]=f[q]+(t[q]-f[q])*(q==='x'?u:e);rend();if(u<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
let dr=null;cv.addEventListener('pointerdown',e=>{cancelAnimationFrame(raf);const T=VW[mode];cur.x=T[1];dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});cv.addEventListener('pointermove',e=>{if(!dr)return;cur.yaw-=(e.clientX-dr[0])*.008;if(e.pointerType!=='touch')cur.pit=Math.max(.05,Math.min(1.54,cur.pit+(e.clientY-dr[1])*.006));dr=[e.clientX,e.clientY];rend()});for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>{dr=null;cv.style.cursor='grab'});
new ResizeObserver(()=>rend()).observe(cv);
window.View3={set(o){const k=JSON.stringify(o);if(k===JSON.stringify(O)){rend();return}O=o;build();rend()},go,open(v){cancelAnimationFrame(raf);cur.a=v;cur.x=0;rend()},mode:()=>mode};go('open',1);
})();
