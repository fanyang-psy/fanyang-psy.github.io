(function(){
'use strict';
// New costume illustration atlas. Original portraits, expressions and the daily
// transition probabilities are deliberately left untouched.
const atlas={
pig1:[['月海观星者','#354e79','moon'],['蘑菇图书馆馆长','#a84e48','mushroom'],['灵感蒸汽列车长','#2c8584','train']],
pig2:[['奶油面包骑士','#cf8d43','toast'],['青柠潜水员','#438c79','diver'],['邮差小飞侠','#b66b4e','post']],
cat:[['月光黑猫魔法师','#45476b','witch'],['锦鲤大盗','#d96750','fish'],['星际纸箱舰长','#5386a6','rocket']],
hamster:[['宇宙橡果驾驶员','#b7844e','acorn'],['草莓大福团','#d66b87','berry'],['金轮小太阳','#d7a13f','wheel']],
whitepig:[['云端旅行摄影师','#538fa8','balloon'],['白桃甜品公主','#d68b9e','parfait'],['花海列车乘客','#749966','garden']],
zhaipig:[['红豆武侠','#a74f43','sword'],['竹林书侠','#52866c','bamboo'],['热气腾腾面馆老板','#bf7948','noodle']],
ragdoll:[['雪国极光守护者','#6286b0','aurora'],['布丁云朵猫','#dfaa53','pudding'],['铃兰精灵','#81a189','lily']],
moli:[['茉莉茶壶仙子','#90a56a','teapot'],['美食博物馆策展人','#b6805b','parfait'],['森林里的料理研究家','#7d9683','noodle']],
molipig:[['茉莉茶壶精灵','#b293c1','teapot'],['草莓点心师','#d97e9c','berry'],['花园小旅人','#86a170','garden']],
salt:[['月历天文教授','#526c97','moon'],['竹简藏书人','#64816e','bamboo'],['蒸汽灵感研究所','#9a8555','train']],
malai:[['红砖街区邮差','#c87555','post'],['云端漫游家','#648ba7','balloon'],['青柠海洋探险家','#76a583','diver']],
imaizumi:[['写给世界的信','#ae745e','post'],['铃兰感谢使者','#81a18b','lily'],['晴日花园管理员','#b7a24e','garden']],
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
  let svg=faceSVG(kind,state);if(tint)svg=lookTint(svg,tint);let contents=svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
  let d=design(spec.motif,form[1],kind);
  let floating=wrap(signatureMotif(spec.motif,12,84,.62,form[1])+signatureMotif(spec.motif,148,49,.68,form[1]));
  let out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><style>.costume-fx{animation:costume-float 3.4s ease-in-out infinite}@keyframes costume-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@media(prefers-reduced-motion:reduce){.costume-fx{animation:none}}</style>'+d.back+'<g transform="translate(15 9) scale(.82)">'+contents+'</g>'+d.front+'<g class="costume-fx">'+d.fx+floating+'</g></svg>';
  if(morphAssets.size>600)morphAssets.clear();morphAssets.set(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(out));
 }return morphAssets.get(key)
};
// Reset saved transformation costumes once per resident, leaving original form,
// custom body tint, personality and all progression alone. New edits persist.
function resetVariants(){for(const c of S.characters){if(c.morphArtVersion===490)continue;
 if(c.appearance?.forms){const original=c.appearance.forms[0];c.appearance.forms=original?[original]:[]}
 c.morphArtVersion=490;
}}
const oldRender=renderDynamic;renderDynamic=function(){resetVariants();return oldRender()};
const oldTick=tick;tick=function(){resetVariants();return oldTick()};
// A distinct color and orbit in the reveal. Reuse existing timing, fade and
// reduced-motion treatment. The effect is present only during transformation.
const originalAura=morphAura;morphAura=function(c){let f=morphFlash(c);if(!f)return '';let form=f.to?morphOptions(c)[f.to-1]:null;if(!form||!specs.has(form[2]))return originalAura(c);let col=form[1],pale=lookMix(col,'#fff5db',.72),phase=f.age<850?'cover':f.age<1450?'reveal':'fade',id='morph490-'+String(c.id).replace(/[^a-zA-Z0-9_-]/g,'');return '<i class="morph-aura" data-phase="'+phase+'" aria-hidden="true"><svg viewBox="0 0 120 140"><defs><radialGradient id="'+id+'"><stop stop-color="#fffef4" stop-opacity=".99"/><stop offset=".6" stop-color="'+pale+'" stop-opacity=".96"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="70" rx="60" ry="70" fill="url(#'+id+')"/><g fill="none" stroke="'+col+'" stroke-width="1.8" opacity=".83"><ellipse cx="60" cy="70" rx="55" ry="30" transform="rotate(-36 60 70)"/><ellipse cx="60" cy="70" rx="55" ry="30" transform="rotate(36 60 70)" stroke-dasharray="4 5"/></g>'+wrap([[15,38],[102,25],[17,105],[105,109],[62,9],[61,130]].map(([x,y],i)=>signatureMotif(specs.get(form[2]).motif,x,y,i%2?.7:1,col)).join(''))+'</svg></i>'};
const japanese=[["月の海の星読み","きのこ図書館の館長","ひらめき蒸気機関車の車掌"],["バタートーストの騎士","ライム色のダイバー","空飛ぶ郵便屋さん"],["月夜の黒猫魔法使い","錦鯉の怪盗","段ボール宇宙船の船長"],["宇宙どんぐりパイロット","いちご大福","黄金のひまわり車輪"],["空の旅のカメラマン","白桃パフェのお姫様","花畑列車の旅人"],["あずき色の剣士","竹林の書剣士","ほかほか麺屋の店主"],["雪国オーロラの守り手","プリン雲の猫","すずらんの妖精"],["ジャスミン茶の妖精","グルメ博物館の学芸員","森のお料理研究家"],["ジャスミン茶ポットの妖精","いちごのお菓子職人","花園の旅人"],["月暦を読む天文学教授","竹簡の蔵書家","蒸気ひらめき研究所"],["赤レンガ街の郵便屋さん","空の散歩人","ライム色の海洋探検家"],["世界へのお手紙","すずらんの感謝の使者","晴れの日の庭師"],["精密蒸気の観察者","宇宙ノートの収集家","月の海の人格研究者"],["木いちごパフェ職人","お茶小屋の主人","黄金麦のパン職人"],["精密列車の整備士","月相の観察者","竹林の探偵"],["キャンディ宇宙少女","桃花大福の妖精","すずらんの蝶の妖精"],["風船の旅人","陽だまりプリンの妖精","森の花園の守り手"],["青い海の潜水騎士","宇宙バイク少年","あずき色の旅侍"],["きのこ書斎の学生","銀河のノート係","森の種の使者"],["サンゴの海の小さなエビ","オーロラ雪団子の妖精","春のすずらん妖精"],["月光図書館員","竹林の思索家","発明工房の車掌"],["パン屋さんの小さな店長","森のお手紙使者","青空の旅人"],["青い海のダイバー","花畑の観賞家","陽だまりプリンの旅人"],["森のどんぐり収集家","琥珀色の列車技師","オーロラの旅行者"],["桃花のお菓子少女","空の手帳の使者","紫月の魔法見習い"],["青竹の剣士","青い星の航海者","黄金麦畑のパン職人"],["紫のオーロラ旅人","晴れの日の車輪騎士","ミントの庭の探検家"],["緑松色の蒸気発明家","星図研究員","竹林の科学者"],["きのこの森の画家","花畑の水彩画家","オーロラ夜空の画家"],["月光の蔵書家","森の竹の小径の旅人","雲の郵便屋さん"],["森のきのこ旅人","月光の小さな守り手","陽だまりパンの旅人"]];
window.CastleLocale?.add?.(Object.values(atlas).flatMap((rows,i)=>rows.map((row,j)=>row[0]+'|'+japanese[i][j])).join('\n'));
resetVariants();save();renderDynamic();
})();