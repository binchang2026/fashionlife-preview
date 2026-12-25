/* 風尚市集／風尚選品 共用資料。來源：FashionLife風尚市集 粉絲專頁公開貼文 */
const FAIR={from:[2026,11,12],to:[2027,0,3]};
const FB='https://www.facebook.com/profile.php?id=61581245092714',MAIL='fashionlife.cs@gmail.com',LINE_ID='@336zysyr',LINE='https://line.me/R/ti/p/@336zysyr';
const nav=q=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(q);
const CAL='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('逛風尚市集 冬日禮物所（6F 旭集正前方）')+'&dates=20261212/20270104&location='+encodeURIComponent('新光三越台南西門店 6F，台南市中西區西門路一段658號');
const D=a=>new Date(a[0],a[1],a[2]),DAY=864e5,today=(()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())})();
const TOTAL=Math.round((D(FAIR.to)-D(FAIR.from))/DAY)+1,DAYNO=Math.round((today-D(FAIR.from))/DAY)+1,LEFT=TOTAL-DAYNO+1;
const STATE=DAYNO<1?'before':LEFT<1?'over':'on';
/* 風尚市集：期間限定 */
const POP=[
 {city:'台南',mall:'新光三越西門店',floor:'6F',theme:'冬日禮物所',spot:'旭集正前方',addr:'台南市中西區西門路一段658號',q:'新光三越台南西門店',pic:'bear',c:'#f28db5'},
 {city:'高雄',mall:'SKM Park 草衙',floor:'1F',theme:'星願聖誕市集',spot:'找小火車拱門',addr:'高雄市前鎮區中安路1之1號',q:'SKM Park Outlets 高雄草衙',pic:'arch',c:'#9edbc6'}];
/* 風尚選品：百貨專櫃。goods＝[東西,照片] */
const SHOP=[
 {city:'高雄',mall:'SKM Park 草衙',short:'SKM Park',floor:'3F',near:'捷運草衙站',addr:'高雄市前鎮區中安路1之1號',q:'SKM Park Outlets 高雄草衙',pic:'hat',goods:[['帽子和洋裝','hat'],['珍珠項鍊','pearl']],c:'#9bd0ea'},
 {city:'高雄',mall:'高雄大遠百',short:'大遠百',floor:'3F',near:'捷運三多商圈站',addr:'高雄市三多四路21號',q:'高雄大遠百',pic:'yarn',goods:[['毛線花','yarn'],['羊毛氈','felt'],['手機殼','cases']],c:'#9edbc6'},
 {city:'高雄',mall:'彩虹市集',short:'彩虹市集',floor:'B1F',near:'高鐵左營站',addr:'新光三越高雄左營店，高鐵路123號',q:'新光三越高雄左營店 彩虹市集',pic:'rainbow',goods:[['耳環','ears'],['髮飾','bows'],['襪子','socks']],c:'#f9e27d'},
 {city:'高雄',mall:'義大世界',short:'義大',floor:'B1F',near:'購物廣場 A 區',addr:'義大世界購物廣場 A 區',q:'義大世界購物廣場',pic:'',goods:[],c:'#c9b3e6'}];
