/* 選排版用的預覽列：同一頁可以直接換 1、2、3 */
{const b=document.body,l=b.dataset.l,k=b.dataset.k,F={home:'home',m:'market',s:'selects'},N={home:'官網',m:'市集頁',s:'選品頁'};
const get=()=>{try{return JSON.parse(localStorage.getItem('fl-pick'))||{}}catch(e){return {}}},put=o=>{try{localStorage.setItem('fl-pick',JSON.stringify(o))}catch(e){}};
b.classList.add('has');const n=document.createElement('nav');n.className='pv';n.setAttribute('aria-label','預覽切換');
const draw=()=>{const on=get()[k]===l,h=location.hash;n.innerHTML=`<a class="bk" href="index.html" aria-label="回到選排版">‹<span> 全部</span></a><div class="no">${[1,2,3].map(x=>`<a href="${F[k]}${x}.html${h}" class="${x==l?'on':''}" aria-label="排版 ${x}">${x}</a>`).join('')}</div><i></i><div>${Object.keys(F).map(x=>`<a href="${F[x]}${l}.html" class="${x===k?'on':''}">${N[x]}</a>`).join('')}</div><i></i><button class="pk ${on?'on':''}" aria-pressed="${on}">${on?'已選':'選這個'}</button>`};
n.onclick=e=>{if(!e.target.closest('.pk'))return;const o=get();o[k]===l?delete o[k]:o[k]=l;put(o);draw()};addEventListener('hashchange',draw);draw();b.prepend(n)}
