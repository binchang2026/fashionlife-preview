/* 官網共用：市集／選品切換、選地點、影片、桌布 */
const L=document.body.dataset.l,$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const COPY={m:{name:'風尚市集',logo:'logo-market.svg',h:['禮物還沒想好？','先來逛一圈'],lead:'百貨裡的期間限定選物，有設計、手作和生活小物。',list:POP,track:`market${L}.html`,tn:'檔期追蹤',ts:'哪天去、送給誰、下一檔'},
 s:{name:'風尚選品',logo:'logo-select.svg',h:['臨時要送禮？','專櫃平常就在'],lead:'百貨裡的固定專櫃，想到就能去。',list:SHOP,track:`selects${L}.html`,tn:'專櫃指南',ts:'在幾樓、看得到什麼、怎麼去'}};
let W=location.hash==='#selects'?'s':'m',N=0;
const place=()=>COPY[W].list[N],line=()=>{const p=place();return W==='m'?`${p.theme}，${p.spot}${N?'':'，'+dayText}`:`${p.near}${p.near.includes('站')?'附近':''}${p.goods.length?'，看得到'+p.goods.map(g=>g[0]).join('、'):''}`};
const shot=(p,o={})=>p.pic?pic(p.pic,p.mall+' '+p.floor):building(p.floor,{pal:PAL.s,pin:'#6b43a0',...o});
/* 市集的入口用 23 天，選品的入口用 4 個樓層 */
const dots=()=>W==='m'?Array.from({length:TOTAL},(_,i)=>`<i class="${i<DAYNO-1?'p':i===DAYNO-1?'n':''}"></i>`).join(''):SHOP.map(s=>`<em>${s.floor}</em>`).join('');
const TK=()=>`<a class="tk" href="${COPY[W].track}" aria-label="${COPY[W].tn}：${COPY[W].ts}"><span class="tt"><b>${COPY[W].tn}</b><small>${COPY[W].ts}</small></span><span class="dt ${W}" aria-hidden="true">${dots()}</span><i class="ar" aria-hidden="true"></i></a>`;
/* 品牌合作：按鈕樣式和去哪一頁，都照選好的 */
const bbUrl=()=>{let b='';try{b=(JSON.parse(localStorage.getItem('fl-pick'))||{}).b}catch(e){}return b==='2'?'join2.html':b==='3'?'join3.html':'brand.html?l='+L};
const TABS='<div class="tabs" role="tablist"><button role="tab" data-w="m">風尚市集</button><button role="tab" data-w="s">風尚選品</button></div>',LK=`<span class="lk"><a href="${FB}" target="_blank" rel="noopener">粉絲專頁</a>${bbHtml(bbGet(),bbUrl())}</span>`;
document.body.insertAdjacentHTML('beforeend','<dialog id="dlg"><button id="x">關閉</button><video id="vid" src="film.mp4" poster="film.jpg" controls playsinline preload="none"></video></dialog><div class="toast" role="status"></div>');
const dlg=$('#dlg'),vid=$('#vid');$('#x').onclick=()=>dlg.close();dlg.onclose=()=>vid.pause();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
function start(draw){const d=()=>{document.body.dataset.side=W;$$('[data-w]').forEach(b=>b.setAttribute('aria-selected',b.dataset.w===W));draw()};
 document.addEventListener('click',e=>{const t=e.target.closest('[data-w],[data-n],[data-film]');if(!t)return;if(t.dataset.w){if(t.dataset.w===W)return;W=t.dataset.w;N=0;history.replaceState(null,'',W==='s'?'#selects':'#market')}else if(t.dataset.n)N=+t.dataset.n;else{dlg.showModal();vid.play().catch(()=>{});return}d()});
 addEventListener('hashchange',()=>{W=location.hash==='#selects'?'s':'m';N=0;d()});addEventListener('resize',d);d();alive($('#cloth'))}
