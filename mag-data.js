/* 檔期與專櫃：改這裡就好。過了最後一天會自動拿掉 */
const FAIRS=[
 {id:'gift',name:'冬日禮物節',city:'台南',mall:'新光三越西門',fl:'6F',from:[2026,12,12],to:[2027,1,3],by:'旭集前面',line:'頭上頂著禮物的大熊，坐在六樓等你。',bg:'#a51d1f',fg:'#fff',img:'bear.webp',pos:'46% 40%',q:'新光三越台南西門店'},
 {id:'chic',name:'潮流新妝點',city:'高雄',mall:'夢時代',fl:'7F',from:[2027,1,4],to:[2027,1,31],line:'新的一年，先從脖子上換一點新的。',bg:'#1746d1',fg:'#fff',img:'m-stone.webp',pos:'62% 50%',old:1,q:'夢時代購物中心 高雄'},
 {id:'fu',name:'福氣年味小集',city:'台南',mall:'南紡購物中心',fl:'B1F',from:[2027,1,15],to:[2027,3,2],line:'辦年貨的路上，帶一點福氣回家。',bg:'#ffc928',fg:'#5a1408',sheep:'g-fu.webp',q:'南紡購物中心'},
 {id:'yang',name:'羊羊年貨節',city:'高雄',mall:'夢時代',fl:'3F',from:[2027,1,17],to:[2027,1,28],line:'羊年到了，六隻羊先來幫你逛一圈。',bg:'#e2432b',fg:'#fff',sheep:'g-lantern.webp',q:'夢時代購物中心 高雄'},
 {id:'spring',name:'開運走春日和',city:'高雄',mall:'SKM Park 草衙',fl:'1F',from:[2027,2,3],to:[2027,2,28],line:'走春走到一半，遇見一束不會謝的花。',bg:'#f29bb6',fg:'#4b1026',img:'m-yarn.webp',pos:'50% 50%',old:1,q:'SKM Park Outlets 高雄草衙'}];
const SHOPS=[
 {id:'skm3',city:'高雄',mall:'SKM Park 草衙',fl:'3F',by:'西大道，春水堂旁邊',mark:'春水堂',q:'SKM Park Outlets 高雄草衙'},
 {id:'rb3',city:'高雄',mall:'彩虹市集',fl:'3F',by:'麥當勞旁邊',mark:'麥當勞',q:'新光三越高雄左營店 彩虹市集'},
 {id:'rb2',city:'高雄',mall:'彩虹市集',fl:'B2F',by:'金石堂對面',mark:'金石堂',q:'新光三越高雄左營店 彩虹市集'},
 {id:'yida',city:'高雄',mall:'義大世界',fl:'B1F',by:'購物廣場 A 區，寶雅對面',mark:'寶雅',q:'義大世界購物廣場'},
 {id:'yx',city:'高雄',mall:'義享天地',fl:'7F',by:'',mark:'',q:'義享天地 高雄'},
 {id:'dl',city:'高雄',mall:'大樂購物中心',fl:'B1F',by:'',mark:'',q:'大樂購物中心 高雄'}];
const MALLS=[['台南','新光三越西門','#c8322f'],['台南','南紡購物中心','#e98a1f'],['高雄','彩虹市集','#7a4fd0'],['高雄','義享天地','#1d7f8c'],['高雄','大樂購物中心','#2e9b57'],['高雄','夢時代','#2563d8','w'],['高雄','SKM Park 草衙','#ef5a2a'],['高雄','義大世界','#c0357c','w']];
/* 選物：t＝大標（一行一個），why＝推薦理由 */
const PICKS=[
 {id:'box',k:'亮著燈的音樂盒',lay:'duo',img:'m-music.webp',img2:'m-town.webp',t:['一整座','小鎮，','亮著燈'],why:'旋轉木馬、摩天輪、下雪的屋頂，全縮在一個底座上。擺在床頭，冬天就有一個角落是亮的。',at:'gift',bg:'#0f4b3c',fg:'#ffe58a'},
 {id:'bunny',k:'毛線兔耳髮夾',lay:'arc',img:'m-bunny.webp',t:['耳朵會自己站起來的髮夾'],why:'毛線一針一針勾出來，耳朵裡外兩個顏色，中間還藏著一顆草莓。別在頭上，走到哪都有人回頭。',bg:'#f7b9c8',fg:'#7d1231'},
 {id:'stone',k:'天然石項鍊',lay:'hang',img:'m-stone.webp',t:['每一條','都只有','這一條'],why:'石頭沒有兩顆長得一樣，金屬線就順著它原本的形狀繞。挑的時候別急，拿到燈下看一眼，會有一顆特別亮。',bg:'#e9e4dc',fg:'#1f2a44'},
 {id:'dino',k:'羊毛氈動物',lay:'pop',img:'m-dino.webp',t:['籃子裡','住著一群','恐龍'],why:'藍的、綠的、紅的擠在同一個木盒，旁邊還有長頸鹿、草泥馬和鯨魚。先別挑，看看哪一隻先跟你對到眼。',bg:'#ffce2e',fg:'#12352c'}];
const PAST=[['m-market','從樓上往下看，一整片亮著燈的木頭棚子'],['m-candy','鋪上草皮、掛滿三角旗的糖果派對'],['m-booth','幾何桌布上，坐滿了羊毛氈動物'],['m-arch','穿過這道拱門，就是聖誕'],['m-yx','手扶梯旁，走下來就看見']];
const LINE='https://line.me/R/ti/p/@336zysyr',FB='https://www.facebook.com/profile.php?id=61581245092714';
