/* 風尚市集 官網與追蹤頁共用資料。來源：Fashion Life 風尚市集粉絲專頁公開貼文、twmarket 市集網刊登 */
const FAIR={name:'聖誕跨年檔',from:[2026,11,12],to:[2027,0,3],place:'新光三越台南西門店 6F',near:'旭集正前方',addr:'台南市中西區西門路一段658號'};
const LINE_ID='@336zysyr',LINE='https://line.me/R/ti/p/@336zysyr',MAIL='fashiomlife.cs@gmail.com',FB='https://www.facebook.com/fashionlife.bazaar/';
const MAP='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('新光三越台南西門店');
const CAL='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('逛風尚市集（6F 旭集正前方）')+'&dates=20261212/20270104&location='+encodeURIComponent('新光三越台南西門店 6F，'+FAIR.addr);
const D=a=>new Date(a[0],a[1],a[2]),DAY=864e5,today=(()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())})();
const TOTAL=Math.round((D(FAIR.to)-D(FAIR.from))/DAY)+1,DAYNO=Math.round((today-D(FAIR.from))/DAY)+1,LEFT=TOTAL-DAYNO+1;
const STATE=DAYNO<1?'before':LEFT<1?'over':'on';
const KINDS=['文創設計','飾品','服飾鞋包','甜點零食','玩具禮品','生活選物','親子用品','寵物用品'];
/* 走過的檔期：[名稱,起,迄,場館,位置] 月份從 0 起算 */
const PAST=[
 ['聖誕市集',[2023,10,3],[2023,10,22],'SKM Park 高雄草衙','1F 大道東廣場'],
 ['河堤社區檔',[2023,11,1],[2023,11,14],'大樂購物中心','高雄三民區'],
 ['新春市集',[2024,0,12],[2024,1,29],'SKM Park 高雄草衙','1F 中央舞台廣場'],
 ['新年情人節檔',[2024,1,1],[2024,1,29],'高雄夢時代','2F 綠區'],
 ['櫻花音樂祭檔',[2024,2,1],[2024,2,31],'高雄夢時代','3F 綠區'],
 ['繽紛糖果市集',[2024,2,6],[2024,3,1],'SKM Park 高雄草衙','中央廣場'],
 ['母親節檔',[2024,3,16],[2024,4,12],'新光三越高雄左營店','10F 展演中心'],
 ['第一次到台南',[2024,4,14],[2024,4,29],'新光三越台南西門店','6F C 區'],
 ['暑假檔',[2024,6,2],[2024,7,31],'義大世界購物廣場','A 區 B1、C 區 1F'],
 ['聖誕跨年檔',[2026,11,12],[2027,0,3],'新光三越台南西門店','6F 旭集正前方']];
const md=a=>(a[1]+1)+'/'+a[2],days=p=>Math.round((D(p[2])-D(p[1]))/DAY)+1;
const PHOTO=[
 ['market','從樓上往下看','2023 聖誕市集，SKM Park 高雄草衙'],
 ['bunny','鉤織兔耳髮飾','一個一個鉤出來的，草莓也是'],
 ['stone','天然石項鍊','每一顆的顏色都不一樣'],
 ['felt','羊毛氈小動物','狐狸、小狗、兔子'],
 ['dino','恐龍和羊駝吊飾','掛在包包上剛剛好'],
 ['candy','繽紛糖果市集','2024 春天，SKM Park 高雄草衙']];
const PC=['#f28db5','#9edbc6','#f9e27d','#8a63b5','#9bd0ea','#ffffff'];
/* 桌布圖案：每一格是一個四分之一圓，點一下轉 90 度 */
const rnd=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,((s^s>>>13)>>>0)/4294967296);
function cloth(svg,size,seed=7){const w=innerWidth,h=innerHeight,c=Math.ceil(w/size),r=Math.ceil(h/size),R=rnd(seed);let o='';
 for(let y=0;y<r;y++)for(let x=0;x<c;x++){const a=Math.floor(R()*6);let b=Math.floor(R()*5);if(b>=a)b++;const q=Math.floor(R()*4);
  o+=`<g transform="translate(${x*size} ${y*size})"><rect width="${size+.5}" height="${size+.5}" fill="${PC[a]}"/><path class="q" data-r="${q}" style="transform:rotate(${q*90}deg)" d="M${-size/2} ${-size/2}H${size/2}A${size} ${size} 0 0 1 ${-size/2} ${size/2}Z" fill="${PC[b]}"/></g>`}
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=o;svg.style.setProperty('--h',size/2+'px')}
const turn=p=>{p.dataset.r=+p.dataset.r+1;p.style.transform=`rotate(${p.dataset.r*90}deg)`};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pic=(n,alt='')=>`<img src="${n}.jpg" alt="${esc(alt)}">`;
function toast(t){const e=document.querySelector('.toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('複製好了，貼到 LINE 就可以')}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();toast(ok?'複製好了，貼到 LINE 就可以':'沒複製到，請長按文字複製')}}
const joinMsg=(n,k)=>`你好，我想了解風尚市集的檔期。\n品牌：${n||'（品牌名稱）'}\n賣的東西：${k.length?k.join('、'):'（商品類型）'}\n想問下一檔在哪裡、怎麼報名？`;
