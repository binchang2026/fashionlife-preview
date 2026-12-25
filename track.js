/* 追蹤頁：內容同一份，三種排版只差骨架和樣式 */
{const S=document.body.dataset.side,X=SITE[S],pal=PAL[S],root=document.querySelector('.root'),$=s=>root.querySelector(s),$$=s=>root.querySelectorAll(s);
const ALL=X.g.flatMap((g,a)=>g.p.map((p,i)=>`${a+1}-${i+1}`)),pg=k=>X.g[k[0]-1].p[k[2]-1];let P='1-1',I=0;
const HOME=`home${L}.html#${S==='s'?'selects':'market'}`,ol=g=>g.p.map((p,b)=>`<a href="#p${X.g.indexOf(g)+1}-${b+1}" data-p="${X.g.indexOf(g)+1}-${b+1}">${p.n}</a>`).join('');
const FT='<a class="btn b" data-s="prev">上一頁</a><p data-s="act"></p><a class="btn r" data-s="btn"></a><a class="btn" data-s="next">下一頁</a>',HD='<h1 data-s="t"></h1><p data-s="s"></p>',LG=`<img class="logo" src="${X.logo}" alt="${X.name}">`;
const SK={
1:()=>`<div class="app" data-t="4"><div class="z z1"><div><a href="${HOME}">← 首頁</a><b>${X.goal}</b></div>${X.ring()}</div>
 <nav class="z z2" aria-label="目錄">${X.g.map((g,a)=>`<div class="g" data-g="${a+1}" style="--c:${g.c}"><button data-go="${a+1}-1"><i></i>${g.n}</button><div>${ol(g)}</div></div>`).join('')}<svg class="mv" viewBox="0 0 26 30"><path d="M2 9h22l2 21H0z" fill="#f9e27d"/><path d="M7 12V7a6 6 0 0 1 12 0v5" fill="none" stroke="#fff" stroke-width="3"/></svg></nav>
 <div class="tb">${[['3','清單'],['4','畫面'],['5','說明']].map(t=>`<button data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
 <section class="z z3"><h2 data-s="lt"></h2><div class="its" data-s="items"></div></section>
 <section class="z z4 work"><button class="full">放大</button><header>${HD}</header><div class="vis" data-s="vis"></div></section>
 <section class="z z5 det" data-s="det" aria-live="polite"></section><div class="z z6">${FT}</div></div>`,
2:()=>`<div class="win"><section class="show work"><div class="vis" data-s="vis"></div><header class="cap">${HD}</header><button class="full">放大</button></section><div class="its" data-s="items"></div>
 <div class="hd"><a href="${HOME}">← 首頁</a>${LG}${X.ring()}</div>
 <nav class="ol" aria-label="目錄">${X.g.map((g,a)=>`<div class="g" data-g="${a+1}" style="--c:${g.c}"><button data-go="${a+1}-1">${g.n}</button>${ol(g)}</div>`).join('')}</nav>
 <section class="det" data-s="det" aria-live="polite"></section><div class="ft">${FT}</div></div>`,
3:()=>`<div class="bd"><header class="roof"><a href="${HOME}">← 首頁</a>${LG}<b>${X.goal}</b>${X.ring()}</header><div class="shaft"><div class="car"><svg viewBox="0 0 60 60"><path d="M30 6v48" stroke="#2a1e45" stroke-width="3"/><path d="M12 34 20 24 28 34zM32 26 40 36 48 26z" fill="#2a1e45"/></svg></div></div>
 ${X.g.map((g,a)=>`<div class="fl" data-g="${a+1}" style="--c:${g.c}"><div class="lb"><button data-go="${a+1}-1"><i>${3-a}</i>${g.n}</button><nav aria-label="${g.n}">${ol(g)}</nav></div></div>`).join('')}
 <div class="lobby">${FT}</div></div><div class="stage"><section class="view work"><button class="full">放大</button><header>${HD}</header><div class="vis" data-s="vis"></div></section><div class="its" data-s="items"></div><section class="det" data-s="det" aria-live="polite"></section></div>`};
root.innerHTML='<svg id="cloth" aria-hidden="true"></svg>'+SK[L]();const sl=k=>$(`[data-s="${k}"]`),stage=$('.stage'),work=$('.work');
const tab=t=>{const a=$('.app');if(!a)return;a.dataset.t=t;$$('.tb button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t))};
const small=()=>root.clientHeight<=530||innerWidth<=760&&innerHeight>innerWidth;
function draw(){const g=pg(P),a=+P[0]-1,G=X.g[a],it=typeof g.items==='function'?g.items():g.items;root.style.setProperty('--c',G.c);root.dataset.a=a;
 $$('[data-g]').forEach(e=>e.classList.toggle('on',+e.dataset.g===a+1));$$('[data-p]').forEach(e=>e.classList.toggle('on',e.dataset.p===P));
 if(sl('lt'))sl('lt').textContent=g.lt;sl('t').textContent=g.t;sl('s').textContent=g.s;
 sl('items').innerHTML=it.map((x,i)=>`<button data-i="${i}" class="${(g.cal?x[2]===CI:i===I)?'on':''}"><b>${x[0]}</b>${x[1]?`<small>${x[1]}</small>`:''}</button>`).join('');sl('items').style.setProperty('--n',it.length);
 sl('vis').innerHTML=g.vis(I);sl('vis').dataset.k=g.cal?'cal':sl('vis').firstElementChild?.tagName==='svg'?'svg':sl('vis').firstElementChild?.className;
 sl('det').innerHTML=g.det(I);if(L!=='3'){const x=document.createElement('div'),b=sl('det').querySelector('.btn');x.className='im';x.innerHTML=tiles(I+a,pal);L==='1'?b.before(x):sl('det').append(x)}
 const k=ALL.indexOf(P),n=ALL.length;sl('prev').href='#p'+ALL[(k+n-1)%n];sl('next').href='#p'+ALL[(k+1)%n];sl('act').textContent=g.act;
 const b=sl('btn');b.hidden=!g.btn;b.style.display=g.btn?'':'none';if(g.btn){b.href=g.btn[0];b.textContent=g.btn[1];const o=g.btn[0].startsWith('http');b.target=o?'_blank':'';b.rel=o?'noopener':''}
 $('.full').textContent=work.classList.contains('big')?'縮小':'放大';
 if(stage){const f=$(`.fl[data-g="${a+1}"]`);if(stage.parentElement!==f)f.append(stage);$('.bd').style.setProperty('--a',a)}
 const m=$('.mv');if(m){const o=$('.g .on').getBoundingClientRect(),z=$('.z2').getBoundingClientRect();m.style.left=o.right-z.left-15+'px'}}
const route=()=>{const m=location.hash.match(/^#p(\d-\d)$/);P=m&&ALL.includes(m[1])?m[1]:'1-1';I=0;work.classList.remove('big');tab('4');draw()};
root.addEventListener('click',e=>{const t=e.target.closest('[data-i],[data-day],[data-go],[data-tab],.full');if(!t)return;const d=t.dataset;
 if(t.classList.contains('full'))work.classList.toggle('big');else if(d.tab)return tab(d.tab);else if(d.go){if(P[0]!==d.go[0])location.hash='p'+d.go;return}
 else if(d.day)CI=+d.day;else{I=+d.i;const g=pg(P);if(g.cal)CI=g.items()[I][2]}
 draw();if(d.i!=null&&small())tab(pg(P).cal?'5':'4');if(d.day&&small()&&!work.classList.contains('big'))tab('5')});
addEventListener('keydown',e=>{const k=ALL.indexOf(P),n=ALL.length;if(e.key==='ArrowRight')location.hash='p'+ALL[(k+1)%n];else if(e.key==='ArrowLeft')location.hash='p'+ALL[(k+n-1)%n];else if(e.key==='Escape'){work.classList.remove('big');draw()}});
const bg=()=>cloth($('#cloth'),root.clientWidth,root.clientHeight,Math.max(innerWidth/(L==='3'?14:9),L==='3'?58:88),S==='s'?33:21,pal);bg();alive($('#cloth'));addEventListener('resize',()=>{bg();draw()});addEventListener('hashchange',route);route()}
