(function(){
'use strict';
// New costume illustration atlas. Original portraits, expressions and the daily
// transition probabilities are deliberately left untouched.
const atlas={
pig1:[['松月琴仙','#648476','qin'],['心理学家','#51788d','science'],['香香博士','#c32e32','doctor']],
pig2:[['元气口水','#537e9b','student'],['酣睡口水','#a89aca','drool'],['第一勇士','#b8793e','champion']],
cat:[['调皮捣蛋','#db8a48','mischief'],['知错不改','#826aab','defiant'],['亲亲贴贴','#dd8b9f','cuddle']],
hamster:[['宇宙橡果驾驶员','#b7844e','acorn'],['草莓大福团','#d66b87','berry'],['金轮小太阳','#d7a13f','wheel']],
whitepig:[['云端旅行摄影师','#538fa8','balloon'],['白桃甜品公主','#d68b9e','parfait'],['花海列车乘客','#749966','garden']],
zhaipig:[['红豆武侠','#a74f43','sword'],['竹林书侠','#52866c','bamboo'],['热气腾腾面馆老板','#bf7948','noodle']],
ragdoll:[['雪国极光守护者','#6286b0','aurora'],['布丁云朵猫','#dfaa53','pudding'],['铃兰精灵','#81a189','lily']],
moli:[['茉莉茶壶仙子','#90a56a','teapot'],['美食博物馆策展人','#b6805b','parfait'],['森林里的料理研究家','#7d9683','noodle']],
molipig:[['茉莉茶壶精灵','#b293c1','teapot'],['草莓点心师','#d97e9c','berry'],['花园小旅人','#86a170','garden']],
salt:[['人格心理学教授','#384f6c','personality-prof'],['大五人格守护者','#658e85','bigfive'],['人格研究大师','#7e6a9e','personality-lab']],
malai:[['红砖街区邮差','#c87555','post'],['云端漫游家','#648ba7','balloon'],['青柠海洋探险家','#76a583','diver']],
imaizumi:[['感谢使者','#d99185','gratitude'],['抹茶茶人','#65834c','matcha'],['空手道达人','#3e5266','karate']],
sawada:[['精密蒸汽观察员','#568d88','train'],['星际笔记收藏家','#746ba1','rocket'],['月海人格研究者','#506e98','moon']],
'kayo-3':[['覆盆子甜品大师','#c57191','parfait'],['热茶小屋主人','#a18b58','teapot'],['金麦面包师','#c48b45','toast']],
'kayo-4':[['精密列车检修师','#4e858c','train'],['月相观察家','#7b7d9d','moon'],['竹林侦探','#80995b','bamboo']],
'kayo-5':[['糖果星际少女','#b989ce','rocket'],['桃花大福精灵','#d7899e','berry'],['铃兰蝴蝶仙子','#83a68f','lily']],
'kayo-6':[['风之气球旅行家','#78acaf','balloon'],['阳光布丁精灵','#d5a656','pudding'],['森林花园守护者','#79a274','garden']],
'kayo-7':[['蓝海潜水骑士','#557f9e','diver'],['星际机车少年','#6a6e91','rocket'],['红豆行旅武士','#b16c4a','sword']],
'kayo-8':[['蘑菇书房学生','#bc7b61','mushroom'],['银河笔记员','#6d83ac','moon'],['森林种子信使','#81a66e','post']],
'kayo-9':[['珊瑚海小龙虾','#d86653','fish'],['极光雪团精灵','#8eb5cf','aurora'],['春日铃兰花仙','#97b68c','lily']],
'kayo-10':[['月光图书馆员','#4f7895','moon'],['竹林思考者','#6c8d77','bamboo'],['发明工坊列车长','#ac8c56','train']],
'kayo-11':[['面包车小店长','#cda15b','toast'],['森林信件使者','#7a9b74','post'],['蓝色云端旅行家','#83b2cb','balloon']],
'kayo-12':[['蓝海潜水客','#6a9fae','diver'],['花海观赏者','#c88aa4','garden'],['暖阳布丁客','#dda64a','pudding']],
'kayo-13':[['森林橡果收藏家','#a88e5d','acorn'],['琥珀列车工程师','#a7814d','train'],['极光旅行客','#81a5bb','aurora']],
'kayo-14':[['桃花甜点少女','#df9fa9','parfait'],['云端手账信使','#a6a3ca','post'],['紫月魔法学徒','#77669b','witch']],
'kayo-15':[['青竹武侠','#71926c','sword'],['蓝星远航者','#6b91b5','rocket'],['金色麦田面包师','#d4a15c','toast']],
'kayo-16':[['紫色极光旅人','#9385b8','aurora'],['晴日小轮骑士','#d7a14f','wheel'],['薄荷花园探索家','#83a896','garden']],
'kayo-17':[['绿松蒸汽发明家','#6ca69a','train'],['星图研究员','#717baf','moon'],['竹林科学家','#8ca277','bamboo']],
'kayo-18':[['蘑菇森林画家','#ba776d','mushroom'],['水彩花海写生客','#82a486','garden'],['极光夜空画师','#717ca7','aurora']],
'kayo-19':[['月光藏书客','#8b77a5','moon'],['森林竹径漫游者','#7b9d75','bamboo'],['云端邮差','#89b0c6','balloon']],
other:[['森林蘑菇旅人','#bb8160','mushroom'],['月光小小守护者','#657caa','moon'],['暖阳面包客','#c9914e','toast']]
};
const specs=new Map(), ink='#624d45';
for(const [kind,rows] of Object.entries(atlas)){MORPH_FORMS[kind]=rows.map(([name,color,motif],i)=>{const key='storybook490-'+kind+'-'+(i+1);specs.set(key,{kind,motif,name});LOOK_THEMES[key]=name;return [name,color,key]})}
const P=(d,f='none',w=2)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'"/>';
const E=(x,y,rx,ry,f,w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke-width="'+w+'"/>';
const R=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
const G=(x,y,s,art)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+art+'</g>';
const wrap=art=>'<g stroke="'+ink+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+art+'</g>';
const star=(x,y,s,color='#ffe6a0')=>G(x,y,s,P('M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z',color,1.6));
const flower=(x,y,s,color='#fff1df')=>G(x,y,s,P('M0-4Q5-14 10-6Q16 0 8 4Q12 13 3 10Q-2 17-6 8Q-16 9-12 0Q-13-9-4-7Z',color,1.6)+E(0,0,3,3,'#eab666',1.4));
const leaf=(x,y,s,color)=>G(x,y,s,P('M0 15Q-12-1 11-14Q16 4 0 15Z',color)+P('M0 15 8-7','none',1.4));
const moon=(x,y,s)=>G(x,y,s,P('M3-18Q-20-15-19 6Q-16 25 5 22Q20 20 24 8Q8 15 0 4Q-6-7 3-18Z','#fce4a5'));
const bow=(x,y,s,col)=>G(x,y,s,P('M0 0Q-17-15-22-6L-20 11Q-11 14 0 5Q12 15 22 10L22-7Q13-14 0 0Z',col)+E(0,2,5,5,'#f8d9ac'));
function design(motif,c,kind){
 let pale=lookMix(c,'#fff8e9',.72),dark=lookMix(c,'#403b43',.38),cream='#fff4df',gold='#efca80',mint='#9ec8a8';
 let back='',front='',head='',fx='',body='';
 // Each motif has a different silhouette and prop silhouette, not only a recolor.
 switch(motif){
 case 'personality-prof':{
 back=P('M12 18Q80 2 148 18L148 115Q80 100 12 115Z','#d9e6d9')+R(12,18,136,91,5,'#42675b')+P('M20 96H140','none',4)+P('M24 45Q43 22 54 47M107 34h25m-25 9h18','none',1.7)+G(123,69,.75,P('M-15 12V-12M-15 12H15M-12 7-4-4 4 2 13-10','none',2)+E(13,-10,2,2,gold));
 body=P('M33 108Q80 122 127 108L135 148H25Z',c)+P('M48 109 66 133 80 118 94 133 112 109','none',2)+P('M69 115 80 125 91 115 88 140 80 150 72 140Z',cream)+P('M78 125 83 125 88 139 80 147 74 139Z','#b98665')+R(102,130,17,10,2,pale);
 front=G(29,128,.78,R(-21,-24,42,48,3,'#b78655')+R(-15,-20,30,40,2,cream)+P('M-9-12H9M-9-5H9M-9 2H5M-9 9H9','none',1.5))+P('M128 136 146 78','none',3);
 fx=star(146,31,.55)+G(19,60,.6,P('M-7-4H7M-7 1H4M-7 6H7','none',1.4));break;
 }
 case 'bigfive':{
 const points=[[80,5],[150,56],[124,143],[36,143],[10,56]],colors=['#efc66e','#83b5bc','#df9790','#a1bb83','#b5a1d8'];
 back=P('M80 5 150 56 124 143 36 143 10 56Z',pale,2.6)+P('M80 21 135 62 114 132 46 132 25 62Z',c,1.5)+P('M80 36 120 66 105 118 55 118 40 66Z','#e9efdf',1.2)+points.map(([x,y],i)=>E(x*.89+8,y*.89+8,8,8,colors[i],1.7)).join('');
 body=P('M38 109Q80 126 122 109L135 145Q80 158 25 145Z',c)+P('M40 119Q80 135 120 119','none',2);
 front=G(80,130,1,P('M0-18 17-6 11 15-11 15-17-6Z',cream)+P('M0-13 12-4 6 9-8 10-10-4Z','#a4ccc2',1.4)+P('M0 0V-18M0 0 17-6M0 0 11 15M0 0-11 15M0 0-17-6','none',1.2)+E(0,0,2,2,gold,1));
 head=star(80,15,.6,cream);
 fx=G(15,91,.7,E(0,0,5,5,colors[2])+E(0,0,2,2,cream,1))+G(145,91,.7,E(0,0,5,5,colors[4])+E(0,0,2,2,cream,1));break;
 }
 case 'personality-lab':{
 back=P('M8 30Q30 10 68 25V139H8Z',dark)+P('M92 25Q130 10 152 30V139H92Z',c)+R(12,36,41,28,3,cream)+P('M18 57V48M25 57V43M32 57V39M39 57V50M46 57V45','none',2)+R(107,36,41,31,3,'#e6e4f1')+P('M112 61 121 51 130 55 143 42','none',2)+R(14,73,32,28,3,pale)+R(114,74,32,28,3,pale)+P('M18 81H40M18 88H36M120 81H139M120 88H134','none',1.5);
 body=P('M35 109Q80 126 125 109L132 147H28Z',cream)+P('M43 111 64 131 80 118 96 131 117 111M80 122V147','none',2)+R(95,131,22,11,2,c);
 front=G(121,127,.92,R(-24,-23,48,47,4,dark)+R(-18,-17,36,34,2,'#e2f1eb')+P('M-12 10V-10M-12 10H12M-8 7-3-2 4 2 10-8','none',1.6)+[[-8,7],[-3,-2],[4,2],[10,-8]].map(([x,y])=>E(x,y,2,2,'#9273b3',1)).join(''))+G(31,132,.75,R(-18,-18,36,36,3,'#b694c8')+P('M-10-10H10M-10-3H10M-10 4H5','none',1.5));
 fx=G(146,19,.65,P('M-8 8V-8M-8 8H8M-5 4 0-2 5-6','none',1.8));break;
 }
 case 'gratitude':{
 back=P('M80 146Q-5 105 8 50Q16 22 44 35Q66 43 80 66Q94 43 116 35Q144 22 152 50Q165 105 80 146Z',pale)+P('M17 64Q32 40 56 61M143 64Q128 40 104 61','none',1.7)+flower(20,44,.76,cream)+flower(140,44,.76,cream);
 head=G(118,29,.7,P('M0 10Q-20-1-10-9Q-4-15 0-6Q4-15 10-9Q20-1 0 10Z',c));
 body=P('M34 108Q80 128 126 108L140 145Q80 160 20 145Z',c)+P('M39 129Q80 148 121 129','none',2)+bow(80,117,.55,cream);
 front=G(80,132,.93,R(-37,-16,74,33,4,cream)+P('M-36-15 0 7 36-15M-36 16-12-1M36 16 12-1','none',1.7)+P('M0 13Q-12 5-6 0Q-2-3 0 2Q2-3 6 0Q12 5 0 13Z',c,1.3));
 fx=flower(14,93,.6,'#f4c9bb')+star(145,86,.55);break;
 }
 case 'matcha':{
 back=P('M12 24Q80 4 148 24V138H12Z','#e8e0c9')+P('M25 19V139M55 13V139M105 13V139M135 19V139M14 58H146M14 98H146','none',1.7)+P('M8 135H152V153H8Z','#ba9973');
 head=G(122,29,.75,leaf(0,0,1,c)+flower(0,8,.65,'#fff5df'));
 body=P('M35 107 57 103 80 120 103 103 125 107 140 144Q80 160 20 144Z',c)+P('M53 108 80 133 107 108M45 136H115','none',2)+R(47,130,66,13,3,'#d4ba7e')+P('M52 137H108','none',1.2);
 front=G(78,135,.92,P('M-28-5Q-23 19 0 22Q23 19 28-5Z','#d4c3a0')+E(0,-5,28,9,'#7fa35a')+P('M-13-5Q-3-11 10-4M-8-1Q2-5 13-1','none',1.3))+G(127,130,.9,P('M-2-22H2V-7L12 11Q0 18-12 11L-2-7Z','#e7c78a')+P('M-7 4-5 13M-2 1-1 15M3 1 3 15M7 4 6 13','none',1.1));
 fx=G(17,78,.68,P('M-3 10Q-12 1-3-7M5 10Q-4 1 5-7','none',1.8))+leaf(144,77,.65,c);break;
 }
 case 'karate':{
 back=P('M80 8Q22 10 8 65Q0 105 26 138L48 127Q13 99 21 63Q32 26 80 22Q128 26 139 63Q147 99 112 127L134 138Q160 105 152 65Q138 10 80 8Z','#efd9bb')+P('M12 85Q21 107 42 111M148 85Q139 107 118 111','none',2.4);
 head=P('M34 30Q80 19 126 30L125 39Q80 30 35 39Z','#f7f4e8')+E(80,30,5,4,'#c95f54',1.4)+P('M122 36 145 45 133 48 144 58 123 46Z','#f7f4e8');
 body=P('M37 106 57 101 80 123 103 101 123 106 134 147H26Z','#fbf8ef')+P('M57 105 91 135M103 105 72 127','none',2.5)+P('M33 130Q80 138 127 130L127 139Q80 147 33 139Z','#302f36')+P('M75 135 86 137 96 152 86 155 78 142 67 155 59 151Z','#302f36');
 front=G(30,121,.85,P('M-12-12Q-20-5-16 8Q-8 16 7 12Q18 7 17-4Q14-13 6-12Q-1-18-6-12Z','#f8f5ec')+P('M-8-7V1M-2-9V1M4-7V1','none',1.4))+G(130,121,.85,P('M-12-12Q-20-5-16 8Q-8 16 7 12Q18 7 17-4Q14-13 6-12Q-1-18-6-12Z','#f8f5ec')+P('M-8-7V1M-2-9V1M4-7V1','none',1.4));
 fx=P('M7 50 21 59M4 70 19 73M153 50 139 59M156 70 141 73','none',2.4);break;
 }
  case 'mischief':{
 back=P('M28 97Q3 83 9 62Q15 45 30 67M125 103Q158 86 152 61Q147 46 132 68','none',4)+P('M15 110Q8 96 24 100L39 117M145 110Q152 96 136 100L121 117',gold);
 head=G(122,25,.8,P('M-13 3Q-6-16 9-12L18-18 16 5 8 12Z',c)+star(0,-1,.6,cream));
 body=P('M39 108Q80 125 121 108L129 143Q80 157 31 143Z',c)+P('M48 115 58 141M112 115 102 141','none',3)+R(62,126,36,20,5,cream)+P('M68 133q12 10 24 0','none',1.4);
 front=G(22,129,.9,E(0,0,13,13,'#e4b8a0')+P('M-11-5Q-1 5 10-4M-12 2Q-2 12 11 3M-4-12Q5-1-1 12M0 11Q12 18 23 11','none',1.5))+G(132,130,.85,P('M-14-6 5-18 16-4 0 11Z',cream)+P('M-6-6 6-11M-2-1 8-6','none',1.3));
 fx=star(16,45,.7)+star(145,80,.6);break;
 }
 case 'defiant':{
 back=P('M37 94Q4 102 8 144L44 137 80 153 116 137 152 144Q156 102 123 94Z',dark)+P('M22 133Q80 159 138 133','none',2);
 head=G(80,17,.8,P('M-34 10-29-13-11 1 0-18 11 1 29-13 34 10Z',c)+P('M-34 10Q0 18 34 10','none',3)+E(0,-3,4,5,gold,1));
 body=P('M40 108Q80 128 120 108L128 145H32Z',c)+P('M43 122Q80 138 117 122','none',2)+G(80,132,.7,P('M0-12 11-5 8 8 0 14-8 8-11-5Z',gold)+P('M-4 0H4','none',2.4));
 front=G(28,129,.7,P('M-14-12H14V10H-14Z',cream)+P('M-8-6 8 5M8-6-8 5','none',2))+G(133,126,.8,P('M-12 8-8-10 7-13 12 3 4 12Z',pale)+P('M-4-2 4-4','none',2));
 fx=G(143,65,.75,P('M-6-6 6 6M6-6-6 6','none',2.5));break;
 }
 case 'cuddle':{
 back=P('M80 144Q0 109 8 58Q14 24 45 37Q69 44 80 67Q91 44 115 37Q146 24 152 58Q160 109 80 144Z',pale)+P('M17 91Q30 120 80 144Q130 120 143 91','none',2);
 head=G(119,28,.75,P('M0 12Q-22-1-12-11Q-5-17 0-7Q5-17 12-11Q22-1 0 12Z',c))+star(38,22,.6,'#ffe3a1');
 body=P('M34 109Q80 127 126 109L140 143Q80 161 20 143Z',c)+P('M37 128Q80 151 123 128','none',2);
 front=G(80,131,.95,P('M0 15Q-28 0-16-14Q-8-21 0-8Q8-21 16-14Q28 0 0 15Z','#f9c5ce')+P('M-12-10Q-15-6-10-3','none',1.4))+G(27,119,.85,P('M-13-4Q-14-14-4-12Q0-21 7-13Q18-16 17-6Q24 0 15 7Q0 18-12 8Z',cream)+E(2,2,7,5,'#eda8a6',1.5))+G(133,119,.85,P('M-13-4Q-14-14-4-12Q0-21 7-13Q18-16 17-6Q24 0 15 7Q0 18-12 8Z',cream)+E(2,2,7,5,'#eda8a6',1.5));
 fx=G(15,55,.65,P('M0 10Q-18-1-9-8Q-3-13 0-5Q3-13 9-8Q18-1 0 10Z',c))+G(145,75,.65,P('M0 10Q-18-1-9-8Q-3-13 0-5Q3-13 9-8Q18-1 0 10Z',c));break;
 }
  case 'qin':{
 back=P('M19 117Q-1 88 19 48Q38 12 78 13Q118 14 143 45Q162 85 140 120L128 144H32Z',pale)+P('M12 101Q30 36 59 16M143 111Q127 53 101 19','none',2)+moon(130,26,.65)+leaf(19,74,.75,c)+leaf(145,66,.75,c);
 head=P('M40 31Q80 18 120 31','none',5)+G(116,29,.8,flower(0,0,1,cream)+P('M5 7 15 30 7 39','none',2));
 body=P('M38 109Q80 123 122 109L142 145Q80 159 18 145Z',c)+P('M45 114 92 143M114 114 68 143','none',3)+P('M24 143Q80 154 136 143','none',1.4);
 front=G(80,132,1,P('M-62-9Q-54-18-43-11Q-33-4-22-8L46-10Q63-13 63 0L59 12H-60Z','#765044',2.5)+P('M-53-7Q-40-5-26-7L54-7M-54-4H56M-54-1H56M-54 2H56M-54 5H56M-54 8H56M-54 10H56','none',.7)+P('M-47-9v21M45-9v21','none',2)+[-34,-26,-18,-10,-2,6,14,22,30,38,46,54,58].map(x=>E(x,-8,.8,.8,gold,.6)).join('')+P('M-60-1h120','none',.5));
 fx=G(17,45,.7,P('M0 8V-15L13-19V3Q9-4 4 2Q-4 10 0 8Z',gold,1.3))+G(143,87,.7,P('M0 8V-15L13-19V3Q9-4 4 2Q-4 10 0 8Z',gold,1.3));break;
 }
 case 'science':{
 back=P('M12 116Q4 45 34 28L80 8 126 28Q156 45 148 116Z',pale)+P('M17 70 43 40 78 50 115 29 143 58M17 70 36 94 78 50 124 92 143 58','none',1.5)+[[17,70],[43,40],[78,50],[115,29],[143,58],[36,94],[124,92]].map(([x,y])=>E(x,y,4,4,gold,1.5)).join('');
 head=G(80,25,.8,R(-42,-10,84,20,5,c)+P('M-31 0h12l7-8 10 16 10-8h23','none',2));
 body=P('M37 111Q80 122 123 111L132 145H28Z',cream)+P('M48 112 65 131 80 122 96 131 112 112M80 123V146','none',2)+R(95,132,18,9,2,pale);
 front=G(124,125,.88,R(-27,-23,54,44,4,'#fbf3e1')+P('M-19 10V-15M-19 10H20M-16 6-5-5 4 0 18-15','none',1.6)+[[-16,6],[-5,-5],[4,0],[18,-15]].map(([x,y])=>E(x,y,2.5,2.5,c,1)).join(''))+G(31,127,.7,R(-18,-20,36,42,3,dark)+R(-13,-13,26,26,2,cream)+P('M-8-6H8M-8 0H4M-8 6H8','none',1.4));
 fx=G(16,46,.75,P('M-8 6 0-9 8 6ZM-10 10H10','none',1.8));break;
 }
 case 'doctor':{
 const black='#242329',shadow='#141419',fold='#38363e',scarlet=c,redShadow='#99252d',metal='#dcb34e',highlight='#ffe5a0';
 const seam=(d,color=fold,w=2)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
 back=P('M42 88Q13 90 6 118L4 149Q80 163 156 149L154 118Q147 90 118 88Z',black)+P('M13 145L23 110 42 103 80 145 118 103 137 110 147 145Z',shadow)+seam('M9 145Q80 160 151 145')+seam('M18 137 26 113 43 108M142 137 134 113 117 108',fold,3);
 head=P('M43 31V49Q80 62 117 49V31L80 43Z',shadow)+P('M13 30 80 4 147 30 80 56Z',black,2.8)+seam('M19 30 80 9 141 30 80 50Z',fold,1.6)+seam('M80 29 133 31 133 63',metal,2.5)+P('M129 61H137L139 77H127Z',metal)+seam('M131 65V74M135 65V74',highlight,1)+E(80,30,3,2.5,metal,1);
 body=P('M36 109 59 101 80 125 101 101 124 109 134 147H26Z',black)+P('M52 104 80 130 108 104 118 113 108 129 80 146 52 129 42 113Z',scarlet)+P('M53 108 80 134 107 108 111 115 80 143 49 115Z',redShadow)+seam('M52 104 80 130 108 104', '#e55b61',1.8)+seam('M35 116 30 145M125 116 130 145M80 146V151',fold,2);
 front=G(122,133,.86,P('M-22-10Q-29-10-29-4Q-29 2-22 3L16 16Q25 15 25 9L24-3-22-17Z',cream)+P('M-5-9-9 6M2-7-2 8','none',4)+bow(-2,0,.4,scarlet))+G(36,134,.65,P('M0-16 4-5 15-4 7 5 10 16 0 10-10 16-7 5-15-4-4-5Z',metal));
 fx=star(16,65,.6,highlight)+star(145,86,.6,highlight);break;
 }
 case 'student':{
 back=P('M18 66Q7 46 28 44L45 53 48 137H13Q5 105 18 66Z',c)+P('M142 66Q153 46 132 44L115 53 112 137H147Q155 105 142 66Z',c)+R(10,83,21,27,5,pale)+R(129,83,21,27,5,pale);
 head=P('M35 31Q80 3 125 31L122 36Q80 28 38 36Z',c)+P('M33 36Q80 29 127 36L125 43Q80 49 35 43Z',dark);
 body=P('M37 108Q80 120 123 108L128 145H32Z',cream)+P('M44 110 62 129 80 119 98 129 116 110','none',2)+P('M76 124H84L88 142 80 148 72 142Z',c)+P('M44 110 40 145M116 110 120 145','none',5);
 front=G(123,130,.8,R(-21,-20,42,41,4,c)+R(-16,-16,32,29,2,cream)+P('M-9-8H9M-9-2H9M-9 4H3','none',1.5)+P('M-18-18V19','none',3))+G(31,126,.72,P('M-6 14 12-18 18-14 0 18Z',gold)+P('M-6 14-8 21 0 18Z',cream));
 break;
 }
 case 'champion':{
 back=P('M43 91Q7 96 6 146L49 140 80 151 111 140 154 146Q153 96 117 91Z','#ab4d40')+P('M13 139Q27 119 42 112M147 139Q133 119 118 112','none',2);
 head=P('M30 34 25 14 53 26 80 4 107 26 135 14 130 34Z',gold,2.6)+P('M33 35Q80 45 127 35L125 44Q80 51 35 44Z',c)+E(80,27,8,8,'#fff4bc',2);
 body=P('M40 109 56 102 80 114 104 102 120 109 130 145H30Z',c)+P('M40 119 80 135 120 119M80 115V146','none',2)+E(80,133,11,11,gold)+P('M80 126v14m-5 0h10','none',3);
 front=G(30,126,.9,P('M-24-19Q0-27 24-19V2Q17 23 0 29Q-17 23-24 2Z',c,2.6)+P('M-17-13Q0-19 17-13V2Q12 16 0 21Q-12 16-17 2Z',gold)+P('M0-6V12M-5 12H5','none',3))+G(129,121,.8,P('M-13-22H13L10-2Q5 9 0 9Q-5 9-10-2Z',gold)+P('M-13-17H-22Q-22 0-10 0M13-17H22Q22 0 10 0M0 9V21M-12 21H12','none',3));
 fx=star(15,65,.75)+star(145,77,.85);break;
 }
 case 'drool':{
 back=P('M15 87Q2 74 13 59Q6 44 25 40Q29 15 51 25Q78 1 101 25Q127 14 137 40Q157 44 149 62Q163 78 145 94L145 130Q80 157 15 130Z',pale)+P('M20 119Q80 144 140 119','none',2);
 head=P('M32 34Q51 4 87 10Q112 13 132 42L113 39Q80 24 32 34Z',c)+P('M34 35Q80 26 118 41','none',5)+E(131,41,9,9,cream)+star(66,18,.65);
 body=P('M25 119Q80 137 135 119L145 145Q80 161 15 145Z',c)+P('M29 131Q80 147 131 131','none',2)+[38,62,91,117].map((x,i)=>star(x,142-i%2*3,.5,cream)).join('');
 front=P('M94 82Q104 87 101 100Q111 117 99 121Q85 118 95 102Q98 91 94 82Z','#99d9e9',1.9)+P('M99 109q-3 5 0 8','none',1)+G(130,117,.68,P('M-16 0Q0-16 16 0L14 19Q0 26-14 19Z',cream)+P('M-8 5Q0 11 8 5','none',1.5));
 fx=G(142,64,.7,P('M-7-7H7L-7 7H7','none',2.2))+G(150,46,.5,P('M-7-7H7L-7 7H7','none',2.2));break;
 }
  case 'moon':back=G(80,65,1.2,P('M-44-32Q-20-66 24-48Q62-32 60 18Q43 57-10 60Q-48 50-57 19Q-19 45 4 18Q22-9-8-31Z',dark)+P('M-49 5Q8-69 57-27M-52 27Q6-42 57-5','none',1.5))+star(25,38,.8)+star(136,62,.7)+star(117,12,.65);head=moon(122,23,.65);body=P('M44 111Q80 129 116 111L133 145Q80 158 27 145Z',c)+P('M47 135Q80 146 113 135','none',1.5)+star(80,132,.8);front=G(129,123,.8,P('M-17-12 9-29 16-19-11-1Z',gold)+P('M-8-4 3 18M-8-4-19 19M-8-4 11 19','none',2.6));fx=star(18,86,.55)+star(145,96,.45);break;
 case 'mushroom':back=P('M12 50Q5 25 34 11Q64-4 99 6Q146 9 151 50Q138 63 80 58Q20 64 12 50Z',c)+E(45,23,10,7,cream,1.4)+E(83,14,9,6,cream,1.4)+E(122,30,12,8,cream,1.4)+P('M16 52Q80 71 144 52',pale);body=P('M45 111Q80 123 115 111L124 146Q80 153 36 146Z',mint)+P('M49 122 60 143M111 122 100 143','none',2);front=G(119,131,.8,P('M-24-14Q-11-18 0-10Q11-18 24-14V15Q11 11 0 19Q-12 11-24 15Z',cream)+P('M0-10V19M-17-5l11 3m13-3 11-3','none',1.5));fx=flower(19,125,.65)+leaf(144,139,.65,mint);break;
 case 'train':back=P('M12 91Q2 71 15 63L38 67V139H12Z',dark)+P('M122 65H140V134H122Z',c)+R(122,51,18,17,3,gold)+E(24,134,14,14,dark)+E(24,134,6,6,gold);head=P('M32 33 41 9H112L128 33Q83 44 32 33Z',c)+P('M31 34Q80 26 132 34L125 43Q80 49 35 43Z',dark)+R(70,15,22,9,3,gold);body=P('M42 112Q80 121 118 112L126 146H34Z',c)+P('M57 119 62 145M103 119 98 145','none',3)+R(69,129,22,15,3,pale);front=G(126,129,.75,R(-15,-16,29,32,4,gold)+E(0,-3,9,9,cream)+P('M0-3v-6m0 6 4 2','none',1.5));fx=E(143,42,8,6,pale,1.4)+E(151,31,6,4,pale,1.2);break;
 case 'toast':back=P('M17 64Q-3 37 16 14Q30-1 80 2Q130-1 144 14Q163 37 143 64V137Q80 151 17 137Z',c,3)+P('M25 63Q10 37 25 20Q47 4 80 12Q113 4 135 20Q150 37 135 63V132Q80 143 25 132Z','#ffe6aa');body=P('M39 117Q80 129 121 117L116 145H44Z',dark)+P('M59 120V144M101 120V144','none',2);front=G(120,129,.85,P('M0-20 13-7 10 14 0 21-10 14-13-7Z',gold)+P('M-5-6H5M0-11V8','none',1.8));head=G(29,31,.75,R(-9,-9,18,18,3,'#fff0a1'));break;
 case 'diver':back=E(80,73,68,65,c,3)+E(80,73,61,58,pale)+P('M23 102 7 123 15 137 43 127M137 102 153 123 145 137 117 127',c);head=P('M39 23Q80 4 121 23L116 37Q80 24 44 37Z',dark)+R(119,35,11,55,5,gold);body=P('M41 112Q80 128 119 112L120 144H40Z',c)+E(80,133,13,10,pale)+P('M80 133l7-5','none',2);front=E(141,87,6,6,'#c6e5e7',1.4)+E(145,70,4,4,'#c6e5e7',1.4);fx=E(15,46,5,5,'#d7eef1',1.2);break;
 case 'post':back=P('M46 100Q1 68 5 115Q14 143 62 139M114 100Q159 68 155 115Q146 143 98 139',cream)+P('M14 108Q30 115 43 129M146 108Q130 115 117 129','none',1.5);head=P('M34 31Q37 7 80 8Q123 7 126 31Z',c)+P('M31 32Q80 24 132 32L122 43Q80 47 38 42Z',dark)+G(80,21,.5,R(-12,-8,24,16,2,cream)+P('M-11-7 0 3 11-7','none',1.5));body=P('M43 110Q80 123 117 110L126 144H34Z',c)+P('M50 112 104 143','none',6);front=G(115,131,.9,R(-23,-15,46,29,4,cream)+P('M-22-14 0 4 22-14M-22 13-7 0M22 13 7 0','none',1.5)+E(0,4,5,5,'#cb6e67'));break;
 case 'witch':back=P('M27 79Q4 108 12 149Q80 160 148 149Q157 112 133 79L80 106Z',dark)+P('M24 135Q80 153 136 135','none',2)+star(24,118,.7)+star(138,119,.7);head=P('M30 36 70 2 110 12 94 21 126 36Z',c)+P('M18 38Q80 25 142 38L136 47Q80 52 24 47Z',dark)+moon(92,19,.43);body=bow(80,119,.65,gold);front=P('M119 145 143 94','none',4)+star(143,92,.95);fx=star(15,55,.5)+star(145,35,.45);break;
 case 'fish':back=P('M106 75Q155 51 148 110Q157 126 142 142L119 124Q105 145 85 139L91 112Z',c)+P('M134 115 146 129M134 121l4 14','none',1.5)+P('M24 102Q3 110 9 140L46 132Z',gold);head=G(126,27,.85,P('M-17 4Q-5-13 12-6L24-15 22 13 11 5Q-5 17-17 4Z',c)+E(-10,2,2,2,ink,0));body=P('M39 112Q80 127 121 112L118 144H42Z',c)+P('M48 128q8-9 16 0 8-9 16 0 8-9 16 0 8-9 16 0M56 138q8-9 16 0 8-9 16 0 8-9 16 0','none',1.5);front=G(28,129,.7,P('M-15-6Q0-18 15-6L26-15V15L15 6Q0 18-15 6Z',gold)+E(-8,0,2,2,ink,0));break;
 case 'rocket':back=P('M10 112 15 56 37 37 48 113 36 145H12Z',c)+P('M112 113 123 37 145 56 150 112 148 145H124Z',c)+P('M16 56 37 37 39 61ZM123 37 145 56 121 61Z',gold)+P('M18 143 30 159 42 143M122 143 134 159 146 143','#e89659');head=star(80,16,1.1);body=P('M42 111Q80 122 118 111L125 146H35Z',pale)+R(55,121,50,24,4,dark)+E(67,133,4,4,gold)+E(80,133,4,4,'#9bcdbb')+E(94,133,4,4,'#e9988d');front=star(144,93,.7);fx=star(14,38,.55);break;
 case 'acorn':back=P('M18 68Q0 42 21 19Q50 1 80 11Q110 1 139 19Q160 42 142 68L133 141Q80 154 27 141Z',c)+P('M22 29Q80 0 138 29L146 54Q80 67 14 54Z',dark)+P('M28 35l13 12m7-17 14 12m8-18 13 12m10-9 13 12m10-8 11 12','none',1.6);head=P('M80 13Q75 3 93 3','none',5)+leaf(99,9,.7,mint);body=P('M42 116Q80 129 118 116L111 146H49Z',pale)+E(80,133,12,8,c);front=G(130,121,.65,E(0,5,13,16,gold)+P('M-15-4Q0-24 15-4Z',dark));break;
 case 'berry':back=P('M24 31Q80 2 136 31Q158 77 137 123Q80 166 23 123Q2 77 24 31Z',c)+[ [27,63],[20,95],[135,64],[141,96],[48,136],[112,136] ].map(([x,y])=>E(x,y,2,4,'#fff0b7',.8)).join('');head=P('M80 29 45 11 73 16 80 1 87 16 115 11Z',mint)+P('M80 16 85 3','none',3);body=P('M42 115Q80 134 118 115L128 144Q80 161 32 144Z',cream)+P('M42 135Q80 147 118 135','none',1.5);front=flower(130,126,.8,'#f4bfce');break;
 case 'wheel':back=E(80,78,71,71,gold,3)+E(80,78,59,59,pale,2)+Array.from({length:12},(_,i)=>'<g transform="rotate('+i*30+' 80 78)">'+P('M80 10V20','none',3)+'</g>').join('');head=P('M47 24 55 9 69 16 80 1 91 16 105 9 113 24Z',gold);body=P('M43 112Q80 126 117 112L125 145H35Z',c)+star(80,132,1.15);front=star(138,114,.7);fx=star(16,65,.5);break;
 case 'balloon':back=E(80,38,57,34,c)+P('M42 11Q27 40 55 66M80 5V71M118 11Q133 40 105 66','none',2)+P('M40 64 54 123M120 64 106 123','none',2);body=P('M31 120H129L119 149H41Z',gold)+P('M37 129H123M42 139H118M54 122v26m26-26v27m26-27v26','none',1.4);front=G(122,107,.85,R(-16,-11,32,22,4,dark)+E(0,0,8,8,'#c8e4eb')+R(-9,-15,12,5,1,cream));fx=star(16,32,.55)+star(145,45,.4);break;
 case 'parfait':back=P('M30 30Q10 3 47 10Q64-4 80 8Q100-5 119 10Q151 5 137 34L130 126H30Z',pale)+E(80,8,7,7,c)+P('M128 34 143 7','none',5);head=flower(123,25,.8,'#f3b9c4');body=P('M34 116Q80 135 126 116L116 145Q80 156 44 145Z',cream)+P('M41 128Q80 140 119 128','none',3)+bow(80,136,.65,c);front=G(128,119,.7,P('M-14-9H14L9 17H-9Z',pale)+P('M-12-9Q-20-20-8-23Q-1-35 6-23Q18-20 12-9Z',cream)+E(0,-27,4,4,c));break;
 case 'garden':back=P('M20 108Q-5 72 24 54Q10 23 39 16Q61 6 80 24Q100 6 121 16Q150 23 136 54Q165 72 140 108L133 145H27Z',mint)+[ [22,69],[35,27],[80,16],[126,29],[141,70] ].map(([x,y],i)=>flower(x,y,.75,i%2?cream:pale)).join('');body=P('M43 112Q80 132 117 112L135 144Q80 161 25 144Z',c)+P('M53 123 44 143M80 128V151M107 123 116 143','none',1.4);front=G(130,123,.8,P('M-12 12-16-5H16L12 12Z',gold)+P('M0-5V-24M0-12l-9-5m9 2 9-8','none',2)+flower(0,-25,.65,cream));break;
 case 'sword':back=P('M42 96Q8 112 10 146L49 138 80 150 111 138 150 146Q152 112 118 96Z',dark)+P('M14 139 42 120M146 139 118 120','none',2);head=P('M22 38Q80-3 138 38L119 41Q80 21 41 41Z',gold);body=P('M45 112 80 128 115 112 128 145H32Z',c)+P('M49 115 95 143M109 115 65 143','none',4)+R(43,136,74,7,2,dark);front=P('M124 141 143 87 148 89 134 145Z',cream)+P('M124 138 139 143','none',4)+P('M130 143 125 154','none',5);break;
 case 'bamboo':back=[ [15,145],[28,137],[133,137],[146,145] ].map(([x,y],i)=>P('M'+x+' '+y+'q'+(i%2?10:-8)+' -65 0 -112','none',7)+leaf(x,42,.75,mint)+leaf(x,75,.65,c)).join('');head=P('M24 39Q80-2 136 39Z',pale)+P('M41 32 80 12 119 32M57 34 80 12 103 34','none',1.3);body=P('M41 113Q80 126 119 113L128 145H32Z',c)+P('M53 116 93 145','none',4);front=G(125,127,.75,R(-22,-15,44,32,3,gold)+P('M-14-14v31m8-31v31m8-31v31m8-31v31','none',1.5));break;
 case 'noodle':back=P('M20 106Q0 76 22 46L41 61V135H20Z',pale)+P('M140 106Q160 76 138 46L119 61V135H140Z',pale);head=P('M29 36Q16 12 46 12Q58-5 80 9Q102-5 114 12Q144 12 131 36Z',cream)+P('M33 36H127','none',5);body=P('M42 115Q80 124 118 115L135 145H25Z',c)+R(60,128,40,17,4,pale);front=G(127,130,.87,P('M-23-5H23Q19 21 0 21Q-19 21-23-5Z',cream)+E(0,-5,23,7,gold)+P('M-16-6q8-5 14 1t15-1M-6-10 17-34M1-9 24-31','none',2)+P('M-9-18q-7-8 0-15M2-19q-6-7 0-14','none',1.5));break;
 case 'aurora':back=P('M11 133 8 62 32 13 51 43 80 2 106 42 128 12 152 63 149 133Z',pale)+P('M11 110Q39 18 78 41Q112 61 149 24L144 56Q110 91 80 61Q39 40 11 141Z','#a5d6cf')+P('M11 126Q43 45 80 61Q113 80 149 48L147 75Q113 104 80 85Q44 68 11 153Z',c);head=G(80,18,.9,P('M0-15 8-2 0 15-8-2Z','#d8e9f0'));body=P('M42 112Q80 132 118 112L126 145H34Z',c)+P('M42 115Q80 139 118 115','none',5);front=star(134,128,.9,'#dceff1');fx=star(15,32,.55,'#e9f4e9');break;
 case 'pudding':back=P('M27 35Q80 1 133 35L145 128Q80 162 15 128Z',gold)+P('M27 35Q80 1 133 35Q139 60 112 46Q80 61 48 46Q21 60 27 35Z',c);head=E(80,12,9,9,'#d96658')+P('M80 4Q84-3 90 0','none',2);body=P('M36 114Q80 135 124 114L132 142Q80 159 28 142Z',cream)+P('M40 135Q80 146 120 135','none',1.5);front=G(127,130,.65,P('M-16-6H16L10 16H-10Z',gold)+E(0,-6,16,6,c));break;
 case 'lily':back=P('M44 105Q2 55 6 105Q8 144 52 143M116 105Q158 55 154 105Q152 144 108 143',pale)+P('M80 17Q25 2 20 61M80 17Q135 2 140 61','none',3)+leaf(34,28,.8,mint)+leaf(126,28,.8,mint);head=[ [20,57],[36,36],[124,36],[140,57] ].map(([x,y])=>G(x,y,.8,P('M-9-8Q0-17 9-8L14 9Q8 15 0 10Q-8 15-14 9Z',cream)+E(0,8,3,3,gold,1))).join('');body=P('M43 111Q80 129 117 111L135 145Q80 158 25 145Z',c)+P('M50 121Q43 140 29 142M80 125V151M110 121Q117 140 131 142','none',1.5);front=flower(130,124,.7,cream);break;
 case 'teapot':back=P('M23 75Q-2 52 9 94L33 112M128 69Q164 55 155 92Q149 118 127 109','none',9)+P('M25 37Q80 4 135 37L144 131Q80 157 16 131Z',pale)+P('M22 124Q80 143 138 124','none',2);head=P('M35 32Q80 11 125 32L120 39H40Z',c)+E(80,17,11,6,gold);body=P('M42 111Q80 132 118 111L127 144H33Z',c)+flower(80,134,1,cream);front=G(130,124,.8,P('M-12-8H12L9 11H-9Z',cream)+P('M12-6Q26-10 20 3L10 4','none',2)+P('M-6-14q-6-8 1-13M4-14q-6-8 1-13','none',1.5));break;
 }
 // Use the original face at 82% size, with accessories kept outside its central
 // facial area. No default recoloring of pig skin or cat/hamster fur.
 return {back:wrap(back),front:wrap(body+head+front),fx:wrap(fx)};
}
function signatureMotif(m,x,y,scale,c){
 if(m==='personality-prof')return G(x,y,scale*.75,R(-9,-8,18,16,2,'#e6eddf')+P('M-5 4V-4M-5 4H6M-2 1 3-3','none',1.4));
 if(m==='bigfive')return G(x,y,scale,P('M0-8 8-2 5 7-5 7-8-2Z','#d9e6c7',1.4)+P('M0-5 5-1 3 4-3 4-5-1Z',c,1));
 if(m==='personality-lab')return G(x,y,scale,P('M-8 7V-7M-8 7H8M-5 3 0-3 4 0 7-6','none',1.5));
 if(m==='gratitude')return G(x,y,scale*.8,R(-11,-7,22,14,2,'#fff4df')+P('M-10-6 0 2 10-6','none',1.4)+E(0,2,2,2,c,1));
 if(m==='matcha')return G(x,y,scale*.8,P('M-10-2Q-8 9 0 10Q8 9 10-2Z','#d4c3a0')+E(0,-2,10,3,'#7fa35a',1.2));
 if(m==='karate')return G(x,y,scale,P('M-8-5-2-1-7 5M0-7 6-2 1 6','none',2));
 if(m==='mischief')return G(x,y,scale,E(0,0,7,7,'#e6b5a2',1.3)+P('M-6-2Q0 5 6-2M-2-6Q3 0-1 6M2 6q7 4 10-2','none',1.2));
 if(m==='defiant')return G(x,y,scale,P('M-8 4-6-5 0-1 6-5 8 4Z',c,1.4)+P('M-8 4H8','none',1.5));
 if(m==='cuddle')return G(x,y,scale,P('M0 8Q-15-1-8-7Q-3-11 0-4Q3-11 8-7Q15-1 0 8Z',c,1.4));
 if(m==='qin')return G(x,y,scale,P('M0 6V-9L9-12V0Q4-4 0 2Q-6 8 0 6Z','#e8ca86',1.5));
 if(m==='science')return G(x,y,scale,E(-6,4,2.5,2.5,c,1)+E(0,-6,2.5,2.5,'#f3cf83',1)+E(6,4,2.5,2.5,c,1)+P('M-4 2-1-4M1-4 4 2M-3 4H3','none',1.2));
 if(m==='doctor')return G(x,y,scale,P('M-10-3 0-7 10-3 0 2Z',c,1.4)+P('M-5 0V5Q0 8 5 5V0','none',1.3)+P('M8-2V7','none',1.2));
 if(m==='student')return G(x,y,scale,R(-7,-9,14,18,2,'#fff4df')+P('M-3-4H4M-3 0H4M-3 4H2','none',1.2));
 if(m==='champion')return star(x,y,scale,'#f5d67e');
 if(m==='drool')return G(x,y,scale,P('M0-9Q-9 3-5 7Q0 13 5 7Q9 3 0-9Z','#a9dfeb',1.2));
 if(['diver','fish'].includes(m))return G(x,y,scale,E(0,0,6,6,'#cce8ec',1.4)+E(-2,-2,1.6,1.6,'#fffdf5',.6));
 if(['garden','lily','berry','parfait','teapot'].includes(m))return flower(x,y,scale*.68,lookMix(c,'#fff7e7',.6));
 if(['bamboo','mushroom','acorn'].includes(m))return leaf(x,y,scale*.6,c);
 if(m==='post')return G(x,y,scale*.6,R(-10,-7,20,14,2,'#fff4df')+P('M-9-6 0 2 9-6','none',1.2));
 if(['train','noodle','toast','pudding','balloon'].includes(m))return G(x,y,scale,E(0,0,6,4,'#fff8e8',1.2)+E(4,-5,3,2,'#fff8e8',1));
 return star(x,y,scale,lookMix(c,'#fff4b9',.75));
}
const prevMorph=morphAsset;
morphAsset=function(c,index=morphVisibleIndex(c),state=faceState(c)){
 let form=index&&morphOptions(c)[index-1],spec=form&&specs.get(form[2]);if(!spec)return prevMorph(c,index,state);
 let kind=lookKind(c);if(kind==='kayo-10'&&Math.floor(S.minute/60)%2===0)kind='kayo-10-glasses';
 let tint=c.appearance?.tint&&validLookColor(c.appearance?.bodyColor)?c.appearance.bodyColor:'',key=JSON.stringify(['490',kind,state,form[1],form[2],tint]);
 if(!morphAssets.has(key)){
  let displayState=state;if(['content','satisfied'].includes(state)){displayState=({mischief:'playful',defiant:'irritated',cuddle:'comfort',drool:'sleep'})[spec.motif]||state}else if(spec.motif==='drool'&&state==='tired')displayState='sleep';let svg=faceSVG(kind,displayState);if(tint)svg=lookTint(svg,tint);let contents=svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
  let d=design(spec.motif,form[1],kind);
  let floating=wrap(signatureMotif(spec.motif,12,84,.62,form[1])+signatureMotif(spec.motif,148,49,.68,form[1]));
  let out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><style>.costume-fx{animation:costume-float 3.4s ease-in-out infinite}@keyframes costume-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@media(prefers-reduced-motion:reduce){.costume-fx{animation:none}}</style>'+d.back+'<g transform="translate(15 9) scale(.82)">'+contents+'</g>'+d.front+'<g class="costume-fx">'+d.fx+floating+'</g></svg>';
  if(morphAssets.size>600)morphAssets.clear();morphAssets.set(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(out));
 }return morphAssets.get(key)
};
// Reset saved transformation costumes once per resident, leaving original form,
// custom body tint, personality and all progression alone. New edits persist.
function resetVariants(){for(const c of S.characters){const target=['salt','imaizumi'].includes(c.kind)?495:c.kind==='pig1'?493:['pig2','cat'].includes(c.kind)?492:490;if(c.kind==='pig1'&&c.morphArtVersion===492){const form=c.appearance?.forms?.[2];if(form?.name==='心理学科研大师')form.name='心理学家';c.morphArtVersion=493;continue;}if(c.morphArtVersion===target)continue;
 if(c.appearance?.forms){const original=c.appearance.forms[0];c.appearance.forms=original?[original]:[]}
 c.morphArtVersion=target;
}}
const oldRender=renderDynamic;renderDynamic=function(){resetVariants();return oldRender()};
const oldTick=tick;tick=function(){resetVariants();return oldTick()};
// A distinct color and orbit in the reveal. Reuse existing timing, fade and
// reduced-motion treatment. The effect is present only during transformation.
const originalAura=morphAura;morphAura=function(c){let f=morphFlash(c);if(!f)return '';let form=f.to?morphOptions(c)[f.to-1]:null;if(!form||!specs.has(form[2]))return originalAura(c);let col=form[1],pale=lookMix(col,'#fff5db',.72),phase=f.age<850?'cover':f.age<1450?'reveal':'fade',id='morph490-'+String(c.id).replace(/[^a-zA-Z0-9_-]/g,'');return '<i class="morph-aura" data-phase="'+phase+'" aria-hidden="true"><svg viewBox="0 0 120 140"><defs><radialGradient id="'+id+'"><stop stop-color="#fffef4" stop-opacity=".99"/><stop offset=".6" stop-color="'+pale+'" stop-opacity=".96"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="70" rx="60" ry="70" fill="url(#'+id+')"/><g fill="none" stroke="'+col+'" stroke-width="1.8" opacity=".83"><ellipse cx="60" cy="70" rx="55" ry="30" transform="rotate(-36 60 70)"/><ellipse cx="60" cy="70" rx="55" ry="30" transform="rotate(36 60 70)" stroke-dasharray="4 5"/></g>'+wrap([[15,38],[102,25],[17,105],[105,109],[62,9],[61,130]].map(([x,y],i)=>signatureMotif(specs.get(form[2]).motif,x,y,i%2?.7:1,col)).join(''))+'</svg></i>'};
const japanese=[["松月の古琴仙人","心理学者","香香博士"],["元気な口水ブタ","ぐっすり口水ブタ","第一勇士"],["いたずらっ子","反省しない猫","ちゅっ・ぴったり"],["宇宙どんぐりパイロット","いちご大福","黄金のひまわり車輪"],["空の旅のカメラマン","白桃パフェのお姫様","花畑列車の旅人"],["あずき色の剣士","竹林の書剣士","ほかほか麺屋の店主"],["雪国オーロラの守り手","プリン雲の猫","すずらんの妖精"],["ジャスミン茶の妖精","グルメ博物館の学芸員","森のお料理研究家"],["ジャスミン茶ポットの妖精","いちごのお菓子職人","花園の旅人"],["パーソナリティ心理学教授","ビッグファイブの守り手","パーソナリティ研究マスター"],["赤レンガ街の郵便屋さん","空の散歩人","ライム色の海洋探検家"],["感謝の使者","抹茶の茶人","空手の達人"],["精密蒸気の観察者","宇宙ノートの収集家","月の海の人格研究者"],["木いちごパフェ職人","お茶小屋の主人","黄金麦のパン職人"],["精密列車の整備士","月相の観察者","竹林の探偵"],["キャンディ宇宙少女","桃花大福の妖精","すずらんの蝶の妖精"],["風船の旅人","陽だまりプリンの妖精","森の花園の守り手"],["青い海の潜水騎士","宇宙バイク少年","あずき色の旅侍"],["きのこ書斎の学生","銀河のノート係","森の種の使者"],["サンゴの海の小さなエビ","オーロラ雪団子の妖精","春のすずらん妖精"],["月光図書館員","竹林の思索家","発明工房の車掌"],["パン屋さんの小さな店長","森のお手紙使者","青空の旅人"],["青い海のダイバー","花畑の観賞家","陽だまりプリンの旅人"],["森のどんぐり収集家","琥珀色の列車技師","オーロラの旅行者"],["桃花のお菓子少女","空の手帳の使者","紫月の魔法見習い"],["青竹の剣士","青い星の航海者","黄金麦畑のパン職人"],["紫のオーロラ旅人","晴れの日の車輪騎士","ミントの庭の探検家"],["緑松色の蒸気発明家","星図研究員","竹林の科学者"],["きのこの森の画家","花畑の水彩画家","オーロラ夜空の画家"],["月光の蔵書家","森の竹の小径の旅人","雲の郵便屋さん"],["森のきのこ旅人","月光の小さな守り手","陽だまりパンの旅人"]];
window.CastleLocale?.add?.(Object.values(atlas).flatMap((rows,i)=>rows.map((row,j)=>row[0]+'|'+japanese[i][j])).join('\n'));
resetVariants();save();renderDynamic();
})();