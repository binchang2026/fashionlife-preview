/* 地圖資料。w＝重要程度：3 最大、2 中、1 小。t＝m 市集（有期限）、s 專櫃（平常都在）
   v＝一個字講這裡的特色，sheep＝哪一隻羊，a＝畫面上的位置代號，until＝最後一天，過了自動拿掉
   pics：[檔名, 說明, 1＝2025 年拍的] */
const PLACES=[
 {id:'tainan',a:'T',w:3,t:'m',v:'吃',sheep:'fork',city:'台南',fl:'6F',name:'新光三越西門店',until:[2027,0,3],key:'吃旭集前後，順路逛',why:'就在旭集正前方，門口有一隻大熊。',q:'新光三越台南西門店',
  pics:[['bear','門口的大熊'],['music','會轉的音樂盒'],['town','發光的小鎮']]},
 {id:'skm',a:'S',w:2,t:'m',v:'拍',sheep:'lantern',city:'高雄',fl:'1F',name:'SKM Park 草衙',key:'在拱門下合照',why:'這一期是「羊羊得意迎新春」。捷運草衙站下車，3 樓還有我們的專櫃。',q:'SKM Park Outlets 高雄草衙',
  pics:[['archny','新春拱門，設計圖'],['spoon','餐匙、杯子']]},
 {id:'rainbow',a:'a',w:1,t:'s',v:'戴',sheep:'mirror',city:'高雄',fl:'B1F',name:'彩虹市集',key:'髮飾、耳環',why:'在左營新光三越，離高鐵站很近。',q:'新光三越高雄左營店 彩虹市集',
  pics:[['bows','髮飾',1],['ears','耳環',1],['socks','襪子',1]]},
 {id:'fareast',a:'b',w:1,t:'s',v:'送',sheep:'plush',city:'高雄',fl:'3F',name:'高雄大遠百',key:'不用澆水的花',why:'毛線勾的，放很久也不會謝。捷運三多商圈站附近。',q:'高雄大遠百',
  pics:[['yarn','毛線花',1],['felt','羊毛氈',1],['cases','手機殼',1]]},
 {id:'yida',a:'c',w:1,t:'s',v:'玩',sheep:'fu',city:'高雄',fl:'B1F',name:'義大世界',key:'玩完，回家前逛',why:'在購物廣場 A 區。',q:'義大世界購物廣場',pics:[]},
 {id:'skm3',a:'d',w:1,t:'s',v:'穿',sheep:'jacket',city:'高雄',fl:'3F',name:'SKM Park 草衙',key:'帽子、洋裝、包包',why:'捷運草衙站下車。同一棟的 1 樓是市集。',q:'SKM Park Outlets 高雄草衙',
  pics:[['hat','帽子、包包',1],['pearl','洋裝、項鍊',1]]}];
const FB='https://www.facebook.com/profile.php?id=61581245092714',MAIL='fashionlife.cs@gmail.com',LID='@336zysyr';
