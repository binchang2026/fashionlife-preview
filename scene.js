/* 這一期的主視覺：羊年新春（照奕琪的橫幅）。下一期換這一份檔案和 s-*.webp 就好 */
const C={red:'#bb111d',deep:'#a20c18',dk:'#6b0d14',cream:'#fdebd0',hill:'#fbe0bb',gold:'#d99b4e',rib:'#efcb98',ink:'#3a1608',or:'#ff9a45'};
/* 梅花：k＝cream 米白、red 紅底米白邊、tone 同色暗花、line 只有金線 */
function plum(x,y,r,rot=0,k='cream',petals=5){const P=[[C.cream,C.cream,C.red,'#e8803a'],[C.red,C.cream,'#fbd9a4','#fbd9a4'],[C.deep,C.deep,'#c9202b','#c9202b'],['none',C.gold,'#fbd9a4',C.gold]][['cream','red','tone','line'].indexOf(k)],pt=[...Array(petals)].map((_,i)=>{const a=i*6.2832/petals-1.5708;return[Math.cos(a)*r*.56,Math.sin(a)*r*.56]});
 const c=(q,f)=>pt.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${q.toFixed(1)}" fill="${f}"/>`).join('')+`<circle r="${(q*.9).toFixed(1)}" fill="${f}"/>`;
 return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})">${k==='line'?c(r*.46+r*.05,C.gold)+c(r*.46,C.red):(k==='red'?c(r*.46+r*.05,P[1]):'')+c(r*.46,P[0])}${[...Array(10)].map((_,i)=>{const a=i*.6283+.3,l=r*(i%2?.36:.5);return `<path d="M0 0L${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l).toFixed(1)}" stroke="${P[2]}" stroke-width="${(r*.035).toFixed(1)}"/><circle cx="${(Math.cos(a)*l).toFixed(1)}" cy="${(Math.sin(a)*l).toFixed(1)}" r="${(r*.058).toFixed(1)}" fill="${P[2]}"/>`}).join('')}<circle r="${(r*.12).toFixed(1)}" fill="${P[3]}"/></g>`}
const bud=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.cream}"/><circle cx="${x}" cy="${y+r*.75}" r="${r*.5}" fill="${C.red}"/>`;
/* 燈籠（市集，有期限）和梅花牌（專櫃，平常都在），裡面放一個字 */
const lamp=t=>`<svg class="ic" viewBox="0 0 100 132" aria-hidden="true"><path d="M50 118V131M44 120V130M56 120V130" stroke="#bb111d" stroke-width="4" stroke-linecap="round"/><rect x="8" y="14" width="84" height="92" rx="38" fill="#c9141f" stroke="${C.ink}" stroke-width="5"/><path d="M31 17Q14 60 31 103M69 17Q86 60 69 103" fill="none" stroke="#f0b04a" stroke-width="3"/><rect x="31" y="4" width="38" height="14" rx="4" fill="#f6b94d" stroke="${C.ink}" stroke-width="4"/><rect x="31" y="102" width="38" height="14" rx="4" fill="#f6b94d" stroke="${C.ink}" stroke-width="4"/><text x="50" y="79" text-anchor="middle" fill="#fff4dc">${t}</text></svg>`;
const sign=t=>{const p=[...Array(5)].map((_,i)=>{const a=i*1.2566-1.5708;return[50+Math.cos(a)*26,54+Math.sin(a)*26]}),c=(r,f)=>p.map(q=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${r}" fill="${f}"/>`).join('');return `<svg class="ic" viewBox="0 0 100 104" aria-hidden="true">${c(24,C.ink)}${c(19,C.or)}<circle cx="50" cy="54" r="26" fill="${C.or}"/><text x="50" y="72" text-anchor="middle" fill="${C.ink}">${t}</text></svg>`};
const badge=(t,v)=>t==='m'?lamp(v):sign(v);
/* 背景：紅色是海，奶油色的山坡是台南，大扇子是高雄 */
function scene(el,o={}){const W=innerWidth,H=innerHeight,p=H>W,s=Math.min(W,H),f=n=>n.toFixed(1);el.setAttribute('viewBox',`0 0 ${W} ${H}`);let g='';
 const u=s*(p?.085:.06);/* 海浪暗紋 */for(let y=0,r=0;y<H*.75;y+=u*.62,r++)for(let x=(r%2?0:u);x<W;x+=u*2)g+=`<path d="M${f(x-u)} ${f(y)}a${f(u)} ${f(u)} 0 0 1 ${f(2*u)} 0M${f(x-u*.55)} ${f(y)}a${f(u*.55)} ${f(u*.55)} 0 0 1 ${f(1.1*u)} 0"/>`;
 g=`<rect width="${W}" height="${H}" fill="${C.red}"/><g fill="none" stroke="${C.deep}" stroke-width="2" opacity=".55">${g}</g>`;
 const [cx,cy,R]=o.fan||(p?[W*.62,H*1.32,H*.92]:[W*.79,H*1.42,Math.max(H*1.24,W*.6)]),hy=o.hill??(p?H*.27:H*.52),gd=`stroke="${C.rib}" stroke-width="${f(s*.005)}"`;
 if(!o.nohill)g+=p?`<path d="M-9 ${f(hy)}C${f(W*.3)} ${f(hy-H*.05)} ${f(W*.62)} ${f(hy-H*.03)} ${W+9} ${f(hy-H*.045)}V${H+9}H-9Z" fill="${C.hill}" stroke="${C.gold}" stroke-width="4"/>`:`<path d="M-9 ${f(hy)}C${f(W*.13)} ${f(hy-H*.05)} ${f(W*.27)} ${f(hy+H*.07)} ${f(W*.5)} ${f(H*.8)}L${f(W*.6)} ${H+9}H-9Z" fill="${C.hill}" stroke="${C.gold}" stroke-width="4"/>`;
 let ribs='';for(let a=-178;a<0;a+=p?7:6){const c=Math.cos(a*Math.PI/180),n=Math.sin(a*Math.PI/180);ribs+=`M${f(cx+c*R*.2)} ${f(cy+n*R*.2)}L${f(cx+c*R)} ${f(cy+n*R)}`}
 g+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="${C.cream}" stroke="${C.gold}" stroke-width="5"/><path d="${ribs}" ${gd} fill="none"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R*.965)}" fill="none" ${gd}/>`;
 el.innerHTML=g+`<g class="rail"></g>`}
