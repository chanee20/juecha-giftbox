{const L=window.LOGO;if(L)for(const e of document.querySelectorAll('.logo'))e.innerHTML=`<svg viewBox="0 0 ${L.w} ${L.h}" role="img" aria-label="爵察 JUECHA"><path fill="#d9b978" fill-rule="evenodd" d="${L.d}"/></svg>`}
{
const $=i=>document.getElementById(i),nt=v=>'NT$'+Math.round(v).toLocaleString('en-US'),KEY='giftshow-1',PH=window.PHOTO||{};
let S={v:1,plan:'999',pick:'diff',kind:'p',q:500};
const KIND={p:['磁吸盒','全版印刷，前蓋蓋滿正面','磁吸禮盒、暴富顯化全版印刷、盒面燙金財神圖'],d:['對開盒','全版印刷，財神立體扣','對開禮盒、暴富顯化全版印刷、立體財神磁吸扣'],w:['抽屜盒','全版印刷外套，緞帶拉環','抽屜禮盒、暴富顯化全版印刷外套、盒面燙金財神圖、緞帶拉環']},QTY=[500,1000,2000,3000];
const COL={coil2:'#9c1b26',coil4:'#9c1b26',inc:'#9c1b26',diff:'#8a4a20',cand:'#a8601f',spray:'#5b2f16',reed:'#2b2322'};
/* 俯視圖：全部用同一比例（寬 340mm），方便比大小 */
function draw(items,full){const b=fit(items);if(!b)return'<svg viewBox="0 0 340 260" role="img" aria-label="裝不下"><text x="170" y="130" fill="#fff" font-size="13" text-anchor="middle">這組超出現有盒型，請減少一件</text></svg>';const B=BOXES[b],L=layout(items,B),W=full?B.W+16:351,H=full?B.D+16:271,ox=(W-B.iw)/2,oy=full?(H-B.id)/2:H-B.D-5;
 let o=`<rect x="${ox-3}" y="${oy-3}" width="${B.iw+6}" height="${B.id+6}" rx="2" fill="#8b2438" stroke="#d9b978"/><rect x="${ox}" y="${oy}" width="${B.iw}" height="${B.id}" fill="#6b1829"/>`;
 for(const t of L.it){const x=ox+t.x,y=oy+t.y,w=t.w,l=t.l,c=COL[t.key];const ph=(window.PHOTO||{})[{box:'coil',strip:'inc'}[t.k]||t.k],im=(a,b)=>`width="${a}" height="${b}" preserveAspectRatio="none" href="${ph}"`;{const H=holeOf(t,items);o+=`<rect x="${x+w/2-H[0]/2}" y="${y+l/2-H[1]/2}" width="${H[0]}" height="${H[1]}" fill="#2a0710"/>`}o+=t.rot?`<image transform="translate(${x+w},${y}) rotate(90)" ${im(l,w)}/>`:`<image x="${x}" y="${y}" ${im(w,l)}/>`}
 return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${items.map(k=>ITEMS[k].n).join('、')} 的俯視配置">${o}</svg>`}
const plan=()=>PLANS.find(p=>p.id===S.plan),vItems=p=>p.alt?[S.pick,'spray']:p.items,short=k=>ITEMS[k].s.replace(' 4h','');
function ui(){const p=plan(),it=vItems(p),B=BOXES[fit(it)];
 $('s1').innerHTML=PLANS.map(x=>`<button data-vp="${x.id}" aria-pressed="${S.plan===x.id}"><b>${x.price.toLocaleString()}</b><span>${x.n}</span></button>`).join('');
 $('s2w').hidden=!p.alt;$('s2').innerHTML=PLANS[0].alt.map(k=>`<button data-pick="${k}" aria-pressed="${S.pick===k}"><span class="th"><img src="${PH[k.startsWith('coil')?'coil':k]}" alt=""></span><span>${short(k)}</span></button>`).join('');
 $('s3').innerHTML=Object.entries(KIND).map(([k,v])=>`<button data-kind="${k}" aria-pressed="${S.kind===k}"><span class="ic ${k}" aria-hidden="true"><i></i></span><span class="tx"><b>${v[0]}</b><small>${v[1]}</small></span></button>`).join('');
 $('s4').innerHTML=QTY.map(n=>`<button data-qn="${n}" aria-pressed="${S.q===n}">${n.toLocaleString()}</button>`).join('');
 $('s5').innerHTML=`<div class="tot"><div><small>每套含稅</small><b>${nt(p.price)}</b></div><div><small>整批 ${S.q.toLocaleString()} 套</small><b>${nt(p.price*S.q)}</b></div></div><p>${S.q>MIN?'數量優惠請洽業務，以正式報價為準。':`${MIN} 套起訂，接單後製作。`}</p>`;
 $('plans').innerHTML=PLANS.map(x=>{const i=vItems(x);return`<div class="pl"><b>${x.n}</b><div class="pr">${x.price.toLocaleString()}</div>${draw(i)}<ul>${(x.alt?['擴香／蠟燭／臥香／盤香　四選一',ITEMS.spray.n]:x.items.map(k=>ITEMS[k].n)).concat(x.extra,BOXES[fit(i)].n).map(t=>`<li>${t}</li>`).join('')}</ul><div class="ft"><button data-plan="${x.id}" aria-pressed="${S.plan===x.id}">放到上面看</button></div></div>`}).join('');
 $('txt').textContent=`【爵察 JUECHA｜暴富顯化禮盒｜${p.n}方案】\n內容：${it.map(k=>ITEMS[k].n).join('、')}\n包裝：${KIND[S.kind][2]}、專屬內襯、${p.extra.join('、')}\n尺寸：${B.n}\n每套：${nt(p.price)}（含稅）\n數量：${S.q.toLocaleString()} 套，合計 ${nt(p.price*S.q)}${S.q>MIN?'（數量優惠另議）':''}\n起訂量：${MIN} 套\n備註：接單後製作，圖片為預先參考設計，實際以打樣確認為準。`;
 $('vt').textContent=`${it.map(k=>ITEMS[k].s).join('＋')}　${B.n}`;window.View3?.set({items:it,box:fit(it),kind:S.kind});
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
const view=k=>{window.View3?.go(k);document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k))};
document.addEventListener('click',e=>{const D=e.target.closest('button')?.dataset;if(!D)return;if(D.v)return view(D.v);if(D.kind)S.kind=D.kind;else if(D.pick)S.pick=D.pick;else if(D.qn)S.q=+D.qn;else if(D.vp||D.plan)S.plan=D.vp||D.plan;else return;ui();if(D.plan)$('stage').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
const copy=async(m,o)=>{try{await navigator.clipboard.writeText($('txt').textContent);m.textContent='已複製'}catch{const r=document.createRange();r.selectNodeContents($('txt'));getSelection().removeAllRanges();getSelection().addRange(r);$('txt').scrollIntoView({block:'center'});m.textContent='已選取文字，請長按或按 Ctrl／⌘＋C 複製'}setTimeout(()=>m.textContent=o,3000)};
$('cp').onclick=()=>copy($('msg'),'');$('cp2').onclick=()=>copy($('msg2'),$('msg2').dataset.t);
const good=s=>s&&s.v===1&&KIND[s.kind]&&PLANS.some(p=>p.id===s.plan)&&PLANS[0].alt.includes(s.pick)&&QTY.includes(s.q);
function start(d){let s=d?.S;if(!good(s))try{s=JSON.parse(localStorage.getItem(KEY))}catch{}if(good(s))S=s;ui()}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));hot?.ready?hot.ready(start):start(hot?.data);
}