const PHOTO=[['bear','大熊在門口等你',0],['music','旋轉木馬音樂盒',0],['town','發光的聖誕小鎮',0],['booth','每個品牌都不一樣',0],['arch','禮物列車拱門',1],['spoon','餐匙、杯子和筷子',1]];
/* [對象, 可以挑什麼, 為什麼, 先想一下, 照片, 哪一個市集] 東西都是照片裡看得到的 */
const GIFT=[['很熟的朋友','髮飾','你知道她平常怎麼穿，可以挑有個性一點的。','她平常會綁頭髮、戴髮箍嗎？','arch',1],['剛認識的人','餐匙、杯子','還不熟，就挑用得到、不挑尺寸的。','太貼身的東西，等熟一點再送。','spoon',1],['小朋友','會轉的音樂盒','會亮、會轉，不用教就會看。','年紀還小的話，要擺在拿不到的地方。','music',0],['家裡','發光小鎮','白天是擺飾，晚上打開燈又是另一個樣子。','先量一下家裡要放的位置。','town',0],['自己','看到喜歡的再說','不用先想好要買什麼，逛一圈就知道。','猶豫的話先去吃飯，回來還想著它，再帶走。','bear',0]];
const PAL={m:['#f28db5','#9edbc6','#f9e27d','#8a63b5','#9bd0ea','#ffffff'],s:['#9bd0ea','#9edbc6','#c9b3e6','#f9e27d','#ffffff','#8a63b5']};
/* 桌布圖案：每一格一個四分之一圓，點一下轉 90 度 */
const rnd=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,((s^s>>>13)>>>0)/4294967296);
function cloth(svg,w,h,size,seed,pal){const c=Math.ceil(w/size),r=Math.ceil(h/size),R=rnd(seed);let o='';
 for(let y=0;y<r;y++)for(let x=0;x<c;x++){const a=Math.floor(R()*pal.length);let b=Math.floor(R()*(pal.length-1));if(b>=a)b++;const q=Math.floor(R()*4);
  o+=`<g transform="translate(${x*size} ${y*size})"><rect width="${size+.6}" height="${size+.6}" fill="${pal[a]}"/><path class="q" data-r="${q}" style="transform:rotate(${q*90}deg)" d="M0 0H${size}A${size} ${size} 0 0 1 0 ${size}Z" fill="${pal[b]}"/></g>`}
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=o}
const turn=p=>{p.dataset.r=+p.dataset.r+1;p.style.transform=`rotate(${p.dataset.r*90}deg)`};
function alive(svg){svg.addEventListener('pointerdown',e=>{const g=e.target.closest('g');if(g)turn(g.querySelector('.q'))});
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{const q=svg.querySelectorAll('.q');if(q.length&&!document.hidden)for(let i=0;i<3;i++)turn(q[Math.random()*q.length|0])},900)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pic=(n,alt='')=>`<img src="${n}.jpg" alt="${esc(alt)}">`;
function toast(t){const e=document.querySelector('.toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
async function copy(t,ok='複製好了，貼到 LINE 就可以'){try{await navigator.clipboard.writeText(t);toast(ok)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const y=document.execCommand('copy');a.remove();toast(y?ok:'沒複製到，請長按文字複製')}}
const joinMsg=n=>`你好，我想了解風尚市集和風尚選品的合作方式。\n品牌：${n||'（品牌名稱）'}\n商品類型：`;
/* 四分之一圓拼成的小圖 */
const tiles=(k=0,pal=PAL.m)=>'<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+[0,1,2,3,4,5].map(j=>`<g transform="translate(${j%3*100} ${(j/3|0)*100}) rotate(${(j+k)*90} 50 50)"><path d="M0 0H100V100H0Z" fill="${pal[(j+k)%5]}"/><path d="M0 0H100A100 100 0 0 1 0 100Z" fill="${pal[(j+k+2)%5]}"/></g>`).join('')+'</svg>';
/* 樓層圖：把要去的那一層打開，其他樓層只是示意 */
function building(fl,o={}){const pal=o.pal||PAL.m,tgt=fl==='B1F'?0:parseInt(fl),lo=tgt>3?tgt-3:tgt===0?0:1,L=[];for(let f=lo;f<lo+4;f++)L.push(f);
 const H=66,TH=152,W=520,X=60;let y=404,s='<svg viewBox="0 0 640 420" role="img" aria-label="'+fl+' 的位置示意圖">',pin='',g1=0;
 L.forEach((f,j)=>{const on=f===tgt,h=on?TH:H;y-=h;if(f===1)g1=y;const nm=f===0?'B1F':f+'F';
  if(!on){s+=`<rect x="${X}" y="${y}" width="${W}" height="${H-4}" fill="${pal[j%5]}" opacity=".7"/>`;for(let k=0;k<4;k++)s+=`<path d="M${X+130+k*96} ${y+H-4}v-44a44 44 0 0 1 44 44z" fill="#fff" opacity=".6"/>`;s+=`<text x="${X+16}" y="${y+40}" font-size="26" opacity=".75">${nm}</text>`}
  else{s+=`<rect x="${X-22}" y="${y}" width="${W+44}" height="${TH-4}" fill="#fff" stroke="#2a1e45" stroke-width="6"/><text x="${X}" y="${y+62}" font-size="54">${nm}</text>`;
   const booth=(x,k)=>`<g transform="translate(${x} ${y+30}) scale(1.16)"><path d="M0 0H78V9H0Z" fill="#c9a673"/><path d="M4 9V92M74 9V92" stroke="#c9a673" stroke-width="5"/><path d="M14 9h12l4 12h-20zM50 9h12l4 12H46z" fill="#fff" stroke="#2a1e45" stroke-width="2"/><path d="M8 23H70L78 56H0Z" fill="#fff3b8" opacity=".85"/><rect x="-2" y="56" width="82" height="41" fill="${k}"/><path d="M-2 56h22a22 22 0 0 1-22 22zM56 97a24 24 0 0 1 24-24v24z" fill="#fff"/></g>`;
   s+=booth(X+(o.side?118:150),'#f28db5')+booth(X+(o.side?224:286),'#9edbc6');
   if(o.side)s+=`<rect x="${X+356}" y="${y+22}" width="166" height="${TH-28}" fill="#8a63b5"/><rect x="${X+378}" y="${y+70}" width="122" height="${TH-76}" fill="#fff"/><text x="${X+439}" y="${y+56}" font-size="28" text-anchor="middle" style="fill:#fff">${o.side}</text>`;
   pin=`<g transform="translate(${X+W-(o.side?0:62)} ${y-26})"><path d="M0 0a24 24 0 1 1 48 0c0 18-24 40-24 40S0 18 0 0z" fill="${o.pin||'#c9213b'}"/><circle cx="24" cy="0" r="9" fill="#fff"/></g>`}});
 if(tgt===0){const g=g1+H-4;s+=`<path d="M0 ${g+2}H640" stroke="#2a1e45" stroke-width="6"/><text x="6" y="${g-10}" font-size="17">地面</text>`}
 return s+pin+'</svg>'}
const ring=(n,t,part,col='#c9213b')=>`<div class="ring"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="36" fill="none" stroke="#e6dcf2" stroke-width="10"/><circle cx="42" cy="42" r="36" fill="none" stroke="${col}" stroke-width="10" stroke-dasharray="${Math.min(Math.max(part,0),1)*226} 226" transform="rotate(-90 42 42)"/></svg><span>${n}<small>${t}</small></span></div>`;
const dayText=STATE==='on'?`還有 ${LEFT} 天，到 1/3`:STATE==='before'?'12/12 開始':'這一檔結束了';