/* 前景：梅枝、梅花、燈籠，從畫面外伸進來 */
function bloom(el){const W=innerWidth,H=innerHeight,p=H>W,s=Math.min(W,H),low=H<500;el.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const b=(d,w)=>`<path d="${d}" fill="none" stroke="${C.dk}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,f=n=>+n.toFixed(1);let g='';
 if(p){const k=W/390;g+=b(`M${W+8} ${f(78*k)}C${W-30*k} ${f(66*k)} ${W-60*k} ${f(74*k)} ${W-96*k} ${f(62*k)}`,5*k)+b(`M${W-46*k} ${f(69*k)}l${-14*k} ${16*k}`,3*k)+bud(W-98*k,f(60*k),5*k)+bud(W-61*k,f(88*k),4.5*k)+plum(W-20*k,72*k,21*k,12,'cream')+plum(W-68*k,66*k,12*k,30,'cream')+plum(W+2,H-6*k,44*k,20,'red')+plum(-4,H-2*k,38*k,-10,'red')}
 else{const k=low?H/560:Math.min(W/1366,H/700),X=n=>f(W-n*k),Y=n=>f(n*k);
  g+=b(`M${W+10} ${Y(150)}C${X(60)} ${Y(96)} ${X(150)} ${Y(66)} ${X(290)} ${Y(64)}S${X(430)} ${Y(34)} ${X(540)} ${Y(52)}`,13*k)+b(`M${X(330)} ${Y(62)}C${X(370)} ${Y(80)} ${X(390)} ${Y(82)} ${X(420)} ${Y(92)}M${X(210)} ${Y(63)}C${X(230)} ${Y(40)} ${X(250)} ${Y(30)} ${X(282)} ${Y(24)}`,7*k)+bud(X(544),Y(50),10*k)+bud(X(424),Y(90),9*k)+bud(X(286),Y(22),9*k)
   +plum(W-470*k,44*k,30*k,10,'cream')+plum(W-350*k,58*k,24*k,40,'line')+plum(W-150*k,56*k,58*k,-8,'cream')+plum(W-30*k,122*k,46*k,20,'red')+plum(W+4,H+4,96*k,15,'red')+plum(-10,H+10*k,84*k,-10,'red');}
 el.innerHTML=g}
