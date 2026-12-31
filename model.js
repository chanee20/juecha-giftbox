/* 禮盒內容與排版：尺寸 mm */
const ITEMS={
 coil2:{n:'盤香 2 小時',s:'盤香 2h',w:96,l:95,h:65,k:'box'},
 coil4:{n:'盤香 4 小時',s:'盤香 4h',w:96,l:95,h:65,k:'box'},
 inc:{n:'臥香線香 20g',s:'臥香',w:225,l:64,h:25,k:'strip'},
 diff:{n:'沉香擴香（附藤條）',s:'擴香',w:60,l:108,h:60,k:'diff'},
 cand:{n:'香氛蠟燭',s:'蠟燭',w:87,l:118,h:87,k:'cand'},
 spray:{n:'環境噴霧 50ml',s:'噴霧',w:44,l:104,h:44,k:'spray'}};
const BOXES={M:{n:'中盒 25×18×10cm',W:250,D:180,H:100},L:{n:'大盒 33.5×25.5×14cm',W:335,D:255,H:140}};
for(const b of Object.values(BOXES))Object.assign(b,{iw:b.W-6,id:b.D-6,ih:b.H-5,});
const G=12,E=9;
/* 左洞 98×120、右洞 60×120：擴香款下方留藤條槽；蠟燭、盤香款洞口置中 */
const pair=keys=>keys.length===2&&keys.includes('spray')&&['diff','cand','coil2','coil4'].find(k=>keys.includes(k));
function holeOf(t,keys){if(pair(keys)&&t.k!=='reed')return t.k==='spray'?[60,120]:[98,120];return t.k==='spray'?(t.rot?[t.w+2,t.l+4]:[t.w+4,t.l+2]):t.k==='cand'||t.k==='diff'?[t.w+3,t.l+2]:[t.w+2,t.l+2]}
function layout(keys,B){const pk=pair(keys);if(pk&&B.iw>=244&&B.id>=174&&B.ih>=94){const g=(B.iw-158)/3,v=(B.id-137)/3,cy=pk==='diff'?v+60:B.id/2,P=(k,cx)=>{const t=ITEMS[k];return{key:k,...t,x:cx-t.w/2,y:cy-t.l/2}},it=[P(pk,g+49),P('spray',2*g+128)];if(pk==='diff')it.push({key:'reed',n:'藤條',s:'藤條',w:200,l:15,h:15,k:'reed',x:(B.iw-200)/2,y:2*v+121});return{it,need:[244,174,94],strip:[2*v+120,17]}}
 if(keys.length===2&&keys.includes('inc')&&keys.includes('spray')&&B.iw>=243&&B.id>=138&&B.ih>=51){const y=(B.id-64-44)/3;return{it:[{key:'spray',...ITEMS.spray,w:104,l:44,rot:1,x:(B.iw-104)/2,y},{key:'inc',...ITEMS.inc,x:(B.iw-225)/2,y:y*2+44}],need:[243,138,51]}}const it=[];keys.forEach(k=>{it.push({key:k,...ITEMS[k]})});if(keys.includes('diff'))it.push({key:'reed',n:'藤條',s:'藤條',w:200,l:15,h:15,k:'reed'});
 if(it.some(t=>t.h+7>B.ih))return null;const col=it.filter(t=>!['strip','reed'].includes(t.k)),st=it.filter(t=>['strip','reed'].includes(t.k)).sort((a,b)=>a.l-b.l);
 const sum=(a,f)=>a.reduce((s,t)=>s+f(t),0)+Math.max(0,a.length-1)*G,mx=(a,f)=>Math.max(0,...a.map(f));
 for(const mv of[0,1]){const sp=mv&&st.length?col.filter(t=>t.k==='spray').slice(-1):[];if(mv&&!sp.length)break;const r1=col.filter(t=>!sp.includes(t)),w1=sum(r1,t=>t.w),d1=mx(r1,t=>t.l),sw=mx(st,t=>t.w),sd=sum(st,t=>t.l),w2=sw+(sp.length?G+sp[0].w:0),d2=Math.max(sd,sp.length?sp[0].l:0),W=Math.max(w1,w2)+2*E,D=d1+(d1&&d2?G:0)+d2+2*E;
  if(W>B.iw||D>B.id)continue;const ex=(B.id-D)/3,sx=(B.iw-2*E-w1)/(r1.length+1);let x=E+sx;const yb=E+ex+d1;for(const t of r1){t.x=x;t.y=yb-t.l;x+=t.w+G+sx-(sx*0)}
  /* 平均分配間距 */
  if(r1.length){const gap=(B.iw-r1.reduce((s,t)=>s+t.w,0))/(r1.length+1);x=gap;for(const t of r1){t.x=x;x+=t.w+gap}if(r1.length>1&&gap<E){x=E;const g=(B.iw-2*E-r1.reduce((s,t)=>s+t.w,0))/(r1.length-1);for(const t of r1){t.x=x;x+=t.w+g}}}
  const y0=yb+(d1&&d2?G+ex:0),ox=(B.iw-w2)/2;let y=y0+(d2-sd)/2;for(const t of st){t.x=ox+(sw-t.w)/2;t.y=y;y+=t.l+G}if(sp.length){sp[0].x=ox+sw+G;sp[0].y=y0+(d2-sp[0].l)/2}
  return{it,need:[W,D,Math.max(...it.map(t=>t.h))+7]}}
 /* 全系列：盤香較矮，貼齊上緣，噴霧放在它正下方 */
 const p=k=>it.find(t=>t.k===k),cl=it.filter(t=>t.k==='box'),d=p('diff'),c=p('cand'),sp=p('spray'),rd=p('reed'),inc=p('strip');
 if(cl.length===1&&d&&c&&sp&&col.length===4){const b=cl[0],sd=rd.l+(inc?G+inc.l:0),top=Math.max(d.l,c.l),W=2*E+Math.max(d.w+c.w+b.w+2*G,(inc||rd).w+G+b.w),D=2*E+Math.max(top+G+sd,b.l+G+sp.l);
  if((inc||rd).w+G+2*E+sp.w<=B.iw&&d.w+c.w+b.w+2*G+2*E<=B.iw&&D<=B.id){const ex=(B.id-D)/3,y0=E+ex,yb=y0+top;b.x=B.iw-E-b.w;b.y=y0;d.x=E;d.y=yb-d.l;c.x=(d.x+d.w+b.x-c.w)/2;c.y=yb-c.l;const l=inc||rd;l.x=E;rd.x=E+(l.w-rd.w)/2;rd.y=yb+G+ex;if(inc)inc.y=rd.y+rd.l+G;sp.x=Math.max(l.x+l.w+G,b.x+(b.w-sp.w)/2);sp.y=B.id-E-ex-sp.l;return{it,need:[Math.min(W,B.iw),D,Math.max(...it.map(t=>t.h))+7]}}}
 return null}
const fit=keys=>Object.keys(BOXES).find(b=>layout(keys,BOXES[b]))||null;
const MIN=500;
const PLANS=[
 {id:'999',n:'經典',price:999,items:['diff','spray'],alt:['diff','cand','inc','coil4'],extra:['提袋、祝福卡']},
 {id:'1399',n:'雙主角',price:1399,items:['diff','cand','spray'],extra:['提袋、祝福卡']},
 {id:'2888',n:'全系列',price:2888,items:['diff','cand','coil4','inc','spray'],extra:['提袋、祝福卡','印刷腰封']}];
