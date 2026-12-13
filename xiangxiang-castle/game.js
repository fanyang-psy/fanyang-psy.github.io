'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), clamp=n=>Math.max(0,Math.min(100,n)), pick=a=>a[Math.floor(Math.random()*a.length)], uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const KEY='xiangxiang-castle-v1', types={pig1:'香香猪',pig2:'口水猪',cat:'西西',whitepig:'猪小白（女生）',zhaipig:'猪小翟',molipig:'猪茉莉（女生）',malai:'马来姐（女生）',hamster:'金丝熊仓鼠',salt:'小盐',ragdoll:'布偶白猫',other:'小熊'}, foods=['煮一碗热汤','吃了一块小蛋糕','做了自己的拿手菜','喝了杯热茶'];
const KAYO_ROSTER=[{name:'香香猪',kind:'pig1',role:'主要负责人'},{name:'口水猪',kind:'pig2'},{name:'猪小翟',kind:'zhaipig'},{name:'猪一文',personality:'温柔，擅长做菜',hair:'medium',color:'#d9a79b',pig:true},{name:'若寒',personality:'细心',hair:'short',glasses:true,color:'#91aebe'},{name:'丽娜',personality:'可爱',hair:'bun',glasses:true,color:'#d8b0ce'},{name:'双双',personality:'随和',hair:'long',color:'#91b6a2'},{name:'高志',hair:'short',color:'#c1aa88'},{name:'邱添',role:'学生',hair:'medium',color:'#aebbd5'},{name:'梦婷',hair:'long',color:'#bca5d1'},{name:'张泽',hair:'short',glasses:'variable',color:'#94a8c9'},{name:'心语',hair:'long',glasses:true,color:'#e1b39a'},{name:'猪小谢',hair:'long',glasses:true,slim:true,color:'#a5b5ce'}];
const KAYO_MAP=[['zoom','学术交流 Zoom',26,29,'office'],['lounge','大家庭休息楼',74,29,'house']];
KAYO_ROSTER.forEach((p,i)=>{if(!p.kind)types['kayo-'+i]=p.name});
const premium={"microwave":["蒸烤微波炉","hunger",138,"加热美味料理","奶油白 · 蒸烤一体","<rect x=\"8\" y=\"24\" width=\"84\" height=\"53\" rx=\"6\" fill=\"#f6f1e8\"/><rect x=\"15\" y=\"31\" width=\"54\" height=\"37\" rx=\"3\" fill=\"#565a5b\"/><rect x=\"19\" y=\"36\" width=\"46\" height=\"27\" rx=\"2\" fill=\"#87979a\"/><path d=\"M23 56h38\" stroke=\"#d5e2dc\"/><rect x=\"75\" y=\"32\" width=\"10\" height=\"13\" rx=\"2\" fill=\"#b1c7ba\"/><circle cx=\"80\" cy=\"57\" r=\"6\" fill=\"#d5d4cc\"/>"],"washer":["滚筒洗烘一体机","mood",180,"洗衣并烘干衣物","珍珠白 · 大容量滚筒","<rect x=\"18\" y=\"7\" width=\"64\" height=\"77\" rx=\"5\" fill=\"#f2f3ef\"/><path d=\"M18 25h64\"/><circle cx=\"50\" cy=\"54\" r=\"23\" fill=\"#b9bfc1\"/><circle cx=\"50\" cy=\"54\" r=\"17\" fill=\"#75939b\"/><path d=\"M35 58q13-19 30 0v6H35Z\" fill=\"#e7c0b7\"/><path d=\"M26 15h18\" stroke-width=\"5\"/><circle cx=\"67\" cy=\"16\" r=\"5\" fill=\"#d1d5ce\"/>"],"espresso":["全自动咖啡机","energy",165,"制作一杯香浓咖啡","银灰机身 · 一键现磨","<rect x=\"16\" y=\"17\" width=\"69\" height=\"60\" rx=\"7\" fill=\"#d4d4d0\"/><rect x=\"22\" y=\"22\" width=\"57\" height=\"18\" rx=\"4\" fill=\"#575956\"/><rect x=\"33\" y=\"25\" width=\"30\" height=\"10\" rx=\"2\" fill=\"#b5d4c6\"/><rect x=\"29\" y=\"42\" width=\"43\" height=\"31\" rx=\"3\" fill=\"#66605b\"/><path d=\"M45 40v12m10-12v12\"/><path d=\"M40 56h23v12q-11 9-23 0Z\" fill=\"#fff1d8\"/><path d=\"M63 58h6q7 5-6 10M10 78h80v5H10Z\" fill=\"#aaa9a1\"/><path d=\"M27 17V7h35v10\" fill=\"#8e8074\"/>"],"fridge":["双门冰箱","hunger",155,"从冰箱拿出新鲜食材","珍珠白 · 双门保鲜","<rect x=\"25\" y=\"7\" width=\"50\" height=\"76\" rx=\"7\" fill=\"#f1f1e8\"/><path d=\"M25 42h50M65 21v14m0 14v20\" stroke=\"#a0a6a2\" stroke-width=\"4\"/><path d=\"M31 13v23m0 12v29\" stroke=\"#fffaf0\" stroke-width=\"4\"/>"],"robot":["扫地机器人","mood",95,"让扫地机器人整理房间","圆润白色 · 自动清洁","<ellipse cx=\"50\" cy=\"55\" rx=\"35\" ry=\"24\" fill=\"#d4d9d5\"/><ellipse cx=\"50\" cy=\"49\" rx=\"35\" ry=\"23\" fill=\"#fbf7ee\"/><ellipse cx=\"50\" cy=\"42\" rx=\"12\" ry=\"7\" fill=\"#c2ccc7\"/><circle cx=\"50\" cy=\"62\" r=\"3\" fill=\"#83af92\"/>"],"purifier":["空气净化器","energy",110,"开启空气净化器","柔白圆柱 · 安静运转","<rect x=\"30\" y=\"11\" width=\"40\" height=\"70\" rx=\"12\" fill=\"#f5f4eb\"/><ellipse cx=\"50\" cy=\"16\" rx=\"17\" ry=\"5\" fill=\"#83948f\"/><rect x=\"40\" y=\"25\" width=\"20\" height=\"9\" rx=\"3\" fill=\"#b9d8bd\"/><path d=\"M37 48h26m-26 6h26m-26 6h26m-26 6h26m-26 6h26\" stroke=\"#b6c2ba\"/>"],"lamp":["复古阅读落地灯","skill",65,"在暖光下阅读","黄铜灯架 · 奶油灯罩","<ellipse cx=\"50\" cy=\"81\" rx=\"23\" ry=\"5\" fill=\"#bc9b6f\"/><path d=\"M50 80V19\" stroke=\"#b59968\" stroke-width=\"4\"/><path d=\"M33 11h34l13 32H20Z\" fill=\"#f8e5b5\"/><path d=\"M24 43h52\" stroke=\"#d5af75\" stroke-width=\"4\"/>"],"velvet":["绒布双人沙发","mood",125,"窝在柔软沙发上","奶茶色绒布 · 双人座","<rect x=\"15\" y=\"21\" width=\"70\" height=\"42\" rx=\"13\" fill=\"#d8b7a4\"/><rect x=\"9\" y=\"44\" width=\"82\" height=\"30\" rx=\"10\" fill=\"#eacdb8\"/><rect x=\"7\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><rect x=\"77\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><path d=\"M25 48h50m-25 0v20M18 75v7m64-7v7\"/><rect x=\"29\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#f7e9cb\"/><rect x=\"55\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#a4b9a4\"/>"],"projector":["家庭影院投影仪","mood",145,"在家看一场电影","迷你投影 · 暖白机身","<rect x=\"12\" y=\"34\" width=\"76\" height=\"39\" rx=\"8\" fill=\"#eee9dc\"/><circle cx=\"64\" cy=\"53\" r=\"15\" fill=\"#686e72\"/><circle cx=\"64\" cy=\"53\" r=\"9\" fill=\"#a6c5ca\"/><path d=\"M22 45h20m-20 7h20m-20 7h20\" stroke=\"#b1b2ad\"/><path d=\"M18 74v7m64-7v7\"/>"]};
Object.assign(premium,{"laptop":["轻薄笔记本电脑","skill",185,"用笔记本电脑学习和工作","雾银色 · 便携办公","<rect x=\"20\" y=\"12\" width=\"60\" height=\"46\" rx=\"4\" fill=\"#c8cdca\"/><rect x=\"25\" y=\"17\" width=\"50\" height=\"36\" rx=\"2\" fill=\"#647f8e\"/><path d=\"M28 47 44 32 53 40 69 25\" fill=\"none\" stroke=\"#c8e4d1\"/><path d=\"M20 58H80L94 75Q94 80 88 80H12Q6 80 6 75Z\" fill=\"#e3e2da\"/><path d=\"M25 63h50l5 8H20ZM43 73h14\" fill=\"#aeb5b4\"/>"],"desktop":["一体式台式电脑","skill",260,"在电脑上分析数据和撰写论文","珍珠银 · 高清大屏","<rect x=\"8\" y=\"9\" width=\"84\" height=\"53\" rx=\"5\" fill=\"#d1d5d2\"/><rect x=\"13\" y=\"14\" width=\"74\" height=\"40\" rx=\"2\" fill=\"#78999e\"/><rect x=\"21\" y=\"20\" width=\"33\" height=\"27\" rx=\"2\" fill=\"#e8eadc\"/><path d=\"M26 26h22m-22 6h18m-18 6h22\" stroke=\"#96b4a4\"/><path d=\"M60 45V28m7 17V35m7 10V23\" stroke=\"#e2d7b1\" stroke-width=\"4\"/><path d=\"M44 62h12v13H44Z\" fill=\"#b3b9b6\"/><path d=\"M33 76h34\" stroke-width=\"5\"/><rect x=\"17\" y=\"80\" width=\"49\" height=\"7\" rx=\"2\" fill=\"#e6e2d9\"/><ellipse cx=\"79\" cy=\"83\" rx=\"7\" ry=\"4\" fill=\"#d5d8d2\"/>"],"monitor":["高清显示器","skill",112,"用大屏幕阅读资料和处理文件","窄边框 · 雾黑支架","<rect x=\"9\" y=\"10\" width=\"82\" height=\"54\" rx=\"4\" fill=\"#656663\"/><rect x=\"14\" y=\"15\" width=\"72\" height=\"44\" rx=\"2\" fill=\"#b4cbd1\"/><rect x=\"21\" y=\"22\" width=\"24\" height=\"29\" rx=\"2\" fill=\"#eff0e4\"/><path d=\"M26 28h14m-14 7h12m-12 7h14\" stroke=\"#a4bcae\"/><path d=\"M52 49V29m10 20V37m10 12V23\" stroke=\"#e6c79c\" stroke-width=\"5\"/><path d=\"M45 64h10v14H45Z\" fill=\"#a2a49f\"/><path d=\"M31 80h38\" stroke-width=\"5\"/>"],"tablet":["手写平板电脑","skill",128,"在平板上阅读和记录灵感","浅金属色 · 手写笔","<rect x=\"19\" y=\"8\" width=\"58\" height=\"76\" rx=\"7\" fill=\"#c5c1ba\"/><rect x=\"24\" y=\"13\" width=\"48\" height=\"65\" rx=\"3\" fill=\"#f0eddf\"/><path d=\"M32 25h31m-31 9h26m-26 9h31m-31 9h21\" stroke=\"#9bb39f\"/><path d=\"M32 69q7-13 12-4t18-6\" stroke=\"#cd9a85\" fill=\"none\"/><path d=\"M86 18 81 68 77 76 75 67 80 17Z\" fill=\"#fbf5e7\"/>"],"keyboard":["复古机械键盘","skill",58,"敲击键盘记录想法","奶油键帽 · 温柔配色","<rect x=\"7\" y=\"25\" width=\"86\" height=\"49\" rx=\"8\" fill=\"#dfd2bd\"/><rect x=\"13\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"13\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"13\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"13\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"34\" y=\"63\" width=\"33\" height=\"6\" rx=\"2\" fill=\"#c5b5d0\" stroke-width=\"1\"/>"],"console":["家用游戏主机","mood",168,"在游戏主机上玩游戏","奶油白 · 双人手柄","<rect x=\"17\" y=\"8\" width=\"27\" height=\"66\" rx=\"7\" fill=\"#eeeae2\"/><rect x=\"22\" y=\"13\" width=\"17\" height=\"54\" rx=\"4\" fill=\"#686967\"/><path d=\"M26 20h9\" stroke=\"#a2d2c4\"/><path d=\"M48 49q9-9 18-4 9-5 17 4l9 19q3 10-5 12l-14-12H59L46 80q-9-1-5-12Z\" fill=\"#e8e3da\"/><path d=\"M54 52v12m-6-6h12\" stroke-width=\"3\"/><circle cx=\"77\" cy=\"55\" r=\"2.5\" fill=\"#a1b7a0\"/><circle cx=\"83\" cy=\"60\" r=\"2.5\" fill=\"#d29d97\"/>"],"speakers":["桌面蓝牙音响","mood",82,"听一段喜欢的音乐","原木与米白 · 立体声","<rect x=\"14\" y=\"17\" width=\"72\" height=\"63\" rx=\"9\" fill=\"#c59e77\"/><rect x=\"20\" y=\"23\" width=\"60\" height=\"49\" rx=\"6\" fill=\"#ded4c3\"/><circle cx=\"36\" cy=\"47\" r=\"13\" fill=\"#777f78\"/><circle cx=\"64\" cy=\"47\" r=\"13\" fill=\"#777f78\"/><circle cx=\"36\" cy=\"47\" r=\"5\" fill=\"#c7c5ae\"/><circle cx=\"64\" cy=\"47\" r=\"5\" fill=\"#c7c5ae\"/><path d=\"M38 17v-4m11 4v-4m11 4v-4\"/>"],"camera":["便携旅行相机","mood",150,"用相机拍摄生活里的小风景","复古银黑 · 日常记录","<rect x=\"10\" y=\"25\" width=\"80\" height=\"50\" rx=\"7\" fill=\"#c5c6bd\"/><path d=\"M10 36h80v29H10Z\" fill=\"#77766c\"/><path d=\"M29 25l5-12h26l6 12\" fill=\"#dddacf\"/><circle cx=\"54\" cy=\"50\" r=\"22\" fill=\"#e4ded0\"/><circle cx=\"54\" cy=\"50\" r=\"15\" fill=\"#647c86\"/><circle cx=\"54\" cy=\"50\" r=\"7\" fill=\"#354d59\"/><path d=\"M47 43l7-4\" stroke=\"#d6efea\" stroke-width=\"3\"/><rect x=\"17\" y=\"28\" width=\"12\" height=\"7\" rx=\"1\" fill=\"#f7e5b8\"/>"],"ricecooker":["智能电饭煲","hunger",88,"煮一锅热乎乎的米饭","奶油白 · 智能烹饪","<path d=\"M16 42Q16 25 50 25T84 42v24Q84 81 50 81T16 66Z\" fill=\"#f4ede0\"/><ellipse cx=\"50\" cy=\"32\" rx=\"34\" ry=\"13\" fill=\"#d4d6ca\"/><rect x=\"31\" y=\"45\" width=\"38\" height=\"20\" rx=\"4\" fill=\"#aebfaf\"/><path d=\"M40 51h20m-13 8h6\" stroke=\"#617f73\"/><path d=\"M43 20q7-4 14 0\" fill=\"none\"/>"],"kettle":["恒温电热水壶","hunger",45,"烧热水泡茶","淡奶绿色 · 温度显示","<path d=\"M32 20h36l9 49Q50 85 23 69Z\" fill=\"#c8d8c1\"/><path d=\"M31 28 12 22 25 46M71 27q26-1 20 22-3 15-16 14\" fill=\"none\" stroke-width=\"5\"/><path d=\"M29 20h42M42 14h16\" stroke-width=\"4\"/><rect x=\"40\" y=\"48\" width=\"20\" height=\"12\" rx=\"3\" fill=\"#e6e9d9\"/><path d=\"M24 76h52\" stroke-width=\"4\"/>"],"dishwasher":["嵌入式洗碗机","mood",148,"清洗聚餐后的碗碟","拉丝银色 · 自动清洁","<rect x=\"13\" y=\"10\" width=\"74\" height=\"72\" rx=\"4\" fill=\"#d5d9d5\"/><path d=\"M13 27h74M23 20h30\" stroke-width=\"3\"/><circle cx=\"74\" cy=\"19\" r=\"3\" fill=\"#a0ba9e\"/><rect x=\"21\" y=\"34\" width=\"58\" height=\"41\" rx=\"3\" fill=\"#eef0e4\"/><path d=\"M26 64h48M29 58q4-20 9 0m3 0q5-24 10 0m3 0q5-20 10 0\" stroke=\"#96ada8\" fill=\"none\"/>"],"armchair":["单人阅读椅","energy",99,"靠在阅读椅上休息","苔绿色 · 柔软靠垫","<rect x=\"27\" y=\"10\" width=\"46\" height=\"58\" rx=\"17\" fill=\"#a6bea0\"/><rect x=\"19\" y=\"48\" width=\"62\" height=\"27\" rx=\"9\" fill=\"#c7d3b5\"/><rect x=\"14\" y=\"39\" width=\"16\" height=\"31\" rx=\"8\" fill=\"#94ad8f\"/><rect x=\"70\" y=\"39\" width=\"16\" height=\"31\" rx=\"8\" fill=\"#94ad8f\"/><path d=\"M27 75l-3 8m49-8 3 8\" stroke-width=\"4\"/><rect x=\"37\" y=\"24\" width=\"26\" height=\"20\" rx=\"6\" fill=\"#f3e2b9\"/>"],"rug":["手织几何地毯","mood",42,"在柔软的地毯上放松","暖杏色 · 手织纹样","<path d=\"M18 25 82 25 94 72H6Z\" fill=\"#dfb99f\"/><path d=\"M23 32h54l8 32H15Z\" fill=\"#f2dfbe\"/><path d=\"M50 34 65 48 50 62 35 48ZM50 40l8 8-8 8-8-8Z\" fill=\"#b1bea7\"/><path d=\"M8 72v7m9-7v7m11-7v7m11-7v7m11-7v7m11-7v7m11-7v7m11-7v7m9-7v7\" stroke=\"#c99e85\"/>"],"cabinet":["原木收纳柜","mood",72,"整理家里的小物件","浅橡木 · 双层收纳","<rect x=\"16\" y=\"12\" width=\"68\" height=\"65\" rx=\"4\" fill=\"#d8b387\"/><path d=\"M16 39h68M50 39v38M25 24h50v8H25Z\" fill=\"#efce9e\"/><path d=\"M43 51v11m14-11v11\" stroke-width=\"3\"/><path d=\"M23 77v7m54-7v7\" stroke-width=\"4\"/>"],"catTower":["猫咪攀爬架","mood",68,"在猫咪攀爬架上玩耍","原木 · 柔软猫窝","<rect x=\"12\" y=\"75\" width=\"76\" height=\"8\" rx=\"3\" fill=\"#c4a17e\"/><path d=\"M29 75V33m42 42V14\" stroke=\"#c7ab84\" stroke-width=\"9\"/><path d=\"M25 39h9m-9 7h9m-9 7h9m33-27h9m-9 7h9m-9 7h9m-9 7h9\" stroke=\"#f2dec1\" stroke-width=\"2\"/><rect x=\"12\" y=\"29\" width=\"39\" height=\"8\" rx=\"4\" fill=\"#dfcfb5\"/><rect x=\"52\" y=\"10\" width=\"37\" height=\"9\" rx=\"4\" fill=\"#dfcfb5\"/><path d=\"M64 19v19\" stroke=\"#a8896e\"/><circle cx=\"64\" cy=\"41\" r=\"5\" fill=\"#d99c91\"/><rect x=\"43\" y=\"53\" width=\"37\" height=\"22\" rx=\"7\" fill=\"#e6c6a8\"/><path d=\"M55 75V65q7-9 14 0v10\" fill=\"#9f856d\"/>"],"hamsterWheel":["静音仓鼠跑轮","mood",36,"在静音跑轮上跑步","浅木色 · 安静滚轮","<circle cx=\"49\" cy=\"42\" r=\"32\" fill=\"#d1b68e\"/><circle cx=\"49\" cy=\"42\" r=\"25\" fill=\"#f9eed6\"/><circle cx=\"49\" cy=\"42\" r=\"5\" fill=\"#baa689\"/><path d=\"M49 17v20m25 5H54m-5 5v20M24 42h20\" stroke=\"#d3c3a2\"/><path d=\"M49 74v6M24 81h50\" stroke-width=\"5\"/><path d=\"M17 42q0-32 32-32\" stroke=\"#e7c8a0\" fill=\"none\" stroke-width=\"4\"/>"],"qinStand":["古琴与琴桌","mood",108,"在家弹一会儿古琴","深木色 · 七弦古琴","<path d=\"M9 55h82v10H9ZM17 65v18m66-18v18\" fill=\"#b89675\" stroke-width=\"3\"/><path d=\"M10 45Q25 35 41 40l43-3 8 8-5 10H42Q23 61 10 51Z\" fill=\"#8d6752\"/><path d=\"M18 45l65-3m-65 6 65-3m-65 6 65-3\" stroke=\"#efdbb7\" stroke-width=\"1.3\"/><path d=\"M49 11v15q-9-2-8 4 4 5 11 0V15l12-3v11q-9-3-8 4 4 5 11-1V6Z\" fill=\"#b6bca4\" stroke-width=\"1.5\"/>"]});
const furniture={bed:['床','🛏','energy'],sofa:['沙发','🛋','mood'],desk:['书桌','📚','skill'],kitchen:['厨房','🍳','hunger'],plant:['绿植','🪴','mood'],tv:['电视','📺','mood'],bath:['浴缸','🛁','energy'],toy:['玩具','🧸','mood'],table:['餐桌','🍽','hunger'],shelf:['书架','📖','skill'],catbed:['猫窝','🧺','energy'],coffee:['咖啡机','☕','energy']};
for(let [k,p] of Object.entries(premium))furniture[k]=[p[0],'✦',p[1]];
const places=[['castle','香香城堡',19,80,'house'],['park','善福寺公园',16,16,'park'],['cafe','街角咖啡馆',78,27,'shop'],['office','工作室',80,80,'office'],['market','社区商店',18,45,'shop'],['station','车站',51,49,'station'],['northstreet','西荻北口商店街',48,17,'shop'],['southstreet','西荻南口仲通街',49,83,'shop']];
const suzhou=[['garden','拙政园',20,25,'park'],['pingjiang','平江路',49,23,'shop'],['museum','苏州博物馆',79,23,'office'],['hills','虎丘',20,75,'park'],['shantang','山塘街',50,75,'shop'],['inn','旅馆',79,74,'house']];
const npcNames=['花店的兔兔','卖茶的阿狸','散步的白熊','热心的邮差','抱着画册的小鹿','书店老板'];
const defaults=(name,kind,job,commute,social,home)=>({id:uid(),name,kind,job,commute,social,curiosity:65,order:60,rest:60,preference:'散步、阅读、吃好吃的',personality:'温和',home,location:'castle',action:'在家休息',energy:85,hunger:80,mood:75,skill:10,coins:100,room:[{id:uid(),type:'bed',cell:0,freq:70,love:85,uses:0},{id:uid(),type:'desk',cell:4,freq:45,love:65,uses:0},{id:uid(),type:'sofa',cell:11,freq:60,love:80,uses:0},{id:uid(),type:'plant',cell:14,freq:30,love:85,uses:0},{id:uid(),type:'kitchen',cell:19,freq:70,love:70,uses:0}],event:null,relations:{}});
function fresh(){let a=defaults('香香猪','pig1','社会心理学家',30,72,'101'),b=defaults('口水猪','pig2','学生',45,45,'102'),c=defaults('西西','cat','自由职业',0,30,'103');a.personality='率真';b.personality='随和';c.personality='调皮';c.room[0].type='catbed';return {minute:8*60,characters:[a,b,c],logs:[{minute:480,text:'香香城堡迎来了崭新的一天。'}],awards:[],selected:a.id,speed:1,savedAt:Date.now(),events:[],endpoint:''}}
let S;try{S=JSON.parse(localStorage.getItem(KEY));if(!S||!S.characters?.length||!Array.isArray(S.events))S=fresh()}catch{S=fresh()}
let tab='life', view='follow', chosenCell=0, timer=0, toastTimer=0, roomMode='watch', moving=false;
const FAMILY='香香城堡';
function isFamily(c){return c.family===true}
function homeName(c){if(isKayoResident(c))return '大家庭休息楼';return isSalt(c)?'东京':isFriend(c)?'常住'+c.home:isFamily(c)?FAMILY:c.home+'室'}
function household(c){return isFamily(c)?S.characters.filter(isFamily):[c]}
function pref(c,f){c.furniturePrefs??={};return c.furniturePrefs[f.id]??=({freq:f.freq??50,love:f.love??50,uses:isFamily(c)?0:(f.uses??0)})}
function canUse(c,f){if(f.type==='catTower')return c.kind==='cat';if(f.type==='hamsterWheel')return c.kind==='hamster';if(premium[f.type]&&['cat','hamster'].includes(c.kind))return false;return !isFamily(c)||(c.familyRole==='cat'?f.type!=='bed':f.type!=='catbed')}
function sleepFurniture(c){return c.room.find(f=>f.type===(isFamily(c)&&c.familyRole==='cat'?'catbed':'bed'))||(!isFamily(c)?c.room.find(f=>f.type==='catbed'):null)}
function normalizeHome(){
 let members=S.characters.filter(isFamily);
 if(!members.length&&!S.sharedHome){members=S.characters.slice(0,3);members.forEach((c,i)=>{c.family=true;c.familyRole=i===2?'cat':'pig'})}
 if(!members.length)return;
 if(!Array.isArray(S.sharedHome)){
   const layout=[],byType=new Map();
   for(let c of members){for(let f of c.room||[]){if(!furniture[f.type])continue;let target=byType.get(f.type);if(!target){if(layout.length>=20)continue;let cell=f.cell;if(layout.some(x=>x.cell===cell))cell=Array.from({length:20},(_,i)=>i).find(i=>!layout.some(x=>x.cell===i));target={...f,cell,uses:0};layout.push(target);byType.set(f.type,target)}let p=pref(c,target);p.freq=f.freq??50;p.love=f.love??50;p.uses=f.uses??0;target.uses+=p.uses;if(c.lastFurniture===f.id)c.lastFurniture=target.id}}
   for(let [type,cell] of [['bed',0],['catbed',3],['table',12]])if(!byType.has(type)){let free=layout.some(f=>f.cell===cell)?Array.from({length:20},(_,i)=>i).find(i=>!layout.some(f=>f.cell===i)):cell;if(free===undefined){let idx=layout.findIndex(f=>!['bed','catbed'].includes(f.type));if(idx<0)continue;free=layout[idx].cell;layout.splice(idx,1)}layout.push({id:uid(),type,cell:free,freq:60,love:75,uses:0})}
   S.sharedHome=layout;
 }
 for(let c of members){c.home=FAMILY;c.room=S.sharedHome;c.furniturePrefs??={};for(let f of c.room)pref(c,f)}
}
normalizeHome();
function isXiaobai(c){return c?.specialRole==='xiaobai'}
function isXiaozhai(c){return c?.specialRole==='xiaozhai'}
function isMoli(c){return c?.specialRole==='moli'}
function isMalai(c){return c?.specialRole==='malai'}
function isYiw(c){return c?.specialRole==='yiwan'}
function isKayoResident(c){return c?.specialRole==='kayo-resident'}
function isFriend(c){return isKayoResident(c)|| isYiw(c)|| isXiaobai(c)||isXiaozhai(c)||isMoli(c)||isSalt(c)||isMalai(c)}
function whiteTripAllowed(e){return e?.preset==='shanghai'||e?.preset==='nanxun'}
function whiteAway(c){return (isYiw(c)&&c.location==='shanghai')|| (isXiaobai(c)&&c.location==='shanghai')||(isXiaozhai(c)&&['nagoya','nagoyaCampus'].includes(c.location))||(isMoli(c)&&['moli-away','waseda'].includes(c.location))||(isSalt(c)&&['salt-tokyo','waseda'].includes(c.location))||(isMalai(c)&&['malai-tokyo','toyo'].includes(c.location))}
function returnWhite(p){p.location='shanghai';p.citySpot='home';p.action='在上海生活';p.visitUntil=0;}
function ensureXiaobai(){let p=S.characters.find(c=>c.specialRole==='xiaobai');if(!p){p=S.characters.find(c=>!isFamily(c)&&c.name==='猪小白');if(!p){let n=104;while(S.characters.some(c=>c.home===String(n)))n++;p=defaults('猪小白','whitepig','白领',60,85,String(n));p.personality='开朗、热情、细心';p.preference='旅行、美食、拍照、聊天';p.curiosity=85;p.order=58;S.characters.push(p)}p.specialRole='xiaobai';p.kind='whitepig';p.gender='女';p.family=false;p.home='上海';if(!p.remoteResident){p.remoteResident=true;let e=S.events.find(e=>e.id===p.event&&e.status==='active');if(e&&!whiteTripAllowed(e)){e.participants=(e.participants||[e.person]).filter(id=>id!==p.id);if(e.person===p.id)e.person=e.participants[0];if(!e.participants.length)e.status='cancelled';p.event=null}if(!p.event)returnWhite(p)}for(let q of S.characters.filter(isFamily)){p.relations[q.id]??=70;q.relations[p.id]??=70}}return p}
ensureXiaobai();
const ZHAI_INTERVAL=45*1440,ZHAI_VISIT=7*1440;
function ensureXiaozhai(){
 let p=S.characters.find(isXiaozhai);
 if(!p){p=S.characters.find(c=>!isFamily(c)&&c.name==='猪小翟');if(!p){p=defaults('猪小翟','zhaipig','学生',30,82,'名古屋');p.personality='热情';p.preference='聊天、散步、学习、美食';p.curiosity=74;p.order=60;S.characters.push(p)}p.specialRole='xiaozhai';p.kind='zhaipig';p.family=false;p.home='名古屋';p.location='nagoya';p.action='在名古屋生活';p.event=null;p.visitUntil=0;p.nextVisit=Math.floor(S.minute/1440)*1440+ZHAI_INTERVAL+10*60;for(let q of S.characters.filter(isFamily)){p.relations[q.id]??=70;q.relations[p.id]??=70}}
 p.home='名古屋';p.institution='名古屋大学';p.family=false;if(!Number.isFinite(p.nextVisit))p.nextVisit=S.minute+ZHAI_INTERVAL;return p
}
ensureXiaozhai();
const MOLI_INTERVAL=7*1440,MOLI_VISIT=6*60;
function ensureMoli(){
 let p=S.characters.find(isMoli);
 if(!p){
 p=S.characters.find(c=>!isFamily(c)&&c.name==='猪茉莉');
 if(!p){p=defaults('猪茉莉','molipig','学生',0,65,'东京');p.personality='体贴';p.preference='聊天、散步、喝茶';S.characters.push(p)}
 p.specialRole='moli';p.kind='molipig';p.family=false;p.location='moli-away';p.action='在自己的家中生活';p.event=null;p.visitUntil=0;p.nextVisit=Math.floor(S.minute/1440)*1440+MOLI_INTERVAL+10*60;
 for(let q of S.characters.filter(isFamily)){p.relations[q.id]??=70;q.relations[p.id]??=70}
 }
 p.home='东京';p.gender='女';p.family=false;if(!Number.isFinite(p.nextVisit))p.nextVisit=S.minute+MOLI_INTERVAL;return p
}
ensureMoli();

// Home-city simulation is separate from the travel event map. location remains
// the legacy city marker for compatibility; citySpot describes the actual place.
const HOME_CITIES={
 '东京':{marker:'moli-away',spots:[['home','猪茉莉的家',16,22,'house'],['salt-home','小盐的家',39,21,'house'],['malai-home','马来姐的家',63,17,'house'],['school','校园',87,16,'office'],['park','井之头公园',77,28,'park'],['station','车站',19,70,'station'],['cafe','街角咖啡馆',48,60,'shop'],['market','商店街',80,78,'shop']]},
 '名古屋':{marker:'nagoya',spots:[['home','名古屋的家',23,20,'house'],['school','名古屋大学',47,35,'office'],['park','名城公园',77,21,'park'],['station','车站',19,72,'station'],['cafe','喫茶店',50,78,'shop'],['market','大须商店街',78,64,'shop']]},
 '上海':{marker:'shanghai',spots:[['home','猪小白与一万的家',22,20,'house'],['office','共和新路办公区',78,20,'office'],['park','场中路社区绿地',24,80,'park'],['station','车站',59,58,'station'],['cafe','闻喜路街角咖啡馆',25,57,'shop'],['market','临汾路生活街',24,38,'shop'],['north','共康路方向',78,7,'station'],['south','汶水路方向',78,91,'station']]}
};
function currentCity(c){return isKayoResident(c)&&c.location==='kayo-city'?c.kayoOuting?.city:c.home}
function cityResident(c){return ((isKayoResident(c)&&c.location==='kayo-city'&&!!HOME_CITIES[currentCity(c)])||(isFriend(c)&&whiteAway(c))||(isSalt(c)&&c.location==='salt-tokyo'))&&!eventOf(c)&&!campusResident(c)}

function remoteEconomy(p,h){
 let day=Math.floor(S.minute/1440),weekday=day%7<5;
 // Student living allowance and white-collar wages are separate from the castle.
 if(weekday&&h>=17&&p.lastIncomeDay!==day){p.lastIncomeDay=day;p.coins=(p.coins||0)+(p.job==='学生'?12:8)}
 if(p.citySpot==='home'&&h>=19&&h<22&&S.minute%60===0&&p.hunger>30&&p.energy>20){
 let items=p.room.filter(f=>premium[f.type]&&canUse(p,f));if(items.length){use(p,pick(items));return}
 }
 if(p.citySpot!=='market'||S.minute%60!==0||p.lastShopDay===day)return;
 p.lastShopDay=day;
 let owned=new Set(p.room.map(f=>f.type)),stock=rotatingStock().filter(k=>!owned.has(k)),cell=Array.from({length:20},(_,i)=>i).find(i=>!p.room.some(f=>f.cell===i));
 if(cell===undefined||!stock.length)return;
 let rank=isMalai(p)?['ricecooker','fridge','microwave','velvet','rug','washer']:isSalt(p)?['laptop','desktop','lamp','monitor','espresso','shelf']:isMoli(p)?['microwave','fridge','ricecooker','espresso','washer','lamp','tablet']:isXiaozhai(p)?['laptop','lamp','monitor','espresso','microwave','washer']:['washer','robot','desktop','espresso','fridge','velvet'];
 let target=p.savingFor;if(!target||!furniture[target]||owned.has(target)||!canUse(p,{type:target})){target=rank.find(k=>!owned.has(k)&&canUse(p,{type:k}))||stock.find(k=>canUse(p,{type:k}));p.savingFor=target}
 if(!target||!stock.includes(target)||p.coins<furniturePrices[target]+25||!canUse(p,{type:target}))return;
 let item=ownedFurniture(target,p,{cell});p.coins-=furniturePrices[target];p.room.push(item);pref(p,item);p.savingFor=null;p.mood=clamp(p.mood+10);p.action='买了新的'+furniture[target][0];
 log(p.name+'用自己的积蓄购买了'+furniture[target][0]+'，装饰了在'+p.home+'的家。','purchase')
}
function residentAtHome(c){return isSalt(c)?c.location==='salt-tokyo'&&c.citySpot==='home'&&!eventOf(c):isFriend(c)?whiteAway(c)&&c.citySpot==='home'&&!eventOf(c):c.location==='castle'&&(!eventOf(c)||eventOf(c).kind==='local')}
function openFriendHome(id){placeView=null;roomReturn=null;let p=shopPerson(id);if(isKayoResident(p)){S.selected=p.id;view='kayo';openPlaceScene(scene(),KAYO_MAP[1]);return}if(!isFriend(p)&&!isSalt(p))return;S.selected=p.id;tab='room';view='follow';roomMode='watch';moving=false;arrangingOwned=null;chosenCell=p.room[0]?.cell??0;save();render()}

function remoteRoutine(p,h){
 const city=p.home,w=HOME_CITIES[city];if(!w)return;
 const weekday=Math.floor(S.minute/1440)%7<5,student=p.job==='学生',working=!student&&p.job!=='无业'&&p.job!=='自由职业',end=student?15:18,commute=Math.max(.33,(p.commute||0)/60),before=p.citySpot;
 let spot='home',action='在家休息';
 if(h>=23||h<7){p.energy=clamp(p.energy+7);action='在家睡觉'}
 else if(h<8){p.hunger=clamp(p.hunger+5);action='在家吃早餐'}
 else if(weekday&&(student||working)&&h>=9-commute&&h<9){spot='station';action=isXiaobai(p)?'坐车去上班':'出门通勤'}
 else if(weekday&&(student||working)&&h>=9&&h<end){
  if(h>=12&&h<13){spot='cafe';action='午休、吃午饭';p.hunger=clamp(p.hunger+6);p.energy=clamp(p.energy+1)}
  else{spot=city==='上海'?'office':'school';action=student?'上课学习':'认真工作';p.skill=clamp(p.skill+.15);if(working&&S.minute%60===0)p.coins+=2}
 }else if(weekday&&(student||working)&&h>=end&&h<end+commute){spot='station';action=isXiaobai(p)?'下班坐车回家':'搭车回家'}
 else if(p.hunger<45||h>=18&&h<19){spot='cafe';action='吃一顿好吃的';p.hunger=clamp(p.hunger+8)}
 else if(p.energy<35||h>=21){action=student?'在家复习、休息':'在家放松';p.energy=clamp(p.energy+4)}
 else{
  // Change leisure destination only every two simulated hours.
  if(!['park','cafe','market','home'].includes(p.citySpot)||S.minute%120===0||!p.citySpot)p.citySpot=pick(weatherChoices(['park','cafe','market','home'],city));
  spot=p.citySpot;if(spot==='park'&&severeWeather(environment(S.minute,city)))spot=pick(['cafe','home','market']);action={park:'在公园散步',cafe:'喝茶、看书',market:'逛街买东西',home:'在家做自己喜欢的事'}[spot];p.mood=clamp(p.mood+.25);if(spot==='home')p.energy=clamp(p.energy+2);if(spot==='cafe')p.hunger=clamp(p.hunger+2);
 }
 if(isMoli(p)&&/吃早餐|吃午饭|吃一顿/.test(action))action=moliMeal(p,h<8?'breakfast':h<15?'lunch':'dinner',action);
 p.citySpot=spot;p.action=action;remoteEconomy(p,h);
 if(before!==spot&&S.minute%60===0)log(p.name+'在'+city+' · '+action+'。');
}

function moliMeal(p,period,fallback){let key=Math.floor(S.minute/1440)+':'+period;if(p.mealKey!==key){p.mealKey=key;p.mealDish=Math.random()<.8?pick(['烤鱼定食','鲑鱼饭团','清蒸鱼','鲭鱼定食','鱼肉寿司']):'';if(p.mealDish){p.mood=clamp(p.mood+7);log(p.name+'吃到了喜欢的'+p.mealDish+'。')}}return p.mealDish?'吃'+p.mealDish:fallback}
function moliTick(p,h){
 if(['moli-away','waseda'].includes(p.location)){
 p.location='moli-away';let weekday=Math.floor(S.minute/1440)%7<5;
 if(weekday&&h>=9&&h<15){p.location='waseda';if(p.hunger<35||h>=12&&h<13){p.campusSpot='cafeteria';p.action=moliMeal(p,'lunch','在食堂吃午饭');p.hunger=clamp(p.hunger+8)}else{p.campusSpot=h<10.5?'library':h<12?'hall':'lab';p.action=h<10.5?'阅读课程文献':h<12?'听人格心理学课程':'完成研究作业';p.skill=clamp(p.skill+.35)}return}
 if(weekday&&h>=15&&h<16){p.citySpot='station';p.action='放学，回自己的家';return}
 if(p.energy<40||h>=20||weekday&&h>=16&&h<18){p.citySpot='home';p.action=h>=23||h<7?'在家睡觉':'回自己的家休息';p.energy=clamp(p.energy+7);if(p.hunger<45){p.action=moliMeal(p,'home','在家吃饭');p.hunger=clamp(p.hunger+8)}remoteEconomy(p,h)}else remoteRoutine(p,h);
 if(S.minute>=p.nextVisit&&h>=9&&h<17&&S.characters.some(c=>isFamily(c)&&c.familyRole==='pig'&&!c.event)){
 p.location='cafe';p.action='来社区和朋友见面';p.lastVisit=S.minute;p.visitUntil=S.minute+MOLI_VISIT;p.nextVisit=S.minute+MOLI_INTERVAL;log(p.name+'来社区和朋友们相聚啦。')
 }return
 }
 if(S.minute>=p.visitUntil){p.location='moli-away';p.citySpot='home';p.action='结束拜访，返回东京';p.visitUntil=0;;log(p.name+'和朋友们道别，期待下周再见。');return}
 if(p.hunger<45){p.location='cafe';p.hunger=clamp(p.hunger+40);p.action=moliMeal(p,'visit','和朋友吃点心');return}
 if(p.energy<35){p.location='cafe';p.energy=clamp(p.energy+8);p.action='在咖啡馆休息';return}
 if(S.minute%60===0){p.location=pick(['park','market','cafe','castle']);p.action=({park:'和朋友在花园散步',market:'一起逛社区商店',cafe:'和朋友喝茶聊天',castle:'到香香城堡拜访朋友'})[p.location]}
}
function returnZhai(p){p.location='nagoya';p.citySpot='home';p.action='返回名古屋';p.visitUntil=0;}
function xiaozhaiTick(p,h){
 if(['nagoya','nagoyaCampus'].includes(p.location)){
 p.location='nagoya';remoteRoutine(p,h);
 let weekday=Math.floor(S.minute/1440)%7<5;if(weekday&&h>=9&&h<15){p.location='nagoyaCampus';p.campusSpot=h>=12&&h<13?'cafeteria':h<10.5?'class':h<12?'library':h<14?'class':'library';p.citySpot='school';p.action=h>=12&&h<13?'在大学食堂吃饭':p.campusSpot==='library'?'在中央图书馆学习':'在名古屋大学上课';}
 if(S.minute>=p.nextVisit&&h>=9&&h<18&&S.characters.some(c=>isFamily(c)&&c.familyRole==='pig'&&!c.event)){p.location='cafe';p.action='从名古屋来社区做客';p.lastVisit=S.minute;p.visitUntil=S.minute+ZHAI_VISIT;p.nextVisit=S.minute+ZHAI_INTERVAL;log(p.name+'从名古屋来社区拜访朋友，预计停留7天。')}
 return
 }
 if(S.minute>=p.visitUntil){returnZhai(p);log(p.name+'结束7天的拜访，返回名古屋。');return}
 if(h>=23||h<7){p.location='castle';p.action='在社区临时客房睡觉';p.energy=clamp(p.energy+8);return}
 if(p.hunger<45){p.location='cafe';p.action='在社区吃点心';p.hunger=clamp(p.hunger+40);return}
 if(p.energy<35){p.location='castle';p.action='在社区临时客房休息';p.energy=clamp(p.energy+8);return}
 if(S.minute%60===0){p.location=pick(['park','market','cafe','castle']);p.action=({park:'在花园散步',market:'逛社区商店',cafe:'和朋友喝咖啡',castle:'来香香城堡拜访朋友'})[p.location]}
}
function isPengpeng(c){return c?.specialRole==='pengpeng'}
function ensurePengpeng(){
 let p=S.characters.find(isPengpeng);if(p)return p;
 let home=String(104);while(S.characters.some(c=>c.home===home))home=String(Number(home)+1);
 p=defaults('彭彭','hamster','无业',0,20,home);p.specialRole='pengpeng';p.family=false;p.personality='胆小';p.curiosity=30;p.order=80;p.rest=85;p.preference='安静、独处、藏食、跑轮';p.room=[{id:uid(),type:'catbed',cell:3,freq:90,love:95,uses:0},{id:uid(),type:'toy',cell:11,freq:85,love:90,uses:0},{id:uid(),type:'table',cell:12,freq:50,love:65,uses:0}];p.location='castle';p.action='在小窝里休息';S.characters.push(p);
 for(let c of S.characters.filter(c=>c!==p)){p.relations[c.id]??=40;c.relations[p.id]??=40}return p
}
function hamsterTick(p,h){
 let before=p.action,awake=h>=18||h<6;
 if(p.hunger<38){p.location='castle';p.action='啃小颗粒粮，藏一点食物';p.hunger=clamp(p.hunger+35)}
 else if(!awake||p.energy<20){p.location='castle';p.action='睡觉';p.lastFurniture=p.room.find(f=>f.type==='catbed')?.id;p.energy=clamp(p.energy+8)}
 else if(p.location==='park'&&S.characters.some(c=>c.id!==p.id&&c.location==='park'&&(p.relations[c.id]??40)<65)){p.location='castle';p.action='害羞地躲回小窝';p.mood=clamp(p.mood-2)}
 else if(S.minute%60===0||p.action==='睡觉'){
  if(h>=18&&h<22&&Math.random()<.16&&!S.characters.some(c=>c.id!==p.id&&c.location==='park'&&(p.relations[c.id]??40)<65)){p.location='park';p.action='小心翼翼地探索花园'}
  else{p.location='castle';p.action=pick(['在小窝里探出脑袋','在跑轮上跑步','整理藏起来的食物','安静地梳理毛毛']);p.mood=clamp(p.mood+2);p.energy=clamp(p.energy+2)}
 }
 if(before!==p.action&&S.minute%60===0)log(p.name+'：'+p.action+'。')
}
function isSalt(c){return c?.specialRole==='salt'}
function ensureSalt(){
 let p=S.characters.find(isSalt);if(p)return p;
 p=defaults('小盐','salt','人格心理学教授',30,64,'东京');Object.assign(p,{specialRole:'salt',family:false,institution:'早稻田大学',personality:'睿智',preference:'阅读、学术交流、东京散步',curiosity:76,order:83,rest:65,skill:80,coins:160,location:'salt-tokyo',campusSpot:'lab',citySpot:'home',action:'在东京的家休息'});
 S.characters.push(p);for(let c of S.characters.filter(c=>c!==p)){let n=c.kind==='pig1'&&isFamily(c)?72:48;p.relations[c.id]=n;c.relations[p.id]??=n}return p
}
function saltRoutine(p,h,weekday){
 let old=p.location+':'+(p.location==='waseda'?p.campusSpot:p.citySpot),day=Math.floor(S.minute/1440);
 p.location='salt-tokyo';p.citySpot='home';
 if(h>=23||h<7){p.action='睡觉';p.energy=clamp(p.energy+7)}
 else if(h<8){p.action='吃早餐，阅读新闻';p.hunger=clamp(p.hunger+5)}
 else if(weekday&&h>=8.5&&h<9){p.citySpot='station';p.action='前往早稻田大学'}
 else if(weekday&&h>=9&&h<17.5){
 p.location='waseda';if(h>=12&&h<13||p.hunger<28){p.campusSpot='cafeteria';p.action='在大学食堂吃饭';p.hunger=clamp(p.hunger+8);p.energy=clamp(p.energy+2)}
 else if(p.energy<25){p.campusSpot='hall';p.action='在33号馆静静休息';p.energy=clamp(p.energy+5)}
 else{[p.campusSpot,p.action]=wasedaWorkSlot(h,day,true);p.skill=clamp(p.skill+.25)}
 if(h>=17&&p.lastIncomeDay!==day){p.coins+=30;p.lastIncomeDay=day}
 }else if(weekday&&h>=17.5&&h<18){p.citySpot='station';p.action='离开校园，搭车去东京街区'}
 else if(h>=21||p.energy<30){p.action='在家读书、休息';p.energy=clamp(p.energy+4)}
 else if(p.hunger<40||h>=18&&h<19){p.citySpot='cafe';p.action='吃饭，享受休息时光';p.hunger=clamp(p.hunger+8)}
 else{let leisure=weatherChoices(['park','market','cafe','home'],'东京');p.citySpot=leisure[(Math.floor(h/2)+day)%leisure.length];p.action={park:'在东京公园悠闲散步',market:'逛商店街，寻找生活小物',cafe:'在咖啡馆阅读',home:'在家阅读喜欢的书'}[p.citySpot];p.mood=clamp(p.mood+.35);if(p.citySpot==='home')p.energy=clamp(p.energy+3)}
 if(p.location==='salt-tokyo'&&h>=8&&h<23)remoteEconomy(p,h);
 let now=p.location+':'+(p.location==='waseda'?p.campusSpot:p.citySpot);if(old!==now&&S.minute%30===0)log(p.name+'：'+p.action+'。')
}
function zhaiCatPair(){return [S.characters.find(isXiaozhai),S.characters.find(p=>isFamily(p)&&p.familyRole==='cat')]}
function zhaiCatState(){return S.zhaiCatLife??={active:null,last:null,cooldownUntil:0}}
function setupZhaiCat(){let [p,c]=zhaiCatPair();if(!p||!c||S.zhaiCatVersion===1)return;p.relations[c.id]=Math.min(p.relations[c.id]??50,44);c.relations[p.id]=Math.min(c.relations[p.id]??50,44);if(p.location==='nagoya')p.nextVisit=Math.min(p.nextVisit,S.minute+ZHAI_INTERVAL);S.zhaiCatVersion=1}
function zhaiCatScenes(){return [
 ['西西抢走了猪小翟刚坐下的沙发位置，猪小翟无奈地看着它。','猪小翟挪出一小块位置，西西也终于安静地趴在旁边。'],
 ['西西把猪小翟正在看的书压在身下，猪小翟有点不高兴。','猪小翟拿来玩具，西西放开了书，又凑过来蹭了蹭。'],
 ['猪小翟刚整理好的东西被西西拨乱了，两位欢喜冤家闹起别扭。','猪小翟把东西收好，西西好奇地探出脑袋，两位又恢复平常。'],
 ['西西不肯让猪小翟摸自己，还傲娇地转过身。','猪小翟给西西留出空间，过了一会儿西西主动靠近。'],
 ['西西突然从旁边蹦出来，吓了猪小翟一跳。','猪小翟忍不住笑了，拿起小玩具和西西玩了一会儿。']
]}
function zhaiCatReady(p,c){return p&&c&&!whiteAway(p)&&!eventOf(p)&&!eventOf(c)&&p.location==='castle'&&c.location==='castle'&&!/睡觉/.test(p.action)&&!/睡觉/.test(c.action)}
function zhaiCatTick(){
 let [p,c]=zhaiCatPair(),s=zhaiCatState();if(!p||!c)return;
 if(s.active){if(whiteAway(p)){s.active=null;s.cooldownUntil=S.minute+720;return}if(S.minute<s.active.until||!zhaiCatReady(p,c)||catLife().active)return;
 let q=zhaiCatScenes()[s.active.index];relation(p,c,2);p.mood=clamp(p.mood+6);c.mood=clamp(c.mood+3);s.last={minute:S.minute,pig:p.id,cat:c.id};s.active=null;s.cooldownUntil=S.minute+720+Math.floor(Math.random()*720);log(q[1],'repair');return}
 if(!zhaiCatReady(p,c)||catLife().active||S.minute<s.cooldownUntil||Math.random()>=.035)return;
 let index=Math.floor(Math.random()*zhaiCatScenes().length);s.active={index,pig:p.id,cat:c.id,until:S.minute+40};relation(p,c,-3);p.mood=clamp(p.mood-6);c.mood=clamp(c.mood-2);log(zhaiCatScenes()[index][0],'conflict')
}
function ensureMalai(){
 let p=S.characters.find(isMalai)||S.characters.find(c=>c.kind==='malai'&&!isFamily(c));if(p){p.name='马来姐';p.specialRole='malai';p.institution='东洋大学'}
 if(!p){p=defaults('马来姐','malai','学生',30,90,'东京');Object.assign(p,{specialRole:'malai',family:false,gender:'女',institution:'东洋大学',personality:'外向',preference:'聊天、散步',location:'malai-tokyo',citySpot:'home',action:'在家休息',order:48,coins:120});S.characters.push(p);
 for(let q of S.characters.filter(q=>q!==p)){let n=isFamily(q)&&q.kind==='pig2'?85:55;p.relations[q.id]=n;q.relations[p.id]??=n}}
 return p
}
function malaiRoutine(p,h,weekday){
 let day=Math.floor(S.minute/1440),old=p.action,late=weekday&&day%3===1;
 p.location='malai-tokyo';p.citySpot='home';
 if(h>=23.5||h<7.5){p.action='睡觉';p.energy=clamp(p.energy+7)}
 else if(h<8.3){p.action='在家吃早餐';p.hunger=clamp(p.hunger+6)}
 else if(weekday&&h<8.5+(late?0.17:0)){p.action=late?'出门前还在收拾东西':'准备出门'}
 else if(weekday&&h<9){p.citySpot='station';p.action='前往东洋大学'}
 else if(weekday&&h<15){p.location='toyo';p.campusSpot=h>=12&&h<13?'cafeteria':'east';p.action=h<11?'在东洋大学上课':h<12?'复习课堂笔记':h<13?'在大学食堂吃饭':h<14?'自习与完成作业':'参加课堂讨论';if(p.campusSpot==='cafeteria')p.hunger=clamp(p.hunger+8);else p.skill=clamp(p.skill+.35)}
 else if(weekday&&h<15.5){p.citySpot='station';p.action='放学回家'}
 else if(h>=17&&h<19){let dish=['肉骨茶','家常菜','热汤'][day%3];p.action=h<18.2?'在家做'+dish:'享用自己做的'+dish;p.hunger=clamp(p.hunger+6);p.mood=clamp(p.mood+.7);p.lastFurniture=p.room.find(f=>f.type==='kitchen')?.id??null}
 else if(h>=19&&h<21.5){if(h<(day%3!==0?20.3:19.2)){p.action=day%3!==0?'想先休息一下，待会儿再写作业':'在家整理学习资料';p.energy=clamp(p.energy+3)}else{p.action='终于开始完成今天的作业';p.skill=clamp(p.skill+.5)}}
 else if(h>=21.5){p.action='在家放松';p.energy=clamp(p.energy+3)}
 else if(p.hunger<40){p.action='在家做饭';p.hunger=clamp(p.hunger+7)}
 else{p.citySpot=h<17&&day%2===0?'market':'home';p.action=p.citySpot==='market'?'逛商店街':'在家休息';p.energy=clamp(p.energy+2)}
 if(p.location==='malai-tokyo')remoteEconomy(p,h);
 if(S.minute%30===0&&old!==p.action)log(p.name+'：'+p.action+'。')
}
function malaiFriendshipTick(h,weekday){
 let p=S.characters.find(isMalai),q=S.characters.find(x=>isFamily(x)&&x.kind==='pig2');
 if(!p||!q||!weekday||!sameSite(p,q)||p.event||q.event||S.minute%30!==0||S.minute-(p.lastFriendChat??-10000)<90||Math.random()>.55)return;
 p.lastFriendChat=S.minute;relation(p,q,3);p.mood=clamp(p.mood+5);q.mood=clamp(q.mood+4);
 log(p.name+'和'+q.name+pick(['一起在课间聊天，笑个不停。','互相提醒别忘记交作业。','一起复习课堂内容，分享学习笔记。']))
}
function applyCharacterProfiles(){
 ensurePengpeng();ensureSalt();ensureMalai();ensureYiwan();ensureKayoResidents();ensureMoli().gender='女';setupZhaiCat();let whiteCommuter=ensureXiaobai();if(whiteCommuter.commuteProfileVersion!==1){whiteCommuter.commute=60;whiteCommuter.commuteProfileVersion=1}
 assignCampuses();
 if(S.profileVersion>=2)return;
 let moli=ensureMoli();moli.job='学生';moli.personality='体贴';
 if(S.profileVersion>=1){S.profileVersion=2;return;}
 let pigs=S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig'),a=pigs.find(c=>c.kind==='pig1')||pigs[0],b=pigs.find(c=>c.id!==a?.id&&c.kind==='pig2')||pigs.find(c=>c.id!==a?.id),cat=S.characters.find(c=>isFamily(c)&&c.familyRole==='cat'),white=ensureXiaobai();
 if(a){a.job='社会心理学家';a.personality='率真'}
 if(b){b.job='学生';b.personality='随和'}
 if(cat)cat.personality='调皮';
 white.job='白领';
 S.profileVersion=2;
}
applyCharacterProfiles();
const sel=()=>S.characters.find(c=>c.id===S.selected)||S.characters[0], eventOf=c=>S.events.find(e=>e.id===c.event&&e.status==='active'), time=m=>{let h=Math.floor(m%1440/60),n=m%60;return '第'+(Math.floor(m/1440)+1)+'天 '+String(h).padStart(2,'0')+':'+String(n).padStart(2,'0')};
function normalizeActivityNumbers(){let pairs=[["三晚四天","3晚4天"],["三晚","3晚"],["昆明各七天","昆明各7天"],["七日旅程","7日旅程"],["彩云之南二十一日","彩云之南21日"],["来访一周","来访7天"],["停留一周","停留7天"],["结束一周的拜访","结束7天的拜访"],["十次使用记录","10次使用记录"],["最多补算一天模拟时间","最多补算1天模拟时间"],["充实的一天","充实的1天"],["下一次自主推进","下次自主推进"],["最近一次和好","最近1次和好"]];let fix=s=>typeof s==='string'?pairs.reduce((v,[a,b])=>v.replaceAll(a,b),s):s;for(let e of S.events){e.title=fix(e.title);e.award=fix(e.award)}for(let q of S.activityQueue||[]){q.title=fix(q.title);if(q.plan)q.plan.award=fix(q.plan.award)}for(let a of S.awards){a.title=fix(a.title);a.desc=fix(a.desc)}}
normalizeActivityNumbers();
function save(){for(let r of [...S.logs,...(S.importantDiary||[])])r.text=hideStationNames(r.text);for(let c of S.characters)c.action=hideStationNames(c.action);normalizeActivityNumbers();normalizeHome();ensureXiaobai();ensureXiaozhai();ensureMoli();applyCharacterProfiles();S.savedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{notify('本地存档空间不足，请导出存档。')}}
function notify(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}

const diaryStyles={milestone:['特别的回忆','✧'],arrival:['好友来访','✦'],departure:['好友离开','↗'],conflict:['小小矛盾','☁'],repair:['和好啦','♡'],gift:['收到心意','◇'],purchase:['添置物品','⌂']};
function diaryKind(t){if(/结束.*拜访|和朋友们道别|猪小白回到上海/.test(t))return 'departure';if(/来社区.*做客|来社区拜访朋友|来社区和朋友们相聚啦/.test(t))return 'arrival';if(/闹了点小情绪/.test(t))return 'conflict';if(/终于和好啦/.test(t))return 'repair';return ''}
function importantDiary(){return S.importantDiary??=[]}
function coreDiary(t,kind){if(!kind)return '';if(/^火曜心理学术交流会[:：]/.test(t))return '';return /香香猪|口水猪|西西|两只猪猪|猪猪们|香香城堡收藏了回忆印章|香香城堡添置了|来社区.*(?:做客|拜访|相聚)|结束.*拜访/.test(t)?kind:''}
function log(t,kind=''){let r={minute:S.minute,text:t,kind:coreDiary(t,kind||diaryKind(t))};S.logs.unshift(r);S.logs=S.logs.slice(0,400);if(diaryStyles[r.kind]){importantDiary().unshift(r);S.importantDiary=S.importantDiary.slice(0,300)}}
let diaryFilter='all';
function hideStationNames(t){return typeof t==='string'?t.replace(/(?:1号线)?彭浦新村[站駅]|西荻窪[站駅]|名古屋大学[站駅]|名古屋[站駅]/g,'车站'):t}
function diaryEntries(){let rows=[...S.logs,...importantDiary()],seen=new Set();return rows.sort((a,b)=>b.minute-a.minute).filter(r=>{let key=r.minute+'|'+r.text;if(seen.has(key))return false;seen.add(key);return true}).map(r=>({...r,text:hideStationNames(r.text),kind:coreDiary(r.text,r.kind||diaryKind(r.text))}))}
function diaryCard(r){let kind=diaryStyles[r.kind];return kind?'<div class="diary-highlight diary-'+r.kind+'"><span class="diary-icon">'+kind[1]+'</span><div><div class="diary-label"><b>'+kind[0]+'</b><small>'+time(r.minute).split(' ').at(-1)+'</small></div><p>'+esc(r.text)+'</p></div></div>':'<div class="diary-ordinary"><small>'+time(r.minute).split(' ').at(-1)+'</small><p>'+esc(r.text)+'</p></div>'}
function diary(){let rows=diaryEntries(),important=rows.filter(r=>diaryStyles[r.kind]),chosen=diaryFilter==='important'?important.slice(0,60):[...new Set([...rows.slice(0,40),...important.slice(0,12)])].sort((a,b)=>b.minute-a.minute);let days=new Map();for(let r of chosen){let day=Math.floor(r.minute/1440)+1;if(!days.has(day))days.set(day,[]);days.get(day).push(r)}return head('生活日历')+'<div class="actions diary-filters"><button data-diary-filter="all" class="'+(diaryFilter==='all'?'active':'')+'">全部记录</button><button data-diary-filter="important" class="'+(diaryFilter==='important'?'active':'')+'">重要时刻</button></div><div class="diary-days">'+([...days].map(([d,entries])=>'<section class="diary-day"><h3>第'+d+'天 <small>'+entries.filter(r=>diaryStyles[r.kind]).length+' 个特别时刻</small></h3>'+entries.map(diaryCard).join('')+'</section>').join('')||'<div class="card muted">还没有特别的故事。</div>')+'</div>'}

function award(c,title,desc){if(S.awards.some(a=>a.person===c.id&&a.title===title))return;S.awards.unshift({person:c.id,name:c.name,title,desc,minute:S.minute});log(c.name+' 解锁了「'+title+'」')}
function castleRelation(p){let f=S.characters.filter(isFamily);return f.length?Math.round(f.reduce((sum,c)=>sum+(p.relations[c.id]??50),0)/f.length):50}
function castleRelationBar(p){let n=castleRelation(p);return '<div class="castle-relation"><div><b>与香香城堡的亲密度</b><span>'+n+' / 100</span></div><div class="meter"><i style="width:'+n+'%"></i></div></div>'}
function relation(a,b,n){a.relations[b.id]=clamp((a.relations[b.id]??50)+n);b.relations[a.id]=clamp((b.relations[a.id]??50)+n)}
function coffeePreference(c){return isFamily(c)&&c.kind==='pig2'?3:isFamily(c)&&c.kind==='pig1'?1:1}
function coffeeFurniture(f){return ['coffee','espresso'].includes(f.type)}
function coffeeReady(c,h=S.minute%1440/60){return h>=7&&h<20.5&&S.minute-(c.lastCoffee??-9999)>=120}
function use(c,f){let info=furniture[f.type];if(!info||!canUse(c,f))return;let p=pref(c,f);p.uses++;f.uses=(f.uses||0)+1;let n=4+Math.round(p.love/10);c[info[2]]=clamp(c[info[2]]+n);c.mood=clamp(c.mood+Math.round(p.love/20)+(coffeeFurniture(f)?coffeePreference(c):0));c.action=premium[f.type]?.[3]||'使用'+info[0];if(coffeeFurniture(f)){c.lastCoffee=S.minute;c.action=f.type==='espresso'?'用全自动咖啡机做咖啡':'泡一杯咖啡'}c.lastFurniture=f.id;if(p.uses===66)award(c,'最熟悉的'+info[0],'在房间里留下66次使用记录。')}

const everydayFriction=[
['home','家务分配','看到桌上的东西还没收拾，有些委屈','我希望我们一起分担家务。','刚才没留意到。我们一起收拾，剩下的我来吧。','一起收拾了家里'],
['home','晚餐意见不同','想吃的东西和对方不一样，有点失落','我今天其实特别想吃那个。','原来你这么期待。我们一起商量吧。','商量好了晚餐'],
['home','没有及时回应','分享开心的小事却没有得到回应','刚才和你说话时，我有点感觉自己被忽略了。','对不起，刚才在忙。现在我认真听。','放下手里的事情，认真听对方说话'],
['home','出门还是休息','一个想出门，另一个只想在家休息','我本来很期待一起出去。','我知道你想一起玩，我确实有些累。我们找个都舒服的安排吧。','重新安排了今天的计划'],
['home','忙碌的一天','忙了一整天，说话的语气稍微急了些','刚才的语气让我有点难受。','我今天有点累，但不该把情绪带给你。对不起。','倒了一杯温水，坐下来慢慢聊'],
['home','忘记小约定','原本说好一起做的事被忘记了','我一直记着我们说好的那件事。','是我忘了，对不起。我们重新约个时间。','重新约定了一起做的事'],
['travel','旅行节奏','走累了，对接下来的安排意见不同','我有点累了，想慢慢来。','好，我们先休息，不用赶着完成所有行程。','找了一家舒服的小店休息'],
['travel','拍照的小插曲','想拍张满意的照片，对方却有些着急','我想留下一张好看的回忆。','刚才太着急了。我们再拍一张，你来选。','重新拍了一张合照'],
['travel','路线意见不同','对下一站去哪儿没有达成一致','我也很期待自己想去的地方。','我明白了，我们看看怎么把两个人的愿望都安排进去。','重新规划了路线'],
['home','肚子饿了','饿着肚子等吃饭，语气不由得急了一点','我饿得有点烦躁了，想先吃点东西。','好，我们先吃点东西，吃饱了再慢慢聊。','一起吃了点东西'],
['travel','肚子饿了','走了很久还没吃东西，有些烦躁','我有点饿了，能不能先找个地方吃饭？','当然可以，景点不用赶。','找了一家小店吃饭'],
["home","等得有点久","等了很久，原本的计划被打乱了","下次晚一点回来，能提前告诉我吗？","好，今天让你等久了。以后我会记得发消息。","重新约好时间，坐下来聊了一会儿","any"],
["home","想要独处","想安静一会儿，却被连续打扰","我想自己待一会儿，不是不想和你一起。","好，等你想聊天的时候再来找我。","各自休息后，再一起分享小事","rest"],
["home","料理的小失误","晚饭的火候没掌握好，有些着急","我担心晚饭做不好。","没关系，我们重新调味，实在不行换个菜。","一起尝了尝新做的菜","cook"],
["home","蛋糕不太成功","精心做的小点心没想象中好看","我本来想做得漂亮一点。","我们都尽力了，味道好就很棒。","笑着分吃了不太完美的蛋糕","cake"],
["home","游戏配合失误","没配合好，游戏任务又失败了","刚才有点急，我不想一直被责怪。","先休息一下，再试一次。玩得开心更重要。","商量了新的配合方式","game"],
["home","还想看一集","一个想继续看剧，一个已经困了","我有点困了，明天再看好吗？","好，把进度记下来，明天一起继续。","约好下次继续看，给彼此盖好毯子","movie"],
["home","家具摆放意见不同","新买的东西放在哪里还没决定","我也希望参与决定家里的布置。","好，我们试试不同的位置，再一起选。","一起商量了新的布置方式","furniture"],
["home","分享好消息的时机","想分享开心的小事，对方却在忙","我想和你分享这件事，等你有空再说也可以。","我很想听，先把手上的事收尾。","留出时间认真听完了彼此的故事","any"],
["home","零食分配","最想吃的点心被对方先拿走了","那块我也想吃呀。","那我们分着吃，或者再拿一份。","笑着分了剩下的零食","meal"],
["home","临时改变计划","期待的安排因为疲惫需要改变","我有点失望，也想知道你现在需要什么。","今天实在有些累，换个轻松的安排吧。","重新安排了轻松的居家时间","rest"],
["travel","换乘路线","一个想少换乘，一个想早点到达","我比较想走轻松一点的路线。","一起看看时间和换乘次数吧。","选了一条都能接受的路线","any"],
["travel","走错了小路","绕了一段路还没找到想去的地方","我有点着急，先停下来看看地图吧。","好，慢慢找，走错也没关系。","一起确认地图，找到了新的方向","any"],
["travel","想逛的店不一样","一只想继续逛，另一只想走了","我想再看一小会儿。","你慢慢看，我在旁边等一会儿。","约好集合的位置，各自享受了一会儿","any"],
["travel","行李收拾","出门前还没收拾好东西，有些急躁","我想先把东西确认清楚再走。","不着急，一起检查一遍吧。","互相帮忙收拾好了行李","any"],
["travel","天气打乱行程","原本期待的室外活动不适合现在的天气","有点可惜，不过我们可以换个地方。","好，找个舒服的室内地方吧。","重新商量了当天的安排","wet"],
["travel","喜欢的照片","对照片的选择有不同意见","我喜欢这张自然一点的。","那我们各留一张自己喜欢的。","选好了各自珍惜的旅行照片","any"]
];
function couple(){return S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig').slice(0,2)}
function coupleState(){return S.coupleLife??={active:null,last:null,cooldownUntil:0,history:[]}}
function teacherStudent(a,b){return isMoli(a)&&isSalt(b)||isSalt(a)&&isMoli(b)}
function sameSite(a,b){if(a.location==='kayo'||b.location==='kayo')return a.location===b.location&&a.kayoSpot===b.kayoSpot;if(teacherStudent(a,b))return campusResident(a)&&campusResident(b)&&a.location==='waseda'&&b.location==='waseda'&&a.campusSpot===b.campusSpot&&['lab','experiment','library','hall'].includes(a.campusSpot)&&!/休息|睡觉/.test(a.action+' '+b.action);if(campusResident(a)||campusResident(b))return campusResident(a)&&campusResident(b)&&a.location===b.location&&a.campusSpot===b.campusSpot;if(cityResident(a)||cityResident(b))return cityResident(a)&&cityResident(b)&&currentCity(a)===currentCity(b)&&a.citySpot===b.citySpot&&a.citySpot!=='home';return a.location===b.location&&!whiteAway(a)&&!whiteAway(b)&&(a.location!=='castle'||a.home===b.home||isFriend(a)||isFriend(b))}
const coupleJoyScenes={"smallMap":["两只猪猪在地图上圈出了想一起去的小店和散步路线。","画地图时发现彼此都想去同一个地方，两只猪猪开心地交换了想法。"],"cake":["蛋糕虽然有点歪，两只猪猪还是分着吃完了。","刚出炉的香味飘满了房间，两只猪猪抢着尝第一口。"],"cook":["一只切菜，另一只调味，尝到成品时两只猪猪相视一笑。","两只猪猪试了新的料理搭配，决定下次再做一次。"],"meal":["两只猪猪把最好吃的一口留给了对方。","一顿热乎乎的晚饭后，两只猪猪都放松下来。"],"cafe":["口水猪尝了喜欢的咖啡，香香猪在旁边听它分享今天的故事。","两只猪猪交换着尝了对方的饮品，聊起今天的趣事。"],"dessert":["两只猪猪分吃了一块点心，最后一口留给了彼此。","看到柜台上的可爱点心，两只猪猪决定各选一种分享。"],"furniture":["两只猪猪一起讨论房间的配色，终于找到都喜欢的搭配。","摆好家里的小物件后，两只猪猪坐在一起欣赏成果。"],"photos":["翻到一张有趣的旅行照片，两只猪猪忍不住笑了出来。","两只猪猪挑了一张彼此都喜欢的风景，留作纪念。"],"game":["两只猪猪默契地完成了游戏任务，开心地击掌。","虽然游戏里有些小失误，两只猪猪还是玩得很开心。"],"movie":["两只猪猪窝在沙发上分享零食，在同一个笑点笑出声。","看完电影后，两只猪猪聊起各自喜欢的情节。"],"read":["两只猪猪各自看着书，偶尔抬头相视一笑。","看到有趣的内容时，两只猪猪把书递给对方一起看。"],"share":["一只猪猪分享学习与研究中的小进展，另一只认真听完，为它开心。","两只猪猪聊起今天遇到的趣事，觉得平凡的一天也值得记住。"],"stroll":["在花园的小路上，两只猪猪不约而同地放慢脚步。","两只猪猪发现了开得很漂亮的小花，停下来一起欣赏。"],"shopping":["两只猪猪发现一件都觉得可爱的小物件，商量怎么布置。","在商店里，两只猪猪分享了彼此喜欢的颜色和款式。"],"qin":["琴声慢慢响起，两只猪猪享受了一段安静温柔的时光。","弹完一段琴曲，两只猪猪坐在一起回味刚才的旋律。"],"travel":["两只猪猪一路收集不同的风景，回家后仍聊着旅行里的趣事。","两只猪猪发现最喜欢的回忆不一定是著名景点，而是一起度过的时间。"]};
function coupleStoryState(){return S.coupleStories??={last:null,history:[],lastTopics:{},followup:null}}
function coupleActivityKey(e){return e&&e.kind==='local'?Object.keys(localActivities).find(k=>localActivities[k].title===e.title)||'':e?.kind==='travel'?'travel':''}
function availableFriction(a,b){
 let e=eventOf(a),travel=e?.kind==='travel',context=e&&e===eventOf(b)?coupleActivityKey(e):/休息|放松|独处|疲惫/.test(a.action+' '+b.action)?'rest':'',s=coupleStoryState(),weather=environment(S.minute,travel?eventCity(e):'community').weather;
 let opts=everydayFriction.filter(x=>x[0]===(travel?'travel':'home')&&(!x[6]||x[6]==='any'||x[6]===context||x[6]==='wet'&&weather!=='sunny'||x[6]==='rest'&&!e));
 let fresh=opts.filter(x=>S.minute-(s.lastTopics[x[1]]??-100000)>5*1440);return fresh.length?fresh:opts
}
function recordCoupleJoy(e,members){
 let [a,b]=couple();if(!a||!b||!members.includes(a)||!members.includes(b)||coupleState().active)return;
 let key=coupleActivityKey(e),pool=coupleJoyScenes[key];if(!pool?.length)return;
 let s=coupleStoryState(),choices=pool.filter(x=>x!==s.last?.text);let text=pick(choices.length?choices:pool);
 if(s.followup==='等得有点久'&&key==='cafe'){text='这次出门前，猪猪提前告诉对方自己的到达时间。两只猪猪安心地喝起咖啡。';s.followup=null}
 if(s.followup==='游戏配合失误'&&key==='game'){text='两只猪猪按照上次商量好的办法配合，默契地完成了任务。';s.followup=null}
 s.last={minute:S.minute,text,key,people:[a.id,b.id]};s.history.unshift(s.last);s.history=s.history.slice(0,60);a.mood=clamp(a.mood+3);b.mood=clamp(b.mood+3);log(text,'milestone')
}
function repairGesture(sc,t){
 let group=sc[6]||'any',options=group==='rest'?['给彼此留出一点独处时间，之后重新坐在一起']:group==='cook'||group==='cake'?['一起把料理收尾，互相尝了一口']:group==='game'?['暂停游戏，重新商量分工']:group==='movie'?['约好下次再一起看']:group==='furniture'?['尝试了两种家具布置方式']:['认真听完彼此的想法，再商量接下来的安排'];
 return t.attempts>1&&Math.random()<.55?pick(options):sc[5]
}
function sameMoment(a,b){if(!a||!b||a.location!==b.location||/睡觉/.test(a.action)||/睡觉/.test(b.action))return false;if(a.energy<15||b.energy<15||a.hunger<25||b.hunger<25)return false;let e=eventOf(a);return !!((e&&e===eventOf(b)&&(e.preset||e.kind==='local'))||(!a.event&&!b.event&&['castle','cafe','park','market'].includes(a.location)&&a.home===b.home))}
function beginTiff(a,b,scenario){let s=coupleState();if(s.active||!sameMoment(a,b)||S.minute<s.cooldownUntil)return false;let hungry=scenario[1]==='肚子饿了',u=hungry&&Math.abs(a.hunger-b.hunger)>=10?(a.hunger<b.hunger?a:b):Math.random()<.8?a:b,v=u===a?b:a;s.active={upset:u.id,comfort:v.id,scenario:everydayFriction.indexOf(scenario),stage:'upset',started:S.minute,next:S.minute+30+Math.floor(Math.random()*4)*10,attempts:0};coupleStoryState().lastTopics[scenario[1]]=S.minute;u.mood=clamp(u.mood-9);v.mood=clamp(v.mood-3);relation(u,v,-3);log(u.name+'和'+v.name+'因为'+scenario[1]+'闹了点小情绪。'+u.name+scenario[2]+'。');return true}
function advanceTiff(manual=false){let s=coupleState(),t=s.active;if(!t)return false;let u=S.characters.find(c=>c.id===t.upset),v=S.characters.find(c=>c.id===t.comfort),sc=everydayFriction[t.scenario];if(!u||!v||!sc){s.active=null;return false}if(!sameMoment(u,v)||(!manual&&S.minute<t.next))return false;if(t.stage!=='comfort'){if(sc[1]==='肚子饿了'){u.hunger=clamp(u.hunger+25);v.hunger=clamp(v.hunger+20)}let returning=t.stage==='space';t.stage='comfort';t.attempts++;t.next=S.minute+20;log(u.name+'：「'+(returning?'我现在可以慢慢说了。'+sc[3]:sc[3])+'」');log(v.name+'：「'+(returning?'谢谢你愿意再和我聊。'+sc[4]:sc[4])+'」');return true}if(t.attempts===1&&Math.random()<.23){t.stage='space';t.next=S.minute+40;log(u.name+'还需要一点时间。'+v.name+'尊重对方的感受，先让对方安静一会儿。');return true}u.mood=clamp(u.mood+12);v.mood=clamp(v.mood+7);relation(u,v,5);let gesture=repairGesture(sc,t),record={minute:S.minute,upset:u.id,comfort:v.id,topic:sc[1],gesture};if(['等得有点久','游戏配合失误'].includes(sc[1]))coupleStoryState().followup=sc[1];s.last=record;s.history.unshift(record);s.history=s.history.slice(0,60);s.active=null;s.cooldownUntil=S.minute+1440+Math.floor(Math.random()*1450);log(v.name+'和'+u.name+gesture+'，两只猪猪终于和好啦。','repair');award(v,'温柔的哄哄','愿意倾听对方的感受，主动修复生活中的小别扭。');award(u,'重新靠近','表达自己的感受，并一起找到解决办法。');if(s.history.some(x=>x.comfort===u.id)&&s.history.some(x=>x.comfort===v.id))for(let p of [u,v])award(p,'双向奔赴','两只猪猪都曾主动安慰对方。');return true}
function relationshipTick(){let [a,b]=couple(),s=coupleState();if(!a||!b)return;if(s.active){if(!sameMoment(a,b)&&S.minute-s.active.started>1440){s.active=null;s.cooldownUntil=S.minute+360;log('两只猪猪暂时各自忙碌，等有合适的时间再好好聊。','conflict')}else advanceTiff();return}if(S.minute<s.cooldownUntil||!sameMoment(a,b))return;let fatigue=(100-Math.min(a.energy,b.energy))/100,lowMood=(100-Math.min(a.mood,b.mood))/100;let hungry=Math.min(a.hunger,b.hunger)<58,options=availableFriction(a,b);if(Math.random()<.010+.010*fatigue+.006*lowMood+(hungry?.018:0)){let hs=options.find(x=>x[1]==='肚子饿了'),other=options.filter(x=>x[1]!=='肚子饿了');let sc=hungry&&hs&&Math.random()<.65?hs:pick(other.length?other:options);if(sc)beginTiff(a,b,sc)}}
function coupleTiff(a,b){let t=coupleState().active;return !!t&&[t.upset,t.comfort].includes(a.id)&&[t.upset,t.comfort].includes(b.id)}

const catMischief=[
 ['不小心抓伤了香香猪','西西玩得太兴奋，不小心抓到了香香猪的手。','口水猪帮香香猪清理了小伤口，西西也安静下来。'],
 ['把桌上的东西弄掉了','西西拨弄桌上的东西，把一个小物件碰到了地上。','两只猪猪收拾好桌面，把容易掉落的东西放稳。'],
 ['踩乱了研究笔记','西西跳到书桌上，把香香猪整理好的纸张弄乱了。','香香猪整理好笔记，给西西准备了可以玩的玩具。'],
 ['打扰了香香猪休息','西西在香香猪想休息时突然蹦跳起来。','口水猪陪西西玩了一会儿，让香香猪安静休息。']
];
function catLife(){return S.catLife??={active:null,last:null,cooldownUntil:0}}
function catAtHome(p){return p&&p.location==='castle'&&!eventOf(p)&&!(/睡觉/.test(p.action))}
function catMischiefTick(){
 let s=catLife(),[a,b]=couple(),c=S.characters.find(p=>isFamily(p)&&p.familyRole==='cat');if(!a||!c)return;
 if(s.active){if(S.minute<s.active.until||!catAtHome(a)||!catAtHome(c))return;
 let item=catMischief[s.active.index],repair=catAtHome(b)?item[2]:'香香猪处理好小意外，等西西安静下来后，又温柔地摸了摸它。';
 a.mood=clamp(a.mood+9);c.mood=clamp(c.mood+3);relation(a,c,3);s.last={index:s.active.index,minute:S.minute};s.active=null;s.cooldownUntil=S.minute+1440+Math.floor(Math.random()*1440);log(repair+' 香香猪和西西又亲近起来。','repair');return}
 if(S.minute<s.cooldownUntil||coupleState().active||!catAtHome(a)||!catAtHome(c)||!(/玩具|蹦蹦跳跳|拨弄|捉迷藏|打滚/.test(c.action))||Math.random()>=.016)return;
 let index=c.action.includes('拨弄')&&Math.random()<.65?1:Math.floor(Math.random()*catMischief.length);s.active={index,until:S.minute+40,person:a.id,cat:c.id};a.mood=clamp(a.mood-8);relation(a,c,-2);log(catMischief[index][1]+' 香香猪有点不开心。','conflict')
}

function emotionOf(c){
 let a=c.action||'',s=coupleState(),t=s.active,ct=catLife().active;
 if(/睡觉|睡眠|熟睡/.test(a))return {label:'熟睡',icon:'Zz',kind:'sleep'};
 if(t){
 if(c.id===t.upset)return t.stage==='comfort'?{label:'说心里话',icon:'💧',kind:'sad'}:t.stage==='space'?{label:'需要一点时间',icon:'💢',kind:'upset'}:{label:'有点生气',icon:'💢',kind:'upset'};
 if(c.id===t.comfort)return t.stage==='upset'?{label:'有点着急',icon:'…',kind:'anxious'}:{label:t.stage==='space'?'给对方一点空间':'温柔地哄哄',icon:'♡',kind:'comfort'};
 }
 if(ct&&c.id===ct.person)return {label:'有点生气',icon:'💢',kind:'upset'};
 if(ct&&c.id===ct.cat)return {label:'闯了小祸',icon:'！',kind:'anxious'};
 let z=zhaiCatState();if(z.active&&c.id===z.active.pig)return {label:'有点不高兴',icon:'💢',kind:'upset'};if(z.active&&c.id===z.active.cat)return {label:'傲娇',icon:'💢',kind:'irritated'};if(z.last&&S.minute-z.last.minute<60&&[z.last.pig,z.last.cat].includes(c.id))return {label:'又和好啦',icon:'♡',kind:'happy'};
 if(s.last&&S.minute-s.last.minute<90&&[s.last.upset,s.last.comfort].includes(c.id))return {label:'和好啦',icon:'♥',kind:'happy'};
 if(catLife().last&&S.minute-catLife().last.minute<60&&isFamily(c)&&(c.familyRole==='cat'||c.kind==='pig1'))return {label:'又亲近啦',icon:'♡',kind:'happy'};
 let joy=coupleStoryState().last;if(joy&&S.minute-joy.minute<40&&joy.people.includes(c.id)&&c.hunger>=32&&c.energy>=28&&c.mood>=45)return {label:'一起开心',icon:'♥',kind:'joy'};
 let shared=sharedCoupleMoment(c);if(shared){let f=dailyFeelings[shared.key];return {label:f[0],icon:f[1],kind:shared.key}}
 let key=c.hunger<32?'hungry':c.energy<28?'tired':/害羞|躲起来|小心翼翼/.test(a)?'shy':c.feeling?.key||'content';
 let f=dailyFeelings[key]||dailyFeelings.content;
 return {label:f[0],icon:f[1],kind:key}
}
function activityText(c){let e=emotionOf(c);return e.label+' · '+c.action}
function emotionMark(c){let e=emotionOf(c);return e.icon?'<i class="emotion-mark '+e.kind+'" aria-hidden="true">'+e.icon+'</i>':''}
function coupleCard(c){let [a,b]=couple();if(!a||!b||![a.id,b.id].includes(c.id))return '';let s=coupleState(),t=s.active,u=t&&S.characters.find(p=>p.id===t.upset),v=t&&S.characters.find(p=>p.id===t.comfort),sc=t&&everydayFriction[t.scenario],recent=s.last;let label=t?'小情绪 · '+(sc?.[1]||'生活琐事'):recent&&S.minute-recent.minute<90?'已经和好啦':'温暖的日常';let details=t&&u&&v?esc(u.name)+'有点不开心，'+esc(v.name)+(t.stage==='comfort'?'正在认真倾听。':t.stage==='space'?'在给对方一点空间。':'准备安慰对方。'):recent?'最近1次和好：'+esc(S.characters.find(p=>p.id===recent.comfort)?.name||'猪猪')+'主动哄哄，'+esc(recent.gesture)+'。':'两只猪猪有时也会闹别扭，之后会互相理解、主动和好。';return '<div class="card couple-card"><div class="couple-heading"><b>两只猪猪的感情</b><span>'+esc(label)+'</span></div><div class="couple-affection">亲密度 '+Math.round(a.relations[b.id]??50)+' / 100</div><div class="meter"><i style="width:'+clamp(a.relations[b.id]??50)+'%"></i></div><p>'+details+'</p>'+(t&&u&&v&&sameMoment(u,v)&&c.id===v.id?'<div class="actions"><button data-act="comfortPig">主动哄哄</button></div>':'')+'</div>'}

function interact(a,b){if((isKayoResident(a)||isKayoResident(b))&&(campusResident(a)&&campusResident(b)||cityResident(a)&&cityResident(b))&&sameSite(a,b)){relation(a,b,2);a.mood=clamp(a.mood+3);b.mood=clamp(b.mood+3);let research=campusResident(a);if(research){a.skill=clamp(a.skill+.5);b.skill=clamp(b.skill+.5)}log(a.name+'和'+b.name+(research?pick(['分享了最近读到的心理学论文。','交流了研究想法。','在校园里开心地聊天。']):pick(['一起喝茶，聊得很开心。','分享了今天的小事。','一起散步，放松了一会儿。'])));return}if(a.location==='toyo'&&b.location==='toyo'&&a.campusSpot==='east'&&b.campusSpot==='east'&&sameSite(a,b)&&((a.kind==='pig2'&&isFamily(a)&&isMalaySister(b))||(b.kind==='pig2'&&isFamily(b)&&isMalaySister(a)))){relation(a,b,2);a.mood=clamp(a.mood+3);b.mood=clamp(b.mood+3);a.skill=clamp(a.skill+.4);b.skill=clamp(b.skill+.4);log('口水猪和马来姐'+pick(['在8号馆交流了课堂上的有趣内容。','在8号馆一起准备学习资料。','在8号馆课间聊了聊最近的生活。']));return}if(teacherStudent(a,b)){if(!sameSite(a,b))return;let student=isMoli(a)?a:b;relation(a,b,2);student.skill=clamp(student.skill+2);student.mood=clamp(student.mood+3);log('猪茉莉'+pick(['向小盐请教了人格心理学的研究问题。','与小盐讨论了研究计划和数据分析。','听取了小盐对课堂作业的建议。']));return}if((isSalt(a)||isSalt(b))&&campusResident(a)&&campusResident(b)&&sameSite(a,b)){relation(a,b,3);a.mood=clamp(a.mood+4);b.mood=clamp(b.mood+4);log(a.name+'和'+b.name+pick(['交流了人格心理学的研究想法。','讨论了研究设计与心理测量。','分享了最近读到的有趣论文。']));return}let [z,k]=zhaiCatPair();if(z&&k&&[a.id,b.id].includes(z.id)&&[a.id,b.id].includes(k.id)){if(zhaiCatState().active)return;relation(a,b,1);log(pick(['猪小翟试着逗西西玩，西西故意转过头。','西西凑到猪小翟身边，过一会儿又跑开了。','猪小翟和西西各自占据沙发的一角，和平相处了一会儿。']));return}let p=isPengpeng(a)?a:isPengpeng(b)?b:null;if(p&&p.personality.includes('胆小')){let other=p===a?b:a,close=p.relations[other.id]??40;if(close<65&&Math.random()<.5){p.action='害羞地躲起来';p.location='castle';relation(p,other,1);log(other.name+'轻轻地和彭彭打招呼，给它一点适应的空间。');return}relation(p,other,2);p.mood=clamp(p.mood+4);log(p.name+'慢慢熟悉了'+other.name+'，愿意在旁边停留。');return}if(coupleTiff(a,b)){advanceTiff();return}let positive=Math.random()<(a.social+b.social+80)/280;relation(a,b,positive?3:-1);a.mood=clamp(a.mood+(positive?5:-2));b.mood=clamp(b.mood+(positive?4:-1));log(a.name+'和'+b.name+(positive?pick(['分享了今天的小事。','一起喝茶，聊得很开心。','互相帮了一个小忙。']):'想聊天的时机不太一致，各自休息了一会儿。'));if(a.relations[b.id]>=85)award(a,'心有灵犀 · '+b.name,'建立了深厚的邻里情谊。')}
function category(s){return /旅游|旅行|出游|苏州|度假|去.*玩/.test(s)?'travel':/考学|考试|考研|考上|研究生|升学|学习|证书|毕业|大学|录取/.test(s)?'study':/工作|升职|项目|求职|面试|创业/.test(s)?'work':/生日|纪念|节日|聚会|约会|结婚/.test(s)?'social':'custom'}
function plan(s){let k=category(s),dest=(s.includes('苏州')?'苏州':(s.match(/(?:去|前往|到)([\u4e00-\u9fa5]{2,8}?)(?:旅游|旅行|度假|游玩|玩|$)/)||[])[1]||'旅途');let data={travel:['整理行李与规划路线','到达'+dest+'，探索当地街巷','与当地居民交流，收集旅行回忆','完成旅程，带着回忆回家'],study:['确定目标与学习计划','专注练习并向他人请教','完成模拟测试，调整准备','完成考核，记录学习成果'],work:['了解目标与准备材料','投入工作，处理意外挑战','与同事协作，复盘进度','完成目标并记录收获'],social:['准备活动与邀请','与伙伴相聚，分享近况','遇到一个意外的小插曲','结束活动，收藏共同回忆'],custom:['为「'+s+'」做准备','开始行动，探索新的可能','遇见一个意外的机会','回顾经历，记录这次成长']};return {kind:k,dest:k==='travel'?dest:'',stages:data[k],award:{travel:'旅途收藏家',study:'学业新篇',work:'事业新里程',social:'温暖的相聚',custom:'新的生活篇章'}[k]}}

const tripLibrary={
vienna:{title:'维也纳 · ISSID心理学会',dest:'维也纳',days:4,flex:true,award:'学术交流纪念章',themes:['抵达维也纳，准备会议日程','参加心理学学术报告，与同行交流','参加专题研讨、海报交流和城市散步','整理学术灵感，告别维也纳']},
shanghai:{title:'上海旅行',dest:'上海',days:3,flex:true,friend:true,award:'沪上相聚',themes:['与猪小白相聚，逛南京路和外滩','探访豫园、武康路，一起寻找美食','收集城市回忆，告别上海']},
suzhou:{title:'苏州旅行 · 3晚',dest:'苏州',days:4,award:'姑苏园林记忆',themes:['抵达苏州，漫步平江路','拙政园与苏州博物馆，品尝苏式点心','探访虎丘，欣赏山塘街夜景','吃一碗苏式面，整理行李返程']},
nanxun:{title:'南浔旅行 · 3晚',dest:'南浔',days:4,friend:true,award:'江南水乡相册',themes:['与猪小白会合，沿百间楼散步','探访小莲庄、嘉业藏书楼，分享水乡美食','游览荻港古村，三只猪猪一起看河边夜景','在古镇喝茶，带着照片和回忆返程']},
hangzhou:{title:'杭州旅行 · 3晚',dest:'杭州',days:4,award:'西湖四季记忆',themes:['抵达杭州，漫步西湖','探访南宋御街、湖滨街巷','走访虎跑与龙井茶村，享受自然','晨间散步，整理杭州旅行回忆']},
yunnan:{title:'云南旅行 · 21天',dest:'云南',days:21,homeCat:true,award:'彩云之南21日',themes:['抵达丽江，适应环境','丽江古城慢游','束河古镇寻访','白沙古镇喝茶与拍照','玉龙雪山风景之旅','逛当地集市，体验美食','整理丽江回忆，准备下一站','抵达大理，漫步古城','洱海湖畔散步','喜洲古镇寻访','双廊观景与休息','苍山自然探索','体验白族风味与手作','收藏大理回忆，准备下一站','抵达昆明，逛翠湖','云南民族村文化体验','探访滇池湖畔','走访昆明老街','品尝云南特色美食','整理旅途照片，选购小礼物','结束云南旅程，回家看望西西']}
};
const cityMaps={
'维也纳':[['hall','ISSID会议中心','office'],['poster','海报交流区','office'],['cafe','维也纳咖啡馆','shop'],['palace','美泉宫','house'],['park','城市公园','park'],['inn','旅馆','house']],
'上海':[['nanjing','南京路','shop'],['yuyuan','豫园','park'],['bund','外滩','office'],['wukang','武康路','house'],['food','上海美食街','shop'],['inn','旅馆','house']],
'南浔':[['baijian','百间楼','house'],['xiaolian','小莲庄','park'],['library','嘉业藏书楼','office'],['river','古镇水巷','park'],['digang','荻港古村','house'],['inn','民宿','house']],
'杭州':[['westlake','西湖','park'],['street','南宋御街','shop'],['hubin','湖滨','shop'],['hupao','虎跑','park'],['longjing','龙井茶村','house'],['inn','旅馆','house']],
'丽江':[['oldtown','丽江古城','house'],['shuhe','束河古镇','house'],['baisha','白沙古镇','shop'],['snow','玉龙雪山','park'],['market','当地集市','shop'],['inn','民宿','house']],
'大理':[['oldtown','大理古城','house'],['erhai','洱海','park'],['xizhou','喜洲古镇','house'],['shuanglang','双廊','shop'],['cangshan','苍山','park'],['inn','民宿','house']],
'昆明':[['cuihu','翠湖','park'],['village','云南民族村','house'],['dianchi','滇池','park'],['oldstreet','昆明老街','shop'],['food','美食集市','shop'],['inn','旅馆','house']]
};
const cityNPC={
'维也纳':['心理学研究者','海报作者','咖啡馆店员','宫殿讲解员','公园散步者','旅馆前台'],
'上海':['老字号店员','园林讲解员','摄影爱好者','街区居民','点心师傅','旅馆前台'],
'南浔':['水乡老居民','园林讲解员','藏书楼志愿者','摇船的船夫','古村手艺人','民宿主人'],
'杭州':['湖畔摄影师','老街商贩','茶馆店员','散步的游客','茶农','旅馆前台'],
'丽江':['古城居民','手工艺人','白沙茶馆老板','山景向导','集市商贩','民宿主人'],
'大理':['古城居民','洱海摄影师','喜洲手艺人','双廊店主','自然向导','民宿主人'],
'昆明':['翠湖散步者','文化讲解员','滇池观鸟人','老街店主','美食摊主','旅馆前台'],
'苏州':['园林讲解员','平江路店主','博物馆志愿者','虎丘游客','山塘街茶客','旅馆前台']
};
function xiaobaiTick(p,h){if(p.location==='shanghai'){let weekday=Math.floor(S.minute/1440)%7<5;remoteRoutine(p,h);if((p.job!=='白领'||!weekday)&&h===10&&S.minute-(p.lastVisit||-10080)>=10080&&Math.random()<.35&&S.characters.some(c=>isFamily(c)&&c.familyRole==='pig'&&!c.event)){p.lastVisit=S.minute;p.visitUntil=S.minute+600;p.location='cafe';p.action='来香香城堡社区拜访朋友';log(p.name+'从上海来社区做客啦。')}return}if(S.minute>=p.visitUntil){returnWhite(p);log(p.name+'结束拜访，回到上海。');return}if(p.hunger<45){p.hunger=clamp(p.hunger+40);p.action='在社区吃点心';p.location='cafe'}else if(p.energy<35){p.energy=clamp(p.energy+8);p.action='在咖啡馆休息';p.location='cafe'}else if(S.minute%60===0){p.location=pick(['park','market','cafe','castle']);p.action=({park:'在花园散步',market:'逛社区商店',cafe:'喝咖啡',castle:'在城堡门口拜访朋友'})[p.location]}}
function eventMembers(e){return S.characters.filter(c=>(e.participants||[e.person]).includes(c.id)&&c.event===e.id)}
function eventCity(e){return e.preset==='yunnan'?['丽江','大理','昆明'][Math.min(2,Math.floor(e.stage/7))]:e.dest}
function presetMatch(s){if(/ISSID|维也纳/i.test(s))return 'vienna';if(/云南|丽江.*大理|大理.*昆明/.test(s))return 'yunnan';if(/上海/.test(s))return 'shanghai';if(/苏州/.test(s))return 'suzhou';if(/南浔/.test(s))return 'nanxun';if(/杭州/.test(s))return 'hangzhou';return ''}
function presetStages(key,days){let p=tripLibrary[key];if(!p.flex)return p.themes.slice();if(days===1)return [p.themes[0]+'，'+p.themes.at(-1)];return Array.from({length:days},(_,i)=>i===0?p.themes[0]:i===days-1?p.themes.at(-1):p.themes[1+(i-1)%Math.max(1,p.themes.length-2)])}
function makePreset(key,days,ids){let p=tripLibrary[key];return {kind:'travel',dest:p.dest,stages:presetStages(key,days),award:p.award,preset:key,days,participants:ids}}

const localActivities={
smallMap:{"title":"绘制小镇地图","place":"castle","duration":60,"action":"一起画小镇地图和想去的小店","award":"共同的地图"},
cake:{"title":"一起烤蛋糕","place":"castle","duration":90,"action":"一起搅拌面糊、烤小蛋糕","award":"甜甜的时光"},
furniture:{"title":"一起布置房间","place":"castle","duration":60,"action":"一起商量家具与房间布置","award":"家的模样"},
photos:{"title":"整理旅行照片","place":"castle","duration":60,"action":"一起挑选喜欢的旅行照片","award":"留下的风景"},
read:{"title":"一起读书","place":"castle","duration":60,"action":"在各自的书旁安静陪伴","award":"安静的陪伴"},
share:{"title":"分享今天的小事","place":"castle","duration":40,"action":"聊聊今天的研究、学习和生活","award":"认真听你说"},
dessert:{"title":"一起吃点心","place":"cafe","duration":40,"action":"一起分享喜欢的小点心","award":"甜蜜的一口"},

 game:{title:'玩剑网三',place:'castle',duration:120,action:'玩剑网三',award:'江湖时光'},
 qin:{title:'弹古琴',place:'castle',duration:60,action:'弹古琴',award:'琴声悠扬'},
 meal:{title:'一起吃饭',place:'castle',duration:60,action:'一起享用美食',award:'温暖的一餐'},
 cook:{title:'一起做饭',place:'castle',duration:60,action:'一起准备美味料理',award:'小小料理时光'},
 stroll:{title:'花园散步',place:'park',duration:60,action:'在花园散步',award:'悠闲的散步'},
 cafe:{title:'一起喝咖啡',place:'cafe',duration:60,action:'在咖啡馆聊天',award:'咖啡馆的午后'},
 shopping:{title:'逛社区商店',place:'market',duration:90,action:'一起逛街购物',award:'购物小记'},
 movie:{title:'在家看电影',place:'castle',duration:120,action:'在家看电影',award:'电影之夜'},
 study:{title:'学习与研究',place:'office',duration:120,action:'专注学习与研究',award:'充实的1天'},
 play:{title:'陪西西玩耍',place:'castle',duration:30,action:'在家玩耍',award:'快乐的陪伴'},
 party:{title:'朋友聚会',place:'cafe',duration:120,action:'和伙伴一起聚会',award:'温暖的相聚'}
};
function activityQueue(){return S.activityQueue??=[]}
function oneTimeStory(t){return /博士学位|博士毕业|博士授予|博士论文答辩|偶遇大白|遇见大白|遇到大白/.test(t)}
function scheduleFields(){return '<label>开始时间<select id="activityWhen"><option value="now">现在开始（有空时执行）</option><option value="today">今天指定时间</option><option value="tomorrow">明天</option><option value="later">若干天后</option></select></label><div class="activity-time-fields"><label class="schedule-days">几天后<input id="activityDays" type="number" min="1" max="365" value="2"></label><label class="schedule-hour">几点开始<input id="activityHour" type="time" value="10:00"></label></div><p class="muted">选择今天但时间已过时，将在下一个模拟时刻执行。忙碌的参与者会先完成正在进行的活动。</p>'}
function scheduledMinute(){let when=$('#activityWhen').value;if(when==='now')return S.minute;let parts=($('#activityHour').value||'10:00').split(':').map(Number),day=when==='today'?0:when==='tomorrow'?1:Math.max(1,Math.min(365,Number($('#activityDays').value)||2));return Math.max(S.minute,Math.floor(S.minute/1440)*1440+day*1440+Math.ceil((parts[0]*60+parts[1])/10)*10)}
function enqueueActivity(title,p,ids,at){let q={id:uid(),title,plan:{...p,participants:ids.slice()},participants:ids.slice(),at,status:'pending',created:S.minute};activityQueue().push(q);log('已安排活动：'+title+'（'+time(at)+'）');processActivities();return q}
function availableActivityMembers(q){let ids=q.participants.slice();if(whiteTripAllowed(q.plan)&&ids.some(id=>S.characters.some(c=>c.id===id&&isFamily(c)&&c.familyRole==='pig')))ids.push(ensureXiaobai().id);let cat=S.characters.find(c=>isFamily(c)&&c.familyRole==='cat');if(q.plan.preset==='yunnan'&&cat&&eventOf(cat))return null;let people=S.characters.filter(c=>ids.includes(c.id));if(!people.length||people.length!==new Set(ids).size||people.some(c=>kayoAttend(c)||eventOf(c)||isFriend(c)&&whiteAway(c)&&!whiteTripAllowed(q.plan)))return null;return people}
function processActivities(){for(let q of activityQueue().filter(q=>q.status==='pending'&&q.at<=S.minute).sort((a,b)=>a.at-b.at)){let people=availableActivityMembers(q);if(!people)continue;let lead=people.find(c=>!isFriend(c));if(!lead)continue;let e=eventStart(lead,q.title,q.plan,true);if(e){q.status='started';q.eventId=e.id;q.started=S.minute}}}
function chooseActivity(key){let p=localActivities[key],people=S.characters.filter(c=>!isFriend(c)||(!whiteAway(c)&&!c.event));let preferred=new Set((key==='play'?S.characters.filter(isFamily):S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig')).map(c=>c.id));openDialog('<h2>'+esc(p?.title||'自定义活动')+'</h2><form id="activityForm">'+(p?'':'<label>活动名称<input id="customActivity" maxlength="50" required placeholder="例如：一起做蛋糕"></label><label>活动地点<select id="customPlace">'+places.filter(s=>s[0]!=='station').map(s=>'<option value="'+s[0]+'">'+esc(s[1])+'</option>').join('')+'</select></label>')+'<label>持续时间<select id="activityDuration">'+[30,60,90,120,180,240].map(n=>'<option value="'+n+'" '+(n===(p?.duration||60)?'selected':'')+'>'+n+'分钟</option>').join('')+'</select></label><b>参与角色</b><div class="trip-choices">'+people.map(c=>'<label class="trip-person"><img src="'+asset(c)+'" alt=""><span>'+esc(c.name)+'</span><input type="checkbox" name="participant" value="'+esc(c.id)+'" '+(preferred.has(c.id)?'checked':'')+'></label>').join('')+'</div>'+scheduleFields()+'<button class="primary" type="submit">安排活动</button></form>');
 $('#activityForm').onsubmit=ev=>{ev.preventDefault();let ids=new FormData(ev.target).getAll('participant');if(!ids.some(id=>S.characters.some(c=>c.id===id&&!isFriend(c))))return notify('至少选择一位居民。');let title=p?.title||$('#customActivity').value.trim();if(!title)return notify('请输入活动名称。');if(oneTimeStory(title))return notify('重要人生故事会自主发生，无需安排。');let duration=Number($('#activityDuration').value),at=scheduledMinute(),place=p?.place||$('#customPlace').value;$('#dialog').close();enqueueActivity(title,{kind:'local',dest:'',stages:[p?.action||title],award:p?.award||'生活小回忆',duration,place,participants:ids},ids,at);save();render()}
}
function queueCards(){let q=activityQueue().filter(q=>q.status==='pending').sort((a,b)=>a.at-b.at);return head('已安排的活动','<span class="tag">'+q.length+' 项</span>')+(q.length?q.map(a=>'<div class="card"><b>'+esc(a.title)+'</b><p class="muted">'+time(a.at)+' · '+esc(S.characters.filter(c=>a.participants.includes(c.id)).map(c=>c.name).join('、'))+'</p><p>'+ (a.at<=S.minute?'等待参与者有空':'等待开始')+'</p><button data-cancel-plan="'+esc(a.id)+'">取消安排</button></div>').join(''):'<div class="card muted">暂无待办活动。可以安排现在或未来的日程。</div>')}

function chooseStory(title,useAI=false){
 if(oneTimeStory(title))return notify('重要人生故事由角色在生活中自主经历，不需要安排。');
 let k=presetMatch(title);if(k&&/旅行|旅游|游玩|出游|ISSID|学会|去|参加/i.test(title)){chooseTrip(k);return}
 let p=plan(title),people=S.characters.filter(c=>!isFriend(c)),preferred=new Set(people.filter(c=>isFamily(c)&&(p.kind!=='travel'||c.familyRole==='pig')).map(c=>c.id));
 openDialog('<h2>为香香城堡开启新的故事</h2><p><b>'+esc(title)+'</b></p><form id="storyForm"><b>参与角色</b><div class="trip-choices">'+people.map(c=>'<label class="trip-person"><img src="'+asset(c)+'" alt=""><span>'+esc(c.name)+'</span><input type="checkbox" name="participant" value="'+esc(c.id)+'" '+(preferred.has(c.id)?'checked':'')+'></label>').join('')+'</div>'+scheduleFields()+'<button class="primary" type="submit">安排故事</button></form>');
 $('#storyForm').onsubmit=ev=>{ev.preventDefault();let ids=new FormData(ev.target).getAll('participant');if(!ids.length)return notify('至少选择1位参与角色。');let at=scheduledMinute();$('#dialog').close();if(useAI&&S.endpoint){startAI(title,ids,at);return}enqueueActivity(title,p,ids,at);save();render()}
}
function chooseTrip(key){
 let p=tripLibrary[key];if(!p)return;let pigs=S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig'),white=ensureXiaobai(),cat=S.characters.find(c=>isFamily(c)&&c.familyRole==='cat');
 let preferred=new Set(pigs.map(c=>c.id));let people=S.characters.filter(c=>!isFriend(c)&&(!p.homeCat||c.id!==cat?.id));
 openDialog('<h2>'+esc(p.title)+'</h2><p class="muted">'+(p.homeCat?'丽江、大理、昆明各7天。西西留守香香城堡，由游戏自动照顾。':p.friend?'主角出行时，好友猪小白会在当地自动会合，无需选择。':'选择一起出发的居民。')+'</p><form id="tripForm"><label>旅行天数'+(p.flex?'<input id="tripDays" type="number" min="1" max="30" value="'+p.days+'" required>':'<b> '+p.days+'天'+(p.days===4?' · 3晚':'')+'</b>')+'</label><div class="trip-choices">'+people.map(c=>'<label class="trip-person"><img src="'+asset(c)+'" alt=""><span>'+esc(c.name)+(eventOf(c)?'（其他事件进行中）':'')+'</span><input type="checkbox" name="traveller" value="'+esc(c.id)+'" '+(preferred.has(c.id)?'checked ':'')+''+'></label>').join('')+'</div>'+scheduleFields()+'<button type="submit" class="primary">安排旅行</button></form>');
 $('#tripForm').onsubmit=ev=>{ev.preventDefault();let ids=new FormData(ev.target).getAll('traveller');if(!ids.length)return notify('至少选择一位居民。');let days=p.flex?Math.max(1,Math.min(30,Number($('#tripDays').value)||p.days)):p.days;let at=scheduledMinute();$('#dialog').close();tab='events';enqueueActivity(p.title,makePreset(key,days,ids),ids,at);save();render()};
}
function nextPresetTime(e){let base=Math.floor(e.minute/1440)*1440;if(e.stage<e.stages.length-1)return base+(e.stage+1)*1440+8*60;return Math.max(e.minute+60,base+(e.stages.length-1)*1440+18*60)}
function tripDailyCare(c,e,h){let phase=e.stages[e.stage];if(h>=23||h<7){c.energy=clamp(c.energy+8);c.action='在旅馆睡觉'}else if(c.hunger<45){c.hunger=clamp(c.hunger+35);c.action='品尝当地美食'}else if(c.energy<30){c.energy=clamp(c.energy+5);c.action='在旅途中休息'}else if(!c.action||/睡觉|休息|美食/.test(c.action)){c.action=phase}c.location='travel'}
function keepCatHome(c){return isFamily(c)&&c.familyRole==='cat'&&S.events.some(e=>e.preset==='yunnan'&&e.status==='active')}
function eventStart(c,title,p,silent=false){let ids=(p.participants||[c.id]).filter(id=>p.kind==='local'||!isFriend(S.characters.find(x=>x.id===id)));if(whiteTripAllowed(p)&&ids.some(id=>S.characters.some(x=>x.id===id&&isFamily(x)&&x.familyRole==='pig')))ids.push(ensureXiaobai().id);let members=S.characters.filter(x=>ids.includes(x.id));if(!members.length||members.some(x=>eventOf(x)))return notify('参与者正在进行其他事件，或好友不能单独开启旅行。');let e={id:uid(),person:c.id,participants:members.map(x=>x.id),title,kind:p.kind,dest:p.dest,stages:p.stages,award:p.award,stage:0,status:'active',next:S.minute+90,visited:[],npcs:[],minute:S.minute,preset:p.preset||'',days:p.days||0,place:p.place||'',duration:p.duration||0};if(e.kind==='local')e.next=S.minute+e.duration;else if(e.preset)e.next=nextPresetTime(e);S.events.unshift(e);for(let x of members){x.event=e.id;x.action=e.stages[0];x.location=e.kind==='local'?e.place:'travel'}if(e.preset==='yunnan'){let cat=S.characters.find(x=>isFamily(x)&&x.familyRole==='cat');if(cat&&!ids.includes(cat.id)){cat.location='castle';cat.action='在家留守，等猪猪们回来';log(cat.name+'留在香香城堡，开启独立生活。')}}log(members.map(x=>x.name).join('、')+'开始活动：'+title);if(!silent){view='follow';save();render()}return e}
function finishEvent(e,cancelled=false){let members=eventMembers(e);e.status=cancelled?'cancelled':'done';e.completed=S.minute;for(let c of members){c.event=null;if(e.kind==='local'){c.location=e.place;c.action='结束'+e.title;if(!cancelled){c.mood=clamp(c.mood+(e.autoCouple?4:8));if(/吃饭|做饭/.test(e.title))c.hunger=clamp(c.hunger+35)}}else if(isXiaobai(c)){returnWhite(c);log(c.name+'回到上海。')}else if(isXiaozhai(c)){returnZhai(c)}else if(isMoli(c)){c.location='moli-away';c.citySpot='home';c.action='返回东京';c.visitUntil=0}else{c.location='castle';c.action=cancelled?'回到家中':'整理回忆'}if(!cancelled&&!isMemoryTitle(e.title)){if(e.kind!=='local')award(c,e.award+' · '+e.title,'完成活动「'+e.title+'」。');else if(S.events.filter(q=>q.status==='done'&&q.kind==='local'&&q.title===e.title&&(q.participants||[q.person]).includes(c.id)).length>=66)award(c,e.award+' · '+e.title,'累计完成66次「'+e.title+'」。')}}if(!cancelled){memoryFromEvent(e);recordCoupleJoy(e,members);for(let i=0;i<members.length;i++)for(let j=i+1;j<members.length;j++)relation(members[i],members[j],e.autoCouple?2:8);if(e.preset==='yunnan'){let cat=S.characters.find(x=>isFamily(x)&&x.familyRole==='cat');if(cat){award(cat,'城堡小管家','独自在香香城堡度过云南旅行期间的日常。');log(members.map(x=>x.name).join('、')+'回到家，与西西团聚。')}}}log(members.map(x=>x.name).join('、')+(cancelled?'结束了':'完成了')+'「'+e.title+'」。')}
function advanceEvent(c,e,reason){if(e.status!=='active')return;let members=eventMembers(e),oldCity=eventCity(e);e.stage++;for(let p of members){p.mood=clamp(p.mood+4);p.skill=clamp(p.skill+2)}if(e.stage>=e.stages.length){finishEvent(e);return}e.next=e.preset?nextPresetTime(e):S.minute+90;if(eventCity(e)!==oldCity){e.current=null;e.nextExplore=0;e.npcs=[];log('旅行队伍抵达'+eventCity(e)+'。')}for(let p of members)p.action=e.stages[e.stage];if(e.preset){for(let i=0;i<members.length;i++)for(let j=i+1;j<members.length;j++)relation(members[i],members[j],1);if(e.preset==='yunnan'&&e.stage%7===0)for(let p of members)award(p,oldCity+'旅行纪念','完成'+oldCity+'的7日旅程。')}log(members.map(p=>p.name).join('、')+'：'+e.stages[e.stage]+(reason?'（'+reason+'）':''))}
function playfulCat(c){c.location='castle';if(S.minute%60===0||!['追逐小玩具','在沙发上蹦蹦跳跳','偷偷拨弄桌上的东西','钻进角落玩捉迷藏','在地毯上打滚'].includes(c.action)){let actions=['追逐小玩具','在沙发上蹦蹦跳跳','偷偷拨弄桌上的东西','钻进角落玩捉迷藏','在地毯上打滚'];c.action=pick(actions);let f=c.room.find(x=>x.type==='toy');if(f&&c.action===actions[0])c.lastFurniture=f.id;c.mood=clamp(c.mood+2)}c.energy=clamp(c.energy-.3)}
function sharedCoupleMoment(c){
 let [a,b]=couple();if(!a||!b||![a.id,b.id].includes(c.id)||coupleState().active)return null;
 let e=eventOf(a);if(!e||e!==eventOf(b)||e.status!=='active'||!sameSite(a,b)&&e.kind!=='travel')return null;
 if([a,b].some(p=>p.hunger<32||p.energy<28||p.mood<45||/睡觉|熟睡|睡眠/.test(p.action||'')))return null;
 if(catLife().active&&[a.id,b.id].includes(catLife().active.person))return null;
 let text=e.title+' '+a.action+' '+b.action,key=/吃|喝|料理|咖啡/.test(text)?'satisfied':/学习|研究|论文|古琴|读书|地图|布置|照片/.test(text)?'focused':/电影|游戏|玩耍|庆祝/.test(text)?'excited':/散步|旅行|探索/.test(text)?'joy':'content';
 return {e,key,motion:/吃|喝|料理|咖啡/.test(text)?'munch':/学习|研究|论文|古琴|读书|地图|布置|照片/.test(text)?'think':/游戏|玩耍|庆祝/.test(text)?'hop':/散步|旅行|探索/.test(text)?'turn':/电影/.test(text)?'sway':'idle'}
}
function coupleTogetherTick(h,weekday){if(S.characters.some(c=>isFamily(c)&&kayoAttend(c)))return;
 let [a,b]=couple();if(!a||!b)return;
 let s=S.coupleTogether??={day:-1,count:0,next:0,last:''},day=Math.floor(S.minute/1440);
 if(s.day!==day){s.day=day;s.count=0}
 if(s.count>=2||S.minute<s.next||S.minute%30!==0||coupleState().active||catLife().active)return;
 if(weekday?(h<18.3||h>=21.5):(h<9||h>=21.5))return;
 if([a,b].some(p=>eventOf(p)||!['castle','park','market','cafe'].includes(p.location)||p.energy<36||p.hunger<26||/睡觉|下班|上课|工作|通勤/.test(p.action)))return;
 let keys=h>=18&&h<20?['meal','meal','cook','movie','game','cafe','cake','read','share']:h>=11&&h<13?['meal','cook','cafe','dessert']:['stroll','cafe','shopping','movie','game','cook','qin','smallMap','furniture','photos','read','share','dessert','cake'];
 if(coffeeReady(b,h)&&coffeeReady(a,h))keys.push('cafe','cafe');else keys=keys.filter(k=>k!=='cafe');if(s.last&&keys.some(k=>k!==s.last))keys=keys.filter(k=>k!==s.last);
 let env=environment(S.minute,'community');if(['downpour','thunderstorm','heavy-snow'].includes(env.weather))keys=keys.filter(k=>k!=='stroll'&&k!=='shopping');
 let key=pick(keys),p=localActivities[key],duration=Math.min(p.duration,90);
 if(activityQueue().some(q=>q.status==='pending'&&q.at<=S.minute+duration+20&&(q.plan?.participants||q.participants||[]).some(id=>id===a.id||id===b.id)))return;
 if(Math.random()>(weekday?.42:.29))return;
 let e=eventStart(a,p.title,{kind:'local',place:p.place,duration,stages:[p.action],award:p.award,participants:[a.id,b.id]},true);
 if(e){e.autoCouple=true;if(key==='cafe'){e.person=b.id;a.lastCoffee=b.lastCoffee=S.minute;log(b.name+'提议和'+a.name+'一起喝杯咖啡。')}s.count++;s.last=key;s.next=S.minute+duration+180;log('两只猪猪决定抽出一点时间，一起'+p.title.replace(/^一起/,'')+'。')}
}
function tick(){S.minute+=10;kayoTick();processActivities();let h=S.minute%1440/60,day=Math.floor(S.minute/1440)%7;for(let c of S.characters){c.energy=clamp(c.energy-(h>=23||h<7?0:1.1));c.hunger=clamp(c.hunger-.8);if(kayoAttend(c)){if(isKayoResident(c)&&c.kayoOuting){endKayoOuting(c,true)}kayoMeetingRoutine(c);continue}if(isKayoResident(c)&&!eventOf(c)){kayoResidentTick(c,h);continue}if(c.kayoGuestUntil>S.minute&&!eventOf(c)){c.location='kayo';c.kayoSpot='lounge';c.kayoZone=['sofa','books','dining'][Math.floor((S.minute+13*kayoIndex(c))/40)%3];c.action=c.kayoZone==='books'?'阅读':c.kayoZone==='dining'?'喝茶':'和朋友聊天休息';c.energy=clamp(c.energy+2);continue}if(c.location==='kayo'&&!isKayoResident(c)&&!eventOf(c)){restoreKayoGuest(c)}if(isYiw(c)){yiwanTick(c,h);continue}let e=eventOf(c);if(e){if(e.kind==='local'){c.location=e.place;c.action=isMoli(c)&&/吃饭|做饭|聚餐/.test(e.title)?moliMeal(c,e.id,e.stages[0]):e.stages[0];if(S.minute>=e.next)finishEvent(e);continue}if(e.preset)tripDailyCare(c,e,h);if(S.minute>=e.next)advanceEvent(c,e,'自主推进');if(e.status==='active')autoExplore(e,c,h);continue}if(isXiaobai(c)){xiaobaiTick(c,h);continue}if(isXiaozhai(c)){xiaozhaiTick(c,h);continue}if(isMoli(c)){moliTick(c,h);continue}if(isPengpeng(c)){hamsterTick(c,h);continue}if(isSalt(c)){saltRoutine(c,h,day<5);continue}if(isMalai(c)){malaiRoutine(c,h,day<5);continue}if(campusRoutine(c,h,day<5))continue;if(keepCatHome(c)){c.location='castle';if(h>=23||h<7||c.energy<30){c.action='睡觉';c.lastFurniture=sleepFurniture(c)?.id??null;c.energy=clamp(c.energy+8)}else if(c.hunger<45){c.action='吃饭';c.hunger=clamp(c.hunger+35)}else{let options=c.room.filter(f=>canUse(c,f)&&['catbed','toy','sofa','plant','table'].includes(f.type));if(options.length&&Math.random()<.22)use(c,pick(options));else if(c.personality.includes('调皮')&&Math.random()<.35)playfulCat(c);else c.action='在家守候猪猪们';c.mood=clamp(c.mood+.3)}continue}
let student=c.job==='学生',researcher=c.job==='社会心理学家',work=c.job!=='无业'&&!student&&c.job!=='自由职业',start=9-c.commute/60,end=(student?15:17)+c.commute/60,weekday=day<5;let prev=c.action;if(S.minute%1440===480){if(day===5){log(c.name+'迎来了社区周末集市。');c.mood=clamp(c.mood+3)}if(day===6){log(c.name+'开启了悠闲的周日。');c.energy=clamp(c.energy+5)}}
if(h>=23||h<7||c.energy<15){c.location='castle';c.action='睡觉';c.lastFurniture=sleepFurniture(c)?.id??null;c.energy=clamp(c.energy+5+c.rest/30)}
else if(c.hunger<38||(h>=12&&h<12.3)){c.location='castle';c.hunger=clamp(c.hunger+35);c.action='吃饭';if(prev!==c.action)log(c.name+pick(foods)+'。')}
else if(weekday&&(work||student)&&h>=start&&h<9){c.location='station';c.action=student?'去学校上课':researcher?'前往大学研究室':'前往工作地点'}
else if(weekday&&work&&h>=9&&h<17){c.location='office';c.action=researcher?['阅读心理学文献','设计心理学实验','分析研究数据','撰写学术论文','与研究伙伴讨论'][Math.min(4,Math.floor((h-9)/1.6))]:'认真工作';c.skill=clamp(c.skill+.2);if(h>=16+50/60&&h<17)c.coins+=30}
else if(weekday&&work&&h>=17&&h<end){c.location='station';c.action='下班回家'}
else if(student&&weekday&&h>=9&&h<15){c.location='office';c.action=h<11?'在学校上课':h<13?'复习课堂笔记':'学习与完成作业';c.skill=clamp(c.skill+.4)}
else if(student&&weekday&&h>=15&&h<end){c.location='station';c.action='放学回家'}
else if(isFamily(c)&&c.familyRole==='cat'&&c.personality.includes('调皮')&&Math.random()<.55){playfulCat(c)}
else if(Math.random()<(c.order+30)/260||c.energy<40){c.location='castle';let choices=c.room.filter(f=>canUse(c,f)&&(!coffeeFurniture(f)||coffeeReady(c,h))&&Math.random()<Math.min(1,pref(c,f).freq/100*(coffeeFurniture(f)?coffeePreference(c):1)));if(choices.length){let score=f=>pref(c,f).love+Math.random()*45+(coffeeFurniture(f)?(coffeePreference(c)-1)*24:0)+((/阅读|学习|书/.test(c.preference)&&['desk','shelf'].includes(f.type))||(/睡觉|休息/.test(c.preference)&&['bed','catbed','sofa'].includes(f.type))||(/美食|吃|烹饪/.test(c.preference)&&['kitchen','table'].includes(f.type))?25:0);let f=choices.map(f=>({f,s:score(f)})).sort((a,b)=>b.s-a.s)[0].f;use(c,f)}else{c.action='独处休息';c.energy=clamp(c.energy+3)}}
else{let spots=c.curiosity>60?['park','market','cafe']:['castle','park','cafe'];if(/散步|自然|运动/.test(c.preference))spots.push('park','park');if(/咖啡|美食|吃/.test(c.preference))spots.push('cafe','market');if(/宅|独处|阅读/.test(c.preference))spots.push('castle','castle');if(coffeeReady(c,h)&&coffeePreference(c)>1)spots.push('cafe','cafe','cafe');if(!coffeeReady(c,h))spots=spots.filter(s=>s!=='cafe');c.location=pick(weatherChoices(spots.length?spots:['castle'],'community'));c.action=({park:'在花园散步',market:'买生活用品',cafe:'喝咖啡',castle:'在家放松'})[c.location];c.mood=clamp(c.mood+2+(c.location==='cafe'?coffeePreference(c):0));if(c.location==='cafe')c.lastCoffee=S.minute;if(c.location==='market')c.coins=Math.max(0,c.coins-2)}
if(prev!==c.action&&Math.random()<.38)log(c.name+'：'+c.action+'。');if(Math.random()<.008*(.5+c.curiosity/100)){let t=pick(['收到一张意外的明信片','发现社区的新活动','帮助迷路的小朋友','找到很久没见的旧物']);log(c.name+t+'。');c.mood=clamp(c.mood+7);award(c,'生活小惊喜',t)}}
for(let i=0;i<S.characters.length;i++)for(let j=i+1;j<S.characters.length;j++){let a=S.characters[i],b=S.characters[j];if(!a.event&&!b.event&&sameSite(a,b)&&a.action!=='睡觉'&&b.action!=='睡觉'&&Math.random()<(a.social+b.social)/1800)interact(a,b)}relationshipTick();catMischiefTick();zhaiCatTick();malaiFriendshipTick(h,day<5);coupleTogetherTick(h,day<5);autonomousMilestones(h);for(let c of S.characters)refreshFeeling(c)}
function step(n){for(let i=0;i<n;i++)tick();save();renderDynamic()}

/* Back views are individual drawings, keeping the front silhouette and costume. */
const rearDetails={
 pig1:'<path d="M49 139 Q45 111 62 98 L98 98 Q118 113 112 139Z" fill="#ffc28e"/><path d="M37 52 Q13 43 20 34 Q42 38 48 23 Q56 17 65 33 Q83 26 103 33 Q112 21 119 27 Q129 39 148 35 Q146 49 124 57 Q135 76 119 96 Q104 115 80 113 Q41 114 30 89 Q23 71 37 52Z" fill="#ffc18d"/><path d="M82 126q15-12 19-3 1 8-8 6-6-3 1-8" fill="none"/>',
 pig2:'<path d="M39 45 Q21 34 25 22 Q40 18 55 32 Q85 25 115 36 Q132 22 140 29 L132 53 Q145 65 137 84 L128 101 Q133 122 116 133 L47 133 Q29 123 34 100 Q16 87 25 72 Q24 53 39 45Z" fill="#ffe0c4"/><path d="M43 111q-10 12 1 19m73-19q10 12-1 19" fill="none" stroke="#d5a58c"/><path d="M77 119q10-13 16-5 3 7-6 8-7-1-3-7" fill="none"/>',
 cat:'<path d="M49 140 Q38 112 57 92 L102 94 Q118 113 112 140Z" fill="#f9d992"/><path d="M39 65 L45 19 Q48 16 65 41 Q81 35 97 40 L114 18 Q120 37 124 62 Q137 85 117 101 Q80 122 47 99 Q29 86 39 65Z" fill="#ffdb88"/><path d="M65 41l7 16m9-17v20m10-18-4 15M46 65l10 5m64-5-10 5M51 117l10 4m49-4-10 4" fill="none" stroke="#b78751"/><path d="M82 137Q111 120 128 129Q144 137 129 144Q118 146 112 139" fill="#f5ce77"/><path d="M115 127l-3 9m14-8-4 10" stroke="#b78751" fill="none"/><path d="M63 111q17 7 35 0" fill="none" stroke="#60906a" stroke-width="5"/>',
 hamster:'<path d="M42 55Q18 42 26 24Q35 10 51 20Q63 29 61 44M102 44Q110 17 128 21Q143 26 134 44L119 57" fill="#a78063"/><path d="M47 96Q34 111 39 133Q43 145 80 144Q117 145 122 132Q128 109 112 94Z" fill="#f5c78b"/><path d="M35 58Q31 40 51 32Q70 24 80 30Q105 25 121 42Q134 55 129 76Q137 97 113 108Q81 120 49 107Q23 98 30 78Z" fill="#f5cc94"/><path d="M59 42q-12 7-15 19m55-19q15 8 18 20M55 119q-5 9-3 15m52-15q5 9 3 15" stroke="#d9aa72" fill="none"/><ellipse cx="80" cy="139" rx="7" ry="5" fill="#f3d3ad"/>',
 whitepig:'<path d="M53 99Q40 110 36 138Q80 150 124 138Q120 110 105 99Z" fill="#e7a6b7"/><path d="M50 122Q80 136 110 122" fill="none" stroke="#fff1e3" stroke-width="4"/><path d="M38 50Q14 40 24 24Q40 20 55 34Q80 26 105 34Q124 18 138 31Q145 45 124 54Q140 82 121 100Q106 115 80 114Q47 114 31 94Q19 73 38 50Z" fill="#fff3e8"/><g transform="translate(160 0) scale(-1 1)"><path d="M102 31Q87 16 91 10Q102 5 112 24Q123 4 135 10Q143 20 119 32Z" fill="#de8da9" stroke="#9e5c72"/><circle cx="112" cy="26" r="6" fill="#edb2c0" stroke="#9e5c72"/></g><path d="M80 129q10-11 16-4 3 8-6 8-7-1-2-7" fill="none"/>',
 zhaipig:'<path d="M47 100Q34 114 35 139Q80 150 125 139Q123 115 111 100Z" fill="#9ab8a2"/><path d="M36 48Q16 33 25 25Q38 20 52 34Q80 25 107 34Q127 20 138 29Q144 41 125 53Q138 79 125 95Q111 115 80 114Q45 114 32 95Q20 75 36 48Z" fill="#f7cfad"/><path d="M53 40Q63 29 73 32M75 32Q86 24 96 34" fill="none"/><rect x="57" y="113" width="46" height="28" rx="8" fill="#c4a181"/><path d="M65 114v-5m30 5v-5M63 125h34m-21 0v8" stroke="#8b6b52" fill="none"/>',
 molipig:'<path d="M48 100Q35 116 36 139Q80 149 124 139Q122 115 110 100Z" fill="#c4b9db"/><path d="M36 48Q16 32 25 25Q39 20 52 34Q80 25 107 34Q127 20 138 29Q144 42 125 53Q139 80 125 96Q110 115 80 114Q45 114 32 95Q20 75 36 48Z" fill="#f8d8bf"/><g transform="translate(160 0) scale(-1 1)" fill="#fff9e8" stroke="#a58f7c" stroke-width="1.7"><circle cx="111" cy="25" r="6"/><circle cx="121" cy="25" r="6"/><circle cx="116" cy="17" r="6"/><circle cx="116" cy="32" r="6"/><circle cx="116" cy="25" r="4" fill="#e4c278"/></g><path d="M55 119q25 12 50 0" fill="none" stroke="#fff3e4" stroke-width="4"/><path d="M78 132q10-9 15-3 1 7-6 6-5-2-1-6" fill="none"/>',
 salt:'<path d="M60 121h17v22H57Zm23 0h17l3 22H83Z" fill="#677487"/><path d="M57 141h21v6H53q-3-4 4-6Zm26 0h19q7 2 5 6H82Z" fill="#65574f"/><path d="M54 101Q64 96 80 96T106 101L116 124 104 129 99 120V133H61V120L56 129 44 124Z" fill="#7188a8"/><path d="M80 109v23M62 110l18 5 18-5" fill="none" stroke="#52667e" stroke-width="2"/><ellipse cx="35" cy="69" rx="9" ry="15" fill="#f3cda9"/><ellipse cx="125" cy="69" rx="9" ry="15" fill="#f3cda9"/><path d="M36 43Q34 19 80 18T124 43V76Q122 108 80 109Q38 108 36 76Z" fill="#f8d6b1"/><path d="M34 56Q22 49 30 31Q34 17 51 12Q69 3 91 9Q110 9 123 23Q140 29 127 59L124 79Q118 101 80 103Q42 101 36 79Z" fill="#353334"/><path d="M48 31q15-14 37-13M68 36q17-15 36-13M72 91l8 5 8-5" fill="none" stroke="#57504a" stroke-width="2"/>',
 other:'<path d="M44 140 Q39 110 60 99 H100 Q120 112 116 140Z" fill="#b8d8d0"/><path d="M44 50 Q19 48 28 26 Q39 15 55 34 Q80 26 105 34 Q123 13 135 29 Q145 49 119 54 Q137 95 103 108 Q80 119 56 108 Q24 95 44 50Z" fill="#dbc4a7"/><path d="M58 117q22 12 44 0" fill="none" stroke="#7da79a"/>'
};
const rearCache=new Map();
function rearSVG(kind){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><g stroke="#59453e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="80" cy="143" rx="45" ry="7" fill="#a88c73" opacity=".17" stroke="none"/>'+(rearDetails[kind]||rearDetails.other)+'</g></svg>'}
function rearAsset(kind){if(!rearCache.has(kind))rearCache.set(kind,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(rearSVG(kind)));return rearCache.get(kind)}
function flipPortrait(c,state=faceState(c)){return '<span class="flip-portrait" aria-hidden="true"><span class="flip-rotor"><img class="flip-front" src="'+faceAsset(c.kind,state)+'" alt=""><img class="flip-back" src="'+rearAsset(c.kind)+'" alt=""></span></span>'}
function characterPicture(c,alt=''){return motionFor(c)==='flip'?flipPortrait(c):'<img src="'+asset(c)+'" alt="'+esc(alt)+'">'}
function flipOpportunity(c,k){
 if(!['joy','excited','playful','curious','content','satisfied','happy'].includes(k)||/学习|工作|研究|实验|论文|睡|通勤|搭车|吃|喝|跑轮|梳理|躲|安慰/.test(c.action||''))return false;
 let seed=Array.from(String(c.id)).reduce((n,x)=>(Math.imul(n,31)+x.codePointAt(0))>>>0,17);
 // One short opportunity per two game hours, staggered independently for each character.
 return (Math.floor(S.minute/10)+seed%12)%12===0
}

function motionFor(c){
 let a=c.action||'',k=emotionOf(c).kind;
 let shared=sharedCoupleMoment(c);if(shared&&!['upset','angry','irritated','sad','anxious','tired','hungry','comfort','happy','sleep'].includes(k))return shared.motion;
 if(!isKayoResident(c)&&flipOpportunity(c,k))return 'flip';
 if(['sleep','upset','angry','irritated','comfort','happy','sad','anxious','tired','hungry','surprised'].includes(k))return motionByFeeling(c,k);
 if(c.kind==='cat'){if(/打滚/.test(a))return 'cat-roll';if(/跳|玩具|玩耍|捉迷藏/.test(a))return 'cat-pounce';if(/拨弄|探索/.test(a))return 'cat-peek'}
 if(c.kind==='hamster'){if(/跑轮/.test(a))return 'hamster-run';if(/梳理|藏食|啃/.test(a))return 'hamster-sniff';if(/躲|探出脑袋/.test(a))return 'hamster-hide'}
 if(/吃|喝|用餐|做饭|料理/.test(a))return 'munch';
 if(/学习|工作|复习|阅读|看书|研究|实验|论文|数据/.test(a)&&!['bored','excited','playful'].includes(k))return 'think';
 if(k!=='content')return motionByFeeling(c,k);
 if(/跳|游戏|玩耍|小玩具|庆祝|团聚/.test(a))return motionByFeeling(c,'excited');
 if(/拨弄|逛街|探索|散步|购物|买东西/.test(a))return 'turn';
 if(/聊天|讨论|相聚|拜访|做客|见面/.test(a))return 'wave';
 if(/通勤|搭车|上学|回家/.test(a))return 'sway';
 return 'idle'
}
function shortActionText(c){
 let a=c.action||'休息中',e=emotionOf(c);
 if(e?.kind==='upset')return '小情绪';if(e?.kind==='comfort')return '哄哄中';if(e?.kind==='happy')return e.label;if(e.kind==='hungry')return '肚子饿了';
 let rules=[[/睡觉|睡眠/,'睡觉中'],[/上课|学习|复习|作业/,'学习中'],[/心理学|研究|实验|论文|数据/,'做研究'],[/工作|上班/,'工作中'],[/通勤|搭车|去学校|放学|下班/,'通勤中'],[/做饭|料理/,'做饭中'],[/吃|用餐/,'吃饭中'],[/咖啡|喝茶/,'喝咖啡/茶'],[/散步/,'散步中'],[/玩具|玩耍|打滚|跳|捉迷藏|拨弄/,'玩耍中'],[/购物|买东西|逛街|商店/,'逛街中'],[/聊天|相聚|拜访|见面|做客/,'和朋友相聚'],[/休息|放松/,'休息中'],[/探索/,'探索中']];
 for(let [r,t] of rules)if(r.test(a))return t;
 return Array.from(a).length>8?Array.from(a).slice(0,7).join('')+'…':a
}
const faceTemplates={"pig1":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"49\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M49 139 Q45 111 62 98 L98 98 Q118 113 112 139\" fill=\"#ffc28e\"/><path d=\"M37 52 Q13 43 20 34 Q42 38 48 23 Q56 17 65 33 Q83 26 103 33 Q112 21 119 27 Q129 39 148 35 Q146 49 124 57 Q135 76 119 96 Q104 115 80 113 Q41 114 30 89 Q23 71 37 52Z\" fill=\"#ffc18d\"/><ellipse cx=\"83\" cy=\"78\" rx=\"22\" ry=\"15\" fill=\"#f4a873\"/><ellipse cx=\"75\" cy=\"77\" rx=\"2.6\" ry=\"4\" fill=\"#59453e\" stroke=\"none\"/><ellipse cx=\"90\" cy=\"77\" rx=\"2.6\" ry=\"4\" fill=\"#59453e\" stroke=\"none\"/><ellipse cx=\"47\" cy=\"76\" rx=\"8\" ry=\"5\" fill=\"#ee947b\" stroke=\"none\" opacity=\".65\"/><ellipse cx=\"115\" cy=\"77\" rx=\"8\" ry=\"5\" fill=\"#ee947b\" stroke=\"none\" opacity=\".65\"/></g></svg>","pig2":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"51\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M39 45 Q21 34 25 22 Q40 18 55 32 Q85 25 115 36 Q132 22 140 29 L132 53 Q145 65 137 84 L128 101 Q133 122 116 133 L47 133 Q29 123 34 100 Q16 87 25 72 Q24 53 39 45Z\" fill=\"#ffe0c4\"/><ellipse cx=\"82\" cy=\"68\" rx=\"18\" ry=\"12\" fill=\"#f7c6ad\"/><path d=\"M76 66l0 4m12-4v4\" fill=\"none\"/><path d=\"M43 126 Q25 122 30 101 Q34 85 42 76 L48 81 L54 77 Q66 101 61 119 Q55 132 43 126Z M117 126 Q101 129 98 112 Q96 93 106 81 L112 86 L119 80 Q134 97 131 115 Q128 126 117 126Z\" fill=\"#ffebd7\"/><path d=\"M39 83l8 7 7-8m52 6 6 5 7-9\" stroke=\"#b4784c\" fill=\"none\"/></g></svg>","cat":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"45\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M49 119 Q18 104 20 124 Q22 141 55 137\" fill=\"#f5ce77\"/><path d=\"M49 140 Q38 112 57 92 L102 94 Q118 113 112 140Z\" fill=\"#f9d992\"/><path d=\"M39 65 L45 19 Q48 16 65 41 Q81 35 97 40 L114 18 Q120 37 124 62 Q137 85 117 101 Q80 122 47 99 Q29 86 39 65Z\" fill=\"#ffdb88\"/><path d=\"M40 78 Q59 65 79 81 Q102 67 123 79 Q123 105 83 109 Q45 109 40 78Z\" fill=\"#fff9e6\" stroke=\"none\"/><path d=\"M66 43l5 13m10-15v14m10-12-3 12M43 63l11 5m65-6-12 6M77 82l5 3 5-3M82 85v5M48 85l-12-2m13 8-11 3M116 85l12-2m-13 8 11 3\" fill=\"none\"/><path d=\"M63 113l13-5 7 8 9-8 12 5-10 12-12-7-11 7Z\" fill=\"#60906a\" stroke=\"#426749\"/><circle cx=\"83\" cy=\"119\" r=\"5\" fill=\"#d97066\" stroke=\"none\"/></g></svg>","whitepig":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><ellipse cx=\"80\" cy=\"143\" rx=\"47\" ry=\"7\" fill=\"#a88c73\" opacity=\".17\"/><g stroke=\"#59453e\" stroke-width=\"3.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M53 99Q40 110 36 138Q80 150 124 138Q120 110 105 99Z\" fill=\"#e7a6b7\"/><path d=\"M50 122Q80 136 110 122\" fill=\"none\" stroke=\"#fff1e3\" stroke-width=\"4\"/><path d=\"M38 50Q14 40 24 24Q40 20 55 34Q80 26 105 34Q124 18 138 31Q145 45 124 54Q140 82 121 100Q106 115 80 114Q47 114 31 94Q19 73 38 50Z\" fill=\"#fff3e8\"/><path d=\"M27 28Q41 28 50 39M113 37Q127 28 135 32\" stroke=\"#eeb8b0\" stroke-width=\"6\" fill=\"none\"/><ellipse cx=\"80\" cy=\"77\" rx=\"22\" ry=\"15\" fill=\"#f2c4be\"/><path d=\"M73 75v4m14-4v4\" stroke-width=\"3\"/><ellipse cx=\"43\" cy=\"78\" rx=\"9\" ry=\"5\" fill=\"#f3b3b8\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"78\" rx=\"9\" ry=\"5\" fill=\"#f3b3b8\" stroke=\"none\"/><path d=\"M102 31Q87 16 91 10Q102 5 112 24Q123 4 135 10Q143 20 119 32Z\" fill=\"#de8da9\" stroke=\"#9e5c72\"/><circle cx=\"112\" cy=\"26\" r=\"6\" fill=\"#edb2c0\" stroke=\"#9e5c72\"/><path d=\"M50 111q-10 8-5 18m65-18q10 8 5 18\" fill=\"none\"/></g></svg>","zhaipig":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><ellipse cx=\"80\" cy=\"143\" rx=\"46\" ry=\"7\" fill=\"#a88c73\" opacity=\".19\"/><g stroke=\"#61483d\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M47 100Q34 114 35 139Q80 150 125 139Q123 115 111 100Z\" fill=\"#9ab8a2\"/><path d=\"M61 107L80 121 99 107\" fill=\"#fff5e4\"/><path d=\"M42 111Q32 117 22 104L15 92M118 112q11 6 18-10\" fill=\"none\" stroke=\"#61483d\" stroke-width=\"5\"/><path d=\"M36 48Q16 33 25 25Q38 20 52 34Q80 25 107 34Q127 20 138 29Q144 41 125 53Q138 79 125 95Q111 115 80 114Q45 114 32 95Q20 75 36 48Z\" fill=\"#f7cfad\"/><path d=\"M28 28Q40 28 49 39M113 39Q125 28 134 31\" fill=\"none\" stroke=\"#edaa9a\" stroke-width=\"5\"/><ellipse cx=\"80\" cy=\"78\" rx=\"22\" ry=\"15\" fill=\"#efa8a1\"/><path d=\"M73 76v4m14-4v4\" fill=\"none\"/><ellipse cx=\"43\" cy=\"80\" rx=\"10\" ry=\"5\" fill=\"#f29c91\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"80\" rx=\"10\" ry=\"5\" fill=\"#f29c91\" stroke=\"none\"/><path d=\"M53 40Q63 29 73 32M75 32Q86 24 96 34\" fill=\"none\"/><rect x=\"101\" y=\"113\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#fff1d7\"/><path d=\"M107 120h9m-9 5h9\" stroke-width=\"2\"/></g></svg>","molipig":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><ellipse cx=\"80\" cy=\"143\" rx=\"46\" ry=\"7\" fill=\"#a88c73\" opacity=\".18\"/><g stroke=\"#61483d\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M48 100Q35 116 36 139Q80 149 124 139Q122 115 110 100Z\" fill=\"#c4b9db\"/><path d=\"M55 111q25 15 50 0\" fill=\"none\" stroke=\"#fff3e4\" stroke-width=\"4\"/><path d=\"M36 48Q16 32 25 25Q39 20 52 34Q80 25 107 34Q127 20 138 29Q144 42 125 53Q139 80 125 96Q110 115 80 114Q45 114 32 95Q20 75 36 48Z\" fill=\"#f8d8bf\"/><path d=\"M28 28Q40 28 49 39M113 39Q125 28 134 31\" stroke=\"#e9aaa5\" stroke-width=\"5\" fill=\"none\"/><ellipse cx=\"80\" cy=\"78\" rx=\"22\" ry=\"15\" fill=\"#f1b6ae\"/><path d=\"M73 76v4m14-4v4\" fill=\"none\"/><ellipse cx=\"43\" cy=\"80\" rx=\"9\" ry=\"5\" fill=\"#edaaa7\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"80\" rx=\"9\" ry=\"5\" fill=\"#edaaa7\" stroke=\"none\"/><g fill=\"#fff9e8\" stroke=\"#a58f7c\" stroke-width=\"1.7\"><circle cx=\"111\" cy=\"25\" r=\"6\"/><circle cx=\"121\" cy=\"25\" r=\"6\"/><circle cx=\"116\" cy=\"17\" r=\"6\"/><circle cx=\"116\" cy=\"32\" r=\"6\"/><circle cx=\"116\" cy=\"25\" r=\"4\" fill=\"#e4c278\"/></g></g></svg>","other":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"44\" ry=\"8\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M44 140 Q39 110 60 99 H100 Q120 112 116 140\" fill=\"#b8d8d0\"/><path d=\"M44 50 Q19 48 28 26 Q39 15 55 34 Q80 26 105 34 Q123 13 135 29 Q145 49 119 54 Q137 95 103 108 Q80 119 56 108 Q24 95 44 50Z\" fill=\"#dbc4a7\"/><ellipse cx=\"80\" cy=\"86\" rx=\"24\" ry=\"17\" fill=\"#f7e5ce\" stroke=\"none\"/><path d=\"M75 81l5 4 5-4M80 85v5\" fill=\"none\"/></g></svg>","hamster":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"143\" rx=\"42\" ry=\"7\" fill=\"#a88c73\" opacity=\".17\" stroke=\"none\"/><path d=\"M42 55Q18 42 26 24Q35 10 51 20Q63 29 61 44M102 44Q110 17 128 21Q143 26 134 44L119 57\" fill=\"#a78063\"/><path d=\"M31 28Q36 20 47 27M114 29Q124 23 130 31\" stroke=\"#d0a08c\" stroke-width=\"5\" fill=\"none\"/><path d=\"M47 96Q34 111 39 133Q43 145 80 144Q117 145 122 132Q128 109 112 94Z\" fill=\"#f5c78b\"/><path d=\"M58 108Q80 98 103 109L105 136Q80 145 55 136Z\" fill=\"#ffe8c4\" stroke=\"none\"/><path d=\"M35 58Q31 40 51 32Q70 24 80 30Q105 25 121 42Q134 55 129 76Q137 97 113 108Q81 120 49 107Q23 98 30 78Z\" fill=\"#f5cc94\"/><path d=\"M36 83Q46 69 64 76Q80 82 96 76Q114 69 124 83Q121 107 80 109Q39 107 36 83Z\" fill=\"#ffeacb\" stroke=\"none\"/><ellipse cx=\"43\" cy=\"85\" rx=\"7\" ry=\"4.5\" fill=\"#edaf96\" opacity=\".7\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"85\" rx=\"7\" ry=\"4.5\" fill=\"#edaf96\" opacity=\".7\" stroke=\"none\"/><path d=\"M72 79Q80 75 88 79L80 86Z\" fill=\"#e99e98\" stroke=\"#b77b70\" stroke-width=\"2\"/><path d=\"M80 86v5\" fill=\"none\" stroke-width=\"2.5\"/><path d=\"M35 84l-10-2m10 8-10 2m100-8 10-2m-10 8 10 2\" stroke=\"#b28a6e\" stroke-width=\"1.8\"/><path d=\"M49 109Q56 101 68 108L79 115Q75 125 65 122Q53 118 49 109ZM110 109Q104 101 92 108L81 115Q85 125 95 122Q107 118 110 109Z\" fill=\"#f7c4ae\" stroke-width=\"2.5\"/><path d=\"M57 111l9 5m37-5-9 5\" stroke=\"#ce9584\" stroke-width=\"1.6\"/><path d=\"M45 138Q53 133 65 138l3 6H44Zm48 0Q104 133 115 138l1 6H92Z\" fill=\"#f6c3ae\" stroke-width=\"2.5\"/></g></svg>"};
faceTemplates.salt="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 160\"><g stroke=\"#59453e\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><ellipse cx=\"80\" cy=\"146\" rx=\"35\" ry=\"5\" fill=\"#987e68\" opacity=\".15\" stroke=\"none\"/><path d=\"M60 121h17v22H57Zm23 0h17l3 22H83Z\" fill=\"#677487\"/><path d=\"M57 141h21v6H53q-3-4 4-6Zm26 0h19q7 2 5 6H82Z\" fill=\"#65574f\"/><path d=\"M54 101Q64 96 80 96T106 101L116 124 104 129 99 120V133H61V120L56 129 44 124Z\" fill=\"#7188a8\"/><path d=\"M67 100 80 106 93 100 91 128H69Z\" fill=\"#fff4e0\"/><path d=\"M76 107h8l3 6-7 14-7-14Z\" fill=\"#52667e\" stroke-width=\"2.2\"/><path d=\"M67 98 80 106 73 113 64 105M93 98 80 106 87 113 96 105\" fill=\"#fff8ec\" stroke-width=\"2\"/><path d=\"M44 121q-7 8 1 12 7 4 12-7M116 121q7 8-1 12-7 4-12-7\" fill=\"#f6d2ae\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"69\" rx=\"9\" ry=\"15\" fill=\"#f3cda9\"/><ellipse cx=\"125\" cy=\"69\" rx=\"9\" ry=\"15\" fill=\"#f3cda9\"/><path d=\"M36 43Q34 19 80 18T124 43V76Q122 108 80 109Q38 108 36 76Z\" fill=\"#f8d6b1\"/><path d=\"M34 56Q22 49 30 31Q34 17 51 12Q69 3 91 9Q110 9 123 23Q140 29 127 59L118 44Q110 48 104 40Q95 44 89 36Q81 42 73 35Q63 40 58 32Q52 43 43 43L38 59Z\" fill=\"#353334\"/><path d=\"M45 21q21-14 44-10\" stroke=\"#57504a\" stroke-width=\"2\" fill=\"none\"/><path d=\"M45 59h29q4 0 4 5v11q0 5-5 5H49q-5 0-5-5V64q0-5 1-5Zm39 0h29q4 0 4 5v11q0 5-5 5H88q-5 0-5-5V64q0-5 1-5ZM78 66q2-2 5 0M35 63l9 3m73 0 9-3\" fill=\"none\" stroke=\"#665950\" stroke-width=\"2.9\"/><path d=\"M80 73l-3 9 6 1\" fill=\"none\" stroke=\"#9d7257\" stroke-width=\"2.3\"/><ellipse cx=\"43\" cy=\"85\" rx=\"6\" ry=\"3\" fill=\"#eab09b\" stroke=\"none\"/><ellipse cx=\"117\" cy=\"85\" rx=\"6\" ry=\"3\" fill=\"#eab09b\" stroke=\"none\"/></g></svg>";
const facePositions={"pig1":[60,99,58,97,98,1],"pig2":[58,106,60,89,87,1],"cat":[62,97,74,82,92,0.87],"whitepig":[60,100,57,80,99,1],"zhaipig":[58,102,57,80,98,1],"molipig":[58,102,57,80,99,1],"hamster":[54,105,60,80,94,0.88],"other":[59,101,65,80,92,0.85]};

facePositions.salt=[60,101,69,80,94,1];
faceTemplates.malai=faceTemplates.salt.replaceAll('#7188a8','#e6a1b9').replaceAll('#677487','#c4a4a0').replaceAll('#52667e','#ab7488').replace(/<path d="M45 59[^"]*"[^>]*\/>/,'').replace('<path d="M36 43','<path d="M118 43Q146 35 147 66Q151 95 130 111Q139 83 122 72Z" fill="#55433e"/><path d="M124 46l9 6" stroke="#e6a1b9" stroke-width="6"/><path d="M36 43');
facePositions.malai=[60,101,69,80,94,1];
facePositions.ragdoll=[59,101,73,80,92,.9];
faceTemplates.ragdoll='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><g stroke="#76665e" stroke-width="3" stroke-linejoin="round"><ellipse cx="80" cy="145" rx="47" ry="6" fill="#c9b8ab" opacity=".3" stroke="none"/><path d="M114 132Q151 130 140 101Q131 89 127 107Q132 119 109 121" fill="#e4ddd8"/><path d="M51 100Q26 125 41 140Q60 150 80 140Q104 151 122 138Q132 120 110 100" fill="#fffdf8"/><path d="M35 56L29 18Q47 16 65 37Q80 31 95 37Q113 15 131 18L125 56Q141 82 124 103Q112 119 80 117Q49 120 34 103Q19 82 35 56Z" fill="#fffdf8"/><path d="M34 25L51 43 38 48Z M126 25L109 43 122 48Z" fill="#efd4cf"/><path d="M39 64Q48 51 65 55L69 78Q54 87 41 81Z M121 64Q112 51 95 55L91 78Q106 87 119 81Z" fill="#e3dcd9" stroke="none"/><path d="M75 85Q80 82 85 85L80 90Z" fill="#dca3a7"/><path d="M34 88l-15-4m17 11-15 3m105-10 15-4m-17 11 15 3" stroke="#b3a59b"/><path d="M53 129q27 10 54 0" fill="none" stroke="#e9dfd6"/></g></svg>';
rearDetails.malai=rearDetails.salt.replaceAll('#7188a8','#e6a1b9').replaceAll('#677487','#c4a4a0').replaceAll('#52667e','#ab7488')+'<path d="M37 49Q27 75 28 107Q80 126 132 107L123 49Q104 86 80 87Q56 86 37 49Z" fill="#55433e"/>';
const dailyFeelings={
 focused:['专注',''],surprised:['惊讶','！'],playful:['俏皮','♪'],satisfied:['满足','♡'],joy:['愉悦','✦'],content:['平静',''],excited:['兴奋','✨'],bored:['无聊','…'],sad:['悲伤','💧'],anxious:['紧张','…'],irritated:['烦躁','💢'],curious:['好奇','?'],shy:['害羞','·'],hungry:['肚子饿了','🍴'],tired:['困倦','Zz'],sleep:['熟睡','Zz'],angry:['生气','💢'],comfort:['温柔安慰','♡'],happy:['和好啦','♥']
};
function refreshFeeling(c,force=false){
 let f=c.feeling;if(!force&&f&&dailyFeelings[f.key]&&S.minute<f.until&&Math.abs(c.mood-f.mood)<18)return f;
 let a=c.action||'',choices;
 if(c.mood<32)choices=['sad','sad','anxious','irritated'];
 else if(c.mood<55)choices=['content','bored','sad','anxious','irritated'];
 else if(c.mood>=85)choices=['joy','joy','excited','content','curious','bored','sad'];
 else choices=['content','content','joy','curious','bored','bored','sad','anxious'];
 if(/吃|咖啡|休息|放松/.test(a)&&c.hunger>55)choices.push('satisfied','content');if(/调皮/.test(c.personality||''))choices.push('playful','playful');if(/探索|发现|偶遇|收到/.test(a))choices.push('surprised','curious');
 if(/胆小|害羞/.test(c.personality||''))choices.push('shy','shy','anxious');
 if(/睿智/.test(c.personality||''))choices.push('focused','content','curious');if(/热情|调皮/.test(c.personality||''))choices.push('excited','joy');
 if(/学习|工作|研究|论文|自习/.test(a))choices.push('focused','focused','bored','anxious');
 if(/玩耍|相聚|庆祝|喜欢|旅行/.test(a))choices.push('joy','excited','curious','playful');
 // Avoid repeatedly selecting the same ordinary feeling, without forcing positive/negative swings.
 if(f&&choices.some(k=>k!==f.key))choices=choices.filter(k=>k!==f.key);
 c.feeling={key:pick(choices),until:S.minute+(12+Math.floor(Math.random()*13))*10,at:S.minute,mood:c.mood};
 return c.feeling
}
function faceState(c){
 let e=emotionOf(c);return e.kind==='upset'?'angry':e.kind
}
function faceArtwork(kind,state){
 let [x1,x2,y,mx,my,s]=facePositions[kind]||facePositions.other,stroke='#59453e',out='';
 let eye=(x,side)=>{
 let g='';
 if(state==='joy')g='<path d="M-5 1Q0 -7 5 1" fill="none"/>';else if(state==='excited')g='<path d="M-6 1Q0 -9 6 1M-3 -8l3-2 3 2" fill="none"/>';else if(state==='happy')g='<path d="M-6 1Q0 -9 6 1" fill="none"/>';else if(state==='comfort')g='<path d="M-5 0Q0 -4 5 0" fill="none"/>';else if(state==='satisfied')g='<path d="M-6 0Q0 3 6 0" fill="none"/>';else if(state==='playful')g=side===-1?'<path d="M-5 1Q0 -4 5 1" fill="none"/>':'<ellipse rx="3.3" ry="4.1" fill="#59453e" stroke="none"/>';else if(state==='surprised')g='<ellipse rx="4.8" ry="5.8" fill="#fff6e4" stroke-width="1.5"/><ellipse rx="2.4" ry="3.1" fill="#59453e" stroke="none"/><path d="M-4 -9q4-3 8 0" fill="none"/>';else if(state==='focused')g='<ellipse rx="2.9" ry="3.1" fill="#59453e" stroke="none"/><path d="M-5 -5 5 -4" fill="none"/>';
 else if(state==='sleep')g='<path d="M-6 -1Q0 4 6 -1" fill="none"/>';else if(state==='tired')g='<path d="M-5 -2Q0 0 5 -2" fill="none"/><ellipse cy="1" rx="2.5" ry="1.6" fill="#59453e" stroke="none"/>';
 else if(state==='bored')g='<path d="M-5 -2H5" fill="none"/><ellipse cx="1" cy="0" rx="2.3" ry="2.6" fill="'+stroke+'" stroke="none"/>';
 else if(state==='irritated')g='<ellipse cy="1" rx="2.5" ry="2.5" fill="#59453e" stroke="none"/><path d="M-5 -5 5 -3" fill="none"/>';else if(state==='angry')g='<ellipse cy="1" rx="2.8" ry="3.7" fill="'+stroke+'" stroke="none"/><path d="'+(side===-1?'M-6 -7 5 -2':'M-5 -2 6 -7')+'" fill="none"/>';
 else if(state==='sad'||state==='anxious')g='<ellipse cy="1" rx="2.8" ry="3.7" fill="'+stroke+'" stroke="none"/><path d="'+(side===-1?'M-5 -5 4 -8':'M-4 -8 5 -5')+'" fill="none"/>';
 else if(state==='shy')g='<path d="M-4 0Q0 4 4 0" fill="none"/>';
 else if(state==='curious')g='<ellipse rx="'+(side===-1?'3.4':'2.4')+'" ry="'+(side===-1?'4.7':'3.2')+'" fill="'+stroke+'" stroke="none"/>';
 else g='<ellipse rx="'+(kind==='hamster'?'4.6':'2.6')+'" ry="'+(kind==='hamster'?'5.4':'3.4')+'" fill="'+stroke+'" stroke="none"/>';
 if(kind==='hamster'&&!['joy','excited','happy','comfort','sleep','tired','shy','bored'].includes(state))g+='<circle cx="-1.3" cy="-1.5" r="1.25" fill="#fffaf0" stroke="none"/>';
 return '<g transform="translate('+x+' '+y+') scale('+s+')" stroke-width="2.9"><g class="'+(['sleep','shy','joy','happy','comfort','satisfied'].includes(state)?'face-rest':'face-blink')+'">'+g+'</g></g>'
 };
 out+=eye(x1,-1)+eye(x2,1);
 let mouth;
 if(state==='joy')mouth='<path d="M-6 -1Q0 7 6 -1"/>';else if(state==='happy')mouth='<path d="M-7 -2Q0 2 7 -2Q6 8 0 8Q-6 8-7-2Z" fill="#c38175"/>';else if(state==='comfort')mouth='<path d="M-5 0Q0 4 5 0"/>';else if(state==='satisfied')mouth='<path d="M-6 0Q0 5 6 0M-2 5h4"/>';else if(state==='playful')mouth='<path d="M-6 0Q0 5 6-3"/><path d="M2 4q3 5 6 0" fill="#e8a29b" stroke-width="1.3"/>';else if(state==='surprised')mouth='<ellipse cy="1" rx="5" ry="5.6" fill="#ad7768" stroke-width="1.5"/>';else if(state==='focused')mouth='<path d="M-3 1h6"/>';
 else if(state==='excited')mouth='<path d="M-7 -2Q0 1 7 -2Q6 10 0 9Q-6 9-7-2Z" fill="#b77468"/>';
 else if(state==='sad')mouth='<path d="M-5 3Q0 -3 5 3"/>';else if(state==='angry')mouth='<path d="M-6 3 0 -3 6 3"/>';else if(state==='irritated')mouth='<path d="M-6 2q3-4 6-1t6-1"/>';
 else if(state==='anxious')mouth='<path d="M-4 3q4-6 8 0Z" fill="#b47b70"/>';else if(state==='curious')mouth='<ellipse cy="1" rx="2.7" ry="3.5" fill="#ad7768" stroke-width="1.5"/>';else if(state==='hungry')mouth='<path d="M-5 0Q0 5 5 0"/><path d="M2 3q6 4 5-1" stroke="#a1cdd8" stroke-width="2"/>';
 else if(state==='tired')mouth='<ellipse cy="1" rx="3.5" ry="4" fill="#a97367" stroke-width="1.4"/>';else if(state==='sleep')mouth='<ellipse cy="1" rx="2" ry="1.5" fill="#a97367" stroke-width="1.4"/>';
 else if(state==='bored')mouth='<path d="M-4 1h8"/>';
 else if(state==='shy')mouth='<path d="M-3 0Q0 3 3 0"/>';
 else mouth='<path d="M-4 0Q0 3 4 0"/>';
 out+='<g transform="translate('+mx+' '+my+') scale('+s+')" stroke-width="2.5">'+mouth+'</g>';
 if(kind==='pig2'&&['content','joy','hungry','excited','happy'].includes(state))out+='<path d="M94 91q9 11 1 14q-8-2-1-14Z" fill="#97d4e1" stroke="#71aabb" stroke-width="1.5"/>';
 if(state==='sad')out+='<path d="M'+(x1-3)+' '+(y+6)+'q-5 7 0 9 5-2 0-9Z" fill="#9cc7d9" stroke="#7baabe" stroke-width="1"/>';
 if(state==='anxious')out+='<path d="M'+(x2+8)+' '+(y-6)+'q-4 7 1 8 4-2-1-8Z" fill="#9cc7d9" stroke="none"/>';
 if(state==='shy')out+='<path d="M'+(x1-10)+' '+(y+10)+'l3-4m2 4 3-4M'+(x2+2)+' '+(y+10)+'l3-4m2 4 3-4" stroke="#d88f86" stroke-width="1.5"/>';
 return '<g fill="none" stroke="'+stroke+'" stroke-linecap="round" stroke-linejoin="round">'+out+'</g>'
}
const faceCache=new Map();
function faceSVG(kind,state){
 kind=Object.hasOwn(faceTemplates,kind)?kind:'other';state=Object.hasOwn(dailyFeelings,state)?state:'content';
 return faceTemplates[kind].replace('</svg>','<style>.face-blink{transform-box:fill-box;transform-origin:center;animation:blink '+(4+Object.keys(faceTemplates).indexOf(kind)*.31)+'s infinite}@keyframes blink{0%,43%,49%,100%{transform:scaleY(1)}46%{transform:scaleY(.12)}}@media(prefers-reduced-motion:reduce){.face-blink{animation:none}}</style>'+faceArtwork(kind,state)+'</svg>')
}
function faceAsset(kind,state){if(kind==='kayo-10'&&Math.floor(S.minute/60)%2===0)kind='kayo-10-glasses';kind=Object.hasOwn(faceTemplates,kind)?kind:'other';let key=kind+':'+state;if(!faceCache.has(key))faceCache.set(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(faceSVG(kind,state)));return faceCache.get(key)}
function asset(c){return faceAsset(c.kind,faceState(c))}
function motionByFeeling(c,key){
 if(key==='sleep')return 'sleep';if(['upset','angry','irritated'].includes(key))return 'stomp';if(key==='comfort')return 'comfort';
 if(['happy','excited','joy'].includes(key))return c.kind==='cat'?'cat-pounce':c.kind==='hamster'?'hamster-hop':c.kind==='zhaipig'?'cheer':c.kind==='whitepig'||c.kind==='molipig'?'twirl':c.kind==='pig2'||c.kind==='salt'?'gentle-bounce':'hop';
 if(key==='playful')return c.kind==='cat'?'cat-roll':c.kind==='hamster'?'hamster-hop':'twirl';
 return ({sad:'droop',anxious:'fidget',bored:'bored',shy:c.kind==='hamster'?'hamster-hide':'peek',tired:'drowsy',hungry:'hungry',curious:c.kind==='cat'?'cat-peek':c.kind==='hamster'?'hamster-sniff':'curious',surprised:'surprise',focused:'think',satisfied:'satisfied'})[key]||'idle'
}
function expressionGallery(c){
 return '<h2>'+esc(c.name)+' · 表情图鉴</h2><p class="muted">仅预览动画，不改变角色的实际情绪或生活状态。</p><div class="expression-gallery">'+Object.entries(dailyFeelings).map(([key,f])=>'<div class="expression-tile room-character" data-kind="'+esc(c.kind)+'" data-motion="'+motionByFeeling(c,key)+'" data-feeling="'+key+'"><div class="expression-portrait">'+(f[1]?'<i class="emotion-mark '+key+'">'+f[1]+'</i>':'')+'<img src="'+faceAsset(c.kind,key)+'" alt=""></div><b>'+f[0]+'</b></div>').join('')+'<div class="expression-tile room-character" data-kind="'+esc(c.kind)+'" data-motion="flip" data-feeling="joy"><div class="expression-portrait">'+flipPortrait(c,'joy')+'</div><b>360°转身</b></div></div><button id="closeExpressions">返回生活</button>'
}
function showExpressions(id){let c=S.characters.find(c=>c.id===id);if(!c)return;openDialog(expressionGallery(c));$('#closeExpressions').onclick=()=>$('#dialog').close()}


function building(kind){let p={house:'<path d="M15 38 50 12 85 38v40H15Z" fill="#f5d3ad"/><path d="M8 39 50 8 92 39" fill="#c98170" stroke-width="8"/><rect x="43" y="54" width="15" height="24" rx="3" fill="#ae785e"/><rect x="23" y="46" width="13" height="13" rx="2" fill="#fef3be"/><rect x="64" y="46" width="13" height="13" rx="2" fill="#fef3be"/>',park:'<ellipse cx="50" cy="76" rx="40" ry="10" fill="#b3c98d" stroke="none"/><path d="M50 39v40m-26-24v20m52-28v28" stroke="#9f7653" stroke-width="6"/><circle cx="50" cy="30" r="24" fill="#90b478"/><circle cx="24" cy="48" r="16" fill="#a8c589"/><circle cx="76" cy="43" r="19" fill="#7ea16d"/><path d="M32 79h37" stroke="#f3dca3" stroke-width="5"/>',shop:'<rect x="17" y="30" width="66" height="48" rx="5" fill="#f3dbb9"/><path d="M13 34 21 17h58l8 17v10H13Z" fill="#d6a18a"/><path d="M30 18 26 43m18-25-1 25m14-25 3 25m13-25 5 25" stroke="#fff0d0" stroke-width="7"/><rect x="26" y="49" width="22" height="16" rx="3" fill="#b9d8d1"/><rect x="57" y="49" width="15" height="29" rx="3" fill="#a98063"/>',office:'<rect x="17" y="14" width="66" height="65" rx="5" fill="#e7c9a7"/><path d="M12 17h76" stroke="#a58d73" stroke-width="7"/>'+[27,46,65].map(x=>[26,44].map(y=>'<rect x="'+x+'" y="'+y+'" width="10" height="11" rx="2" fill="#c1dbd3"/>').join('')).join('')+'<rect x="43" y="60" width="15" height="19" fill="#a58d73"/>',station:'<rect x="13" y="38" width="74" height="39" rx="4" fill="#e8d0ae"/><path d="M8 40 50 14 92 40" fill="#9eb4ac" stroke-width="5"/><rect x="23" y="48" width="18" height="15" fill="#c4e0db"/><rect x="56" y="48" width="22" height="29" fill="#a68b75"/><circle cx="50" cy="30" r="7" fill="#fff8e7"/>'}[kind];return '<svg viewBox="0 0 100 90" aria-hidden="true"><g stroke="#8d705a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+p+'</g></svg>'}

/* Each travel city has its own storybook geography and landmark silhouettes.
   These are fictional observation maps, not geographically accurate navigation maps. */
const cityWorlds={
 '东京':{id:'tokyo',base:'#eee8d6',road:'#dec5ae',paths:'M0 300Q240 255 430 295T800 270 M185 0Q220 180 175 600 M600 0Q545 260 625 600',decor:'<path d="M0 0H800V105Q660 70 550 130T0 94Z" fill="#cad8ad"/><ellipse cx="660" cy="175" rx="100" ry="76" fill="#b9d7ae"/><ellipse cx="666" cy="179" rx="46" ry="27" fill="#b0dce2"/><path d="M0 450Q200 390 400 450T800 420" fill="none" stroke="#b7c5c4" stroke-width="12" stroke-dasharray="6 6"/><g fill="#e7b8bc"><circle cx="590" cy="110" r="19"/><circle cx="750" cy="150" r="22"/><circle cx="90" cy="115" r="18"/></g>'},
 '名古屋':{id:'nagoya',base:'#e7ead1',road:'#e0c9a9',paths:'M0 302H800 M220 0V600 M550 0V600 M0 495Q350 440 800 490',decor:'<path d="M0 0H800V100H0Z" fill="#c8dab2"/><ellipse cx="630" cy="140" rx="145" ry="96" fill="#b7d1a0"/><path d="M515 118Q620 55 748 116" fill="none" stroke="#a5ced5" stroke-width="22"/><g fill="#74937d"><path d="M585 135h84v52h-84zM575 135l52-35 52 35zM590 112l37-27 37 27z"/></g><path d="M0 420H800" stroke="#b6b0a4" stroke-width="10" stroke-dasharray="12 7"/>'},
 '维也纳':{id:'vienna',base:'#e8e9cf',road:'#e9d3b4',coords:[[25,23],[53,19],[78,35],[20,72],[51,70],[80,76]],paths:'M0 420 Q220 310 430 365 T800 345 M280 0 Q220 190 380 360 T570 600 M630 0 Q660 180 540 350 T700 600',decor:'<path d="M0 0H800V115Q620 40 475 112T0 105Z" fill="#c5d9a7"/><path d="M0 480Q120 400 210 505T390 600H0Z" fill="#b9ce99"/><ellipse cx="435" cy="335" rx="88" ry="56" fill="#f9e8cc" stroke="#c6b094" stroke-width="3"/><ellipse cx="435" cy="335" rx="29" ry="19" fill="#abd9df" stroke="#fbf4dd" stroke-width="6"/><path d="M435 308v-20m-13 25q13-33 26 0" stroke="#9cc9d0" stroke-width="4" fill="none"/>',icons:['palace','hall','eurocafe','palace','fountain','eurohouse']},
 '上海':{id:'shanghai',base:'#f0e6d3',road:'#e0c5a9',coords:[[25,23],[23,70],[66,25],[48,75],[76,67],[48,30]],paths:'M0 275Q250 300 390 245T800 260 M0 530Q230 455 460 470T800 475 M245 0L235 600 M565 0Q520 280 600 600',decor:'<path d="M765 -40C585 110 795 245 675 390S570 550 620 640" stroke="#91cbdc" stroke-width="132" fill="none"/><path d="M765 -40C585 110 795 245 675 390S570 550 620 640" stroke="#bde5e6" stroke-width="90" fill="none"/><path d="M8 50h135v92H8zM290 382h90v80h-90z" fill="#c4d4a8"/><g fill="#c2c7ca" opacity=".8"><path d="M690 10h23v90h-23zM725 0h24v115h-24zM756 35h20v70h-20z"/></g><path d="M0 320H800" stroke="#f9eed7" stroke-width="10" stroke-dasharray="12 9"/>',icons:['arcade','garden','bund','eurohouse','arcade','tower']},
 '苏州':{id:'suzhou',base:'#e2eacb',road:'#e5d1b4',coords:[[22,22],[49,35],[78,23],[22,73],[52,77],[80,70]],paths:'M0 305 Q210 240 390 310T800 290 M180 0Q280 160 190 335T205 600 M590 0Q540 270 645 600',decor:'<path d="M0 120C150 230 340 115 470 215S650 270 800 160" stroke="#a6d7dd" stroke-width="65" fill="none"/><path d="M455 -20Q365 220 440 410T520 650" stroke="#a6d7dd" stroke-width="43" fill="none"/><path d="M130 183l54 20m221 105 59-15m178-94 52-17" stroke="#f5dfbd" stroke-width="25"/><ellipse cx="120" cy="520" rx="105" ry="48" fill="#b5cf9c"/>',icons:['garden','waterhouse','museum','pagoda','waterhouse','chineseinn']},
 '南浔':{id:'nanxun',base:'#e8ebd1',road:'#e3cdae',coords:[[24,22],[70,24],[23,50],[69,50],[24,78],[73,78]],paths:'M190 0Q160 260 210 600 M590 0Q620 290 580 600 M0 185L800 185 M0 465L800 465',decor:'<path d="M385 -40C300 110 470 220 380 330S450 520 390 650" stroke="#92c9d3" stroke-width="126" fill="none"/><path d="M385 -40C300 110 470 220 380 330S450 520 390 650" stroke="#b6e0df" stroke-width="87" fill="none"/><g stroke="#b99a76" stroke-width="4" fill="#f7e5c6"><path d="M302 185Q390 145 470 185L470 204Q390 164 302 204Z"/><path d="M305 460Q390 420 480 460L480 479Q390 439 305 479Z"/></g><g fill="#ad8968"><ellipse cx="395" cy="270" rx="13" ry="32"/><ellipse cx="401" cy="274" rx="8" ry="20" fill="#f5d3a3"/></g>',icons:['waterhouse','garden','chineselibrary','bridge','waterhouse','chineseinn']},
 '杭州':{id:'hangzhou',base:'#dfebca',road:'#e4d4af',coords:[[24,30],[76,20],[76,47],[22,73],[49,77],[77,77]],paths:'M0 330Q150 380 360 390T800 295 M570 0Q680 230 590 600 M30 590Q210 420 410 455T800 500',decor:'<path d="M0 0H345Q500 30 450 170T330 300Q185 405 0 290Z" fill="#99d0d9"/><path d="M0 0H310Q450 55 420 160T310 275Q170 370 0 265Z" fill="#b9e2e2"/><ellipse cx="230" cy="130" rx="45" ry="28" fill="#d0dfab"/><path d="M160 300Q200 230 285 225" stroke="#f5e4c6" stroke-width="16" fill="none"/><g stroke="#87b77a" stroke-width="13" fill="none"><path d="M0 530Q110 420 230 510M0 560Q110 450 230 540M0 590Q110 480 230 570"/></g>',icons:['lake','arcade','waterhouse','garden','teahouse','chineseinn']},
 '丽江':{id:'lijiang',base:'#e4ebd3',road:'#d9c5a3',coords:[[22,48],[47,28],[74,37],[21,17],[46,77],[77,76]],paths:'M0 400Q180 295 390 380T800 320 M350 0Q250 240 410 400T530 600 M0 560L800 480',decor:'<path d="M0 165L95 42 154 106 246 6 350 168 430 90 510 172Z" fill="#9db5b9"/><path d="M62 86L95 42 129 82 117 78 105 94 91 75 82 91Z M196 70L246 6 299 86 271 72 250 92 231 54 218 78Z" fill="#f9f8ea"/><path d="M0 200Q160 140 320 200T800 190" stroke="#afc8a5" stroke-width="30" fill="none"/><path d="M665 0Q615 180 690 380T690 640" stroke="#a4d7d7" stroke-width="35" fill="none"/>',icons:['chineseinn','waterhouse','teahouse','mountain','arcade','chineseinn']},
 '大理':{id:'dali',base:'#e4edd3',road:'#e4d2b1',coords:[[26,36],[69,24],[25,17],[77,65],[20,75],[48,76]],paths:'M0 315Q240 260 460 355T800 360 M340 0Q320 260 360 600 M0 535Q280 455 550 520T800 480',decor:'<path d="M0 0L70 0 145 105 205 50 280 150 325 100 410 240 0 280Z" fill="#a6bc9e"/><path d="M0 0L48 0 145 105 205 50 280 150 325 100 410 240" stroke="#829e8b" stroke-width="10" fill="none"/><path d="M530 -30Q410 140 550 260T520 500L660 650H830V-30Z" fill="#98cdd8"/><path d="M570 -30Q455 140 590 260T565 500L700 650H830V-30Z" fill="#b4dfe0"/><g fill="#f6efcf"><path d="M650 205l20-40v40z"/><path d="M700 380l19-35v35z"/></g>',icons:['pagoda','lake','baihouse','waterhouse','mountain','baihouse']},
 '昆明':{id:'kunming',base:'#e9eed3',road:'#e4cfb5',coords:[[24,26],[75,29],[22,74],[48,23],[72,74],[47,77]],paths:'M0 310Q230 260 430 320T800 280 M385 0Q420 260 370 600 M0 495L800 470',decor:'<ellipse cx="115" cy="135" rx="150" ry="108" fill="#b6dedc"/><path d="M0 420Q165 340 320 415T515 600H0Z" fill="#a4d4df"/><path d="M0 460Q165 380 295 440T460 600H0Z" fill="#bce3e0"/><g fill="#e9a7b4"><circle cx="440" cy="355" r="20"/><circle cx="500" cy="335" r="18"/><circle cx="555" cy="355" r="24"/><circle cx="490" cy="390" r="16"/></g><g fill="#c6d9ac"><ellipse cx="680" cy="135" rx="105" ry="70"/><ellipse cx="390" cy="120" rx="70" ry="50"/></g>',icons:['lake','baihouse','lake','arcade','teahouse','eurohouse']}
};
function citySpots(city){let w=cityWorlds[city],raw=city==='苏州'?suzhou.map(([id,name,x,y,k])=>[id,name,k]):cityMaps[city];return w&&raw?raw.map(([id,name,k],i)=>[id,name,w.coords[i][0],w.coords[i][1],k]):null}

function scenicTree(x,y,s=1,kind='round'){
 let crown=kind==='willow'?'<path d="M-38 15Q-43-35 0-35T38 15L30 42 21 14 12 47 0 16-12 47-21 14-30 42Z" fill="#90b37d"/>':kind==='ginkgo'?'<path d="M0 26Q-58 8-39-19Q-29-43 0-25Q29-43 39-19Q58 8 0 26Z" fill="#c4b16c"/>':kind==='pine'?'<path d="M0-49 39 14H17L46 42H-46L-17 14H-39Z" fill="#769b82"/>':'<circle cy="-8" r="30" fill="#a4bf89"/><circle cx="-21" cy="9" r="23" fill="#b9cf97"/><circle cx="21" cy="9" r="23" fill="#91b47c"/>';
 return '<g transform="translate('+x+' '+y+') scale('+s+')" class="landscape-tree"><ellipse cy="54" rx="29" ry="9" fill="#6f8264" opacity=".16"/><path d="M0 0v54" stroke="#ac8b66" stroke-width="10" stroke-linecap="round"/><g class="tree-crown">'+crown+'</g><path class="scenic-snow" d="M-26-15Q0-36 26-15" stroke="#fffdf5" stroke-width="8" fill="none" stroke-linecap="round"/></g>'
}
function scenicHouse(x,y,s=1,kind='cottage'){
 let roof=kind==='brick'?'#9c6961':kind==='chinese'?'#657679':kind==='modern'?'#8ba5a8':'#ba8270',wall=kind==='brick'?'#c99a80':kind==='chinese'?'#fff3dc':kind==='modern'?'#e3ece5':'#f2d5b0';
 return '<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#927960" stroke-width="2"><ellipse cy="58" rx="49" ry="8" fill="#8c866e" opacity=".14" stroke="none"/><rect x="-38" width="76" height="56" rx="3" fill="'+wall+'"/>'+(kind==='modern'?'<rect x="-44" y="-8" width="88" height="12" rx="2" fill="'+roof+'"/>':'<path d="M-48 3 0-30 48 3Z" fill="'+roof+'"/>')+'<path class="scenic-snow" d="'+(kind==='modern'?'M-42-8H42':'M-46 1 0-29 46 1')+'" stroke="#fffdf4" stroke-width="7" stroke-linejoin="round" fill="none"/><rect x="-28" y="13" width="17" height="18" rx="2" fill="#b6d5d4"/><rect x="11" y="13" width="17" height="18" rx="2" fill="#b6d5d4"/><path d="M-20 14v17m39-17v17" stroke="#fff5df"/><path d="M-8 56V35q8-8 16 0v21" fill="#b08d72"/></g>'
}
function scenicFlowers(x,y,count=7){return '<g transform="translate('+x+' '+y+')">'+Array.from({length:count},(_,i)=>'<g transform="translate('+(i*13%75)+' '+(i*17%25)+')"><path d="M0 2v11" stroke="#7f9d72" stroke-width="2"/><circle r="4" fill="'+['#df9d9e','#e9c47e','#e4bdd5','#fff3cf'][i%4]+'"/></g>').join('')+'</g>'}
function scenicBridge(x,y,s=1){return '<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#a18465" stroke-width="3"><path d="M-50 8Q0-45 50 8v13Q0-26-50 21Z" fill="#ebd6af"/><path d="M-49 0Q0-49 49 0M-36-8v13m18-25v13m18-16v13m18-10v13m18 0V5" fill="none" stroke-width="2"/></g>'}
function scenicSkyline(x,y){return '<g transform="translate('+x+' '+y+')">'+Array.from({length:7},(_,i)=>{let ht=40+i*43%95,w=24+i%3*5;return '<g transform="translate('+(i*36)+' '+(-ht)+')"><rect width="'+w+'" height="'+ht+'" rx="2" fill="'+['#a1b9ba','#c7cec2','#9cabb7'][i%3]+'" stroke="#829798" stroke-width="1.5"/>'+Array.from({length:Math.floor(ht/17)},(_,k)=>'<path d="M5 '+(9+k*17)+'h'+(w-10)+'" stroke="#f4f1d9" stroke-width="4" stroke-dasharray="4 4"/>').join('')+'</g>'}).join('')+'</g>'}
function scenicLanterns(x,y){return '<g transform="translate('+x+' '+y+')"><path d="M0 0h105" stroke="#ac8266" stroke-width="2"/>'+[10,42,74,98].map(v=>'<g transform="translate('+v+' 0)"><path d="M0 0v12" stroke="#9d7258"/><ellipse cy="20" rx="8" ry="10" fill="#c77c6c" stroke="#9d6657"/><path d="M0 30v7" stroke="#b58e61" stroke-width="2"/></g>').join('')+'</g>'}
function scenicBench(x,y){return '<g transform="translate('+x+' '+y+')" stroke="#95785e" stroke-width="3"><path d="M-26 0h52v10h-52ZM-26 18h52M-21 10v21m42-21v21M-26 10v8m52-8v8" fill="#d5af83"/></g>'}
function regionDecor(region){
 let t=scenicTree,H=scenicHouse,f=scenicFlowers,b=scenicBench,bridge=scenicBridge,sky=scenicSkyline,L=scenicLanterns;
 switch(region){
 case 'community':return t(58,118,.8)+t(720,360,.85)+t(98,520,.7)+t(395,35,.65)+b(450,220)+f(300,250,9)+f(65,400,9)+f(650,65)+'<ellipse cx="385" cy="222" rx="68" ry="36" fill="#a4d1d9" stroke="#88b9c0" stroke-width="3"/>'+bridge(382,224,.64)+'<path d="M28 12v55m0-25h110m-110 15h110M710 505v55m0-42h75m-75 16h75" fill="none" stroke="#c4a785" stroke-width="5"/><g transform="translate(470 535)"><circle r="27" fill="#e3d4b4" stroke="#b39b78" stroke-width="3"/><circle r="21" fill="#f9edd2"/><path d="M0-20v40M-20 0h40M0 27v12m-22 0h44" stroke="#c2a77d" stroke-width="3"/></g>';
 case 'waseda':return H(60,43,.72,'brick')+H(730,47,.74,'brick')+t(95,285,.85,'ginkgo')+t(310,350,.85,'ginkgo')+t(460,338,.67,'ginkgo')+t(715,340,.85,'ginkgo')+b(385,350)+'<g transform="translate(410 55)" stroke="#927266" stroke-width="2"><path d="M-39 63V-22H39V63Z" fill="#bd907c"/><path d="M-48-22 0-57 48-22Z" fill="#8a6764"/><circle cy="-5" r="16" fill="#fff0d3"/><path d="M0-5v-9m0 9 8 4" stroke="#755e51" stroke-width="3"/><path d="M-12 63V30q12-13 24 0v33" fill="#8b7466"/></g>';
 case 'toyo':return sky(26,110)+H(710,62,.72,'modern')+t(85,350,.8)+t(705,335,.75)+b(340,305)+b(455,305)+'<g transform="translate(405 308)"><rect x="-28" y="-21" width="56" height="42" rx="9" fill="#9dbdb4" stroke="#789a90" stroke-width="3"/><path d="M-18-8h36m-36 9h36m-36 9h36" stroke="#e7efdf" stroke-width="3"/></g>';
 case '东京':return sky(305,100)+sky(20,590)+t(680,165,.8)+b(685,218)+H(752,425,.65,'modern')+'<path d="M0 320H800" stroke="#a6aaa7" stroke-width="25"/><path d="M0 320H800" stroke="#fff3d9" stroke-width="2" stroke-dasharray="20 13"/><path d="M345 305v30m12-30v30m12-30v30m12-30v30m12-30v30" stroke="#f7f3e4" stroke-width="6"/>';
 case '上海生活':return sky(455,105)+H(70,58,.8,'brick')+t(300,330,.85)+t(380,330,.85)+t(455,330,.85)+t(525,330,.85)+b(700,380)+L(55,480);
 case '名古屋':return H(55,65,.68)+H(130,62,.65)+H(705,430,.6)+t(580,110,.73,'pine')+t(735,145,.73,'pine')+b(650,220)+f(20,350,8)+'<g transform="translate(643 115)" stroke="#71867a" stroke-width="2"><path d="M-32 40h64V12H-32ZM-44 12 0-16 44 12Z" fill="#f0e8cf"/><path d="M-26-2 0-26 26-2Z" fill="#719284"/><path d="M-17-15 0-37 17-15Z" fill="#719284"/></g>';
 case '维也纳':return H(63,75,.8,'brick')+H(730,75,.8,'brick')+t(70,455,.9)+t(730,455,.9)+b(355,285)+b(515,285)+f(378,365,9)+'<g transform="translate(420 335)" stroke="#a99070" stroke-width="2"><ellipse rx="73" ry="42" fill="#e9d2ad"/><ellipse rx="48" ry="26" fill="#9fced7"/><path d="M0 5v-38m-20 18Q0-53 20-15m-36 8Q0-38 36-7" stroke="#eaf5ed" stroke-width="4" fill="none"/></g>';
 case '上海':return sky(510,105)+H(70,90,.85,'brick')+H(315,45,.7,'brick')+t(65,340,.85)+t(300,360,.7)+t(410,345,.7)+L(265,530)+b(580,340)+'<g transform="translate(736 210)" stroke="#7b8d99" stroke-width="2"><path d="M-8 90V-65H8V90Z" fill="#a3b4bc"/><circle cy="-30" r="25" fill="#ca8d91"/><circle cy="42" r="31" fill="#b98592"/><path d="M0-65v-40m-22 195h44" stroke-width="4"/></g>';
 case '苏州':return H(76,67,.78,'chinese')+H(330,77,.68,'chinese')+H(735,525,.72,'chinese')+t(90,345,.9,'willow')+t(700,350,.8,'willow')+bridge(448,307,.8)+bridge(177,181,.68)+f(305,560);
 case '南浔':return H(66,90,.73,'chinese')+H(145,90,.72,'chinese')+H(650,90,.72,'chinese')+H(730,90,.73,'chinese')+t(85,350,.8,'willow')+t(708,365,.8,'willow')+bridge(390,185,1.1)+bridge(390,465,1.1)+'<g transform="translate(388 327) rotate(-12)"><path d="M-18-46q36 16 36 78-18 30-36 0Z" fill="#a98660" stroke="#816b54" stroke-width="3"/><path d="M-14-8q14-25 28 0v23h-28Z" fill="#e0c598"/><path d="M14 0l30-29" stroke="#957657" stroke-width="3"/></g>';
 case '杭州':return t(325,210,.95,'willow')+t(465,105,.9,'willow')+t(430,355,.8,'willow')+H(705,345,.7,'chinese')+b(360,390)+f(530,540)+'<g transform="translate(210 108)" fill="#e7e5ce" stroke="#8b9e90" stroke-width="2"><path d="M-8 36V-12h16v48ZM-14-12 0-27 14-12Z"/><path d="M-14 8h28m-26 14h24"/></g>';
 case '丽江':return H(352,82,.85,'chinese')+H(720,135,.72,'chinese')+t(90,325,.85,'pine')+t(620,325,.85,'pine')+L(320,275)+L(500,465)+bridge(672,340,.55);
 case '大理':return H(90,100,.7,'chinese')+H(300,62,.8,'chinese')+t(130,340,.8,'pine')+t(385,345,.8)+b(535,470)+'<g transform="translate(666 180)"><path d="M-34 22h68l-11 11h-46Z" fill="#b4926f" stroke="#8b7861" stroke-width="2"/><path d="M0-27v49h-26Z" fill="#fff2d8" stroke="#a9ae94" stroke-width="2"/><path d="M3-17 21 22H3Z" fill="#e0a6a0"/></g>';
 case '昆明':return t(30,330,.75)+t(195,320,.8,'willow')+H(730,120,.73,'chinese')+b(340,370)+f(400,340,12)+f(480,385,12)+f(605,520,10)+'<g stroke="#e9f4e9" stroke-width="4" stroke-linecap="round" fill="none"><path d="M25 105q9-9 18 0 9-9 18 0M96 125q8-8 16 0 8-8 16 0M175 170q10-10 20 0 10-10 20 0M140 470q10-10 20 0 10-10 20 0"/></g>';
 default:return t(60,330,.75)+t(730,350,.75)+b(390,300)+f(40,510,8)
 }
}
function communityLandscape(){
 let houses=[[54,90,.55],[105,180,.48],[220,45,.48],[300,130,.45],[528,55,.45],[650,125,.52],[742,78,.5],[72,475,.48],[240,540,.48],[535,520,.5],[735,460,.55]].map(([x,y,s])=>scenicHouse(x,y,s)).join('');
 let rails='<g><rect y="268" width="800" height="72" fill="#c4b7a4"/><rect y="277" width="800" height="54" fill="#d9d1c1"/><path d="M0 284H800M0 299H800M0 309H800M0 324H800" stroke="#8e8a85" stroke-width="3"/>'+Array.from({length:41},(_,i)=>'<path d="M'+(i*20)+' 280v48" stroke="#a79c8c" stroke-width="3"/>').join('')+'<rect x="340" y="259" width="138" height="92" rx="8" fill="#f5e7d1" stroke="#a89882" stroke-width="3"/><path d="M340 279H478M340 331H478" stroke="#97aba0" stroke-width="7"/></g>';
 let roads='M0 145H800 M0 437H800 M250 0V268 M250 340V600 M410 0V268 M410 340V600 M610 0V268 M610 340V600 M0 560H800';
 let shops=(y)=>[295,350,455,510].map((x,i)=>'<g transform="translate('+x+' '+y+')"><rect width="39" height="30" rx="2" fill="#f1d7b8" stroke="#af947b" stroke-width="2"/><path d="M-3 0H42L37 9H2Z" fill="'+['#bb887c','#8aa6a1','#bda36e','#9da984'][i]+'"/><rect x="6" y="13" width="12" height="12" fill="#bed4d6"/><rect x="24" y="13" width="9" height="17" fill="#a9947c"/></g>').join('');
 return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="#e2e6ce"/><path d="M0 0H230V123H0Z" fill="#b5cfa4"/><path d="M18 23Q83 4 123 45T192 78Q122 118 45 83Z" fill="#a7cfd8" stroke="#8fbabf" stroke-width="3"/><path d="'+roads+'" stroke="#c4b39e" stroke-width="32" fill="none"/><path d="'+roads+'" stroke="#f3e7d1" stroke-width="24" fill="none"/>'+houses+shops(185)+shops(390)+rails+scenicTree(52,135,.65)+scenicTree(200,95,.65,'willow')+scenicTree(745,500,.65)+scenicBench(170,112)+'<g fill="#f9eed7" stroke="#b4a38b" stroke-width="2"><rect x="372" y="229" width="76" height="23" rx="5"/><rect x="372" y="358" width="76" height="23" rx="5"/></g><g font-size="11" text-anchor="middle" fill="#796957"><text x="410" y="245">北口</text><text x="410" y="374">南口</text></g></svg>'
}
function regionalInterior(sc,spot,profile,art){
 let region=sc.campus||sc.city||'community',colors={community:['#fff0d4','#d9ae87','#b7cb9f'],waseda:['#efe1cd','#bc967b','#b7ad80'],toyo:['#e6ece7','#c5c9ba','#8fb3b0'],'东京':['#e7eee7','#c5b9a8','#9fbeb7'],'上海':['#f2e4ce','#c9a88c','#b9b5a0'],'名古屋':['#f1eddf','#c8b69a','#a5bb9a'],'维也纳':['#f2e4db','#c8a09b','#b9b29a'],'苏州':['#f5f0e3','#bdb29f','#a6bdb0'],'南浔':['#f0e5d4','#bfaa8b','#a0b9a9'],'杭州':['#edf0dc','#c2b08f','#b5c6a0'],'丽江':['#f2e1c7','#b69574','#a5bab1'],'大理':['#edf0e7','#c4b89c','#a6c7c5'],'昆明':['#f8ebd8','#d2b28d','#c4cb9e']}[region]||['#fff0d4','#d9ae87','#b7cb9f'];
 let result=art.replace('#fffaf0',colors[0]).replace('#ffe9c9',colors[0]).replace('#eac099',colors[1]).replace('#ffe1b8',colors[0]).replace('#c2d9a6',colors[2]);
 let decor=region==='waseda'?'<path d="M12 15h80v8H12z" fill="#9e6c61"/>':region==='toyo'?'<path d="M12 15h80v8H12z" fill="#84a4a5"/>':/苏州|南浔|杭州|丽江|大理|昆明/.test(region)?'<path d="M12 18h85M20 18v28m16-28v28m16-28v28m16-28v28m16-28v28M12 46h85" stroke="'+colors[1]+'" stroke-width="4" fill="none"/>':'<rect x="12" y="12" width="85" height="30" rx="5" fill="'+colors[2]+'"/>';
 return result+'<svg class="detail-regional-art" viewBox="0 0 800 570" preserveAspectRatio="none" aria-hidden="true">'+decor+'<rect x="260" y="6" width="280" height="29" rx="6" fill="'+colors[1]+'"/><text x="400" y="26" font-size="15" text-anchor="middle" fill="#fff9e9" font-weight="600">'+esc(spot[1])+'</text></svg>'
}

function mapBackdrop(city,travel,residential=false){if(city==='上海'&&residential)return pengpuBackdrop();let w=cityWorlds[city];if(!w)return communityLandscape();return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="'+w.base+'"/>'+w.decor+'<path d="'+w.paths+'" stroke="'+w.road+'" stroke-width="29" stroke-linecap="round" fill="none"/><path d="'+w.paths+'" stroke="#fff3da" stroke-width="19" stroke-linecap="round" fill="none"/>'+regionDecor(residential&&city==='上海'?'上海生活':city)+'</svg>'}
function landmark(city,id,k){let w=cityWorlds[city],index=citySpots(city)?.findIndex(s=>s[0]===id)??-1,t=w?.icons[index];
 let p={
 palace:'<path d="M10 38h80v40H10z" fill="#f2d39d"/><path d="M7 37 50 9 93 37Z" fill="#a0ad9b"/><path d="M23 40v36m18-36v36m18-36v36m18-36v36" stroke="#fff0cb" stroke-width="7"/><path d="M6 79h88" stroke="#c19c77" stroke-width="6"/>',
 hall:'<path d="M10 34h80v45H10z" fill="#e6d3b9"/><path d="M5 35 50 13 95 35Z" fill="#c79b81"/><path d="M17 39v38m22-38v38m22-38v38m22-38v38" stroke="#fff4dc" stroke-width="7"/><rect x="42" y="52" width="16" height="25" fill="#89b8bf"/>',
 eurocafe:'<path d="M15 20h70v59H15z" fill="#f0d7be"/><path d="M9 32h82v13H9z" fill="#bd8b77"/><path d="M17 33h65" stroke="#fff0d7" stroke-width="4" stroke-dasharray="6 5"/><path d="M28 56h19v18H28zM58 54h18v25H58z" fill="#a7c9c6"/><path d="M42 14q10-12 20 0" fill="none"/>',
 fountain:'<ellipse cx="50" cy="70" rx="40" ry="14" fill="#b6dadd"/><ellipse cx="50" cy="66" rx="30" ry="8" fill="#d8eff0"/><path d="M50 65V36m-20 14q20-39 40 0m-12-7q-8-27-16 0" stroke="#83b9d0" stroke-width="4" fill="none"/><path d="M40 65h20l-3-18H43Z" fill="#e5d9c0"/>',
 eurohouse:'<path d="M17 31h66v48H17z" fill="#e6c4a9"/><path d="M11 32 22 11h56l11 21Z" fill="#9a8377"/><path d="M28 43h14v17H28zM58 43h14v17H58z" fill="#b1cdd0"/><path d="M43 58h14v21H43z" fill="#ac8a75"/>',
 arcade:'<path d="M13 32h74v46H13z" fill="#e8cbb0"/><path d="M8 33 16 19h68l8 14Z" fill="#c88474"/><path d="M18 77V49q9-15 18 0v28M41 77V49q9-15 18 0v28M64 77V49q9-15 18 0v28" fill="#b6d4cf"/><path d="M15 39h70" stroke="#f7dfb0" stroke-width="5"/>',
 garden:'<ellipse cx="50" cy="74" rx="42" ry="12" fill="#a5c6a2"/><path d="M18 65Q38 44 65 66" stroke="#b69a79" stroke-width="7" fill="none"/><path d="M42 41 70 20 94 41 70 36Z" fill="#657f79"/><path d="M53 41v28m32-28v28" stroke="#9f785d" stroke-width="5"/><circle cx="24" cy="34" r="17" fill="#96b77e"/><path d="M24 40v24" stroke="#9d7b58" stroke-width="5"/>',
 bund:'<path d="M6 48h37v30H6z" fill="#e0c7a7"/><path d="M4 48 25 32 45 48" fill="#aa987e"/><path d="M54 77V29h13v48m-6-48V9" stroke="#889ca7" stroke-width="4" fill="#c8d7dc"/><circle cx="61" cy="27" r="10" fill="#c890a1"/><circle cx="61" cy="54" r="14" fill="#cd9aaa"/><path d="M80 77V36h13v41" fill="#afc8cd"/>',
 tower:'<path d="M22 78V32h16v46M43 78V12h18v66M67 78V24h15v54" fill="#b9d1d0"/><path d="M51 10V3M29 42v28M51 22v48M75 34v36" stroke="#8ea8ad" stroke-width="3"/>',
 waterhouse:'<path d="M10 41h36v34H10zM48 35h42v40H48z" fill="#fff4dc"/><path d="M5 42 28 20 51 42 28 35ZM43 36 69 12 95 36 69 29Z" fill="#677b76"/><path d="M21 51h11v24H21zM62 46h12v29H62z" fill="#a58970"/><path d="M3 80q25-5 48 0t46 0" stroke="#94c8d1" stroke-width="6" fill="none"/>',
 museum:'<path d="M10 43h80v35H10z" fill="#f7efe1"/><path d="M5 43 27 21 48 43 67 18 95 43" fill="#7b8985"/><path d="M41 49h17v29H41zM19 54h12v12H19zM70 54h12v12H70z" fill="#a9cbcc"/>',
 pagoda:'<path d="M37 77V28h26v49" fill="#d3ad82"/><path d="M25 72 50 54 75 72 50 66ZM29 53 50 37 71 53 50 47ZM34 35 50 17 66 35 50 29Z" fill="#758b75"/><path d="M50 17V7" stroke-width="4"/><path d="M20 79h60" stroke="#bda17c" stroke-width="5"/>',
 chineseinn:'<path d="M15 38h70v41H15z" fill="#fff1d8"/><path d="M5 39 50 12 95 39 50 31Z" fill="#76867e"/><path d="M25 49h16v20H25zM60 49h16v20H60z" fill="#b4c9c2"/><path d="M44 51h12v28H44z" fill="#af8b68"/><circle cx="20" cy="43" r="6" fill="#d88f7e"/><circle cx="80" cy="43" r="6" fill="#d88f7e"/>',
 chineselibrary:'<path d="M12 40h76v39H12z" fill="#f5e8c7"/><path d="M4 41 50 13 96 41 50 34Z" fill="#637d72"/><path d="M22 50h13v20H22zM40 50h20v29H40zM65 50h13v20H65z" fill="#b29673"/><path d="M27 54v13m7-13v13m36-13v13" stroke="#f4dfac" stroke-width="2"/>',
 bridge:'<path d="M5 69Q50 19 95 69L95 79H75Q50 42 25 79H5Z" fill="#dfc9ab"/><path d="M7 63Q50 13 93 63" stroke="#9d8873" stroke-width="5" fill="none"/><path d="M0 81q25-5 50 0t50 0" stroke="#8ac6d1" stroke-width="7" fill="none"/>',
 lake:'<ellipse cx="50" cy="66" rx="45" ry="20" fill="#abd9df"/><path d="M16 61q20-9 37 0m-10 10q20-8 38 0" fill="none" stroke="#e5f4ed" stroke-width="3"/><path d="M32 53l19-27v27z" fill="#fff3d6"/><path d="M26 54h43l-8 8H36Z" fill="#b88f6f"/>',
 teahouse:'<path d="M12 43h76v34H12z" fill="#f1dbb4"/><path d="M4 43 50 19 96 43 50 35Z" fill="#789b76"/><path d="M23 52h26v17H23zM59 49h17v28H59z" fill="#b2c9c2"/><path d="M36 12q12-10 24 0" fill="none" stroke="#91a66e" stroke-width="4"/>',
 mountain:'<path d="M4 78 29 35 46 55 69 10 97 78Z" fill="#9ebbb8"/><path d="M52 43 69 10 87 47 70 39 62 49Z" fill="#fff9e9"/><path d="M8 78q25-28 47 0" fill="#95b786"/>',
 baihouse:'<path d="M13 37h74v42H13z" fill="#fff8df"/><path d="M6 39 50 12 94 39 50 30Z" fill="#718a82"/><path d="M19 45h62M19 49h62" stroke="#86aeb0" stroke-width="3"/><path d="M26 55h15v15H26zM59 55h15v15H59zM44 57h12v22H44z" fill="#b1c9c5"/>'
 }[t];return p?'<svg viewBox="0 0 100 90" aria-hidden="true"><g stroke="#88715e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+p+'</g></svg>':building(k)
}


const CAMPUSES={"waseda":{"name":"早稻田大学","spots":[["experiment","32号馆实验区",15,14,"office"],["lab","32号馆心理学研究室",39,24,"office"],["hall","33号馆研究办公",69,22,"office"],["building19","19号馆研究办公与学术交流",85,47,"office"],["library","38号馆户山图书馆",13,45,"office"],["cafeteria","38号馆户山食堂",13,76,"shop"],["hill","户山之丘",43,56,"park"],["arena","37号馆早稻田竞技馆",66,62,"office"],["union","30号馆学生会馆",87,82,"office"],["gate","校园正门",40,88,"station"]],"base":"#e8e4d6","path":"M0 552Q230 512 345 540T800 555 M310 530V255Q310 220 360 220H530 M310 300H113 M310 430H105 M310 300H590Q650 300 660 390L708 485 M310 120H590","decor":"<path d=\"M30 370 140 45 385 12 760 250 780 540 315 545 300 370Z\" fill=\"#d5dfbb\" stroke=\"#bec8a9\" stroke-width=\"4\"/><rect x=\"285\" y=\"275\" width=\"225\" height=\"185\" rx=\"24\" fill=\"#b9d09d\"/><path d=\"M315 300l30 128 38-110 30 110 34-128\" fill=\"none\" stroke=\"#e4e9d1\" stroke-width=\"14\"/><ellipse cx=\"447\" cy=\"360\" rx=\"50\" ry=\"43\" fill=\"#a7c38b\"/><path d=\"M745 170Q685 335 790 520H800V170Z\" fill=\"#adc79e\"/>"},"toyo":{"name":"东洋大学","spots":[["cafeteria","6号馆学生食堂",14,50,"shop"],["westgate","西门",10,81,"station"],["study","5号馆自习空间",41,19,"office"],["library","2号馆白山图书馆",40,47,"office"],["class","1号馆教学楼",65,33,"office"],["southgate","4号馆南门",41,83,"station"],["courtyard","甫水之森",67,69,"park"],["east","8号馆教学与活动",88,28,"office"],["gate","校园正门",86,86,"station"]],"base":"#e4e8df","path":"M190 0V600 M0 515H195 M195 515H730 M310 65V480 M520 50V520 M310 250H730 M730 125V530","decor":"<path d=\"M24 150H154V500H24Z\" fill=\"#d5d9d1\" stroke=\"#b8c4b8\" stroke-width=\"3\"/><path d=\"M244 20H720L789 195 764 550H244Z\" fill=\"#dce6d1\" stroke=\"#c0cdb9\" stroke-width=\"3\"/><rect x=\"435\" y=\"325\" width=\"217\" height=\"128\" rx=\"27\" fill=\"#b6cea0\"/><path d=\"M453 390H638M546 342V444\" stroke=\"#e9e9d8\" stroke-width=\"13\"/><path d=\"M125 265H345\" stroke=\"#afc4c3\" stroke-width=\"13\" stroke-dasharray=\"12 5\"/>"},"nagoyaCampus":{"name":"名古屋大学","spots":[["pond","镜之池",15,17,"park"],["engineering","工学部",38,17,"office"],["science","理学部",69,18,"office"],["library","中央图书馆",25,43,"office"],["gate","车站",49,43,"station"],["hall","丰田讲堂",76,45,"office"],["class","文系综合馆",23,76,"office"],["cafeteria","校园食堂",47,78,"shop"],["greenbelt","绿地步道",78,79,"park"]],"base":"#dfe8cf","path":"M395 0Q356 195 392 340T410 600 M0 250H395Q580 240 800 255 M70 95Q130 200 120 250 M110 250V490H395 M395 470Q565 470 800 420","decor":"<path d=\"M20 25H185V160H20Z\" fill=\"#b9d1a9\"/><path d=\"M28 42 143 55 167 148 40 152Z\" fill=\"#aacfd9\" stroke=\"#8eb9c4\" stroke-width=\"3\"/><path d=\"M490 230Q640 217 790 215V550H490Z\" fill=\"#c0d4a8\"/><ellipse cx=\"655\" cy=\"435\" rx=\"110\" ry=\"80\" fill=\"#aec99a\"/><path d=\"M414 0Q374 200 405 340T424 600\" stroke=\"#a9b8b0\" stroke-width=\"34\" fill=\"none\"/><path d=\"M414 0Q374 200 405 340T424 600\" stroke=\"#f0eddb\" stroke-width=\"2\" stroke-dasharray=\"18 10\" fill=\"none\"/>"}};
function assignCampuses(){let pigs=S.characters.filter(c=>isFamily(c)&&c.familyRole==='pig'),a=pigs.find(c=>c.kind==='pig1')||pigs[0],b=pigs.find(c=>c.id!==a?.id&&c.kind==='pig2')||pigs.find(c=>c.id!==a?.id);if(a)a.institution='早稻田大学';if(b)b.institution='东洋大学';for(const c of S.characters)if(isMalaySister(c))c.institution='东洋大学'}
function isMalaySister(c){return /^(马来姐|馬來姐|马来姐姐|馬來姐姐)$/.test(String(c.name||'').trim())}
function campusKey(c){return c.institution==='早稻田大学'?'waseda':c.institution==='东洋大学'?'toyo':c.institution==='名古屋大学'?'nagoyaCampus':''}
function campusResident(c){return !!CAMPUSES[c.location]&&!eventOf(c)}
function campusBackdrop(key){let w=CAMPUSES[key];return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="'+w.base+'"/>'+w.decor+'<path d="'+w.path+'" stroke="#d7c7ad" stroke-width="29" stroke-linecap="round" fill="none"/><path d="'+w.path+'" stroke="#fff4dc" stroke-width="20" stroke-linecap="round" fill="none"/>'+campusLandscapeDetails(key)+'</svg>'}
function campusLandscapeDetails(key){
 let pts=key==='waseda'?[[70,250],[570,110],[756,340],[720,500],[290,460]]:key==='toyo'?[[520,330],[630,360],[690,470],[252,440]]:[[30,350],[160,170],[520,315],[690,335],[740,515],[650,520]];
 return pts.map(([x,y],i)=>scenicTree(x,y,.53+i%2*.09,key==='waseda'?'ginkgo':'round')).join('')+(key==='nagoyaCampus'?scenicBench(580,490)+scenicBench(640,490):'')
}
function campusBuilding(key,id,k){
 if(['arena','hall','east','class','lab','experiment','library','engineering','science','union','study'].includes(id)){
 let color=key==='waseda'?'#d7b8a0':key==='toyo'?'#d4dfdf':'#d6d5bd',roof=key==='waseda'?'#a96068':key==='toyo'?'#7195a0':'#819d87';
 let type=id==='arena'?'arena':key==='nagoyaCampus'&&id==='hall'?'auditorium':id==='library'?'library':id==='experiment'?'low':key==='waseda'&&id==='hall'?'tower':key==='toyo'&&id==='east'?'tower':'block';
 let art=type==='arena'?'<path d="M8 35Q50 7 92 35V76H8Z" fill="'+color+'"/><path d="M8 35Q50 7 92 35" stroke="'+roof+'" stroke-width="5"/><path d="M22 46H78V64H22Z" fill="#abc9cf"/>':type==='auditorium'?'<path d="M8 45H73V78H8ZM61 19H91V78H61Z" fill="'+color+'"/><path d="M56 19H96M8 45H61" stroke="'+roof+'" stroke-width="5"/><path d="M66 31h19v19H66Z" fill="#abc9cf"/><path d="M18 56h34v12H18Z" fill="#a7bdbf"/>':type==='library'?'<path d="M8 31 50 18 92 31V78H8Z" fill="'+color+'"/><path d="M15 37H85V63H15Z" fill="#a6c8ce"/><path d="M30 37v26m20-26v26m20-26v26" stroke="#f5e8d3" stroke-width="3"/><path d="M40 65H60V78H40Z" fill="#a48e7a"/>':(()=>{let top=type==='tower'?9:type==='low'?34:23;return '<rect x="12" y="'+top+'" width="76" height="'+(78-top)+'" rx="3" fill="'+color+'"/><path d="M10 '+top+'H90" stroke="'+roof+'" stroke-width="5"/>'+Array.from({length:type==='tower'?4:type==='low'?1:2},(_,r)=>[21,43,65].map(x=>'<rect x="'+x+'" y="'+(top+8+r*14)+'" width="13" height="8" rx="1" fill="#b4d1d4"/>').join('')).join('')+'<path d="M43 64H57V78H43Z" fill="#ac9a85"/>'})();
 return '<svg viewBox="0 0 100 90" aria-hidden="true"><g stroke="#897662" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+art+'</g></svg>'
 }
 if(id==='westgate'||id==='southgate')id='gate';
 let p=key==='waseda'&&id==='hall'?'<path d="M10 48h62v31H10z" fill="#dbc1a2"/><path d="M5 48 40 22 76 48Z" fill="#9e8276"/><path d="M62 79V20h24v59" fill="#d1b497"/><path d="M58 21 74 5 90 21Z" fill="#9e8276"/><circle cx="74" cy="32" r="7" fill="#fff1d7"/><path d="M74 27v5l4 2" fill="none"/><path d="M31 60h14v19H31z" fill="#a88d78"/>':id==='gate'?'<path d="M10 78V39h19v39m42 0V39h19v39" fill="#d2b294"/><path d="M8 40h23m38 0h23M29 51Q50 27 71 51" stroke="#907761" stroke-width="5" fill="none"/><rect x="34" y="26" width="32" height="13" rx="2" fill="'+(key==='waseda'?'#a76065':'#76989d')+'"/>':k==='office'?'<rect x="12" y="17" width="76" height="62" rx="3" fill="'+(key==='waseda'?'#d9b8a0':'#d1dcda')+'"/><path d="M9 17h82" stroke="'+(key==='waseda'?'#a76065':'#76989d')+'" stroke-width="7"/>'+[23,44,65].map(x=>[28,46].map(y=>'<rect x="'+x+'" y="'+y+'" width="13" height="12" rx="1" fill="#b5d4d5"/>').join('')).join('')+'<path d="M43 64h14v15H43z" fill="#a48b77"/>':'';
 return p?'<svg viewBox="0 0 100 90" aria-hidden="true"><g stroke="#88715e" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">'+p+'</g></svg>':building(k)
}
// Fictional weekday variation, not the real university timetable.
function wasedaWorkSlot(h,day,salt=false){
 const meeting=[0,2,4].includes(day%7);
 if(h<10.5)return ["hall",salt?"在33号馆阅读人格心理学文献":"在33号馆阅读心理学文献"];
 if(h<12)return meeting?["lab","在32号馆参加研究组会"]:["hall",salt?"在33号馆准备研究指导资料":"在33号馆设计心理学实验"];
 if(h<14.5)return salt?["lab","在32号馆指导学生研究"]:["hall","在33号馆分析数据与办公"];
 if(salt)return ["hall",h<16?"在33号馆讨论心理测量与数据分析":"在33号馆进行研究与学术交流"];
 return ["building19",h<16?day%2===0?"在19号馆撰写论文":"在19号馆分析研究数据":day%2===0?"在19号馆参加学术交流":"在19号馆整理研究资料"];
}
function campusRoutine(c,h,weekday){
 let key=campusKey(c),malay=isMalaySister(c),student=c.job==='学生'||c.kind==='pig2'&&isFamily(c)||malay,work=c.job==='社会心理学家'||c.kind==='pig1'&&isFamily(c);if(malay){c.institution='东洋大学';key='toyo'}if(!key||!(student||work)||!weekday)return false;
 let end=student?15:17,commute=Math.max(1/6,c.commute/60),start=9-commute;
 if(h>=start&&h<9){c.location='station';c.action='前往'+c.institution;return true}
 if(h>=end&&h<end+commute){c.location='station';c.action=student?'放学回家':'下班回家';return true}
 if(h<9||h>=end)return false;
 c.location=key;
 if(h>=12&&h<13||c.hunger<28){c.campusSpot='cafeteria';c.action='在大学食堂吃饭';c.hunger=clamp(c.hunger+8);c.energy=clamp(c.energy+2)}
 else if(c.energy<25){c.campusSpot=key==='waseda'?'hall':'east';c.action=key==='waseda'?'在33号馆休息':'在8号馆休息';c.energy=clamp(c.energy+5)}
 else if(key==='waseda'){[c.campusSpot,c.action]=wasedaWorkSlot(h,Math.floor(S.minute/1440),false);c.skill=clamp(c.skill+.2);if(S.minute%1440===1010)c.coins+=30}
 else{let i=h<11?0:h<12?1:h<14?2:3;c.campusSpot='east';c.action=malay?['在8号馆参加课程活动','在8号馆和同学交流','在8号馆学习与准备资料','在8号馆参加校园活动'][i]:['在8号馆上课','在8号馆复习课堂笔记','在8号馆自习与完成作业','在8号馆参加课堂讨论'][i];c.skill=clamp(c.skill+.4)}
 return true
}
function scenePeople(sc){if(sc.kayo)return S.characters.filter(p=>p.location==='kayo'&&!eventOf(p));return (sc.campus?S.characters.filter(p=>campusResident(p)&&p.location===sc.campus):sc.travel?eventMembers(sc.e):sc.residential?S.characters.filter(p=>cityResident(p)&&currentCity(p)===sc.city):S.characters.filter(p=>p.location!=='travel'&&!whiteAway(p)&&!cityResident(p)&&!campusResident(p)&&(!eventOf(p)||eventOf(p).kind==='local'))).filter(p=>p.location!=='kayo'&&!kayoAttend(p))}
function sceneLocation(sc,p){if(sc.kayo)return p.kayoSpot||'lounge';return sc.campus?p.campusSpot||'gate':sc.travel?sc.e.current||sc.spots[0][0]:sc.residential?(p.citySpot==='home'?(isSalt(p)?'salt-home':isMalai(p)?'malai-home':'home'):p.citySpot||'home'):p.location}
function environment(m,region='community'){
 let day=Math.floor(m/1440),seasonIndex=Math.floor(day/90)%4,season=['spring','summer','autumn','winter'][seasonIndex],hour=m%1440/60,period=hour<5||hour>=20?'night':hour<8?'dawn':hour>=17?'dusk':'day';
 // Deterministic weather per region and six-hour block; reloading never rerolls the sky.
 let area=/^(waseda|toyo|community|东京)$/.test(region)?'东京':region==='nagoyaCampus'?'名古屋':region;
 let seed=Array.from(area).reduce((n,s)=>(Math.imul(n,31)+s.codePointAt(0))>>>0,17);
 let block=Math.floor(m/360),hash=Math.imul((block+1)^seed,0x45d9f3b)>>>0;hash=Math.imul(hash^(hash>>>16),0x45d9f3b)>>>0;let v=(hash^(hash>>>16))>>>0;v%=100;
 let weather;
 if(season==='winter'&&!/昆明|大理/.test(area)){weather=v<55?'sunny':v<69?'drizzle':v<74?'downpour':v<92?'light-snow':'heavy-snow'}
 else if(season==='summer')weather=v<53?'sunny':v<70?'drizzle':v<85?'downpour':'thunderstorm';
 else weather=v<68?'sunny':v<88?'drizzle':v<95?'downpour':'thunderstorm';
 let weatherName={sunny:'晴天',drizzle:'微雨',downpour:'暴雨',thunderstorm:'雷阵雨','light-snow':'小雪','heavy-snow':'大雪'}[weather],seasonName=['春天','夏天','秋天','冬天'][seasonIndex];
 let nightHash=(Math.imul((day+13)^seed,0x27d4eb2d)>>>0);nightHash=(nightHash^(nightHash>>>16))>>>0;let meteor=period==='night'&&weather==='sunny'&&hour>=21&&hour<24&&nightHash%12===0;
 return {region,season,period,weather,weatherName,seasonName,meteor,label:seasonName+' · '+weatherName+' · '+({dawn:'清晨',day:'白天',dusk:'黄昏',night:'夜晚'}[period])}
}
function wetWeather(e){return e.weather!=='sunny'}
function severeWeather(e){return ['downpour','thunderstorm','heavy-snow'].includes(e.weather)}
function weatherChoices(spots,region,outdoor=['park','garden']){let e=environment(S.minute,region);if(!wetWeather(e))return spots;let safe=spots.filter(s=>!outdoor.includes(s));return safe.length?(severeWeather(e)?safe:[...safe,...spots]):spots}
function weatherGround(e){
 if(!wetWeather(e))return '';let snow=e.weather.includes('snow'),coords=[[12,15],[36,37],[64,49],[87,58],[18,80],[53,88],[91,12],[33,65],[75,90],[7,52],[48,14],[60,76]];
 return '<svg class="weather-ground" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">'+coords.slice(0,severeWeather(e)?12:7).map(([x,y],i)=>snow?'<path d="M'+(x*8-30)+' '+(y*6)+'q8-15 24-8 11-12 30 0 19-2 24 12-29 9-64 0Z" fill="#fffdf6" opacity=".85"/>':'<g transform="translate('+x*8+' '+y*6+')"><ellipse rx="'+(19+i%3*8)+'" ry="'+(5+i%4*2)+'" fill="#8faebc" opacity=".56"/><ellipse rx="13" ry="3" fill="none" stroke="#e1eff0" stroke-width="1.6"/></g>').join('')+'</svg>'}
const SKY_FRACTION=32;
function groundY(y){return SKY_FRACTION+(100-SKY_FRACTION)*y/100}

/* Rounded, layered storybook horizons: celestial sky and local landscape share one composition. */
function horizonArt(e){
 let region=e.region==='nagoyaCampus'?'名古屋':e.region||'community',night=e.period==='night',wet=wetWeather(e),snow=e.weather.includes('snow');
 let palettes=night?['#788ba3','#697f8d','#789184']:e.period==='dusk'?['#c4acb4','#b0b4a1','#bac6a0']:e.period==='dawn'?['#c4c6ce','#adc3ad','#bed0a6']:wet?['#b0c2c9','#9aafaa','#b4c7b5']:['#bfd5cf','#a9c5ab','#bed3a3'];
 if(snow)palettes=night?['#8196ae','#a2b4bc','#c1cfd1']:['#d3e1e7','#c3d5d9','#e0e8dd'];
 let [far,mid,near]=palettes,style=/^(东京|上海|waseda|toyo|维也纳|名古屋)$/.test(region)?'city':/丽江|大理/.test(region)?'mountains':/苏州|南浔|杭州|昆明/.test(region)?'water':'woods';
 let farShape=style==='mountains'?'M0 150 90 87 155 105 255 33 310 89 408 19 469 80 542 52 650 102 718 58 800 145V240H0Z': 'M0 130Q66 113 120 128Q214 62 300 104Q400 49 495 99Q592 79 665 115Q742 96 800 133V240H0Z';
 let art='<path d="'+farShape+'" fill="'+far+'"/>';
 if(style==='city'){
  let buildings=region==='waseda'?[[44,44,45],[105,51,59],[210,41,67],[367,64,77],[462,38,45],[650,59,65],[728,48,53]]:region==='toyo'?[[36,48,56],[116,35,77],[248,68,42],[374,42,88],[493,62,56],[636,43,68],[718,37,83]]:region==='上海'?[[40,42,72],[114,32,55],[210,41,70],[342,51,90],[499,48,55],[600,45,81],[704,56,58]]:region==='维也纳'?[[45,62,54],[146,44,70],[254,59,60],[365,47,82],[491,53,65],[615,62,54],[716,53,70]]:[[32,44,52],[108,38,67],[221,51,55],[353,39,80],[478,56,55],[596,48,68],[704,48,61]];
  art+=buildings.map(([x,w,h],i)=>{let y=161-h;return '<g fill="'+mid+'" opacity=".87"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+(h+29)+'" rx="2"/>'+(region==='waseda'||region==='维也纳'||region==='名古屋'?'<path d="M'+(x-5)+' '+y+'l'+(w/2+5)+' -17 '+(w/2+5)+' 17Z"/>':'')+(night&&!wet?Array.from({length:3},(_,k)=>'<rect x="'+(x+7+k*(w-12)/3)+'" y="'+(y+13+(k%2)*15)+'" width="4" height="6" rx="1" fill="#f5d8a0" opacity=".65"/>').join(''):'')+'</g>'}).join('');
  if(region==='上海')art+='<path d="M420 151V51M420 51V21" stroke="'+mid+'" stroke-width="7"/><circle cx="420" cy="80" r="15" fill="'+mid+'"/><circle cx="420" cy="117" r="19" fill="'+mid+'"/>';
  if(region==='waseda')art+='<path d="M385 151V68H415V151M381 68 400 40 419 68Z" fill="'+mid+'"/><circle cx="400" cy="82" r="7" fill="'+far+'"/>';
 }else if(style==='water'){
  art+=Array.from({length:6},(_,i)=>{let x=18+i*150,y=145-(i%3)*7;return '<g fill="'+mid+'" opacity=".85"><path d="M'+x+' '+y+'l29 -19 29 19h-7v32h-44v-32Z"/><rect x="'+(x+19)+'" y="'+(y+8)+'" width="10" height="24" fill="'+far+'"/></g>'}).join('');
 }else if(style==='mountains'&&region==='丽江'){
  art+='<path d="M255 33 222 65 249 57 269 72 282 61ZM408 19 374 59 398 50 418 65 432 51Z" fill="'+(night?'#c4d0db':'#f6f6ec')+'" opacity=".86"/>';
 }
 art+='<path d="M0 169Q75 150 145 160Q256 127 342 151Q433 119 529 151Q660 133 800 169V240H0Z" fill="'+mid+'"/>';
 let trees=style==='city'?[12,180,315,565,790]:style==='water'?[22,122,338,590,771]:[20,76,175,275,430,543,675,772];
 art+=trees.map((x,i)=>{let y=162-(i%3)*8,r=12+(i%4)*3;return '<g fill="'+mid+'" opacity=".9"><path d="M'+(x-2)+' '+(y-12)+'h4v36h-4Z"/><circle cx="'+x+'" cy="'+(y-14)+'" r="'+r+'"/><circle cx="'+(x-9)+'" cy="'+(y-6)+'" r="'+(r*.68)+'"/><circle cx="'+(x+9)+'" cy="'+(y-5)+'" r="'+(r*.76)+'"/></g>'}).join('');
 art+='<path d="M0 192Q115 168 220 184Q375 147 520 177Q665 166 800 192V240H0Z" fill="'+near+'"/>';
 return '<svg class="story-horizon" data-horizon-style="'+style+'" viewBox="0 0 800 240" preserveAspectRatio="none" aria-hidden="true">'+art+'</svg>'
}

function skyArt(e){
 let night=e.period==='night',wet=wetWeather(e),dawn=e.period==='dawn',dusk=e.period==='dusk',cloudCount=wet?5:3;
 let stars=night&&!wet?Array.from({length:38},(_,i)=>'<i class="sky-star '+(i%9===0?'bright-star':'')+'" style="left:'+((i*37+9)%96+2)+'%;top:'+((i*29+12)%84+5)+'%;--star-size:'+(i%9===0?5:2+i%3)+'px;--star-delay:-'+((i*.73)%5)+'s"></i>').join(''):'';
 let body=!wet?(night?'<div class="sky-moon" aria-hidden="true"><i></i><i></i><i></i></div>':'<div class="sky-sun" aria-hidden="true"></div>'):'';
 let clouds=Array.from({length:cloudCount},(_,i)=>'<svg class="sky-cloud" style="left:'+([6,37,72,20,57][i])+'%;top:'+([25,49,16,7,61][i])+'%;width:'+([25,33,23,30,32][i])+'%;--cloud-delay:-'+(i*11)+'s" viewBox="0 0 150 52" aria-hidden="true"><path d="M14 43Q0 42 5 31Q8 20 24 23Q26 5 45 7Q59-4 76 12Q94 1 108 18Q128 12 133 28Q150 27 145 41Q143 47 129 47H20Q14 47 14 43Z" fill="currentColor"/></svg>').join('');
 let meteors=e.meteor?'<div class="sky-meteors">'+Array.from({length:5},(_,i)=>'<i style="left:'+([22,71,54,88,42][i])+'%;top:'+([5,12,32,4,18][i])+'%;--meteor-delay:'+([.4,2.7,5.1,8.4,11.2][i])+'s"></i>').join('')+'</div><div class="sky-event-label">流星雨</div>':'';
 return '<div class="sky-scene" data-sky-period="'+e.period+'" data-sky-wet="'+wet+'" aria-hidden="true">'+stars+body+clouds+meteors+'</div>'
}
function environmentLayer(e,indoor=false){
 let w=e.weather,rain=['drizzle','downpour','thunderstorm'].includes(w),snow=w.includes('snow'),n=({drizzle:42,downpour:88,thunderstorm:96,'light-snow':40,'heavy-snow':85})[w]||(['spring','autumn'].includes(e.season)?16:0);
 let particles=count=>Array.from({length:count},(_,i)=>'<i class="weather-particle '+(rain?'rain-drop':snow?'snow-flake':'season-leaf')+'" style="--px:'+((i*37+11)%100)+'%;--py:'+((i*23+7)%100)+'%;--delay:-'+((i*.37)%8)+'s;--drift:'+((i%5-2)*22)+'px;--flake-size:'+(3+i%5)+'px"></i>').join('');
 if(indoor)return wetWeather(e)?'<div class="world-environment window-weather" aria-hidden="true">'+particles(Math.min(n,24))+'</div>':'';
 let icon=w==='sunny'?(e.period==='night'?'☾':'☀'):w==='thunderstorm'?'ϟ':snow?'❄':'☂';
 return '<div class="world-environment climate-overlay" aria-hidden="true"><div class="world-light"></div>'+weatherGround(e)+'<div class="weather-foreground">'+particles(n)+(w==='thunderstorm'?'<div class="world-lightning"></div>':'')+'</div><div class="climate-label"><span>'+icon+'</span><b>'+e.weatherName+'</b><small>'+e.seasonName+'</small></div></div>'
}
function applyEnvironment(m,e,indoor=false){
 m.dataset.season=e.season;m.dataset.period=e.period;m.dataset.weather=e.weather;let old=m.querySelector('.world-environment'),sky=m.querySelector('.sky-scene'),horizon=m.querySelector('.story-horizon'),key=[e.region,e.season,e.period,e.weather,indoor,e.meteor].join('-');if(old&&old.dataset.key===key&&((indoor&&!sky)||(!indoor&&sky&&sky.dataset.key===key)))return;if(old)old.remove();if(sky)sky.remove();if(horizon)horizon.remove();if(!indoor){m.insertAdjacentHTML('afterbegin',skyArt(e)+horizonArt(e));m.querySelector('.sky-scene').dataset.key=key}
 let layer=environmentLayer(e,indoor);if(layer){m.insertAdjacentHTML('beforeend',layer);m.querySelector('.world-environment').dataset.key=key}
}
function umbrellaArt(p,e){
 if(!wetWeather(e))return '';let color=({pig1:'#d59a72',pig2:'#8eaeba',cat:'#e6c477',hamster:'#d5ad87',whitepig:'#dba5bc',zhaipig:'#85aa96',molipig:'#b6a6d3',salt:'#8293ab',malai:'#e0a0bd'})[p.kind]||'#c2b69f';
 return '<span class="character-umbrella" aria-hidden="true"><svg viewBox="0 0 150 120"><g stroke="#776353" stroke-linejoin="round" stroke-linecap="round"><path d="M75 25v80q0 12 10 12 7 0 7-7" stroke-width="3.5" fill="none"/><path d="M5 48Q14 5 75 5T145 48Q129 36 112 48Q94 36 75 48Q56 36 38 48Q20 36 5 48Z" fill="'+color+'" stroke-width="3"/><path d="M75 5Q40 12 38 48M75 5Q110 12 112 48M75 5v43" fill="none" stroke="#fff2e2" stroke-width="1.8"/><path d="M75 0v5" stroke-width="3"/></g></svg></span>'
}
function spotOutdoors(sc,sp){return !!sp&&(sp[0]==='station'||sp[0]==='gate'||!!detailProfiles[placeProfile(sc,sp)]?.[1])}
function scene(c=sel(),force=false){let e=eventOf(c);if(!force&&(view==='kayo'||view==='follow'&&c.location==='kayo'&&!e))return {title:'火曜心理学术交流会',spots:KAYO_MAP,kayo:true,travel:false};let ck=!force&&(CAMPUSES[view]?view:view==='follow'&&campusResident(c)?c.location:null);if(ck)return {title:CAMPUSES[ck].name,spots:CAMPUSES[ck].spots,campus:ck,travel:false};let homeCity=!force&&(HOME_CITIES[view]?view:view==='follow'&&cityResident(c)?currentCity(c):null);if(homeCity)return {title:homeCity+' · 日常生活',spots:HOME_CITIES[homeCity].spots,travel:false,city:homeCity,residential:true};if((view==='home'&&!force)||!e||e.kind==='local')return {title:'香香城堡 · 生活社区',spots:places,travel:false};let specialized={study:[['class','教室',20,25,'office'],['library','图书馆',50,25,'office'],['tutor','辅导室',80,25,'house'],['garden','校园花园',20,75,'park'],['exam','考场',50,75,'office'],['cafe','休息区',80,75,'shop']],work:[['office','办公室',20,25,'office'],['meeting','会议室',50,25,'office'],['client','合作伙伴',80,25,'house'],['garden','休息花园',20,75,'park'],['studio','项目工作室',50,75,'office'],['cafe','茶水间',80,75,'shop']],social:[['hall','活动大厅',20,25,'house'],['shop','礼品铺',50,25,'shop'],['cafe','甜点屋',80,25,'shop'],['garden','花园',20,75,'park'],['stage','小舞台',50,75,'office'],['rest','休息室',80,75,'house']],custom:[['start','准备区',20,25,'house'],['explore','探索区',50,25,'park'],['help','交流中心',80,25,'office'],['rest','休息区',20,75,'shop'],['challenge','挑战地点',50,75,'office'],['finish','回忆角落',80,75,'house']]};let city=eventCity(e),customMap=citySpots(city);let spots=specialized[e.kind]||customMap||(city==='苏州'?suzhou:[['arrival','交通枢纽',20,25,'station'],['oldtown','当地街区',50,25,'shop'],['landmark','特色景点',80,25,'office'],['garden','城市公园',20,75,'park'],['food','美食街',50,75,'shop'],['inn','旅馆',80,75,'house']]);return {title:e.kind==='travel'?eventCity(e)+' · '+(e.preset?'第 '+(e.stage+1)+'/'+e.stages.length+' 天':'旅行地图'):e.title+' · 事件地图',spots,travel:true,e,city:e.kind==='travel'?city:''}}

let renderedMapKey=null;
const movingSprites=new Map();
function walkingRoute(from,to,community){
 let points=[from];
 // Walk down/up to the central path for longer horizontal moves in the community.
 if(community&&Math.abs(to.x-from.x)>15){let roadY=groundY(from.y<groundY(45)&&to.y<groundY(45)?24:from.y>groundY(57)&&to.y>groundY(57)?73:from.y<groundY(51)?40:65);points.push({x:from.x,y:roadY},{x:to.x,y:roadY})}
 points.push(to);
 return points.filter((p,i)=>!i||Math.hypot(p.x-points[i-1].x,p.y-points[i-1].y)>.1)
}
function animateSprite(node,to,community,map){
 let old=node._target;
 if(old&&Math.abs(old.x-to.x)<.01&&Math.abs(old.y-to.y)<.01)return;
 let from=old;
 if(node._walk){let style=getComputedStyle(node);if(map.clientWidth&&map.clientHeight)from={x:parseFloat(style.left)/map.clientWidth*100,y:parseFloat(style.top)/map.clientHeight*100};node._walk.cancel();node._walk=null}
 node._target=to;node.style.left=to.x+'%';node.style.top=to.y+'%';
 if(!from||!Number.isFinite(from.x)||!Number.isFinite(from.y)||typeof node.animate!=='function'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){node.classList.remove('walking');return}
 let points=walkingRoute(from,to,community),lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y));
 let distance=lengths.at(-1);if(distance<.2){node.classList.remove('walking');return}
 let duration=Math.min(2350,Math.max(450,distance*24));let frames=points.map((p,i)=>({left:p.x+'%',top:p.y+'%',offset:lengths[i]/distance}));
 node.classList.add('walking');let walk=node.animate(frames,{duration,easing:'linear',fill:'none'});node._walk=walk;
 walk.onfinish=()=>{if(node._walk===walk){node._walk=null;node.classList.remove('walking')}};
}
function clearMapSprites(){for(let n of movingSprites.values())if(n._walk)n._walk.cancel();movingSprites.clear();renderedMapKey=null}

let placeView=null,roomReturn=null;
const detailProfiles={
 cafe:['咖啡吧台 · 窗边座位 · 小圆桌',false],food:['取餐区 · 餐桌 · 热乎乎的饭菜',false],library:['书架 · 阅读桌 · 自习区',false],lab:['实验设备 · 测试桌 · 记录区',false],office:['电脑 · 办公桌 · 资料柜',false],classroom:['黑板 · 讲台 · 学习座位',false],hall:['讲台 · 观众席 · 交流区',false],poster:['学术海报 · 展示台',false],shop:['商品货架 · 收银台 · 展示柜',false],inn:['床铺 · 行李区 · 窗边休息椅',false],museum:['展品 · 参观区 · 展墙',false],mural:['古朴壁画 · 观赏区',false],garden:['草木 · 小径 · 长椅',true],waterfront:['水岸 · 步道 · 观景处',true],mountain:['远山 · 观景步道',true],tea:['茶田 · 茶屋 · 小径',true],street:['沿街小店 · 石板路',true],gate:['校门 · 校园步道',true],station:['站台 · 候车区 · 列车',true]};
function placeProfile(sc,spot){
 let [id,name,x,y,k]=spot;if(sc.kayo)return id==='zoom'?'hall':'inn';
 if(sc.campus&&['gate','westgate','southgate'].includes(id))return sc.campus==='nagoyaCampus'?'station':'gate';if(sc.campus&&id==='east')return 'classroom';if(sc.campus&&id==='building19')return 'office';if(sc.campus&&id==='arena')return 'hall';if(sc.campus&&id==='pond')return 'waterfront';if(sc.campus&&['hill','greenbelt','courtyard'].includes(id))return 'garden';if(sc.campus&&['class','engineering','science'].includes(id))return 'classroom';
 let rules=[[/壁画|白沙/,'mural'],[/图书|藏书|自习/,'library'],[/实验/,'lab'],[/研究室|工作室|办公|辅导|交流中心|项目/,'office'],[/教学|教室|考场|校园$/,'classroom'],[/海报/,'poster'],[/会议|学术|舞台|活动大厅|会场/,'hall'],[/食堂|美食|料理|甜点/,'food'],[/咖啡|喫茶|茶水|茶馆/,'cafe'],[/校园入口/,'gate'],[/车站|交通|地铁|入口/,'station'],[/旅馆|民宿|休息室|休息区|回忆角落/,'inn'],[/雪山|苍山|虎丘/,'mountain'],[/西湖|洱海|滇池|翠湖|湖滨|外滩|滨江|水巷|平江|百间楼|山塘/,'waterfront'],[/园林|花园|公园|豫园|庭院|小莲庄|虎跑/,'garden'],[/茶村|龙井/,'tea'],[/宫|博物馆|民族村/,'museum'],[/古城|古镇|古村|武康|老街|南京路|御街|商店街|大须|双廊|喜洲/,'street'],[/商店|集市|礼品铺|商场/,'shop']];
 return rules.find(r=>r[0].test(name))?.[1]||({park:'garden',station:'station',office:'office',shop:'shop',house:'inn'}[k]||'inn')
}
function sceneFurniture(type,x,y,w=125,h=105){return '<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" viewBox="0 0 100 92"><g stroke="#84664f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+(roomArt[type]||roomArt.toy)+'</g></svg>'}
function indoorDetail(profile){
 let f=sceneFurniture,wall=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7" fill="'+c+'" stroke="#ad9074" stroke-width="3"/>',out='';
 let rows={
 cafe:[['espresso',80,65,110,105],['kettle',195,80,90,85],['coffee',295,80,88,85],['table',95,345,145,120],['table',500,345,145,120],['armchair',20,365,100,100],['armchair',635,365,100,100],['plant',675,182,85,98]],
 food:[['ricecooker',75,65,110,105],['kettle',195,80,90,85],['microwave',290,80,110,85],['table',90,345,160,125],['table',480,345,160,125],['plant',680,185,85,95]],
 library:[['shelf',40,75,180,240],['shelf',580,75,180,240],['desk',100,365,140,110],['desk',330,305,140,110],['desk',560,365,140,110],['lamp',270,315,80,120]],
 office:[['desk',45,160,140,110],['desk',310,160,140,110],['desk',575,160,140,110],['desktop',65,95,100,95],['monitor',332,95,100,95],['laptop',595,95,100,95],['shelf',25,335,135,180],['table',320,375,145,120],['armchair',625,365,100,100]],
 lab:[['desk',40,170,150,110],['desk',305,170,150,110],['desk',570,170,150,110],['desktop',65,105,100,95],['monitor',330,105,100,95],['tablet',600,105,100,95],['cabinet',40,335,145,130],['table',320,375,145,120]],
 classroom:[['desk',335,185,140,110],...Array.from({length:6},(_,i)=>['desk',60+(i%3)*260,320+Math.floor(i/3)*110,140,105])],
 hall:[['desk',335,185,140,110],...Array.from({length:6},(_,i)=>['armchair',60+(i%3)*260,315+Math.floor(i/3)*100,130,100])],
 poster:[['table',310,330,145,120],['plant',670,270,90,110]],
 shop:[['shelf',22,85,170,230],['shelf',610,85,170,230],['laptop',422,92,95,85],...['coffee','lamp','camera','plant'].map((k,i)=>[k,185+i*110,338,105,108])],
 inn:[['bed',36,120,260,240],['cabinet',595,135,155,175],['lamp',300,180,85,155],['rug',245,350,295,165],['armchair',560,350,100,100]],
 museum:[['sofa',270,320,260,150],['plant',645,310,95,120]],mural:[['armchair',270,320,110,120],['plant',645,310,95,120]]
 };
 if(profile==='cafe'||profile==='food')out=wall(55,160,350,95,'#d2ad85')+wall(45,150,370,18,'#f5dfb9');
 if(profile==='shop')out=wall(245,160,310,100,'#d4b48b')+wall(235,147,330,20,'#f8e1ba');
 if(profile==='classroom'||profile==='hall')out=wall(180,45,440,125,profile==='classroom'?'#719487':'#eee4d1')+'<path d="M235 88h320m-320 26h235" stroke="#fff1d2" stroke-width="5" stroke-linecap="round"/>';
 if(profile==='lab')out=wall(260,56,280,55,'#d9e7de')+'<path d="M280 91h35l18-18 24 24 20-14 25 4 22-17 30 20h60" fill="none" stroke="#73988c" stroke-width="4"/>';
 if(['poster','museum','mural'].includes(profile))out=Array.from({length:3},(_,i)=>wall(55+i*245,45,200,170,profile==='mural'?'#d9b78f':'#fff4dc')+(profile==='poster'?'<path d="M'+(80+i*245)+' 83h145m-145 25h115m-115 25h140m-140 25h100" stroke="#91b1a1" stroke-width="5"/>':'<g transform="translate('+(80+i*245)+' 60)" stroke="#a17d60" stroke-width="3" fill="none"><circle cx="75" cy="38" r="23" fill="#e9c99d"/><path d="M16 128Q41 65 75 85T134 128ZM30 104l28-30 28 32 18-19 33 35"/></g>')).join('');
 return roomBackdrop()+'<svg class="detail-props" viewBox="0 0 800 570" preserveAspectRatio="none" aria-hidden="true">'+out+(rows[profile]||rows.inn).map(row=>f(...row)).join('')+'</svg>'
}
function outdoorDetail(profile){
 let tree=(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M0 45v68" stroke="#a88b69" stroke-width="12"/><circle cy="28" r="37" fill="#a5c38d"/><circle cx="-23" cy="48" r="23" fill="#b6d19a"/><circle cx="22" cy="46" r="27" fill="#92b27e"/></g>';
 let hills='<path class="room-hills" d="M0 204Q105 90 220 198Q345 70 470 192Q620 65 800 190V340H0Z" fill="#c0d2a9"/><path d="M0 235Q175 180 350 235T800 230V600H0Z" fill="#dbe8be"/>';
 let path='<path d="M-70 580Q160 345 400 405T870 335" fill="none" stroke="#d7bda1" stroke-width="94"/><path d="M-70 580Q160 345 400 405T870 335" fill="none" stroke="#f7e8c9" stroke-width="82"/>';
 let art=hills+path+tree(100,180)+tree(250,125)+tree(650,190)+tree(720,365)+'<ellipse cx="435" cy="280" rx="100" ry="50" fill="#abd2d6"/><path d="M330 287Q435 202 540 287" stroke="#c2a083" stroke-width="18" fill="none"/>';
 if(profile==='waterfront')art=hills+'<path d="M0 220Q175 180 350 220T800 205V435Q550 465 350 410T0 435Z" fill="#a9d5df"/><path d="M40 265q55-12 110 0m100 40q60-10 120 0m135-45q60-10 120 0M170 360q70-8 140 0" fill="none" stroke="#eaf8f5" stroke-width="3"/><path d="M0 510Q200 398 400 460T800 450" stroke="#f5e3c4" stroke-width="85" fill="none"/><path d="M0 420Q200 380 400 425T800 410" stroke="#ba9c7a" stroke-width="7" fill="none"/>'+tree(90,310)+tree(690,318);
 if(profile==='mountain')art='<path d="M0 340 175 115 260 225 440 30 610 245 710 126 800 285V600H0Z" fill="#aabfc0"/><path d="M325 164 440 30 552 170 450 125 402 165 376 137Z" fill="#f8f5e9"/><path d="M0 360Q220 300 420 350T800 315V600H0Z" fill="#b7c99f"/>'+path+tree(85,260)+tree(690,260);
 if(profile==='tea')art=hills+Array.from({length:5},(_,i)=>'<path d="M0 '+(250+i*42)+'Q200 '+(170+i*42)+' 405 '+(250+i*42)+'T800 '+(250+i*42)+'" fill="none" stroke="#91b47e" stroke-width="18"/>').join('')+path;
 if(['street','gate','station'].includes(profile)){
 art='<path d="M0 190H800V600H0Z" fill="#dedbc4"/><path d="M0 370H800V600H0Z" fill="#eee0c4"/><path d="M0 425H800M0 520H800" stroke="#d4bc9b" stroke-width="4"/>';
 if(profile==='station')art+='<rect x="30" y="145" width="740" height="170" rx="25" fill="#b8d3cf" stroke="#829e99" stroke-width="4"/><rect x="40" y="265" width="720" height="25" fill="#8eb2ad"/>'+Array.from({length:6},(_,i)=>'<rect x="'+(70+i*115)+'" y="165" width="85" height="73" rx="9" fill="#e8f0eb" stroke="#94b4b0" stroke-width="4"/>').join('')+'<path d="M0 345H800" stroke="#d6a75f" stroke-width="12"/>';
 else if(profile==='gate')art+='<path d="M110 360V150H165V360M635 360V150H690V360M96 153H179M621 153H704M165 212Q400 20 635 212" stroke="#9d856c" stroke-width="13" fill="none"/><rect x="315" y="110" width="170" height="44" rx="6" fill="#b68a7f"/>'+tree(60,230)+tree(740,230);
 else art+=Array.from({length:4},(_,i)=>'<g transform="translate('+(15+i*195)+' 95)"><path d="M0 70 90 12 180 70Z" fill="'+['#aa8778','#8c9d96','#b18c71','#9a8880'][i]+'"/><rect x="10" y="70" width="160" height="180" fill="#f2dabc" stroke="#b39a80" stroke-width="3"/><rect x="30" y="95" width="120" height="25" rx="4" fill="#a5b4a1"/><rect x="32" y="139" width="48" height="60" fill="#b6d5d4" stroke="#a9937c" stroke-width="3"/><rect x="103" y="139" width="45" height="110" fill="#a68b73"/></g>').join('');
 }
 return '<svg class="detail-backdrop" viewBox="0 '+(profile==='mountain'?'0 800 570':'100 800 470')+'" preserveAspectRatio="none" aria-hidden="true">'+art+'</svg>'
}
function detailArt(sc,spot){if(sc.kayo)return spot[0]==='lounge'?kayoLoungeArt():kayoZoomArt();let profile=placeProfile(sc,spot),out=detailProfiles[profile][1]?outdoorDetail(profile)+'<svg class="detail-regional-art outdoor-regional" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">'+regionDecor(sc.campus||sc.city||'community')+'</svg>':regionalInterior(sc,spot,profile,indoorDetail(profile));if(sc.travel&&sc.city)out+='<div class="detail-landmark">'+landmark(sc.city,spot[0],spot[4])+'</div>';return out}
function observedPeople(pv){if(pv.historical)return [];let sc=pv.sc;if(sc.travel){let e=S.events.find(e=>e.id===sc.e.id);if(!e||e.status!=='active'||(sc.city&&eventCity(e)!==sc.city))return [];sc={...sc,e}}return scenePeople(sc).filter(p=>sceneLocation(sc,p)===pv.spot[0]&&(!sc.travel||eventOf(p)?.id===sc.e.id))}
function returnPlace(){if(!placeView)return;let p=placeView;placeView=null;clearMapSprites();render();if(p.historical)showArchive(p.sc.e.id,p.sc.city)}
function renderPlaceScene(){
 let pv=placeView,sc=pv.sc,spot=pv.spot,m=$('#map'),profile=placeProfile(sc,spot),outdoor=detailProfiles[profile][1],people=observedPeople(pv),key='detail:'+pv.key;
 $('#sceneTitle').textContent=spot[1]+(sc.campus?'':(' · '+(outdoor?'近景':'内部')));m.className='map place-detail '+(sc.kayo?'kayo-interior '+(spot[0]==='zoom'?'kayo-seminar ':''):'')+(outdoor?'detail-outdoor sky-detail':'detail-indoor interior')+(S.minute%1440/60<6||S.minute%1440/60>=20?' night':'');
 if(renderedMapKey!==key||!m.querySelector('.detail-caption')){clearMapSprites();renderedMapKey=key;m.innerHTML=detailArt(sc,spot)+'<div class="detail-caption"><b>'+esc(spot[1])+'</b><small>'+esc(detailProfiles[profile][0])+'</small></div><div class="detail-presence" aria-live="polite"></div>'}
 let visible=new Set(people.map(p=>p.id));for(let [id,n] of movingSprites)if(!visible.has(id)){if(n._walk)n._walk.cancel();n.remove();movingSprites.delete(id)}
 let kayoPoints=sc.kayo?kayoAllocate(people,spot):null;if(sc.kayo)m.dataset.kayoCrowd=String(people.length>5);else delete m.dataset.kayoCrowd;
 people.forEach((p,i)=>{let node=movingSprites.get(p.id);if(!node){node=document.createElement('button');node.type='button';node.className='sprite resident-sprite detail-resident';node.dataset.person=p.id;m.appendChild(node);movingSprites.set(p.id,node)}
 if(sc.kayo){animateSprite(node,kayoPoints.get(p.id),false,m);node.classList.toggle('kayo-speaking',spot[0]==='zoom'&&kayoState().phase===1&&p.name===kayoSpeaker())}else{node.style.left=(18+(i%4)*21)+'%';node.style.top=(73+Math.floor(i/4)*15)+'%'}node.style.setProperty('--motion-delay',sharedCoupleMoment(p)?'0s':(-i*.61)+'s');node.dataset.kind=p.kind;node.dataset.motion=motionFor(p);node.dataset.feeling=faceState(p);node.classList.toggle('selected',p.id===sel().id);
 node.dataset.outdoors=String(outdoor);let content='<div class="sprite-bubble">'+esc(shortActionText(p))+'</div>'+emotionMark(p)+characterPicture(p)+(outdoor?umbrellaArt(p,environment(S.minute,sc.city||sc.campus||'community')):'')+'<span>'+esc(p.name)+'</span>';if(node._content!==content){node.innerHTML=content;node._content=content}node.setAttribute('aria-label',p.name+' · '+activityText(p))});
 applyEnvironment(m,environment(S.minute,sc.city||sc.campus||'community'),!outdoor);
 if(sc.kayo){let label=m.querySelector('.kayo-dialogue');if(label){if(spot[0]==='zoom'&&kayoState().phase===1){let t=kayoTopic();let html='<b>'+esc(t[0])+'</b><small>'+esc(t[1])+'</small><div>'+esc(kayoSpeaker())+'：'+esc(kayoLine())+'</div>';if(label._content!==html){label.innerHTML=html;label._content=html}}else{let msg=spot[0]==='lounge'&&kayoState().phase===2?'大家正在聚餐':spot[0]==='zoom'?'交流会暂未开始':'大家可以自由休息与住宿。';if(label._content!==msg){label.textContent=msg;label._content=msg}}}}
 m.querySelector('.detail-presence').textContent=pv.historical?'旅行回忆 · 场景预览':people.length?people.length+' 位角色在这里':'此刻没有角色在这里';
 $('#focus').textContent=pv.historical?'纪念地图 · 仅供观察':people.length?people.map(p=>p.name+' · '+activityText(p)).join('、'):'角色会按照自己的生活安排来到这里。';$('#home').textContent='返回地图';$('#home').disabled=false
}
function openPlaceScene(sc,spot,historical=false){placeView={sc:{...sc},spot:[...spot],historical,key:(historical?'archive:':'')+(sc.e?.id||sc.campus||sc.city||(sc.kayo?'kayo':'community'))+':'+(sc.city||'')+':'+spot[0]};roomReturn=null;clearMapSprites();if(!historical)tab='life';render()}

function renderPlaceDirectory(sc){let root=$('#placeDirectory');if(!root)return;root.hidden=!sc;if(!sc)return;let markup='<summary>全部地点</summary><div class="place-directory-grid">'+sc.spots.map(([id,name])=>'<button type="button" data-place="'+esc(id)+'">'+esc(name)+'</button>').join('')+'</div>';if(root._markup!==markup){root.innerHTML=markup;root._markup=markup}}
function renderMap(){
 if(placeView){renderPlaceDirectory(null);renderPlaceScene();return}
 $('#home').textContent=roomReturn&&tab==='room'?'返回地图':'返回城堡';
 if(tab==='awards'){renderPlaceDirectory(null);renderBook();return}
 if(tab==='room'){renderPlaceDirectory(null);clearMapSprites();renderInterior();return}
 let sc=scene(),c=sel(),m=$('#map'),hour=S.minute%1440/60,key=sc.kayo?'kayo':sc.travel?'event:'+sc.e.id+':'+eventCity(sc.e):sc.campus?'campus:'+sc.campus:sc.residential?'home:'+sc.city:'community';
 renderPlaceDirectory(sc);$('#sceneTitle').textContent=sc.title;m.className='map landscape-world'+(!sc.travel&&!sc.campus&&!sc.residential&&!sc.kayo?' community-world':'')+(sc.kayo?' kayo-world city-world':'')+(sc.travel?' travel':'')+(sc.campus?' city-world campus-world campus-'+sc.campus:'')+(sc.residential?' residential':'')+(cityWorlds[sc.city]?' city-world city-'+cityWorlds[sc.city].id:'')+(hour<6||hour>=20?' night':'');
 if(renderedMapKey!==key||!m.querySelector('.road.h,.city-backdrop')){
 clearMapSprites();renderedMapKey=key;
 let out=sc.kayo?kayoBackdrop():sc.campus?campusBackdrop(sc.campus):mapBackdrop(sc.city,sc.travel,sc.residential);
 for(let [id,name,x,y,k] of sc.spots)out+='<button class="place" data-place="'+id+'" aria-label="'+esc(name)+'" title="'+esc(name)+'" style="--place-x:'+x+'%;left:'+x+'%;top:'+groundY(y)+'%">'+(sc.kayo?kayoBuilding(id):sc.campus?campusBuilding(sc.campus,id,k):sc.residential?building(k):landmark(sc.city,id,k))+'<span>'+esc(name)+'</span></button>';
 if(sc.travel)sc.spots.forEach((sp,i)=>{out+='<button class="sprite npc" data-npc="'+i+'" style="left:'+Math.min(94,sp[2]+11)+'%;top:'+groundY(Math.max(10,sp[3]-3))+'%"><img alt="" src="assets/other.svg"><span>？</span></button>'});
 m.innerHTML=out
 }
 let people=scenePeople(sc),kayoPoints=sc.kayo?kayoAllocate(people):null;if(sc.kayo)m.dataset.kayoCrowd=String(people.length>5);else delete m.dataset.kayoCrowd;for(let n of m.querySelectorAll('[data-place]'))n.classList.toggle('current',people.some(p=>p.id===c.id&&sceneLocation(sc,p)===n.dataset.place));
 let visible=new Set(people.map(p=>p.id));
 for(let [id,node] of movingSprites){if(!visible.has(id)){if(node._walk)node._walk.cancel();node.remove();movingSprites.delete(id)}}
 people.forEach(p=>{
 let i=S.characters.indexOf(p),loc=sceneLocation(sc,p),sp=sc.spots.find(a=>a[0]===loc)||sc.spots[0],to=sc.kayo?kayoPoints.get(p.id):{x:Math.max(7,Math.min(93,sp[2]+(i%3-1)*6)),y:groundY(Math.min(94,sp[3]+11+(i%2)*4))};
 let node=movingSprites.get(p.id);if(!node){node=document.createElement('button');node.className='sprite resident-sprite';node.type='button';node.dataset.person=p.id;m.appendChild(node);movingSprites.set(p.id,node)}
 node.classList.toggle('selected',p.id===c.id);
 node.dataset.outdoors=String(spotOutdoors(sc,sp));let content='<div class="sprite-bubble" aria-hidden="true">'+esc(shortActionText(p))+'</div>'+emotionMark(p)+characterPicture(p)+umbrellaArt(p,environment(S.minute,sc.city||sc.campus||'community'))+'<span>'+esc(p.name)+'</span>';
 if(node._content!==content){node.innerHTML=content;node._content=content}
 node.setAttribute('aria-label',p.name+' · '+activityText(p));node.title=p.name+' · '+activityText(p);
 node.style.setProperty('--motion-delay',sharedCoupleMoment(p)?'0s':(-((i*0.73)%3))+'s');
 node.dataset.motion=motionFor(p);node.dataset.kind=p.kind;node.dataset.feeling=faceState(p);animateSprite(node,to,!sc.travel&&!sc.residential&&!sc.campus&&!sc.kayo,m)
 });
 applyEnvironment(m,environment(S.minute,sc.city||sc.campus||'community'));$('#focus').textContent=(sc.residential||sc.campus||sc.kayo)&&!people.some(p=>p.id===c.id)?(people.length?people.map(p=>p.name+' · '+activityText(p)).join('、'):'此刻没有角色在这里'):c.name+' · '+activityText(c);$('#home').disabled=!sc.travel&&!sc.residential&&!sc.campus&&view==='home'
}
function renderResidents(){ stableStrip($('#residents'),(scene().kayo?scenePeople(scene()):S.characters.filter(c=>!isFriend(c))).map(c=>'<button class="resident '+(c.id===sel().id?'active':'')+'" data-person="'+esc(c.id)+'"><img src="'+asset(c)+'" alt=""><div><b>'+esc(c.name)+'</b><small>'+esc(activityText(c))+'</small></div></button>').join(''))}
function bars(c){return '<div class="stats">'+[['energy','精力'],['hunger','饱腹'],['mood','心情'],['skill','技能']].map(([k,n])=>'<div class="stat">'+n+' '+Math.round(c[k])+'<div class="meter"><i style="width:'+clamp(c[k])+'%"></i></div></div>').join('')+'</div>'}
function head(t,extra=''){return '<div class="sectionhead"><h3>'+t+'</h3>'+extra+'</div>'}
function live(){let c=sel(),e=eventOf(c);return head('此刻的生活')+'<div class="card"><div class="avatarline"><img src="'+asset(c)+'" alt=""><div><b>'+esc(c.name)+'</b><p class="muted">'+esc(c.job)+(c.institution?' · '+esc(c.institution):'')+' · '+esc(homeName(c))+' · '+c.coins+'枚城堡币</p><p>'+esc(activityText(c))+'</p></div></div>'+bars(c)+(e?'<p class="tag">进行中：'+esc(e.title)+'</p>':'')+'<div class="actions"><button data-act="visit">跟随角色</button><button data-act="social">与邻居互动</button><button data-gift="all">送礼物</button><button data-expressions="'+esc(c.id)+'">表情图鉴</button></div></div>'+coupleCard(c)+diary()}
function remoteFriendCard(p){let status=activityText(p);return '<div class="card"><div class="avatarline"><img src="'+asset(p)+'" alt=""><div><b>'+esc(p.name)+'</b><p class="muted">'+esc(['好友',p.personality,p.job,p.institution,isYiw(p)?'猪小白的弟弟':''].filter(Boolean).join(' · '))+'</p><p>'+esc(status)+'</p></div></div>'+bars(p)+castleRelationBar(p)+'<div class="actions"><button data-person="'+esc(p.id)+'">观察好友</button><button data-edit="'+esc(p.id)+'">编辑好友属性</button><button data-gift="'+esc(p.id)+'">送礼物</button><button data-friend-home="'+esc(p.id)+'">观察好友的家</button><button data-expressions="'+esc(p.id)+'">表情图鉴</button></div></div>'}
function friendCard(){return remoteFriendCard(ensureXiaobai())}
function zhaiCard(){return remoteFriendCard(ensureXiaozhai())}
function people(){return head('城堡居民','<button class="primary" data-act="add">＋ 新居民</button>')+S.characters.filter(c=>!isFriend(c)).map(c=>'<div class="card"><div class="avatarline"><img src="'+asset(c)+'" alt=""><div><b>'+esc(c.name)+'</b><p class="muted">'+esc(homeName(c))+' · '+esc(c.job)+(c.institution?' · '+esc(c.institution):'')+' · '+esc(c.personality)+'</p></div></div>'+bars(c)+'<div class="actions"><button data-person="'+esc(c.id)+'">跟随</button><button data-edit="'+esc(c.id)+'">编辑属性</button><button data-expressions="'+esc(c.id)+'">表情图鉴</button></div></div>').join('')+'<p class="muted">新居民自动获得独立房间，可以是玩家自己的邻居角色。</p>'}
function moliCard(){return remoteFriendCard(ensureMoli())}
function friends(){return head('好友')+friendCard()+remoteFriendCard(ensureYiwan())+zhaiCard()+moliCard()+remoteFriendCard(ensureSalt())+remoteFriendCard(ensureMalai())+kayoFriends()}
function events(){
 let active=S.events.filter(e=>e.status==='active');
 return head('活动安排')+kayoCard()+'<div class="card compact-plans"><b>日常活动</b><div class="quick-plans">'+Object.entries(localActivities).map(([k,p])=>'<button data-activity="'+k+'">'+esc(p.title)+'</button>').join('')+'<button data-activity="custom">＋ 自定义活动</button></div><details id="storyDetails"><summary>为香香城堡开启新的故事</summary><label>输入日常故事<textarea id="eventText" maxlength="100" placeholder="例如：一起烤饼干"></textarea></label><div class="actions"><button class="primary" data-act="start">安排故事</button>'+(S.endpoint?'<button data-act="aiStart">AI 扩写</button>':'')+'</div></details></div><div class="card compact-plans"><b>旅行与学会</b><div class="quick-plans trip-short">'+Object.entries(tripLibrary).map(([k,p])=>'<button data-trip="'+k+'"><b>'+esc(p.title)+'</b><small>'+(p.flex?'可调整天数':p.days===4?'3晚4天':p.days+'天')+'</small></button>').join('')+'</div></div>'+queueCards()+(active.length?head('正在进行')+active.map(e=>'<div class="card active-plan"><b>'+esc(e.title)+'</b><p class="muted">'+esc(eventMembers(e).map(p=>p.name).join('、'))+' · '+(e.preset?'第'+(e.stage+1)+'/'+e.stages.length+'天':'进行中')+'</p><p>'+esc(e.stages[e.stage]||'')+'</p><div class="actions"><button data-follow-event="'+esc(e.id)+'">观察活动</button><button data-end-event="'+esc(e.id)+'">结束活动</button></div></div>').join(''):'')+'<details class="card"><summary>活动历史</summary>'+S.events.slice(0,20).map(e=>'<div class="activity-history"><b>'+esc(e.title)+'</b><small>'+esc(eventMembers(e).map(p=>p.name).join('、'))+' · '+({active:'进行中',done:'已完成',cancelled:'已结束'}[e.status]||'')+'</small>'+(e.kind==='travel'?'<div class="actions">'+travelCities(e).map(city=>'<button data-archive="'+esc(e.id)+'" data-city="'+esc(city)+'">'+esc(city)+'地图</button>').join('')+'</div>':'')+'</div>').join('')+'</details>'
}

const roomArt={
laptop:"<rect x=\"20\" y=\"12\" width=\"60\" height=\"46\" rx=\"4\" fill=\"#c8cdca\"/><rect x=\"25\" y=\"17\" width=\"50\" height=\"36\" rx=\"2\" fill=\"#647f8e\"/><path d=\"M28 47 44 32 53 40 69 25\" fill=\"none\" stroke=\"#c8e4d1\"/><path d=\"M20 58H80L94 75Q94 80 88 80H12Q6 80 6 75Z\" fill=\"#e3e2da\"/><path d=\"M25 63h50l5 8H20ZM43 73h14\" fill=\"#aeb5b4\"/>",
desktop:"<rect x=\"8\" y=\"9\" width=\"84\" height=\"53\" rx=\"5\" fill=\"#d1d5d2\"/><rect x=\"13\" y=\"14\" width=\"74\" height=\"40\" rx=\"2\" fill=\"#78999e\"/><rect x=\"21\" y=\"20\" width=\"33\" height=\"27\" rx=\"2\" fill=\"#e8eadc\"/><path d=\"M26 26h22m-22 6h18m-18 6h22\" stroke=\"#96b4a4\"/><path d=\"M60 45V28m7 17V35m7 10V23\" stroke=\"#e2d7b1\" stroke-width=\"4\"/><path d=\"M44 62h12v13H44Z\" fill=\"#b3b9b6\"/><path d=\"M33 76h34\" stroke-width=\"5\"/><rect x=\"17\" y=\"80\" width=\"49\" height=\"7\" rx=\"2\" fill=\"#e6e2d9\"/><ellipse cx=\"79\" cy=\"83\" rx=\"7\" ry=\"4\" fill=\"#d5d8d2\"/>",
monitor:"<rect x=\"9\" y=\"10\" width=\"82\" height=\"54\" rx=\"4\" fill=\"#656663\"/><rect x=\"14\" y=\"15\" width=\"72\" height=\"44\" rx=\"2\" fill=\"#b4cbd1\"/><rect x=\"21\" y=\"22\" width=\"24\" height=\"29\" rx=\"2\" fill=\"#eff0e4\"/><path d=\"M26 28h14m-14 7h12m-12 7h14\" stroke=\"#a4bcae\"/><path d=\"M52 49V29m10 20V37m10 12V23\" stroke=\"#e6c79c\" stroke-width=\"5\"/><path d=\"M45 64h10v14H45Z\" fill=\"#a2a49f\"/><path d=\"M31 80h38\" stroke-width=\"5\"/>",
tablet:"<rect x=\"19\" y=\"8\" width=\"58\" height=\"76\" rx=\"7\" fill=\"#c5c1ba\"/><rect x=\"24\" y=\"13\" width=\"48\" height=\"65\" rx=\"3\" fill=\"#f0eddf\"/><path d=\"M32 25h31m-31 9h26m-26 9h31m-31 9h21\" stroke=\"#9bb39f\"/><path d=\"M32 69q7-13 12-4t18-6\" stroke=\"#cd9a85\" fill=\"none\"/><path d=\"M86 18 81 68 77 76 75 67 80 17Z\" fill=\"#fbf5e7\"/>",
keyboard:"<rect x=\"7\" y=\"25\" width=\"86\" height=\"49\" rx=\"8\" fill=\"#dfd2bd\"/><rect x=\"13\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"31\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"13\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"40\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"13\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"49\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"13\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"21.2\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"29.4\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"37.599999999999994\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"45.8\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"54\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"62.199999999999996\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"70.39999999999999\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#fff4df\" stroke-width=\".8\"/><rect x=\"78.6\" y=\"58\" width=\"6.5\" height=\"6.5\" rx=\"1.5\" fill=\"#c1cdbb\" stroke-width=\".8\"/><rect x=\"34\" y=\"63\" width=\"33\" height=\"6\" rx=\"2\" fill=\"#c5b5d0\" stroke-width=\"1\"/>",
console:"<rect x=\"17\" y=\"8\" width=\"27\" height=\"66\" rx=\"7\" fill=\"#eeeae2\"/><rect x=\"22\" y=\"13\" width=\"17\" height=\"54\" rx=\"4\" fill=\"#686967\"/><path d=\"M26 20h9\" stroke=\"#a2d2c4\"/><path d=\"M48 49q9-9 18-4 9-5 17 4l9 19q3 10-5 12l-14-12H59L46 80q-9-1-5-12Z\" fill=\"#e8e3da\"/><path d=\"M54 52v12m-6-6h12\" stroke-width=\"3\"/><circle cx=\"77\" cy=\"55\" r=\"2.5\" fill=\"#a1b7a0\"/><circle cx=\"83\" cy=\"60\" r=\"2.5\" fill=\"#d29d97\"/>",
speakers:"<rect x=\"14\" y=\"17\" width=\"72\" height=\"63\" rx=\"9\" fill=\"#c59e77\"/><rect x=\"20\" y=\"23\" width=\"60\" height=\"49\" rx=\"6\" fill=\"#ded4c3\"/><circle cx=\"36\" cy=\"47\" r=\"13\" fill=\"#777f78\"/><circle cx=\"64\" cy=\"47\" r=\"13\" fill=\"#777f78\"/><circle cx=\"36\" cy=\"47\" r=\"5\" fill=\"#c7c5ae\"/><circle cx=\"64\" cy=\"47\" r=\"5\" fill=\"#c7c5ae\"/><path d=\"M38 17v-4m11 4v-4m11 4v-4\"/>",
camera:"<rect x=\"10\" y=\"25\" width=\"80\" height=\"50\" rx=\"7\" fill=\"#c5c6bd\"/><path d=\"M10 36h80v29H10Z\" fill=\"#77766c\"/><path d=\"M29 25l5-12h26l6 12\" fill=\"#dddacf\"/><circle cx=\"54\" cy=\"50\" r=\"22\" fill=\"#e4ded0\"/><circle cx=\"54\" cy=\"50\" r=\"15\" fill=\"#647c86\"/><circle cx=\"54\" cy=\"50\" r=\"7\" fill=\"#354d59\"/><path d=\"M47 43l7-4\" stroke=\"#d6efea\" stroke-width=\"3\"/><rect x=\"17\" y=\"28\" width=\"12\" height=\"7\" rx=\"1\" fill=\"#f7e5b8\"/>",
ricecooker:"<path d=\"M16 42Q16 25 50 25T84 42v24Q84 81 50 81T16 66Z\" fill=\"#f4ede0\"/><ellipse cx=\"50\" cy=\"32\" rx=\"34\" ry=\"13\" fill=\"#d4d6ca\"/><rect x=\"31\" y=\"45\" width=\"38\" height=\"20\" rx=\"4\" fill=\"#aebfaf\"/><path d=\"M40 51h20m-13 8h6\" stroke=\"#617f73\"/><path d=\"M43 20q7-4 14 0\" fill=\"none\"/>",
kettle:"<path d=\"M32 20h36l9 49Q50 85 23 69Z\" fill=\"#c8d8c1\"/><path d=\"M31 28 12 22 25 46M71 27q26-1 20 22-3 15-16 14\" fill=\"none\" stroke-width=\"5\"/><path d=\"M29 20h42M42 14h16\" stroke-width=\"4\"/><rect x=\"40\" y=\"48\" width=\"20\" height=\"12\" rx=\"3\" fill=\"#e6e9d9\"/><path d=\"M24 76h52\" stroke-width=\"4\"/>",
dishwasher:"<rect x=\"13\" y=\"10\" width=\"74\" height=\"72\" rx=\"4\" fill=\"#d5d9d5\"/><path d=\"M13 27h74M23 20h30\" stroke-width=\"3\"/><circle cx=\"74\" cy=\"19\" r=\"3\" fill=\"#a0ba9e\"/><rect x=\"21\" y=\"34\" width=\"58\" height=\"41\" rx=\"3\" fill=\"#eef0e4\"/><path d=\"M26 64h48M29 58q4-20 9 0m3 0q5-24 10 0m3 0q5-20 10 0\" stroke=\"#96ada8\" fill=\"none\"/>",
armchair:"<rect x=\"27\" y=\"10\" width=\"46\" height=\"58\" rx=\"17\" fill=\"#a6bea0\"/><rect x=\"19\" y=\"48\" width=\"62\" height=\"27\" rx=\"9\" fill=\"#c7d3b5\"/><rect x=\"14\" y=\"39\" width=\"16\" height=\"31\" rx=\"8\" fill=\"#94ad8f\"/><rect x=\"70\" y=\"39\" width=\"16\" height=\"31\" rx=\"8\" fill=\"#94ad8f\"/><path d=\"M27 75l-3 8m49-8 3 8\" stroke-width=\"4\"/><rect x=\"37\" y=\"24\" width=\"26\" height=\"20\" rx=\"6\" fill=\"#f3e2b9\"/>",
rug:"<path d=\"M18 25 82 25 94 72H6Z\" fill=\"#dfb99f\"/><path d=\"M23 32h54l8 32H15Z\" fill=\"#f2dfbe\"/><path d=\"M50 34 65 48 50 62 35 48ZM50 40l8 8-8 8-8-8Z\" fill=\"#b1bea7\"/><path d=\"M8 72v7m9-7v7m11-7v7m11-7v7m11-7v7m11-7v7m11-7v7m11-7v7m9-7v7\" stroke=\"#c99e85\"/>",
cabinet:"<rect x=\"16\" y=\"12\" width=\"68\" height=\"65\" rx=\"4\" fill=\"#d8b387\"/><path d=\"M16 39h68M50 39v38M25 24h50v8H25Z\" fill=\"#efce9e\"/><path d=\"M43 51v11m14-11v11\" stroke-width=\"3\"/><path d=\"M23 77v7m54-7v7\" stroke-width=\"4\"/>",
catTower:"<rect x=\"12\" y=\"75\" width=\"76\" height=\"8\" rx=\"3\" fill=\"#c4a17e\"/><path d=\"M29 75V33m42 42V14\" stroke=\"#c7ab84\" stroke-width=\"9\"/><path d=\"M25 39h9m-9 7h9m-9 7h9m33-27h9m-9 7h9m-9 7h9m-9 7h9\" stroke=\"#f2dec1\" stroke-width=\"2\"/><rect x=\"12\" y=\"29\" width=\"39\" height=\"8\" rx=\"4\" fill=\"#dfcfb5\"/><rect x=\"52\" y=\"10\" width=\"37\" height=\"9\" rx=\"4\" fill=\"#dfcfb5\"/><path d=\"M64 19v19\" stroke=\"#a8896e\"/><circle cx=\"64\" cy=\"41\" r=\"5\" fill=\"#d99c91\"/><rect x=\"43\" y=\"53\" width=\"37\" height=\"22\" rx=\"7\" fill=\"#e6c6a8\"/><path d=\"M55 75V65q7-9 14 0v10\" fill=\"#9f856d\"/>",
hamsterWheel:"<circle cx=\"49\" cy=\"42\" r=\"32\" fill=\"#d1b68e\"/><circle cx=\"49\" cy=\"42\" r=\"25\" fill=\"#f9eed6\"/><circle cx=\"49\" cy=\"42\" r=\"5\" fill=\"#baa689\"/><path d=\"M49 17v20m25 5H54m-5 5v20M24 42h20\" stroke=\"#d3c3a2\"/><path d=\"M49 74v6M24 81h50\" stroke-width=\"5\"/><path d=\"M17 42q0-32 32-32\" stroke=\"#e7c8a0\" fill=\"none\" stroke-width=\"4\"/>",
qinStand:"<path d=\"M9 55h82v10H9ZM17 65v18m66-18v18\" fill=\"#b89675\" stroke-width=\"3\"/><path d=\"M10 45Q25 35 41 40l43-3 8 8-5 10H42Q23 61 10 51Z\" fill=\"#8d6752\"/><path d=\"M18 45l65-3m-65 6 65-3m-65 6 65-3\" stroke=\"#efdbb7\" stroke-width=\"1.3\"/><path d=\"M49 11v15q-9-2-8 4 4 5 11 0V15l12-3v11q-9-3-8 4 4 5 11-1V6Z\" fill=\"#b6bca4\" stroke-width=\"1.5\"/>",
microwave:"<rect x=\"8\" y=\"24\" width=\"84\" height=\"53\" rx=\"6\" fill=\"#f6f1e8\"/><rect x=\"15\" y=\"31\" width=\"54\" height=\"37\" rx=\"3\" fill=\"#565a5b\"/><rect x=\"19\" y=\"36\" width=\"46\" height=\"27\" rx=\"2\" fill=\"#87979a\"/><path d=\"M23 56h38\" stroke=\"#d5e2dc\"/><rect x=\"75\" y=\"32\" width=\"10\" height=\"13\" rx=\"2\" fill=\"#b1c7ba\"/><circle cx=\"80\" cy=\"57\" r=\"6\" fill=\"#d5d4cc\"/>",
washer:"<rect x=\"18\" y=\"7\" width=\"64\" height=\"77\" rx=\"5\" fill=\"#f2f3ef\"/><path d=\"M18 25h64\"/><circle cx=\"50\" cy=\"54\" r=\"23\" fill=\"#b9bfc1\"/><circle cx=\"50\" cy=\"54\" r=\"17\" fill=\"#75939b\"/><path d=\"M35 58q13-19 30 0v6H35Z\" fill=\"#e7c0b7\"/><path d=\"M26 15h18\" stroke-width=\"5\"/><circle cx=\"67\" cy=\"16\" r=\"5\" fill=\"#d1d5ce\"/>",
espresso:"<rect x=\"16\" y=\"17\" width=\"69\" height=\"60\" rx=\"7\" fill=\"#d4d4d0\"/><rect x=\"22\" y=\"22\" width=\"57\" height=\"18\" rx=\"4\" fill=\"#575956\"/><rect x=\"33\" y=\"25\" width=\"30\" height=\"10\" rx=\"2\" fill=\"#b5d4c6\"/><rect x=\"29\" y=\"42\" width=\"43\" height=\"31\" rx=\"3\" fill=\"#66605b\"/><path d=\"M45 40v12m10-12v12\"/><path d=\"M40 56h23v12q-11 9-23 0Z\" fill=\"#fff1d8\"/><path d=\"M63 58h6q7 5-6 10M10 78h80v5H10Z\" fill=\"#aaa9a1\"/><path d=\"M27 17V7h35v10\" fill=\"#8e8074\"/>",
fridge:"<rect x=\"25\" y=\"7\" width=\"50\" height=\"76\" rx=\"7\" fill=\"#f1f1e8\"/><path d=\"M25 42h50M65 21v14m0 14v20\" stroke=\"#a0a6a2\" stroke-width=\"4\"/><path d=\"M31 13v23m0 12v29\" stroke=\"#fffaf0\" stroke-width=\"4\"/>",
robot:"<ellipse cx=\"50\" cy=\"55\" rx=\"35\" ry=\"24\" fill=\"#d4d9d5\"/><ellipse cx=\"50\" cy=\"49\" rx=\"35\" ry=\"23\" fill=\"#fbf7ee\"/><ellipse cx=\"50\" cy=\"42\" rx=\"12\" ry=\"7\" fill=\"#c2ccc7\"/><circle cx=\"50\" cy=\"62\" r=\"3\" fill=\"#83af92\"/>",
purifier:"<rect x=\"30\" y=\"11\" width=\"40\" height=\"70\" rx=\"12\" fill=\"#f5f4eb\"/><ellipse cx=\"50\" cy=\"16\" rx=\"17\" ry=\"5\" fill=\"#83948f\"/><rect x=\"40\" y=\"25\" width=\"20\" height=\"9\" rx=\"3\" fill=\"#b9d8bd\"/><path d=\"M37 48h26m-26 6h26m-26 6h26m-26 6h26m-26 6h26\" stroke=\"#b6c2ba\"/>",
lamp:"<ellipse cx=\"50\" cy=\"81\" rx=\"23\" ry=\"5\" fill=\"#bc9b6f\"/><path d=\"M50 80V19\" stroke=\"#b59968\" stroke-width=\"4\"/><path d=\"M33 11h34l13 32H20Z\" fill=\"#f8e5b5\"/><path d=\"M24 43h52\" stroke=\"#d5af75\" stroke-width=\"4\"/>",
velvet:"<rect x=\"15\" y=\"21\" width=\"70\" height=\"42\" rx=\"13\" fill=\"#d8b7a4\"/><rect x=\"9\" y=\"44\" width=\"82\" height=\"30\" rx=\"10\" fill=\"#eacdb8\"/><rect x=\"7\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><rect x=\"77\" y=\"37\" width=\"16\" height=\"35\" rx=\"8\" fill=\"#c8a18c\"/><path d=\"M25 48h50m-25 0v20M18 75v7m64-7v7\"/><rect x=\"29\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#f7e9cb\"/><rect x=\"55\" y=\"29\" width=\"17\" height=\"16\" rx=\"4\" fill=\"#a4b9a4\"/>",
projector:"<rect x=\"12\" y=\"34\" width=\"76\" height=\"39\" rx=\"8\" fill=\"#eee9dc\"/><circle cx=\"64\" cy=\"53\" r=\"15\" fill=\"#686e72\"/><circle cx=\"64\" cy=\"53\" r=\"9\" fill=\"#a6c5ca\"/><path d=\"M22 45h20m-20 7h20m-20 7h20\" stroke=\"#b1b2ad\"/><path d=\"M18 74v7m64-7v7\"/>",
bed:'<path d="M10 31V13Q10 7 17 7H78Q85 7 85 13V62H10Z" fill="#ba8c69"/><path d="M16 30L76 30 91 54 30 54Z" fill="#fff2dd"/><path d="M30 54H91V79H30L16 58V30" fill="#cfa17c"/><path d="M16 34L76 34 91 54H30Z" fill="#f6e5ce"/><path d="M24 31L48 31 55 41H31Z" fill="#fffaf1"/><path d="M49 42L81 42 91 54 30 54 26 48Z" fill="#bdcba4"/><path d="M32 79v7m55-7v7m-70-29v10" fill="none"/>',
sofa:'<path d="M18 22Q18 13 28 13H74Q84 13 84 22V49H18Z" fill="#b6c39b"/><path d="M14 45L22 31H77L88 45V69H14Z" fill="#ced7b1"/><rect x="7" y="34" width="15" height="35" rx="6" fill="#a8b58c"/><rect x="80" y="34" width="15" height="35" rx="6" fill="#a8b58c"/><path d="M23 44H79M50 44V62M19 70v8m64-8v8" fill="none"/><path d="M29 22L43 20 47 36 30 38Z" fill="#f4c1a0"/><path d="M57 23L72 22 76 38 60 39Z" fill="#f8e4b4"/>',
desk:'<path d="M14 36L77 36 94 47 30 47Z" fill="#ddb18b"/><path d="M30 47H94V54H30L14 44V36" fill="#ba8d65"/><path d="M32 54v26m55-26v26M17 45v25" stroke-width="5"/><path d="M39 34V18H66V34Z" fill="#c4d6cc"/><path d="M52 34v5m-8 0h16" fill="none"/><path d="M71 34h11l3 5H73Z" fill="#f7ead1"/><path d="M22 30V17L29 12 37 17" fill="none"/><path d="M31 14l10 3-5 9-9-3Z" fill="#f4d184"/><path d="M54 69H76V87H54Z" fill="#cf987b"/><path d="M55 70v-9h20v9" fill="none"/>',
kitchen:'<path d="M8 29H91V70H8Z" fill="#f0dbbb"/><path d="M8 29L20 19H82L91 29Z" fill="#d4bba0"/><path d="M8 34H91M38 35v35M65 35v35" fill="none"/><rect x="41" y="43" width="21" height="22" rx="3" fill="#8e9d99"/><circle cx="48" cy="25" r="5" fill="#7d7e72"/><circle cx="65" cy="25" r="5" fill="#7d7e72"/><path d="M15 25h18l-3-7H18Z" fill="#b5d2d2"/><path d="M23 18v-8q0-6 7-4v5" fill="none"/><path d="M18 48h10m45 0h10" fill="none"/>',
plant:'<path d="M50 63V25M50 46Q22 43 25 19Q48 18 50 43M50 38Q73 10 82 22Q79 43 50 48M48 30Q34 8 49 4Q63 13 48 30" fill="#8da875"/><path d="M35 59H66L61 83H40Z" fill="#cd9171"/><path d="M33 59h35v7H33Z" fill="#e8ae8b"/>',
tv:'<rect x="12" y="15" width="77" height="48" rx="5" fill="#635f59"/><rect x="18" y="21" width="65" height="36" rx="3" fill="#b6d0c6"/><path d="M20 50L42 25M30 55l24-29" stroke="#e3eee0" opacity=".65"/><path d="M49 63v8m-14 0h29" fill="none"/><path d="M10 73H91V86H10Z" fill="#c99d78"/>',
bath:'<path d="M10 35H91L83 68Q80 75 67 75H33Q19 75 16 65Z" fill="#d4e5e1"/><ellipse cx="50" cy="35" rx="42" ry="13" fill="#fff6e7"/><ellipse cx="50" cy="35" rx="32" ry="8" fill="#a8d4d8"/><path d="M77 31V14Q77 5 87 10V17M26 75v8m47-8v8" fill="none"/><circle cx="42" cy="29" r="5" fill="#fff"/><circle cx="51" cy="32" r="7" fill="#fff"/>',
toy:'<path d="M12 58H88L83 83H17Z" fill="#d4ad7e"/><path d="M20 66h60m-58 8h56" fill="none"/><circle cx="46" cy="26" r="18" fill="#c8a17e"/><circle cx="31" cy="13" r="8" fill="#c8a17e"/><circle cx="61" cy="13" r="8" fill="#c8a17e"/><ellipse cx="46" cy="34" rx="8" ry="6" fill="#f4dbb5"/><path d="M39 23v2m14-2v2m-10 9h5" fill="none"/><path d="M35 45Q46 38 57 45L65 62H27Z" fill="#d4b08b"/><circle cx="74" cy="49" r="13" fill="#e9b1a0"/>',
table:'<path d="M25 47v35m51-35v35" stroke-width="6"/><ellipse cx="50" cy="42" rx="45" ry="21" fill="#d9ad87"/><ellipse cx="50" cy="39" rx="44" ry="19" fill="#edc8a0"/><ellipse cx="39" cy="40" rx="11" ry="7" fill="#fff5e5"/><ellipse cx="65" cy="36" rx="9" ry="6" fill="#fff5e5"/><path d="M65 27v-9h9v9Z" fill="#c3d2ab"/><path d="M74 20q7-3 6 3q0 3-6 3" fill="none"/>',
shelf:'<path d="M15 5H85V84H15Z" fill="#c49471"/><path d="M22 12H78V77H22Z" fill="#f2d7b3"/><path d="M19 34H81M19 58H81" stroke-width="5"/><path d="M26 16h8v16h-8Z" fill="#9cae8d"/><path d="M36 14h9v18h-9Z" fill="#d29783"/><path d="M48 18h7v14h-7Z" fill="#a4c5c4"/><path d="M26 39h12v16H26Z" fill="#e6c780"/><path d="M41 38h8v17h-8Z" fill="#b8a4c6"/><path d="M54 41l9-3 5 17H57Z" fill="#ce9b78"/><rect x="27" y="64" width="43" height="11" rx="2" fill="#d8b48b"/>',
catbed:'<ellipse cx="50" cy="62" rx="43" ry="24" fill="#c69b71"/><ellipse cx="50" cy="55" rx="42" ry="22" fill="#e8c9a1"/><ellipse cx="50" cy="53" rx="33" ry="15" fill="#f2d9b6"/><path d="M14 61Q50 79 86 61M18 69Q50 83 82 69" fill="none"/><path d="M35 51Q50 37 68 51Q61 65 35 51Z" fill="#e3ac9b"/>',
coffee:'<path d="M20 19H80V75H20Z" fill="#b4b9a6"/><rect x="25" y="25" width="50" height="13" rx="4" fill="#e3e0d0"/><circle cx="67" cy="31" r="3" fill="#ce8f76"/><path d="M31 43H70V68H31Z" fill="#77766c"/><path d="M45 41v8h15" fill="none"/><path d="M44 53h17v13H44Z" fill="#fff1d4"/><path d="M61 55q9-1 7 5q-1 4-7 3" fill="none"/><path d="M15 76H85V84H15Z" fill="#c89d78"/>'
};
function furnitureDrawing(type){return '<svg viewBox="0 0 100 92" aria-hidden="true"><ellipse cx="50" cy="82" rx="43" ry="7" fill="#78543e" opacity=".14"/><g stroke="#84664f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">'+(roomArt[type]||roomArt.toy)+'</g></svg>'}
function roomPoint(cell){return [11+(cell%5)*19.5,52+Math.floor(cell/5)*13]}
function roomBackdrop(){return '<svg class="interior-backdrop" viewBox="0 0 800 570" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wall" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#ffe9c9"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#eac099"/><stop offset="1" stop-color="#ffe1b8"/></linearGradient><pattern id="planks" width="106" height="34" patternUnits="userSpaceOnUse"><path d="M0 0H106M53 0V34M0 34H106" stroke="#ab7954" stroke-width="1" opacity=".15" fill="none"/></pattern></defs><path d="M0 0H800V275H0Z" fill="url(#wall)"/><path d="M0 0H50L94 270H0ZM800 0H750L706 270H800Z" fill="#e7c6a5" opacity=".32"/><path d="M0 270H800V570H0Z" fill="url(#floor)"/><path d="M0 270H800V570H0Z" fill="url(#planks)"/><path d="M0 270H800" stroke="#ca9d73" stroke-width="13"/><rect x="290" y="42" width="220" height="152" rx="9" fill="#d3a57f"/><rect class="room-sky" x="301" y="53" width="198" height="130" rx="5" fill="#b7e5fa"/><path class="room-hills" d="M303 135Q345 89 389 139Q433 95 498 133V181H303Z" fill="#9ed08c"/><circle class="room-sun" cx="459" cy="77" r="15" fill="#fff1b7"/><path d="M400 53V183M301 118H499" stroke="#fff5df" stroke-width="7"/><path d="M278 34H522" stroke="#8c6b53" stroke-width="6" stroke-linecap="round"/><path d="M282 39Q316 80 305 196L266 205Q283 121 267 39ZM518 39Q484 80 495 196L534 205Q517 121 533 39Z" fill="#efb09b" stroke="#bf8874" stroke-width="2"/><path d="M269 144L306 140M494 140L531 144" stroke="#f9e1b5" stroke-width="6"/><rect x="96" y="70" width="98" height="90" rx="5" fill="#ad8364"/><rect x="104" y="78" width="82" height="74" fill="#fff6e3"/><path d="M112 140Q145 95 179 140" fill="#a7b993"/><circle cx="162" cy="98" r="11" fill="#eac783"/><rect x="647" y="65" width="96" height="205" rx="7" fill="#b58a6c"/><rect x="655" y="73" width="80" height="197" rx="4" fill="#e4c19a"/><path d="M668 90H722V165H668ZM668 182H722V254H668Z" stroke="#b58a6c" fill="none" stroke-width="2"/><circle cx="720" cy="172" r="5" fill="#987355"/><ellipse cx="400" cy="424" rx="220" ry="107" fill="#c2d9a6" stroke="#9eb980" stroke-width="4"/><ellipse cx="400" cy="424" rx="199" ry="88" fill="none" stroke="#f4e6bd" stroke-width="3" stroke-dasharray="7 7"/></svg>'}
function renderInterior(){
 let c=sel(),m=$('#map'),members=household(c),present=members.filter(residentAtHome),hour=S.minute%1440/60;
 $('#sceneTitle').textContent=isFamily(c)?'香香城堡 · 我们的家':homeName(c)+' · '+c.name+'的家';m.className='map interior'+(isMalai(c)?' malai-room':'')+(hour<6||hour>=20?' night':'');
 let out=roomBackdrop()+'<div class="room-sign">'+esc(isFamily(c)?'香香城堡 · 温暖的家':homeName(c)+' · '+c.name+'的家')+'</div><div class="room-presence">'+present.length+'/'+members.length+' 位居民在家</div>';
 if(roomMode==='decorate')for(let i=0;i<20;i++){if(c.room.some(f=>f.cell===i))continue;let [x,y]=roomPoint(i);out+='<button class="room-anchor '+(chosenCell===i?'picked':'')+'" data-room-cell="'+i+'" style="left:'+x+'%;top:'+y+'%;z-index:'+(10+i)+'" aria-label="空余摆放点">+</button>'}
 for(let f of [...c.room].sort((a,b)=>a.cell-b.cell)){if(!furniture[f.type])continue;let [x,y]=roomPoint(f.cell),label=isFamily(c)&&f.type==='bed'?'猪猪们的双人床':isFamily(c)&&f.type==='catbed'?'西西的猫窝':furniture[f.type][0];out+='<button class="room-object '+(chosenCell===f.cell?'picked':'')+'" data-room-cell="'+f.cell+'" style="left:'+x+'%;top:'+y+'%;z-index:'+(10+f.cell)+'" aria-label="'+esc(label)+'">'+furnitureDrawing(f.type)+'<span>'+esc(label)+'</span></button>'}
 let crowd={};
 for(let p of present){let asleep=p.action==='睡觉',used=asleep?sleepFurniture(p):p.room.find(f=>f.id===p.lastFurniture&&(p.action==='使用'+furniture[f.type]?.[0]||p.action===premium[f.type]?.[3]))||p.room.find(f=>p.action==='吃饭'&&['table','kitchen'].includes(f.type));let key=used?.id||'free',i=crowd[key]||0;crowd[key]=i+1;let [x,y]=used?roomPoint(used.cell):[32+i*17,88];if(asleep&&used){x+=p.familyRole==='pig'&&isFamily(p)?(members.filter(q=>q.familyRole==='pig').indexOf(p)===0?-3.8:3.8):0;y-=1}else if(used){x+=(i%2?1:-1)*7;y+=4+(Math.floor(i/2)*4)}x=Math.max(7,Math.min(93,x));y=Math.min(97,y);
 out+='<button class="room-character '+(asleep?'sleeping ':'')+(p.id===c.id?'focused':'')+'" data-motion="'+motionFor(p)+'" data-kind="'+esc(p.kind)+'" data-feeling="'+faceState(p)+'" data-person="'+esc(p.id)+'" style="left:'+x+'%;top:'+y+'%;z-index:'+(40+i)+'" aria-label="'+esc(p.name+' '+p.action)+'"><div class="room-bubble">'+esc(p.name)+' · '+(asleep?'Zzz':esc(shortActionText(p)))+'</div>'+(asleep?'':emotionMark(p))+characterPicture(p,p.name)+'</button>'}
 m.innerHTML=out;applyEnvironment(m,environment(S.minute,isFriend(c)||isSalt(c)?c.home:'community'),true);$('#focus').textContent=present.length?present.map(p=>p.name).join('、')+'在家':'大家暂时都不在家';$('#home').disabled=false;
}
function room(){let c=sel();if(isFriend(c)||isSalt(c))return head(c.name+'的家')+'<div class="card"><p>'+esc(c.home)+' · 自主生活</p><p>储蓄 '+Math.floor(c.coins)+' 枚城堡币</p><p class="muted">'+(c.savingFor?'正在攒钱购买 '+esc(furniture[c.savingFor]?.[0]||'新物品'):'由好友自己选择和布置家居')+'</p></div>'+head('家中物品')+c.room.map(f=>'<div class="stock-item"><div class="stock-art">'+furnitureDrawing(f.type)+'</div><div><b>'+esc(furniture[f.type][0])+'</b><small>使用 '+pref(c,f).uses+' 次'+(f.giftFrom?' · '+esc(shopName(f.giftFrom))+'赠送':'')+'</small></div></div>').join('');let f=c.room.find(f=>f.cell===chosenCell),atHome=c.location==='castle'&&!eventOf(c);let p=f?pref(c,f):null;let desc={energy:'恢复精力',mood:'改善心情',skill:'提升技能',hunger:'恢复饱腹'};
 return head(esc(homeName(c))+' · '+esc(c.name),'<button data-tab="shop">商店</button>')+(arrangingOwned?'<div class="card"><b>正在布置家具</b><p>点击画面中的空余位置。</p><button data-cancel-arrange="1">取消布置</button></div>':'')+'<p class="muted">'+(isFamily(c)?'香香猪、口水猪和西西共享同一个家。两只猪猪共用双人床，西西睡自己的猫窝。':'邻居的独立住所。')+'</p><div class="room-switch">'+S.characters.filter(p=>!isFriend(p)).map(p=>'<button data-person="'+esc(p.id)+'" class="'+(p.id===c.id?'active':'')+'"><img src="'+asset(p)+'" alt="">'+esc(p.name)+'</button>').join('')+'</div><div class="actions"><button data-room-mode="watch" class="'+(roomMode==='watch'?'active':'')+'">观察模式</button><button data-room-mode="decorate" class="'+(roomMode==='decorate'?'active':'')+'">布置房间</button></div><p class="muted">'+(roomMode==='watch'?'点击左侧或上方房间中的家具，可以查看功能和使用记录。角色回家后会出现在室内。':moving?'点击房间里的空余摆放点，完成家具移动。':'点击家具或空余摆放点，可移动、添加与移除物品。')+'</p><div class="card">'+(f?'<div class="avatarline"><div class="furniture-preview">'+furnitureDrawing(f.type)+'</div><div><b>'+furniture[f.type][0]+'</b><p class="muted">'+desc[furniture[f.type][2]]+' · '+esc(c.name)+'使用 '+(p.uses||0)+' 次</p></div></div><label>使用频率 <input id="freq" type="range" min="0" max="100" value="'+p.freq+'"></label><label>喜爱程度 <input id="love" type="range" min="0" max="100" value="'+p.love+'"></label><div class="actions"><button data-act="use" '+(!atHome||!canUse(c,f)?'disabled':'')+'>立即使用</button>'+(roomMode==='decorate'?'<button data-room-move="1">'+(moving?'取消移动':'移动家具')+'</button>'+(isFamily(c)&&['bed','catbed'].includes(f.type)?'':'<button data-act="remove">'+(isFamily(c)?'收回仓库':'移除家具')+'</button>')+'':'')+'</div>':roomMode==='decorate'&&isFamily(c)?'<p>从商店购买家具，或布置仓库中的物品。</p><button data-tab="shop">前往商店</button>'+storageCards():roomMode==='decorate'?'<label>选择家具<select id="furniture">'+Object.entries(furniture).map(([k,v])=>'<option value="'+k+'">'+v[0]+'</option>').join('')+'</select></label><button class="primary" data-act="place">摆放家具</button>':'<p class="muted">请选择画面中的家具。</p>')+'</div><div class="card"><b>当前活动</b><p id="room-current">'+esc(c.action)+'</p><p class="muted">'+(atHome?'居民在房间内，可以使用家具。':'居民在外活动，房间仍可布置。')+'</p></div>'}

function travelCities(e){return e.preset==='yunnan'?['丽江','大理','昆明']:[e.dest||'旅途']}
function archiveSpots(city){return citySpots(city)||[['arrival','交通枢纽',20,25,'station'],['oldtown','当地街区',50,25,'shop'],['landmark','特色景点',80,25,'office'],['garden','城市公园',20,75,'park'],['food','美食街',50,75,'shop'],['inn','旅馆',80,75,'house']]}
function hasStamp(e,city,id){return (e.visited||[]).includes(city+':'+id)||(travelCities(e).length===1&&(e.visited||[]).includes(id))}
function stampCount(e){return travelCities(e).reduce((n,city)=>n+archiveSpots(city).filter(s=>hasStamp(e,city,s[0])).length,0)}

const memoryStamps={
 doctorate:['香香猪取得博士学位','#975866','努力的见证，新的故事从这里开始。',/博士学位|博士毕业|博士授予|博士论文答辩/,'<path d="M12 34 50 17 88 34 50 51Z M27 43v17q23 17 46 0V43M88 35v24"/><circle cx="88" cy="63" r="3"/><path d="M32 74q18-10 36 0l-4 13q-14-8-28 0Z M50 71v16"/>'],
 dabai:['偶遇大白','#b58460','平凡的一天，竟然遇见了大白。',/偶遇大白|遇见大白|遇到大白/,'<path d="M13 24q13-14 35-8 19 5 19 23 0 17-20 23l-15 13 3-14q-25-5-25-21 0-8 3-16Z M61 44q24-3 28 14 4 14-13 21l-2 11-11-9q-13-1-19-10 M25 37q4-4 8 0m12 0q4-4 8 0m-19 8q6 7 12 0 M79 15v13m-7-7h14M17 78v8m-4-4h8"/>'],
 mural:['白沙壁画','#9b7048','在白沙停下脚步，细细看画在墙上的时光。',/白沙壁画/,'<path d="M15 82V25Q50 2 85 25v57Z M22 32q28-20 56 0v42H22Z"/><circle cx="50" cy="40" r="11"/><path d="M40 56q10-8 20 0l8 14H32ZM25 62q10-12 16-4m20 0q8-8 14 4 M10 85h80"/>'],
 game:['沉迷剑网三','#577d78','在江湖里又度过了一段快乐的时光。',/剑网三|剑网3|剑侠情缘三/,'<path d="m24 72 48-50 8-2-2 9-48 49m-16-8 18 18m-14-3-7 7m49-55 7 7 M20 26q12-13 24 0t24 0M12 45q14-9 23 0m38 13q10-8 17 0 M44 83q15-7 31 0"/>'],
 qin:['弹古琴','#74638e','在安静的日子里，留下几缕琴声。',/弹古琴|古琴练习|练琴/,'<path d="M10 47Q25 39 42 44l37-5 12 11-4 14-50 1Q22 71 10 61Z M16 49 83 46M16 53l70-3M16 57l70-3M16 61l67-3 M40 13v18q-11-2-10 6 2 6 10 1 4-2 4-7V17l13-3v12q-9-2-10 5 1 6 10 2 4-2 4-7V9Z"/>']
};
const cityInk={'维也纳':'#9e6370','上海':'#a47749','苏州':'#64857c','南浔':'#657d9b','杭州':'#658254','丽江':'#aa7954','大理':'#5e8394','昆明':'#92729c'};
let bookPage=0,bookSignature='';
function memories(){return S.memories??={}}
function unlockMemory(key,ids,minute=S.minute){if(!memoryStamps[key]||memories()[key])return false;memories()[key]={minute,participants:[...new Set(ids||[])]};if(minute===S.minute)log('香香城堡收藏了回忆印章：「'+memoryStamps[key][0]+'」。','milestone');else if(Number.isFinite(minute)){importantDiary().unshift({minute,text:'香香城堡收藏了回忆印章：「'+memoryStamps[key][0]+'」。',kind:'milestone'});S.importantDiary=S.importantDiary.slice(0,300)}return true}
function isMemoryTitle(t){return Object.values(memoryStamps).some(m=>m[3].test(t))}

function autonomousMilestones(h){
 if(S.minute%60!==0||h<9||h>=22)return;
 let day=Math.floor(S.minute/1440),a=doctoratePig(),b=couple().find(p=>p.id!==a?.id);if(!a||!b)return;
 // Old completed stories and pending/active plans must not trigger a duplicate.
 let available=(key)=>!memories()[key]&&!S.events.some(e=>e.status!=='cancelled'&&memoryStamps[key][3].test(e.title))&&!activityQueue().some(q=>q.status==='pending'&&memoryStamps[key][3].test(q.title));
 if(day>=14&&available('doctorate')&&a.skill>=60&&a.location==='castle'&&!eventOf(a)&&a.energy>=35&&h>=17&&Math.random()<.15){
  let ids=[a.id];if(b.location==='castle'&&!eventOf(b))ids.push(b.id);
  let e=eventStart(a,'香香猪取得博士学位',{kind:'local',place:'castle',stages:['收到博士学位授予的好消息'],duration:60,award:'博士学位纪念',participants:ids},true);
  if(e){log('今天是值得珍藏的日子：'+a.name+'取得博士学位，香香城堡迎来新的篇章。','milestone');unlockMemory('doctorate',[a.id]);memories().doctorate.owner=a.id;memories().doctorate.celebrants=ids.filter(id=>id!==a.id)}return
 }
 if(day>=3&&available('dabai')&&Math.random()<.07){
  let lead=[a,b].find(p=>p.location==='park'&&!eventOf(p)&&p.energy>=30);if(!lead)return;
  let e=eventStart(lead,'偶遇大白',{kind:'local',place:'park',stages:['偶遇大白，开心地聊了起来'],duration:30,award:'意外的相遇',participants:[lead.id]},true);
  if(e){log(lead.name+'在散步时意外遇见了大白！','milestone');unlockMemory('dabai',[lead.id])}
 }
}

function memoryFromEvent(e){if(e.status!=='done')return;for(let [k,m] of Object.entries(memoryStamps))if(m[3].test(e.title)){let ids=k==='doctorate'?[doctoratePig()?.id].filter(Boolean):e.participants||[e.person];unlockMemory(k,ids,e.completed??null);if(k==='doctorate')normalizeDoctorateMemory()}}
function restoreMemories(){normalizeDoctorateMemory();for(let e of S.events){memoryFromEvent(e);if(e.kind==='travel'&&travelCities(e).includes('丽江')&&hasStamp(e,'丽江','baisha'))unlockMemory('mural',e.participants||[e.person],e.stampTimes?.['丽江:baisha']??null)}}

const stampSketches={
 heart:'<path d="M50 82Q10 59 15 35Q20 15 39 25L50 37 61 25Q80 15 85 35Q90 59 50 82Z M16 15l5 6m63-6-5 6 M50 8v10"/>',
 hands:'<path d="M12 49 32 30 49 40 62 32 88 51 72 74 61 78 54 70 44 76 34 68 25 65Z M32 30l-9-8-14 18 4 9m75 2 5-9-15-20-16 10 M49 40l-11 13q-4 8 5 8l14-10 15 12m-20-1 9 10m-18-4 7 7"/>',
 home:'<path d="M10 43 50 13 90 43 M20 38v46h60V38 M42 84V59h16v25 M29 48h12v13H29Zm31 0h12v13H60Z M13 86h74"/><path d="M65 24V15h11v17"/>',
 cat:'<path d="M22 37 18 14 42 29Q50 26 58 29L82 14 78 37Q95 58 76 75Q50 92 24 75 5 58 22 37Z M35 53q4-5 8 0m14 0q4-5 8 0 M46 60h8l-4 4Z M50 64v6 M25 62l-12-3m12 9-12 4m62-10 12-3m-12 9 12 4"/>',
 spark:'<path d="M50 10 58 39 87 50 58 60 50 89 42 60 13 50 42 39Z M20 13v15m-7-7h14 M81 73v14m-7-7h14"/>',
 compass:'<circle cx="50" cy="50" r="34"/><path d="M50 10v8m0 64v8M10 50h8m64 0h8 M35 65l9-21 21-9-9 21Z M44 44l12 12"/>',
 chat:'<path d="M12 20h52q11 0 11 12v23q0 12-11 12H38L20 80l5-13H12Q5 67 5 55V32q0-12 7-12Z M77 41h9q9 0 9 10v20q0 8-9 8h-6l3 10-16-10H54 M23 43h1m16 0h1m16 0h1" stroke-width="3.5"/>',
 train:'<rect x="24" y="14" width="52" height="60" rx="12"/><rect x="31" y="23" width="38" height="24" rx="3"/><circle cx="38" cy="61" r="4"/><circle cx="62" cy="61" r="4"/><path d="M35 74 22 90m43-16 13 16M29 81h42M50 23v24"/>',
 book:'<path d="M10 23q20-7 40 6 20-13 40-6v57q-20-7-40 6-20-13-40-6Z M50 29v57 M19 39q12-3 23 3m-23 9q12-3 23 3m-23 9q12-3 23 3m16-24q12-6 23-3m-23 15q12-6 23-3m-23 15q12-6 23-3"/>',
 music:'<path d="M35 21v47q-10-4-17 2-7 8 3 13 13 3 20-8V34l34-9v34q-9-4-17 2-7 8 3 13 13 3 20-8V12Z"/>',
 cup:'<path d="M19 37h58v23q-2 20-29 20T19 60Z M77 43h7q18 0 9 15-6 9-19 7 M13 85h74 M32 28q-8-9 1-17m18 17q-8-9 1-17m18 17q-8-9 1-17"/>',
 meal:'<circle cx="50" cy="50" r="27"/><circle cx="50" cy="50" r="19"/><path d="M12 17v31m-5-31v18q5 9 10 0V17m-5 31v34M88 18Q74 29 82 48h6v34Z"/>',
 plant:'<path d="M33 59h34l-5 25H38Z M29 59h42 M50 59V27 M50 44Q14 44 20 19 48 18 50 44ZM50 36Q56 10 81 12 85 37 50 36Z"/>',
 cinema:'<rect x="15" y="35" width="70" height="46" rx="3"/><path d="M15 35 10 20 78 8 83 23 15 35Z M25 17l10 12m9-15 10 12m9-15 10 12M42 47l22 13-22 13Z"/>',
 shopping:'<path d="M19 35h62l6 50H13Z M35 35V24Q35 10 50 10t15 14v11 M32 55q18 15 36 0"/>',
 gift:'<path d="M15 39h70v15H15Z M21 54h58v30H21Z M50 39v45 M50 39Q17 38 27 22 38 10 50 39ZM50 39Q83 38 73 22 62 10 50 39Z"/>',
 toy:'<circle cx="50" cy="36" r="20"/><circle cx="33" cy="18" r="9"/><circle cx="67" cy="18" r="9"/><path d="M34 55Q12 76 25 85l12-4h26l12 4q13-9-9-30 M41 35h1m16 0h1m-12 8h6"/>'
};
function awardSketch(a){
 let t=a.title||'',style;
 if(t.startsWith('最熟悉的')){
  let kind=Object.keys(furniture).find(k=>t==='最熟悉的'+furniture[k][0]);if(kind)return {ink:'#9b795c',shape:1,art:furnitureDrawing(kind)};
 }
 let rules=[
 [/温柔的哄哄|重新靠近|双向奔赴/,'heart','#b06976',0],
 [/心有灵犀|友谊|同行的相遇/,'hands','#78947b',1],
 [/特别的相遇|相遇/,'chat','#a98259',1],
 [/城堡小管家/,'cat','#9c8876',0],
 [/新的家/,'home','#9d795c',2],
 [/探索达人|旅行|旅程|学会|ISSID/,'compass','#648895',0],
 [/生活小惊喜/,'spark','#bf9858',3],
 [/古琴|音乐/,'music','#85729c',1],
 [/学习|研究|读书/,'book','#778b77',2],
 [/咖啡|喝茶/,'cup','#9d765c',1],
 [/吃饭|做饭|料理|美食/,'meal','#ab8259',0],
 [/电影/,'cinema','#82728e',3],
 [/购物|商店/,'shopping','#a68b61',2],
 [/玩耍|玩具/,'toy','#b0816f',1],
 [/散步|花园/,'plant','#789375',2],
 [/送礼|礼物/,'gift','#a67876',1]];
 style=rules.find(r=>r[0].test(t));
 if(style)return {ink:style[2],shape:style[3],icon:stampSketches[style[1]]};
 let keys=['spark','gift','chat','plant','book','compass','heart','home'],hash=Array.from(t).reduce((n,c)=>(Math.imul(n,31)+c.codePointAt(0))>>>0,0);
 return {ink:['#94755e','#8d7896','#6e8d81','#b18459'][hash%4],shape:hash%4,icon:stampSketches[keys[(hash>>>3)%keys.length]]}
}
function doctoratePig(){return S.characters.find(c=>isFamily(c)&&c.familyRole==='pig'&&c.kind==='pig1')||S.characters.find(c=>isFamily(c)&&c.name==='香香猪')||couple()[0]}
function normalizeDoctorateMemory(){
 let m=memories().doctorate,p=doctoratePig();if(!m||!p)return;
 let e=S.events.find(e=>e.status==='done'&&memoryStamps.doctorate[3].test(e.title));
 let all=e?.participants||m.participants||[];
 m.celebrants=[...new Set([...(m.celebrants||[]),...all])].filter(id=>id!==p.id);
 m.owner=p.id;m.participants=[p.id];
}

const destinationEngravings={"维也纳":{"hall":"M9 43 50 17 91 43H9ZM18 47v32m21-32v32m22-32v32m21-32v32M9 82h82M34 13h32","poster":"M18 15h64v59H18ZM26 26h48M26 36h20v25H26Zm29 0h18m-18 9h18m-18 9h18M31 74l-8 16m46-16 8 16","cafe":"M18 34h54v25q0 23-27 23T18 59ZM72 39h8q16 0 9 14-5 10-17 10M10 86h80M32 27q-7-8 0-17m15 17q-7-8 0-17m15 17q-7-8 0-17","palace":"M6 43h88v38H6ZM7 43l12-15h18l13-14 13 14h18l13 15M24 50v16m13-16v16m26-16v16m13-16v16M44 81V59h12v22","park":"M7 77q22-9 43 0t43 0M50 72V38M50 38Q20 25 38 10q14-7 22 9 20 3 16 20-7 15-26-1M13 58h21v11H13Zm3 11v10m15-10v10","inn":"M14 39 50 13 86 39V82H14ZM9 40h82M23 49h18v17H23Zm36 0h18v17H59ZM43 82V60h14v22"},"上海":{"nanjing":"M13 27h74v55H13ZM8 27h84M15 42h70M15 53h70M22 53v29m28-29v29m28-29v29M30 13h40v14H30M39 19h22","yuyuan":"M8 50 50 16 92 50 50 39ZM19 47v25m62-25v25M28 72q22-33 44 0M10 83q20-8 40 0t40 0","bund":"M13 78V45h21v33M9 45 24 32 38 45M45 78V28h13v50M51 28V10M51 22a8 8 0 1 0 0 16a8 8 0 1 0 0-16M51 48a12 12 0 1 0 0 24a12 12 0 1 0 0-24M71 78V37h14v41M5 87q23-6 45 0t45 0","wukang":"M9 83 20 41 50 15 80 41 91 83ZM20 41h60M30 42v41m20-57v57m20-41v41M17 56h66M13 70h74","food":"M12 52h76q-8 29-38 29T12 52ZM22 49q-5-12 7-16 9-15 21-5 16-10 23 4 11 4 6 17M31 17l10 13m13-18-1 14m13-7-5 11M19 87h62","inn":"M17 29h66v55H17ZM11 29h78M30 12h40v17H30ZM28 40h14v13H28Zm30 0h14v13H58ZM28 62h14v13H28Zm30 0h14v13H58Z"},"苏州":{"garden":"M10 54 46 25 82 54 46 43ZM25 50v26m42-26v26M7 85q18-7 35 0t40 0M10 71Q33 48 56 71M75 20q12-10 16 3M83 15v37","pingjiang":"M8 43 27 25 46 43H8Zm46 0 19-18 19 18H54ZM13 43v28h27V43m20 0v28h27V43M48 46l-8 39m12-39 8 39M6 85h88","museum":"M7 43 25 22 42 43 62 17 92 43V79H7ZM14 47h73M20 56h18v15H20Zm42 0h18v15H62ZM43 79V55h14v24","hills":"M21 86h59M38 83l7-56h18l5 56M30 69l26-15 23 15H30Zm5-17 21-14 19 14H35Zm5-17 16-12 14 12H40ZM55 23V9","shantang":"M9 42 27 24 45 42 27 34ZM55 42 73 24 91 42 73 34ZM14 43v23h26V43m20 0v23h26V43M9 78q41-45 82 0M9 85h82M47 24v17m-4-10h8","inn":"M12 41 50 15 88 41 50 32ZM19 41v41h62V41M43 82V57h14v25M30 43v14m40-14v14M25 54h10m30 0h10"},"南浔":{"baijian":"M8 43 22 28 36 43 50 28 64 43 78 28 92 43V69H8ZM18 48v21m19-21v21m27-21v21m19-21v21M4 79q23-6 46 0t46 0M4 89q23-6 46 0t46 0","xiaolian":"M16 78q3-29 29-32 24-5 38 24M49 46V21m0 17Q25 9 19 29q13 18 30 9M49 36q12-24 31-16-2 24-31 16M31 78q14-23 30 0","library":"M12 39 50 13 88 39 50 31ZM18 39v45h64V39M28 49h13v27H28Zm31 0h13v27H59ZM43 49h14v35M31 54v17m35-17v17","river":"M7 70Q50 10 93 70L93 83H75Q50 46 25 83H7ZM11 62Q50 7 89 62M5 91q22-5 45 0t45 0","digang":"M9 77V43l19-15 19 15v34m6 0V33l20-16 20 16v44M22 55h12v22H22Zm45-13h12v16H67ZM6 85q24-8 44 0t44 0","inn":"M12 38 50 16 88 38 50 31ZM18 38v43h64V38M28 50h16v13H28Zm28 0h16v13H56ZM44 81V61h12v20M21 40v16m58-16v16"},"杭州":{"westlake":"M6 67q22-9 44 0t44 0M6 83q22-9 44 0t44 0M18 52q32-39 64 0M21 52h58M35 67l15-19v19ZM29 68h35l-6 7H36","street":"M8 35 50 13 92 35 50 28ZM14 35v49h72V35M22 45h56v13H22ZM30 62v22m20-22v22m20-22v22M12 89h76","hubin":"M10 70q20-7 40 0t40 0M10 83q20-7 40 0t40 0M50 66V12M50 12q12 15 0 30-12-15 0-30ZM24 23q20 8 26 21m26-21q-20 8-26 21","hupao":"M9 75Q31 35 50 75 71 36 91 75M8 88q21-9 42 0t42 0M50 10q-19 26 0 35 19-9 0-35ZM16 45V23m68 22V23","longjing":"M8 82q21-15 42 0t42 0M8 67q21-15 42 0t42 0M8 52q21-15 42 0t42 0M50 52V18M50 35Q17 35 24 12 49 14 50 35ZM50 31Q58 8 80 13 82 35 50 31Z","inn":"M13 43 50 18 87 43 50 35ZM20 43v39h60V43M31 54h14v14H31Zm24 0h14v14H55ZM43 82V62h14v20"},"丽江":{"oldtown":"M10 40 50 12 90 40 50 31ZM19 40v43h62V40M26 48h48M31 53h14v17H31Zm24 0h14v17H55ZM45 83V67h10v16","shuhe":"M7 77q43-57 86 0M7 83h86M18 68Q50 32 82 68M11 30l16-13 16 13H11Zm3 0v20h26V30m35-15v33m-12-20 12-16 12 16","baisha":"M15 81V30Q50 6 85 30v51ZM22 33q28-20 56 0v41H22ZM39 42a11 11 0 1 0 22 0a11 11 0 1 0-22 0M32 70l18-19 18 19","snow":"M5 85 35 33 47 53 70 10 95 85ZM57 35l13-25 15 31-15-7-7 7ZM24 50l11-17 12 20-12-6-7 5","market":"M13 29h74l9 18H4ZM13 47v36h74V47M24 47v36m52-36v36M22 66h56M38 58q12-13 24 0v8H38ZM24 29l-5 18m20-18-2 18m24-18 2 18m16-18 5 18","inn":"M11 38 50 14 89 38 50 30ZM18 38v45h64V38M30 49h14v13H30Zm26 0h14v13H56ZM40 83V67h20v16M18 43h64"},"大理":{"oldtown":"M10 43 50 12 90 43 50 35ZM18 43h64v41H18ZM30 84V63q20-23 40 0v21M26 49h48","erhai":"M5 65q22-8 45 0t45 0M5 83q22-8 45 0t45 0M22 59l30-33v33ZM55 37l17 22H55M18 60h61l-9 12H30ZM13 31l12-12 11 12","xizhou":"M10 36 50 14 90 36 50 29ZM18 37v47h64V37M23 45h54M29 52h15v18H29Zm27 0h15v18H56ZM44 84V63h12v21","shuanglang":"M8 78q20-8 42 0t42 0M13 45 37 22 61 45 37 36ZM19 45v24h36V45M65 66l12-20v20h-12M60 68h28l-6 7H67","cangshan":"M5 83 27 35 42 57 61 20 95 83ZM17 54l10-19 15 22-15-7-6 8M51 39l10-19 15 28-15-8-6 6M5 90h90","inn":"M12 40 50 12 88 40 50 33ZM18 40v44h64V40M25 46h50M25 51h50M31 60h14v13H31Zm24 0h14v13H55ZM44 84V65h12v19"},"昆明":{"cuihu":"M7 69q21-9 43 0t43 0M7 87q21-9 43 0t43 0M18 51q32-34 64 0M21 51h58M23 33q-9-18-17-7m55 0q10-13 18-3m-2 16q11-12 17-3","village":"M6 45 24 17 42 45H6Zm45 0 21-28 22 28H51ZM12 45v38h24V45m21 0v38h30V45M22 61v22m49-22v22","dianchi":"M7 66q21-8 43 0t43 0M7 82q21-8 43 0t43 0M5 50 26 27 48 50M48 50l20-30 27 30M30 13q10-8 20 0m15-4q8-6 15 0","oldstreet":"M7 30h86v55H7ZM10 46h80M14 55v30m22-30v30m28-30v30m22-30v30M25 15h50v15H25ZM33 21h34","food":"M13 56h74q-9 26-37 26T13 56ZM22 52q13-20 28 0 16-20 28 0M38 14l13 36m16-36-8 36M10 88h80","inn":"M12 36 50 14 88 36H12ZM18 36v47h64V36M27 46h17v16H27Zm29 0h17v16H56ZM40 83V66h20v17"}};

function destinationStamp(city,id,name,kind,i){
 let line=sealOverrides[city+':'+id]||destinationEngravings[city]?.[id],d=sealStyles[city]?.[id];
 return line&&d?{...sealProfile(d),icon:'<path d="'+line+'"/>'}:enhancedAward({title:name+' · '+city})
}
function stampFrame(shape){return [
 '<circle cx="60" cy="60" r="51"/><circle cx="60" cy="60" r="45" stroke-width="1.2"/>',
 '<ellipse cx="60" cy="60" rx="54" ry="47"/><ellipse cx="60" cy="60" rx="48" ry="41" stroke-width="1.2"/>',
 '<path d="M13 105V43Q13 9 60 9T107 43v62Z M19 99V43Q19 15 60 15T101 43v56Z"/>',
 '<path d="M60 7 108 25v51Q99 99 60 113 21 99 12 76V25Z M60 14 101 30v44Q92 94 60 106 28 94 19 74V30Z"/>',
 '<rect x="9" y="16" width="102" height="88" rx="15"/><rect x="15" y="22" width="90" height="76" rx="11" stroke-width="1.2"/>',
 '<path d="M60 8 105 34v52l-45 26L15 86V34ZM60 15 99 37v46L60 105 21 83V37Z"/>'
 ][shape%6||0]}


/* Individual engraved badges: a motif, silhouette, and layout selected for the subject. */
const sealPalette=['#a35461','#82613f','#426f76','#826796','#558069','#ad7042','#516c98','#946759','#65713f','#a05279','#346d8c','#936a46'];
const sealStyles={
 '维也纳':{hall:[3,0,1,'ISSID'],poster:[7,6,2,'POSTER'],cafe:[1,1,3,'KAFFEE'],palace:[10,5,0,'SCHÖNBRUNN'],park:[8,4,1,'WIEN'],inn:[6,3,2,'HOTEL']},
 '上海':{nanjing:[6,5,2,'南京路'],yuyuan:[10,8,0,'豫园'],bund:[9,2,3,'外滩'],wukang:[5,7,1,'武康路'],food:[0,0,0,'沪上点心'],inn:[11,6,2,'上海 · 宿']},
 '苏州':{garden:[10,4,1,'拙政园'],pingjiang:[9,10,0,'平江路'],museum:[7,1,2,'苏博'],hills:[2,5,3,'虎丘'],shantang:[1,0,1,'山塘街'],inn:[6,8,2,'姑苏 · 宿']},
 '南浔':{baijian:[9,6,2,'百间楼'],xiaolian:[8,9,0,'小莲庄'],library:[7,7,3,'嘉业藏书'],river:[1,2,1,'水巷'],digang:[5,5,0,'荻港'],inn:[11,1,3,'水乡 · 宿']},
 '杭州':{westlake:[10,2,0,'西湖'],street:[6,0,3,'南宋御街'],hubin:[9,3,1,'湖滨'],hupao:[3,10,2,'虎跑'],longjing:[8,8,3,'龙井'],inn:[4,7,0,'杭州 · 宿']},
 '丽江':{oldtown:[5,5,2,'丽江古城'],shuhe:[9,2,1,'束河'],baisha:[7,1,0,'白沙古镇'],snow:[3,6,3,'玉龙雪山'],market:[6,0,0,'丽江集市'],inn:[11,4,1,'丽江 · 宿']},
 '大理':{oldtown:[2,7,1,'大理古城'],erhai:[10,10,3,'洱海'],xizhou:[5,8,0,'喜洲'],shuanglang:[9,3,2,'双廊'],cangshan:[3,4,0,'苍山'],inn:[6,9,1,'大理 · 宿']},
 '昆明':{cuihu:[8,10,1,'翠湖'],village:[5,0,3,'民族村'],dianchi:[10,6,2,'滇池'],oldstreet:[7,7,0,'昆明老街'],food:[1,5,2,'滇味'],inn:[11,8,0,'昆明 · 宿']}
};
// Replace similar architecture, water and lodging motifs with individually recognizable subjects.
const sealOverrides={
 '维也纳:hall':'M12 71h76M19 65h62V40L50 15 19 40ZM30 41v24m20-24v24m20-24v24M29 34h42M43 15v-7h14v7M12 82h76',
 '维也纳:poster':'M13 12h74v64H13ZM22 22h56M23 34h23v29H23ZM56 59V39m9 20V32m9 27V46M23 76l-8 14m62-14 8 14M50 76v14',
 '维也纳:inn':'M23 21q0-8 8-8h38q8 0 8 8v53H23ZM31 13V8h38v5M36 35h28m-28 9h28m-27 30v10m26-10v10M19 84h62',
 '上海:nanjing':'M13 16h74v16H13ZM20 32v53m60-53v53M31 38v42m38-42v42M38 45h24v17H38ZM45 50v7m10-7v7M9 86h82',
 '上海:wukang':'M8 86 26 38 57 12 87 38 94 86ZM26 38h61M57 12v74M20 53h70M14 70h78M32 45v8m-4 11v6m42-24v7m10 11v6',
 '上海:food':'M12 73q38 13 76 0M18 66q-4-17 8-24l12-17 12 12 12-12 12 17q12 7 8 24-32 17-64 0ZM38 44l12-7 12 7M38 51q12 9 24 0M14 85h72',
 '上海:inn':'M11 25h78v58H11ZM11 25l39-12 39 12M22 38h20v20H22Zm36 0h20v20H58ZM41 83V66h18v17M49 71h1',
 '苏州:pingjiang':'M8 32h25v39H8ZM67 32h25v39H67ZM3 32 20 17 38 32M62 32 80 17 97 32M35 53q15-23 30 0M37 56h26M40 67 50 54 60 67M8 82q21-7 42 0t42 0',
 '苏州:inn':'M14 27h72v49H14ZM22 48h56v19H22ZM22 48v-8h25v8M14 76v9m72-9v9M69 18h9m-12-5h15',
 '南浔:river':'M9 62h82l-14 17H23ZM22 61q28-42 56 0M25 62v-8m50 8v-8M82 41 93 14M7 86q21-5 43 0t43 0',
 '南浔:inn':'M16 36 50 13 84 36M24 36v47h52V36M36 49h28v23H36ZM50 49v23M8 90q21-6 42 0t42 0',
 '杭州:hubin':'M9 65h82M16 65V28h68v37M16 28l34-14 34 14M27 35h19v18H27Zm27 0h19v18H54ZM9 79q20-7 41 0t41 0M22 85h56',
 '杭州:hupao':'M15 77q4-26 26-30l7-20 9 20q25 8 28 30M22 77h56M36 61q14 12 28 0M50 7q-16 21 0 32 16-11 0-32ZM12 87q19-7 38 0t38 0',
 '杭州:inn':'M27 15h46v51H27ZM35 23h30v35H35ZM50 23v35M35 41h30M19 70h62v13H19ZM23 83v6m54-6v6',
 '丽江:baisha':'M15 21h70v58H15ZM10 20 50 8 90 20M29 28h42v44H29ZM38 46q12-24 24 0M35 64q15-24 30 0M12 85h76',
 '丽江:market':'M9 35h82L82 18H18ZM15 35v44m70-44v44M13 51h74M24 51v22m52-22v22M30 62h40l-5 17H35ZM28 18l-5 17m20-17-2 17m16-17 2 17m13-17 5 17',
 '丽江:inn':'M30 13h40v46H30ZM25 16h50M24 59h52M50 13V7M50 59v16m-7 0h14M38 22v28m12-28v28m12-28v28M20 84h60',
 '大理:shuanglang':'M8 70q20-8 42 0t42 0M8 83q20-8 42 0t42 0M15 45h41v23H15ZM10 45 35 23 61 45M29 68V51h12v17M64 56l13-22v22H64ZM64 60h27l-6 7H70',
 '大理:inn':'M16 44h68v39H16ZM12 44 50 16 88 44M28 51h17v15H28Zm27 0h17v15H55ZM44 83V70h12v13M35 30l15-10 15 10',
 '昆明:cuihu':'M7 78q22-9 43 0t43 0M16 59q12-23 25-5 6-15 16-5 11-18 27-5M26 52V17m0 10Q5 10 9 31q8 12 17-4M26 30q23-21 26-2-6 18-26 2M69 17q8-8 15 0',
 '昆明:dianchi':'M8 73q22-8 42 0t42 0M8 85q22-8 42 0t42 0M12 32q12-18 25-3 12-15 25 3M50 47q10-12 20 0 10-12 20 0M15 65l9-19 9 19',
 '昆明:food':'M11 59h78q-9 28-39 28T11 59ZM22 53q4-16 16-14 8-16 20-4 17-4 21 18M27 13 60 51M39 9 71 49M18 88h64',
 '昆明:inn':'M24 34h52v49H24ZM19 34h62M35 14h30v20H35ZM35 46h30v12H35ZM35 68h30M43 72v11m14-11v11'
};
const lifeSealDesigns=[
 [/^温柔的哄哄/,[8,0,1,'安慰', 'M20 66q-7-15 7-21 11-4 23 10 12-14 23-10 14 6 7 21L50 88ZM25 34q12-18 25-5 13-13 25 5M18 26l-7-7m71 7 7-7']],
 [/^重新靠近/,[11,2,2,'靠近','M13 68h28m18 0h28M41 68l9-10 9 10M15 40l18 12m52-12L67 52M16 29a9 9 0 1 0 18 0 9 9 0 1 0-18 0M66 29a9 9 0 1 0 18 0 9 9 0 1 0-18 0']],
 [/^双向奔赴/,[3,9,3,'双向','M17 39q-8-13 5-20 10-4 17 8 8-12 17-8 13 7 5 20L39 60ZM39 59q-8-13 5-20 10-4 17 8 8-12 17-8 13 7 5 20L61 80ZM13 74h25m-8-8 8 8-8 8M87 26H62m8-8-8 8 8 8']],
 [/^温暖的一餐/,[0,5,0,'共餐','M10 48h80q-5 27-40 27T10 48ZM17 76h66M27 41q-7-8 0-17m23 17q-7-8 0-17m23 17q-7-8 0-17M9 85h82']],
 [/^小小料理时光/,[4,7,2,'下厨','M16 39h68v37H16ZM7 48h9m68 0h9M16 39q34-20 68 0M42 20h16v8H42ZM32 10q-7 8 0 14m36-14q-7 8 0 14']],
 [/^悠闲的散步/,[10,4,1,'散步','M9 85Q45 33 91 65M10 74Q45 23 91 54M22 27q10-17 20-3 8-19 21-5M72 40V10m0 18Q48 9 55 32t17-4M72 24q17-20 21-3-3 18-21 3']],
 [/^咖啡馆的午后/,[1,1,3,'午后',null,'cup']],
 [/^购物小记/,[6,8,2,'购物',null,'shopping']],
 [/^电影之夜/,[7,6,0,'电影',null,'cinema']],
 [/^充实的1天/,[7,2,3,'研究','M13 14h55v71H13ZM23 25h35M23 34h25M23 44h35M22 72V57m10 15V48m10 24V61m10 11V53M70 70l17-46 7 3-16 47-10 7Z']],
 [/^快乐的陪伴/,[8,9,1,'陪伴','M33 57q-15-7-19 5-6 15 11 15h16q19 0 10-15-6-11-18-5ZM20 36a7 9 0 1 0 14 0 7 9 0 1 0-14 0M40 34a7 9 0 1 0 14 0 7 9 0 1 0-14 0M56 47a7 9 0 1 0 14 0 7 9 0 1 0-14 0M67 17l16 16m0-16L67 33']],
 [/^温暖的相聚/,[11,0,2,'相聚','M12 64h76M19 64V49q0-10 10-10h42q10 0 10 10v15M25 24a9 9 0 1 0 18 0 9 9 0 1 0-18 0M57 24a9 9 0 1 0 18 0 9 9 0 1 0-18 0M22 64v19m56-19v19M42 50h16']],
 [/^城堡小管家/,[2,8,3,'小管家','M10 44 50 12 90 44M20 38v46h60V38M34 53l-3-10 12 6h14l12-6-3 10q12 15-5 24H39Q22 68 34 53ZM43 59h1m12 0h1M47 65h6']],
 [/^新的家/,[2,7,0,'新家',null,'home']],
 [/^生活小惊喜/,[5,5,3,'惊喜',null,'gift']],
 [/^学术交流纪念章/,[3,0,2,'ISSID','M11 29h78v50H11ZM20 38h32v27H20ZM59 62V44m10 18V36m10 26V52M40 14l10-5 10 5M50 9v20']],
 [/^沪上相聚/,[6,5,1,'上海','M14 82V41h15v41M38 82V25h12v57M44 25V8M44 38a9 9 0 1 0 0 18a9 9 0 1 0 0-18M65 82V50h20v32M8 87h84']],
 [/^姑苏园林记忆/,[10,4,2,'姑苏','M10 43 50 14 90 43 50 34ZM25 43v29m50-29v29M15 79q35-40 70 0M8 88h84']],
 [/^江南水乡相册/,[9,6,0,'江南','M9 42 30 23 51 42H9Zm40 0 21-19 21 19H49ZM15 42v24h30V42m10 0v24h30V42M8 79q42-34 84 0M8 88h84']],
 [/^西湖四季记忆/,[8,10,3,'西湖四季','M50 18a10 10 0 1 0 0 20a10 10 0 1 0 0-20M50 8v5m0 30v5M30 28h5m30 0h5M9 64q20-8 41 0t41 0M9 82q20-8 41 0t41 0M35 62l15-17 15 17']],
 [/^彩云之南21日/,[5,3,0,'云南21日','M5 75 32 30 45 53 65 12 95 75ZM56 30l9-18 13 25-13-7-9 6M10 86h80M16 16q8-8 17 0']],
 [/^丽江旅行纪念/,[2,5,1,'丽江七日','M12 41 50 13 88 41 50 33ZM18 41v39h64V41M26 49h48M38 80V61h24v19M12 88h76']],
 [/^大理旅行纪念/,[10,2,2,'大理七日','M8 56 26 24 45 56 67 15 92 56M8 72q22-8 42 0t42 0M8 87q22-8 42 0t42 0M33 66l13-14v14h-13Z']],
 [/^昆明旅行纪念/,[8,4,0,'昆明七日','M50 83V37M50 48Q21 56 20 26 38 17 50 48ZM50 38Q58 8 80 16 86 36 50 38ZM33 80h34M15 12q8-8 16 0m45-3q8-8 16 0']]
];
function sealHash(t){return Array.from(t).reduce((n,ch)=>(Math.imul(n,31)+ch.codePointAt(0))>>>0,2166136261)}
function sealProfile(d){return {shape:d[0],ink:sealPalette[d[1]],layout:d[2],sealLabel:d[3],...(d[4]?{icon:'<path d="'+d[4]+'"/>'}:d[5]?{icon:stampSketches[d[5]]}:{})}}
function enhancedAward(a){
 let t=a.title||'',base=awardSketch(a),exact=lifeSealDesigns.find(r=>r[0].test(t));
 if(exact)return {...base,...sealProfile(exact[1]),art:undefined};
 let hash=sealHash(t);
 if(t.startsWith('最熟悉的')){
  let name=t.slice('最熟悉的'.length);return {...base,shape:hash%12,ink:sealPalette[hash%12],layout:hash%4,sealLabel:name};
 }
 let target=t.split(' · ').slice(1).join(' · '),person=S.characters.find(p=>p.name===target);
 if(/^心有灵犀|^特别的相遇|^同行的相遇/.test(t)){
  let scene=/同行的相遇/.test(t)?'同行':/^心有灵犀/.test(t)?'知己':'相遇';
  let glyph=person?'<g transform="translate(0 0) scale(.625)">'+(faceTemplates[person.kind]||faceTemplates.other).replace(/^<svg[^>]*>|<\/svg>$/g,'').replace(/#[0-9a-f]{3,8}/gi,'currentColor')+'</g>':null;
  return {...base,shape:(hash+(scene==='知己'?8:scene==='同行'?3:6))%12,ink:sealPalette[hash%12],layout:(hash>>>6)%4,sealLabel:target||scene,...(glyph?{icon:glyph}: {})};
 }
 return {...base,shape:hash%12,ink:sealPalette[(hash>>>3)%12],layout:(hash>>>6)%4,sealLabel:target||t,accent:hash%5}
}
function memorySeal(key,m){
 let designs={doctorate:[3,0,2,'博士学位'],dabai:[11,5,1,'大白'],mural:[7,1,0,'白沙壁画'],game:[5,2,3,'剑网三'],qin:[9,3,2,'古琴']};
 return {...sealProfile(designs[key]||[0,0,0,m[0]]),icon:m[4]}
}
function sealOutline(shape){
 let s=shape%12||0;
 if(s<6)return stampFrame(s);
 return [
 '<path d="M12 25h96v23q-15 12 0 24v23H12V72q15-12 0-24ZM22 34h76m-76 52h76"/><path d="M32 30v60" stroke-dasharray="2 4" stroke-width="1.1"/>',
 '<rect x="15" y="12" width="90" height="96" rx="3" stroke-dasharray="2.5 3.5" stroke-width="3"/><rect x="22" y="19" width="76" height="82" rx="1" stroke-width="1.2"/>',
 '<path d="M41 109Q8 92 11 54Q13 22 43 10M79 109Q112 92 109 54Q107 22 77 10M60 9v8M60 100v9"/>'+Array.from({length:5},(_,i)=>'<g transform="rotate('+(-55+i*24)+' 60 60)"><path d="M16 57q-12-9-8-17 13 1 13 14M104 57q12-9 8-17-13 1-13 14" stroke-width="1.7"/></g>').join(''),
 '<path d="M9 45q4-28 51-28t51 28l-11 55H20ZM19 47q5-22 41-22t41 22l-8 45H27Z"/><path d="M34 105h52" stroke-width="1.4"/>',
 '<path d="M9 43Q14 10 60 10t51 33L60 112Z M17 44Q23 18 60 18t43 26L60 101Z"/>',
 '<path d="M22 18h76v26q-3 13 0 24v34H22V68q3-11 0-24ZM28 24h64v72H28Z"/><path d="M15 34h7m-7 16h7m-7 16h7m-7 16h7M98 34h7m-7 16h7m-7 16h7m-7 16h7" stroke-width="1.5"/>'
 ][s-6]
}
function sealAccent(layout,accent=0){
 return [
 '<path d="M18 94h12m60 0h12" stroke-width="1.5"/>',
 '<path d="M15 60h7m76 0h7M60 14v6M60 100v6" stroke-width="1.4"/><circle cx="22" cy="78" r="1.7"/><circle cx="98" cy="78" r="1.7"/>',
 '<path d="M18 22l8 8m76-8-8 8M19 98l7-7m75 7-7-7" stroke-width="1.4"/>',
 '<path d="M14 76q12-7 24 0m44 0q12-7 24 0M33 17l4 5m46-5-4 5" stroke-width="1.5"/>'
 ][layout%4||0]+(accent===1?'<circle cx="60" cy="14" r="2"/>':accent===2?'<path d="M53 14h14"/>':accent===3?'<path d="M57 15l3-4 3 4"/>':'')
}
function sealCaption(s){
 let name=String(s.sealLabel||s.name||'').trim(),chars=Array.from(name),short=chars.length>12?chars.slice(0,11).join('')+'…':name;
 return '<text x="60" y="'+(s.shape===10?78:s.shape===6?83:99)+'" font-size="'+(short.length>8?7.2:9.2)+'" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none" letter-spacing=".45">'+esc(short)+'</text>'
}

function bookChapters(){
 normalizeDoctorateMemory();
 let pages=[{key:'memories',title:'生活里的小故事',subtitle:'把日子过成故事',items:Object.entries(memoryStamps).map(([key,m],i)=>({key:'memory:'+key,name:m[0],...memorySeal(key,m),unlocked:!!memories()[key],record:memories()[key],caption:m[2]}))}];
 for(let e of S.events.filter(e=>e.kind==='travel').slice().reverse())for(let city of travelCities(e)){
 let items=archiveSpots(city).filter(s=>s[0]!=='inn'||hasStamp(e,city,s[0])).map((s,i)=>({key:'trip:'+e.id+':'+city+':'+s[0],name:s[1],...destinationStamp(city,s[0],s[1],s[4],i),unlocked:hasStamp(e,city,s[0]),record:{minute:e.stampTimes?.[city+':'+s[0]]??null,participants:e.participants||[e.person]},caption:'在'+city+'的旅途中到访'+s[1]+'，收藏了这段旅行回忆。'}));
 pages.push({key:e.id+':'+city,title:city+' · 旅行小记',subtitle:e.title,event:e,city,items})}
 let grouped=new Map();
 for(let a of S.awards.slice().reverse()){if(isMemoryTitle(a.title))continue;let old=grouped.get(a.title);if(old){if(!old.record.participants.includes(a.person))old.record.participants.push(a.person);continue}
 grouped.set(a.title,{key:'award:'+a.title,name:a.title,...enhancedAward(a),unlocked:true,record:{minute:a.minute,participants:[a.person]},caption:a.desc})}
 let all=[...grouped.values()];for(let i=0;i<all.length;i+=6)pages.push({key:'ordinary:'+i,title:'日常收藏',subtitle:'生活中的小小积累',items:all.slice(i,i+6)});return pages
}
function stampArt(s){
 let frame=sealOutline(s.shape||0),layout=s.layout||0;
 if(!s.unlocked)return '<div class="book-seal empty-seal" data-seal-shape="'+(s.shape||0)+'"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 4">'+frame+'</g><text x="60" y="71" text-anchor="middle" font-size="32" fill="currentColor">?</text></svg></div>';
 let tr=s.shape===10?'translate(38 22) scale(.44)':s.shape===6?'translate(40 29) scale(.57)':[
 'translate(24 17) scale(.72)','translate(23 15) scale(.74)','translate(28 22) scale(.64)','translate(19 12) scale(.80)'
 ][layout%4],stroke=[2.9,3.5,2.5,2.8][layout%4],art=s.art?'<svg x="'+(s.shape===10?36:25)+'" y="20" width="'+(s.shape===10?48:70)+'" height="'+(s.shape===10?47:65)+'" viewBox="0 0 100 92" class="seal-furniture-art">'+s.art.replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg>':'';
 return '<div class="book-seal ink-seal" data-seal-shape="'+(s.shape||0)+'" data-seal-layout="'+layout+'" style="--stamp-ink:'+s.ink+'"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="'+(layout===1?3.1:2.3)+'" stroke-linejoin="round" stroke-linecap="round">'+frame+sealAccent(layout,s.accent)+(s.icon?'<g transform="'+tr+'" stroke-width="'+stroke+'">'+s.icon+'</g>':'')+'</g>'+art+sealCaption(s)+'</svg></div>'
}
function bookSlot(s,i){return s.unlocked?'<button class="book-stamp unlocked" data-stamp="'+esc(s.key)+'" style="--tilt:'+([-5,3,-2,5,-3,2][i%6])+'deg" aria-label="'+esc(s.name)+'，查看回忆">'+stampArt(s)+'<b>'+esc(s.name)+'</b><small>已收藏</small></button>':'<div class="book-stamp locked" aria-label="未解锁印章">'+stampArt(s)+'<b>？？？</b><small>待解锁</small></div>'}
function renderBook(){
 clearMapSprites();let m=$('#map'),pages=bookChapters();bookPage=Math.max(0,Math.min(bookPage,pages.length-1));let page=pages[bookPage],count=page.items.filter(s=>s.unlocked).length,total=pages.reduce((a,p)=>a+p.items.filter(s=>s.unlocked).length,0),sig=page.key+'|'+page.items.map(s=>s.key+':'+s.unlocked).join('|')+'|'+pages.length+'|'+total;
 $('#sceneTitle').textContent='香香城堡 · 回忆盖章册';$('#focus').textContent='已收藏 '+total+' 枚 · 第 '+(bookPage+1)+' / '+pages.length+' 章';$('#home').disabled=false;
 if(m.classList.contains('memory-book')&&bookSignature===sig)return;
 bookSignature=sig;m.className='map memory-book';for(let k of ['season','weather','period'])delete m.dataset[k];
 let half=Math.ceil(page.items.length/2);
 m.innerHTML='<div class="book-volume"><div class="book-topline"><span>XIANGXIANG CASTLE</span><span>MEMORY BOOK</span></div><div class="book-spread"><section class="book-leaf left-leaf"><div class="book-heading"><small>CHAPTER '+String(bookPage+1).padStart(2,'0')+'</small><h3>'+esc(page.title)+'</h3><p>'+esc(page.subtitle)+'</p></div><div class="book-stamp-grid">'+page.items.slice(0,half).map(bookSlot).join('')+'</div></section><section class="book-leaf right-leaf"><div class="book-heading"><small>COLLECTED MEMORIES</small><h3>'+count+' / '+page.items.length+' 枚</h3><p>每个小故事，都值得珍藏。</p></div><div class="book-stamp-grid">'+page.items.slice(half).map((s,i)=>bookSlot(s,i+half)).join('')+'</div><div class="book-doodle"><img src="assets/pig1.svg" alt=""><img src="assets/pig2.svg" alt=""><img src="assets/cat.svg" alt=""></div></section></div><div class="book-controls"><button data-book-page="'+(bookPage-1)+'" '+(bookPage===0?'disabled':'')+'>‹ 上一章</button><small>'+(bookPage+1)+' / '+pages.length+'</small><button data-book-page="'+(bookPage+1)+'" '+(bookPage===pages.length-1?'disabled':'')+'>下一章 ›</button></div></div>'
}
function showStamp(key){let s=bookChapters().flatMap(p=>p.items).find(s=>s.key===key&&s.unlocked);if(!s)return;let names=(s.record?.participants||[]).map(id=>S.characters.find(c=>c.id===id)?.name).filter(Boolean),celebrants=(s.record?.celebrants||[]).map(id=>S.characters.find(c=>c.id===id)?.name).filter(Boolean),who=s.key==='memory:doctorate'?'<p>学位获得者：'+esc(names[0]||'香香猪')+'</p>'+(celebrants.length?'<p class="muted">陪伴庆祝：'+esc(celebrants.join('、'))+'</p>':''):names.length?'<p class="muted">参与角色：'+esc(names.join('、'))+'</p>':'';openDialog('<div class="stamp-detail">'+stampArt(s)+'<h2>'+esc(s.name)+'</h2><p>'+esc(s.caption)+'</p><p class="muted">'+(s.record?.minute!=null?'游戏记录：'+time(s.record.minute):'旧回忆 · 具体时间未记录')+'</p>'+who+'</div><button id="closeStamp">合上回忆</button>');$('#closeStamp').onclick=()=>$('#dialog').close()}
function awards(){let pages=bookChapters(),total=pages.reduce((n,p)=>n+p.items.filter(s=>s.unlocked).length,0),max=pages.reduce((n,p)=>n+p.items.length,0);return head('回忆盖章册','<span class="tag">'+total+' / '+max+'</span>')+'<div class="card book-summary"><b>香香城堡的回忆</b><p class="muted">点击上方已盖印章查看回忆。特殊故事只收藏1次；普通家具使用、重复日常活动累计66次才获得印章。</p></div>'+head('章节目录')+pages.map((p,i)=>'<div class="card book-index"><button data-book-page="'+i+'" class="'+(i===bookPage?'active':'')+'"><b>'+esc(p.title)+'</b><small>'+p.items.filter(s=>s.unlocked).length+' / '+p.items.length+' 枚</small></button>'+(p.event?'<button data-archive="'+esc(p.event.id)+'" data-city="'+esc(p.city)+'">旅行地图</button>':'')+'</div>').join('')}
function showArchive(id,city){let e=S.events.find(x=>x.id===id&&x.kind==='travel');if(!e||!travelCities(e).includes(city))return;let spots=archiveSpots(city);let map='<div class="map archive-map landscape-world'+(cityWorlds[city]?' city-world city-'+cityWorlds[city].id:'')+'">'+mapBackdrop(city,true)+spots.map(([id,name,x,y,k])=>'<button class="place archive-place '+(hasStamp(e,city,id)?'archived-visited':'')+'" data-archive-place="'+esc(id)+'" data-archive-event="'+esc(e.id)+'" data-archive-city="'+esc(city)+'" style="left:'+x+'%;top:'+groundY(y)+'%">'+landmark(city,id,k)+'<span>'+esc(name)+(hasStamp(e,city,id)?' ✓':'')+'</span></button>').join('')+'</div>';openDialog('<h2>'+esc(city)+' · 旅行地图</h2><p class="muted">纪念地图 · ✓ 表示已经盖章。仅查看，不改变居民位置。</p>'+map+'<div class="actions">'+(e.status==='active'&&eventCity(e)===city?'<button class="primary" data-travel-view="'+esc(e.id)+'">查看实时旅行</button>':'')+'<button id="archiveClose">关闭</button></div>');applyEnvironment($('#dialogBody .archive-map'),environment(S.minute,city));$('#archiveClose').onclick=()=>$('#dialog').close()}
function viewTrip(id){placeView=null;roomReturn=null;let e=S.events.find(x=>x.id===id&&x.status==='active');let p=e&&eventMembers(e)[0];if(!p)return notify('这段旅行已经结束，请在盖章册查看。');if($('#dialog').open)$('#dialog').close();tab='life';view='follow';S.selected=p.id;moving=false;save();render()}
function stableStrip(el,markup){if(!el||el._castleMarkup===markup)return;let left=el.scrollLeft;el.innerHTML=markup;el._castleMarkup=markup;el.scrollLeft=left}
function travelNav(){let active=S.events.filter(e=>e.status==='active'&&e.kind==='travel'),root=$('#travelNav'),sc=scene();if(!root)return;stableStrip(root,'<button data-view-home="1" class="'+(view!=='kayo'&&tab!=='room'&&!sc.residential&&!sc.campus&&!sc.travel?'active':'')+'">社区地图</button><button data-kayo="1" class="'+(sc.kayo&&tab!=='room'&&tab!=='awards'?'active':'')+'">火曜地图</button>'+Object.keys(CAMPUSES).map(k=>'<button data-view-campus="'+k+'" class="'+(tab!=='room'&&sc.campus===k?'active':'')+'">'+CAMPUSES[k].name+'</button>').join('')+Object.keys(HOME_CITIES).map(city=>'<button data-view-city="'+city+'" class="'+(tab!=='room'&&sc.residential&&sc.city===city?'active':'')+'">'+city+'生活地图</button>').join('')+active.map(e=>'<button class="'+(view==='follow'&&eventOf(sel())===e&&tab!=='room'?'active':'')+'" data-travel-view="'+esc(e.id)+'">'+esc(eventCity(e))+' · 第'+(e.stage+1)+'天</button>').join('')+'<button data-tab="awards">盖章册 '+bookChapters().reduce((n,p)=>n+p.items.filter(s=>s.unlocked).length,0)+'</button>')}

function settings(){return (window.CastleLocale?.settings()||'')+head('城堡设置','<button data-act="guide">游戏说明</button>')+'<div class="card"><b>时间与存档</b><p class="muted">1× 每5秒推进10分钟；关闭页面后，重新打开时最多补算1天模拟时间。暂停时不补算。存档仅保存在当前浏览器。</p><div class="actions"><button data-act="export">导出存档</button><button data-act="import">导入存档</button><button data-act="reset">重置城堡</button></div><input type="file" id="importFile" accept=".json,application/json" hidden></div><div class="card"><b>可选 AI 故事代理</b><p class="muted">填写你自己部署的 HTTPS 代理地址（支持跨域 POST，返回 JSON：stages 字符串数组、award 字符串）。点击 AI 扩写时仅发送事件标题及类别。不要在 GitHub 或游戏内填写 API 密钥。无代理时使用本地生成器。</p><label>代理地址<input id="endpoint" type="url" value="'+esc(S.endpoint)+'" placeholder="https://你的服务/event"></label><button data-act="saveEndpoint">保存设置</button></div>'}

const furniturePrices={bed:85,sofa:65,desk:45,kitchen:90,plant:15,tv:80,bath:75,toy:12,table:45,shelf:35,catbed:24,coffee:55};
for(let [k,p] of Object.entries(premium))furniturePrices[k]=p[2];
const stockOrder=['desktop','microwave','sofa','espresso','monitor','catTower','washer','plant','laptop','ricecooker','bed','tablet','robot','speakers','rug','fridge','desk','hamsterWheel','keyboard','kettle','console','shelf','purifier','camera','armchair','tv','qinStand','dishwasher','lamp','cabinet','bath','toy','velvet','projector','table','catbed','coffee','kitchen'];
function rotatingStock(week=Math.floor(S.minute/10080)){let keys=[...new Set([...stockOrder,...Object.keys(furniturePrices)])].filter(k=>furniture[k]&&Number.isFinite(furniturePrices[k])),start=((week*10)%keys.length+keys.length)%keys.length;return Array.from({length:Math.min(10,keys.length)},(_,i)=>keys[(start+i)%keys.length])}
function shopCycle(){return Math.floor(S.minute/10080)+1}
function shopDaysLeft(){return 7-Math.floor(S.minute/1440)%7}
const giftCatalog={flowers:['小花束','💐',12,9,5],fish:['鱼料理','🐟',16,8,5,'food'],cake:['小蛋糕','🍰',12,8,5,'food'],tea:['茉莉花茶','🍵',10,7,4,'food'],postcard:['旅行明信片','💌',6,6,4],book:['精装小书','📖',18,9,5],plush:['毛绒玩偶','🧸',22,10,6,'toy'],greenery:['小盆栽','🪴',18,9,5,'plant']};
function shopState(){let d=S.shop??={};if(!Array.isArray(d.storage))d.storage=[];if(!Array.isArray(d.gifts))d.gifts=[];return d}
function shopBuyers(){return S.characters.slice()}
function shopPerson(id){return S.characters.find(c=>c.id===id)}
function shopName(id){return shopPerson(id)?.name||'家中原有物品'}
function ownedFurniture(type,buyer,extra={}){return {id:uid(),type,freq:60,love:75,uses:0,boughtBy:buyer.id,acquired:S.minute,...extra}}
function purchaseDestination(receiver){
 if(isFamily(receiver))return {shared:true,label:'香香城堡公共仓库'};
 let cell=Array.from({length:20},(_,i)=>i).find(i=>!receiver.room.some(f=>f.cell===i));
 return {shared:false,cell,label:receiver.name+'的家（'+homeName(receiver)+'）'}
}
function deliverFurniture(type,buyer,receiver,dest){
 let f=ownedFurniture(type,buyer,{recipient:receiver.id,...(buyer.id!==receiver.id?{giftFrom:buyer.id,giftTo:receiver.id}:{})});
 if(dest.shared)shopState().storage.push(f);else{f.cell=dest.cell;receiver.room.push(f);pref(receiver,f)}
 return f
}
function buyFurniture(buyer,type,receiver=buyer){
 let price=furniturePrices[type];if(!buyer||!receiver||!S.characters.includes(buyer)||!S.characters.includes(receiver)||!Number.isFinite(price)||!furniture[type])return {ok:false,error:'请选择购买者和收礼者。'};
 if(!rotatingStock().includes(type))return {ok:false,error:'本期暂未上架。'};
 if(buyer.coins<price)return {ok:false,error:buyer.name+'的城堡币不足。'};
 let dest=purchaseDestination(receiver);if(!dest.shared&&dest.cell===undefined)return {ok:false,error:receiver.name+'的家暂时没有空余位置，未扣款。'};
 let f=deliverFurniture(type,buyer,receiver,dest),gift=buyer.id!==receiver.id;buyer.coins-=price;
 if(gift){relation(buyer,receiver,5);receiver.mood=clamp(receiver.mood+9);buyer.mood=clamp(buyer.mood+2);shopState().gifts.unshift({id:uid(),from:buyer.id,to:receiver.id,furnitureType:type,furnitureId:f.id,price,minute:S.minute,note:''})}
 log(buyer.name+'花费'+price+'枚城堡币'+(gift?'为'+receiver.name:'为自己')+'购买了'+furniture[type][0]+'，已送至'+dest.label+'。',gift?'gift':'purchase');
 return {ok:true,f,destination:dest.label}
}
function placeOwnedFurniture(id,cell){if(!Number.isInteger(cell)||cell<0||cell>=20||!Array.isArray(S.sharedHome)||S.sharedHome.some(f=>f.cell===cell))return {ok:false,error:'请选择空余摆放点。'};let d=shopState(),i=d.storage.findIndex(f=>f.id===id&&furniture[f.type]);if(i<0)return {ok:false,error:'仓库中没有这件物品。'};let f=d.storage.splice(i,1)[0];f.cell=cell;S.sharedHome.push(f);for(let p of S.characters.filter(isFamily))pref(p,f);log('香香城堡添置了新的'+furniture[f.type][0]+'。','purchase');return {ok:true,f}}
function storeOwnedFurniture(f){if(!f||['bed','catbed'].includes(f.type)&&S.sharedHome.filter(x=>x.type===f.type).length<=1)return false;let i=S.sharedHome.indexOf(f);if(i<0)return false;S.sharedHome.splice(i,1);delete f.cell;shopState().storage.push(f);log('将'+furniture[f.type][0]+'收回仓库。');return true}
function sendGift(sender,receiver,key,note=''){let item=giftCatalog[key];if(!item||!sender||!receiver||sender.id===receiver.id||!S.characters.includes(sender)||!S.characters.includes(receiver))return {ok:false,error:'请选择不同的赠送者和收礼者。'};if(sender.coins<item[2])return {ok:false,error:'城堡币不足。'};let favorite=key==='fish'&&isMoli(receiver),d=shopState(),dest=furniture[item[5]]?purchaseDestination(receiver):null;if(dest&&!dest.shared&&dest.cell===undefined)return {ok:false,error:receiver.name+'的家暂时没有空余位置，未扣款。'};sender.coins-=item[2];receiver.mood=clamp(receiver.mood+item[3]+(favorite?7:0));sender.mood=clamp(sender.mood+2);if(item[5]==='food')receiver.hunger=clamp(receiver.hunger+15);relation(sender,receiver,item[4]+(favorite?3:0));let entry={id:uid(),from:sender.id,to:receiver.id,key,price:item[2],minute:S.minute,note:String(note).trim().slice(0,80)};if(dest){let f=deliverFurniture(item[5],sender,receiver,dest);entry.furnitureId=f.id}d.gifts.unshift(entry);log(sender.name+'送给'+receiver.name+'一份'+item[0]+'。'+(favorite?receiver.name+'特别喜欢这份鱼料理！':'')+(whiteAway(receiver)?'礼物寄到了'+receiver.home+'。':''),'gift');return {ok:true,entry}}
function shopOptions(people,selected){return people.map(c=>'<option value="'+esc(c.id)+'" '+(c.id===selected?'selected':'')+'>'+esc(c.name)+' · '+Math.floor(c.coins)+'枚</option>').join('')}
function purchaseRecipientOptions(selected){return S.characters.map(c=>'<option value="'+esc(c.id)+'" '+(c.id===selected?'selected':'')+'>'+esc(c.name)+' · '+esc(isFamily(c)?'香香城堡':homeName(c))+'</option>').join('')}
function chooseBuyer(type){
 let item=furniture[type],price=furniturePrices[type];if(!item||!price)return;let buyers=shopBuyers(),lead=buyers.find(c=>c.id===sel().id)||buyers[0];if(!lead)return;
 openDialog('<h2>购买'+esc(item[0])+'</h2><div class="shop-art">'+furnitureDrawing(type)+'</div><form id="purchaseForm"><label>由谁购买<select id="purchaseBuyer" required>'+shopOptions(buyers,lead.id)+'</select></label><label>买给谁<select id="purchaseRecipient" required>'+purchaseRecipientOptions(lead.id)+'</select></label><div class="card" id="purchasePreview" aria-live="polite"></div><button class="primary" id="purchaseConfirm" type="submit">确认购买 · '+price+'枚</button></form>');
 const preview=()=>{let a=shopPerson($('#purchaseBuyer').value),b=shopPerson($('#purchaseRecipient').value);if(!a||!b)return;let d=purchaseDestination(b),self=a.id===b.id,low=a.coins<price,full=!d.shared&&d.cell===undefined;
 $('#purchasePreview').innerHTML='<b>'+esc(a.name)+' → '+esc(self?'自己':b.name)+'</b><p>送至：'+esc(d.label)+'</p><p>价格：'+price+'枚 · '+esc(a.name)+'的余额 '+Math.floor(a.coins)+'枚</p><p class="muted">'+(full?'对方家中没有空余位置，暂不可购买。':low?'购买者的城堡币不足。':d.shared?'到公共仓库后可布置，全家共享。':'将自动摆放在对方家的空余位置。')+'</p>'+(!self&&!full&&!low?'<p class="muted">作为礼物送出，提升双方关系。</p>':'');
 $('#purchaseConfirm').disabled=low||full||!rotatingStock().includes(type)};
 $('#purchaseBuyer').onchange=preview;$('#purchaseRecipient').onchange=preview;preview();
 $('#purchaseForm').onsubmit=ev=>{ev.preventDefault();let r=buyFurniture(shopPerson($('#purchaseBuyer').value),type,shopPerson($('#purchaseRecipient').value));if(!r.ok){preview();return notify(r.error)}$('#dialog').close();save();render();notify('已购买，送至'+r.destination+'。')}
}
function chooseGift(toId){let buyers=shopBuyers(),sender=buyers.find(c=>c.id===sel().id&&c.id!==toId)||buyers.find(c=>c.id!==toId),recipient=S.characters.find(c=>c.id===toId&&c.id!==sender?.id)||S.characters.find(c=>c.id!==sender?.id);if(!sender||!recipient)return notify('至少需要2位角色才能送礼。');openDialog('<h2>送一份小小的心意</h2><form id="giftForm"><label>赠送者<select id="giftSender">'+shopOptions(buyers,sender.id)+'</select></label><label>收礼者<select id="giftRecipient">'+shopOptions(S.characters.filter(c=>c.id!==sender.id),recipient.id)+'</select></label><label>选择礼物<select id="giftItem">'+Object.entries(giftCatalog).map(([k,g])=>'<option value="'+k+'">'+g[1]+' '+esc(g[0])+' · '+g[2]+'枚</option>').join('')+'</select></label><label>附上一句话（可选）<input id="giftNote" maxlength="80" placeholder="送你一个小小的惊喜"></label><button class="primary" type="submit">购买并送出礼物</button></form>');$('#giftSender').onchange=()=>{let id=$('#giftRecipient').value;$('#giftRecipient').innerHTML=shopOptions(S.characters.filter(c=>c.id!==$('#giftSender').value),id)};$('#giftForm').onsubmit=ev=>{ev.preventDefault();let a=shopPerson($('#giftSender').value),b=shopPerson($('#giftRecipient').value),key=$('#giftItem').value,r=sendGift(a,b,key,$('#giftNote').value);if(!r.ok)return notify(r.error);$('#dialog').close();save();render();notify(b.name+'收到了'+giftCatalog[key][0]+'！')}}
function storageCards(){return shopState().storage.length?shopState().storage.filter(f=>furniture[f.type]).map(f=>'<div class="stock-item"><div class="stock-art">'+furnitureDrawing(f.type)+'</div><div><b>'+esc(furniture[f.type][0])+'</b><small>'+esc(shopName(f.boughtBy))+(f.recipient&&f.recipient!==f.boughtBy?' → '+esc(shopName(f.recipient)):'')+'</small></div><button data-arrange-owned="'+esc(f.id)+'">布置</button></div>').join(''):'<p class="muted">仓库暂时是空的。</p>'}
function giftHistory(){let gifts=shopState().gifts.slice(0,20);return gifts.length?gifts.map(g=>'<div class="card gift-record"><b>'+esc(shopName(g.from))+' → '+esc(shopName(g.to))+'</b><p>'+esc(furniture[g.furnitureType]?.[0]||giftCatalog[g.key]?.[0]||'礼物')+' · '+g.price+'枚</p>'+(g.note?'<p>“'+esc(g.note)+'”</p>':'')+'<small>'+time(g.minute)+'</small></div>').join(''):'<p class="muted">还没有送礼回忆。</p>'}
let arrangingOwned=null;
function arrangeOwned(id){if(!shopState().storage.some(f=>f.id===id))return notify('仓库中没有这件物品。');let c=S.characters.find(isFamily);if(!c)return;if(c.room.length>=20)return notify('房间已满，请先收纳一件家具。');S.selected=c.id;tab='room';view='follow';roomMode='decorate';moving=false;arrangingOwned=id;chosenCell=Array.from({length:20},(_,i)=>i).find(i=>!c.room.some(f=>f.cell===i));save();render();notify('点击房间中的空余摆放点。')}
function shop(){
 let featured=rotatingStock(),days=shopDaysLeft();
 let card=(type,price,i)=>'<div class="card shop-item '+(premium[type]?'premium-item':'')+'"><span class="shop-number">'+String(i+1).padStart(2,'0')+'</span><div class="shop-art">'+furnitureDrawing(type)+'</div><b>'+esc(furniture[type][0])+'</b><small>'+esc(premium[type]?.[4]||({energy:'舒适休息',mood:'温暖生活',skill:'学习工作',hunger:'日常饮食'}[furniture[type][2]]))+'</small><button data-buy="'+type+'">购买 · '+price+'枚</button></div>';
 return head('香香城堡商店','<button class="primary" data-gift="all">送礼物</button>')+'<div class="card shop-edition"><div class="shop-edition-top"><span>CASTLE SELECT</span><span>NO. '+String(shopCycle()).padStart(3,'0')+'</span></div><h3>本期生活精选</h3><p>10件商品 · '+days+'个游戏日后换新</p><div class="shop-cycle-progress"><i style="width:'+(7-days+1)/7*100+'%"></i></div><small>角色钱包：'+shopBuyers().map(c=>esc(c.name)+' '+Math.floor(c.coins)+'枚').join(' · ')+'</small></div><div class="shop-catalog">'+featured.map((k,i)=>card(k,furniturePrices[k],i)).join('')+'</div><p class="muted">每7个游戏日换一批商品，未上架商品暂不可购买。已购物品不受换新影响。</p>'+head('香香城堡公共仓库')+'<div class="card">'+storageCards()+'</div>'+head('送礼回忆')+giftHistory()
}

function renderPanel(){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));$('#panel').innerHTML=({life:live,people,friends,events,room,awards,shop,settings})[tab]()}
function renderDynamic(){ if(tab==='awards')restoreMemories();$('#clock').textContent=time(S.minute);$('#weather').textContent=environment(S.minute,placeView?(placeView.sc.city||placeView.sc.campus||'community'):tab==='room'?(isFriend(sel())?sel().home:'community'):scene().city||scene().campus||'community').label;document.querySelectorAll('[data-speed]').forEach(b=>b.classList.toggle('active',+b.dataset.speed===S.speed));renderMap();renderResidents();travelNav();if(tab==='life'||tab==='awards'||tab==='friends'||tab==='shop'||(tab==='events'&&!$('#storyDetails')?.open))renderPanel();if(tab==='room'&&$('#room-current'))$('#room-current').textContent=activityText(sel())}
function render(){renderDynamic();renderPanel()}
function select(id){placeView=null;roomReturn=null;arrangingOwned=null;let target=S.characters.find(c=>c.id===id);if(!target)return;if(isFriend(target)&&tab==='room')tab='life';S.selected=id;view='follow';chosenCell=sel().room[0]?.cell??0;moving=false;save();render()}
function openDialog(html){$('#dialogBody').innerHTML=html;$('#dialog').showModal()}
function edit(id){let c=S.characters.find(x=>x.id===id),p=c||defaults('','other','自由职业',20,50,String(101+S.characters.length));let fields=[['social','社交偏好'],['curiosity','探索倾向'],['order','规律性'],['rest','休息偏好']];openDialog('<h2>'+(c?(isFriend(c)?'编辑好友':'编辑居民'):'入住香香城堡')+'</h2><form id="personForm"><div class="fields"><label>名字<input name="name" required maxlength="24" value="'+esc(p.name)+'"></label><label>外形<select name="kind">'+Object.entries(types).map(([k,v])=>'<option '+(p.kind===k?'selected':'')+' value="'+k+'">'+v+'</option>').join('')+'</select></label><label>职业<input name="job" maxlength="30" value="'+esc(p.job)+'"></label><label>通勤分钟<input name="commute" type="number" min="0" max="180" value="'+p.commute+'"></label><label>性格描述<input name="personality" maxlength="50" value="'+esc(p.personality)+'"></label><label>住所<input name="home" maxlength="12" required '+(isFamily(p)||isFriend(p)?'readonly ':'')+'value="'+esc(p.home)+'"></label></div><label>行为偏好（自由描述）<input name="preference" maxlength="120" value="'+esc(p.preference)+'"></label>'+fields.map(([k,n])=>'<label>'+n+' <input name="'+k+'" type="range" min="0" max="100" value="'+p[k]+'" oninput="this.nextElementSibling.value=this.value"><output>'+p[k]+'</output></label>').join('')+'<button class="primary" type="submit">保存居民</button></form>');$('#personForm').onsubmit=ev=>{ev.preventDefault();let d=Object.fromEntries(new FormData(ev.target));if(!isFamily(p)&&!isFriend(p)&&(d.home.trim()===FAMILY||S.characters.some(x=>x.id!==p.id&&x.home===d.home.trim())))return notify('该房间号已被使用。');if(!d.name.trim()||!d.home.trim())return notify('请输入名字和房间号。');for(let k of ['social','curiosity','order','rest','commute'])d[k]=Number(d[k]);d.name=d.name.trim();d.home=d.home.trim();if(isFamily(p))d.home=FAMILY;if(isFriend(p))d.home=p.home;Object.assign(p,d);if(!c){S.characters.push(p);refreshFeeling(p,true);log(p.name+'搬进了香香城堡。');award(p,'新的家','成为香香城堡的新居民。')}S.selected=p.id;view='follow';$('#dialog').close();save();render()}}
function autoExplore(e,c,h){
 if(e.kind!=='travel'||!e.preset&&e.stage===0||h<8||h>=21||S.minute<(e.nextExplore||0))return;
 let members=eventMembers(e);if(!members.length||members[0].id!==c.id)return;
 if(members.some(p=>p.energy<30||p.hunger<30))return;
 let spots=scene(c,true).spots.filter(s=>s[0]!=='inn');if(!spots.length)return;
 let key=s=>eventCity(e)+':'+s[0],unseen=spots.filter(s=>!e.visited.includes(key(s))),options=(unseen.length?unseen:spots).filter(s=>s[0]!==e.current);
 let candidates=options.length?options:spots;if(severeWeather(environment(S.minute,eventCity(e)))){let indoors=candidates.filter(s=>!spotOutdoors(scene(c,true),s));if(indoors.length)candidates=indoors;else if(Math.random()<.65){e.nextExplore=S.minute+60;return}}let spot=pick(candidates);e.current=spot[0];e.nextExplore=S.minute+120+Math.floor(Math.random()*7)*10;
 if(!e.visited.includes(key(spot))){e.visited.push(key(spot));(e.stampTimes??={})[key(spot)]=S.minute;if(eventCity(e)==='丽江'&&spot[0]==='baisha')unlockMemory('mural',members.map(p=>p.id));log(members.map(p=>p.name).join('、')+'自主前往'+spot[1]+'，收藏了一段旅行回忆。');for(let p of members){p.mood=clamp(p.mood+5);if(e.visited.length>=3)award(p,'探索达人 · '+(e.dest||e.title),'探索了至少三个地点。')}}
 for(let p of members)p.action='探索'+spot[1]
}
function visitPlace(id){
 let sc=scene(),c=sel(),spot=sc.spots.find(s=>s[0]===id);if(!spot)return;if(sc.kayo){openPlaceScene(sc,spot);return}
 if(sc.residential&&sc.city==='名古屋'&&id==='school'){placeView=null;roomReturn=null;view='nagoyaCampus';tab='life';clearMapSprites();render();return}
 if(sc.residential&&['home','salt-home','malai-home'].includes(id)){let p=sc.city==='东京'?S.characters.find(id==='salt-home'?isSalt:id==='malai-home'?isMalai:isMoli):S.characters.find(p=>isFriend(p)&&p.home===sc.city);if(p){let previous={view,selected:S.selected,tab:'life'};openFriendHome(p.id);roomReturn=previous;render();return}}
 if(id==='castle'&&!sc.travel&&!sc.residential&&!sc.campus){roomReturn={view,selected:S.selected,tab:'life'};if(!isFamily(c)){let family=S.characters.find(isFamily);if(family)S.selected=family.id}tab='room';roomMode='watch';moving=false;chosenCell=sel().room[0]?.cell??0;save();render();return}
 openPlaceScene(sc,spot)
}
function npc(i){let sc=scene(),c=sel();if(!sc.travel||!sc.spots[i])return;let e=sc.e,name=e.kind==='travel'?(cityNPC[eventCity(e)]?.[i]||npcNames[i]):({study:['同班的兔兔','图书管理员','辅导老师','散步的同学','监考老师','热心学长'],work:['新同事','会议主持人','合作伙伴','休息中的同事','项目负责人','茶水间的朋友'],social:['活动主持人','礼品店老板','甜点师','花园里的朋友','表演者','热心邻居'],custom:npcNames}[e.kind]||npcNames)[i],seen=e.npcs.includes(i);openDialog('<div class="avatarline"><img src="assets/other.svg" alt=""><div><h2>'+name+'</h2><p class="muted">'+esc(sc.spots[i][1])+'</p></div></div><p>'+ (seen?'又见面啦！今天的旅途怎么样？':pick(['你是第一次来这里吗？我知道一个很有意思的地方。','这里的日落很漂亮，要不要听一个本地的小故事？','欢迎来玩！我有一张多余的明信片，送给你吧。']))+'</p><div class="actions"><button id="talk">聊聊当地故事</button><button id="gift">交换旅行纪念</button></div>');let done=kind=>{if(!seen){e.npcs.push(i);c.mood=clamp(c.mood+8);c.skill=clamp(c.skill+3);log(c.name+'和'+name+(kind==='gift'?'交换了纪念品。':'聊起了当地故事。'));award(c,'特别的相遇 · '+name,'在'+(e.dest||e.title)+'结识了新朋友。');if(!e.preset&&e.npcs.length%2===0)advanceEvent(c,e,'特别相遇');if(e.preset){for(let p of eventMembers(e).filter(p=>p.id!==c.id)){p.mood=clamp(p.mood+4);award(p,'同行的相遇 · '+name,'与旅行伙伴在'+eventCity(e)+'认识新朋友。')}}}$('#dialog').close();save();render()};$('#talk').onclick=()=>done('talk');$('#gift').onclick=()=>done('gift')}
async function startAI(title,ids,at){let p=plan(title);if(!S.endpoint)return;let ok=confirm(window.CastleLocale?.tr('将事件标题和类别发送到你配置的外部 AI 代理，继续吗？')??'将事件标题和类别发送到你配置的外部 AI 代理，继续吗？');if(!ok)return;try{let r=await fetch(S.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,kind:p.kind}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('HTTP '+r.status);let d=await r.json();if(!Array.isArray(d.stages)||d.stages.length<2||d.stages.length>8||d.stages.some(s=>typeof s!=='string'||!s.trim()||s.length>200)||typeof d.award!=='string'||!d.award.trim()||d.award.length>80)throw Error('返回格式不正确');p.stages=d.stages;p.award=d.award;enqueueActivity(title,p,ids,at);save();render()}catch(err){notify('AI 代理不可用，已使用本地故事生成器。');enqueueActivity(title,p,ids,at);save();render()}}
function action(a){let c=sel(),e=eventOf(c),f=c.room.find(f=>f.cell===chosenCell);switch(a){case 'guide':showIntro();return;case 'comfortPig':{let t=coupleState().active;if(!t||t.comfort!==c.id)return notify('现在没有需要主动安慰的小情绪。');if(!advanceTiff(true))return notify('等两只猪猪都方便聊天时再哄哄。');break}case 'add':edit();return;case 'visit':placeView=null;roomReturn=null;view='follow';tab='life';break;case 'social':{let neighbors=S.characters.filter(p=>p.id!==c.id&&sameSite(p,c)&&((!p.event&&!c.event)||(p.event&&p.event===c.event)));if(!neighbors.length)return notify('附近没有可互动的邻居。');interact(c,pick(neighbors));break}case 'start':case 'aiStart':{let t=$('#eventText')?.value.trim();if(!t)return notify('请先输入故事内容。');chooseStory(t,a==='aiStart');return}case 'nextEvent':if(e&&!e.preset&&e.kind!=='local')advanceEvent(c,e,'玩家推进');break;case 'cancelEvent':if(e&&confirm(window.CastleLocale?.tr('结束当前事件？')??'结束当前事件？')){finishEvent(e,true)}break;case 'place':if(isFamily(c)){tab='shop';break}if(!f&&furniture[$('#furniture').value])c.room.push({id:uid(),type:$('#furniture').value,cell:chosenCell,freq:50,love:50,uses:0});break;case 'remove':if(f&&isFamily(c)){if(!storeOwnedFurniture(f))return notify('需保留家庭的双人床和猫窝。')}else if(f){let i=c.room.indexOf(f);if(i>=0)c.room.splice(i,1)}moving=false;break;case 'move':{let el=$('#moveTo'),n=Number(el?.value);if(f&&el?.value!==''&&Number.isInteger(n)&&!c.room.some(x=>x.cell===n)){f.cell=n;chosenCell=n}break}case 'use':if(f){if(!canUse(c,f))return notify('这是其他家庭成员的专属睡觉位置。');if(c.location!=='castle'||e)return notify('角色需要先回家。');use(c,f);log(c.name+'使用了'+furniture[f.type][0]+'。')}break;case 'saveEndpoint':{let url=$('#endpoint').value.trim();if(url){try{if(new URL(url).protocol!=='https:')throw Error()}catch{return notify('请填写有效的 HTTPS 地址。')}}S.endpoint=url;notify('已保存');break}case 'export':{let blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='xiangxiang-castle-save.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return}case 'import':$('#importFile').click();return;case 'reset':if(confirm(window.CastleLocale?.tr('确定清空本地城堡存档？')??'确定清空本地城堡存档？')){S=fresh();normalizeHome();ensureXiaobai();ensureXiaozhai();ensureMoli();applyCharacterProfiles();showIntro()}break}save();render()}
document.addEventListener('click',ev=>{let b=ev.target.closest('button');if(!b)return;let d=b.dataset;if(d.archivePlace){let e=S.events.find(x=>x.id===d.archiveEvent&&x.kind==='travel'),city=d.archiveCity,spot=archiveSpots(city).find(s=>s[0]===d.archivePlace);if(e&&spot&&travelCities(e).includes(city)){$('#dialog').close();openPlaceScene({title:city+' · 旅行地图',city,e,travel:true,spots:archiveSpots(city)},spot,true)}return}if(d.viewCampus||d.viewCity||d.viewHome||d.tab||d.travelView){placeView=null;roomReturn=null}if(d.expressions){showExpressions(d.expressions);return}if(d.friendHome){openFriendHome(d.friendHome);return}if(d.buy){chooseBuyer(d.buy);return}if(d.gift){chooseGift(d.gift==='all'?null:d.gift);return}if(d.arrangeOwned){arrangeOwned(d.arrangeOwned);return}if(d.cancelArrange){arrangingOwned=null;render();return}if(d.followEvent){let e=S.events.find(e=>e.id===d.followEvent&&e.status==='active'),p=e&&eventMembers(e)[0];if(p){tab='life';select(p.id)}return}if(d.endEvent){let e=S.events.find(e=>e.id===d.endEvent&&e.status==='active');if(e&&confirm(window.CastleLocale?.tr('结束该活动？')??'结束该活动？')){finishEvent(e,true);save();render()}return}if(d.diaryFilter){diaryFilter=d.diaryFilter==='important'?'important':'all';renderPanel();return}if(d.bookPage!==undefined){bookPage=Number(d.bookPage);tab='awards';render();return}if(d.stamp){showStamp(d.stamp);return}if(d.activity){chooseActivity(d.activity);return}if(d.cancelPlan){let q=activityQueue().find(q=>q.id===d.cancelPlan&&q.status==='pending');if(q){q.status='cancelled';save();render()}return}if(d.travelView){viewTrip(d.travelView);return}if(d.archive){showArchive(d.archive,d.city);return}if(d.viewCampus&&CAMPUSES[d.viewCampus]){view=d.viewCampus;let p=S.characters.find(p=>campusKey(p)===view);if(p)S.selected=p.id;tab='life';save();render();return}if(d.viewCity&&HOME_CITIES[d.viewCity]){view=d.viewCity;let p=S.characters.find(p=>cityResident(p)&&currentCity(p)===view);if(p)S.selected=p.id;tab='life';save();render();return}if(d.viewHome){view='home';if(cityResident(sel())||isKayoResident(sel()))S.selected=S.characters.find(isFamily).id;tab='life';save();render();return}if(d.trip){chooseTrip(d.trip);return}if(d.tab){tab=d.tab;moving=false;arrangingOwned=null;if(tab==='room'){if(isFriend(sel()))S.selected=S.characters.find(isFamily).id;roomMode='watch';chosenCell=sel().room[0]?.cell??0}render()}else if(d.roomMode){roomMode=d.roomMode;moving=false;arrangingOwned=null;render()}else if(d.roomMove){moving=!moving;render()}else if(d.roomCell!==undefined){let n=+d.roomCell,c=sel(),occupied=c.room.some(f=>f.cell===n);if(arrangingOwned){if(!isFamily(c))return notify('请在香香城堡布置。');let r=placeOwnedFurniture(arrangingOwned,n);if(!r.ok)return notify(r.error);arrangingOwned=null;chosenCell=n;save();render();return}if(moving&&!occupied){let f=c.room.find(f=>f.cell===chosenCell);if(f){f.cell=n;save()}moving=false;chosenCell=n}else if(moving&&occupied){notify('请选择空余摆放点');return}else{chosenCell=n}render()}else if(d.speed!==undefined){S.speed=+d.speed;save();renderDynamic()}else if(d.person)select(d.person);else if(d.edit)edit(d.edit);else if(d.place)visitPlace(d.place);else if(d.npc!==undefined)npc(+d.npc);else if(d.cell!==undefined){chosenCell=+d.cell;renderPanel()}else if(d.act)action(d.act)});
document.addEventListener('input',ev=>{if(['freq','love'].includes(ev.target.id)){let f=sel().room.find(f=>f.cell===chosenCell);if(f){pref(sel(),f)[ev.target.id]=+ev.target.value;save()}}});
document.addEventListener('change',async ev=>{if(ev.target.id!=='importFile')return;try{let f=ev.target.files[0];if(!f)return;let data=JSON.parse(await f.text());if(!data||!Array.isArray(data.characters)||!data.characters.length||!Array.isArray(data.logs)||!Array.isArray(data.awards)||!Array.isArray(data.events)||!Number.isFinite(data.minute)||!data.characters.every(c=>typeof c.name==='string'&&types[c.kind]&&Array.isArray(c.room)&&c.room.every(f=>furniture[f.type]&&Number.isInteger(f.cell)&&f.cell>=0&&f.cell<20)&&c.relations&&['energy','hunger','mood','skill','social','order','curiosity','rest','commute','coins'].every(k=>Number.isFinite(c[k]))))throw Error();if(confirm(window.CastleLocale?.tr('用导入的存档替换当前城堡？')??'用导入的存档替换当前城堡？')){S=data;normalizeHome();ensureXiaobai();ensureXiaozhai();ensureMoli();applyCharacterProfiles();S.speed=[0,1,4,16].includes(S.speed)?S.speed:1;S.endpoint='';view='follow';save();render();notify('存档已导入')}}catch{notify('无法读取存档，请检查格式。')}});
function narrowLayout(){return window.matchMedia('(max-width: 859px)').matches&&!window.matchMedia('(orientation: landscape) and (min-width: 680px) and (max-height: 550px)').matches}
function jumpToScene(){let target=$('.toolbar');if(target)target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
$('#jumpMap').onclick=jumpToScene;
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button');if(!b||!narrowLayout()||document.body.classList.contains('immersive'))return;
 if(b.closest('#tabs')&&b.dataset.tab){let target=['room','awards'].includes(b.dataset.tab)?$('.toolbar'):$('.panel-mobile-head');if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}))}
 else if(b.closest('#travelNav'))requestAnimationFrame(jumpToScene)
});
$('#immersive').onclick=()=>{let active=document.body.classList.toggle('immersive');$('#immersive').textContent=active?'退出大地图':'大地图';$('#immersive').setAttribute('aria-pressed',String(active));if(active)$('#map').scrollIntoView({block:'nearest'})};
$('#home').onclick=()=>{if(placeView){returnPlace();return}if(roomReturn&&tab==='room'){let prev=roomReturn;roomReturn=null;view=prev.view;S.selected=prev.selected;tab=prev.tab;moving=false;save();render();return}if(tab==='awards')tab='life';view='home';if(cityResident(sel())||isKayoResident(sel()))S.selected=S.characters.find(isFamily).id;if(tab==='room'){tab='life';moving=false}render()};$('#step').onclick=()=>step(3);
const introPages=[["欢迎来到香香城堡","一款放置观察类生活模拟游戏。","角色会自己吃饭、工作、休息、交朋友，也会有自己的心情和故事。你不需要操控他们，只需观察生活慢慢发生。","observe"],["按自己的节奏","让时间慢慢走。","选择暂停、1×、4×或16×速度，也可以手动推进30分钟。离开后重新打开，最多补算1个游戏日。","time"],["探索小小世界","地图里的每个地点都可以进入。","点击地点查看内部与近景，切换各地区地图。四季自然交替，雨雪天角色出门会撑伞。","map"],["共同创造生活","为居民添置喜欢的东西。","在商店选择谁购买、买给谁；每7个游戏日换新10件商品。也可以安排聚餐、旅行，或任由角色自行决定。","shop"],["收藏平凡的回忆","每一天都有值得记住的瞬间。","角色会自主获得纪念章，生活日历记录来访、送礼和小故事。点击居民档案还可查看表情图鉴。","memory"],["从今天开始","这里没有胜负，也没有必须完成的任务。","游戏自动保存在当前浏览器。可在设置中导出或导入存档，并随时重看这份说明。","save"]];
let introPage=0;
function renderIntroPage(){
 let p=introPages[introPage],last=introPage===introPages.length-1;
 $('#intro-title').textContent=p[0];$('#intro-subtitle').textContent=p[1];$('#intro-copy').textContent=p[2];$('#intro').dataset.guide=p[3];
 $('#intro-progress').innerHTML=introPages.map((_,i)=>'<i class="'+(i===introPage?'active':'')+'"></i>').join('')+'<span>'+(introPage+1)+' / '+introPages.length+'</span>';
 $('#intro-prev').disabled=introPage===0;$('#intro-next').textContent=last?'开始生活':'下一页';
}
function showIntro(){introPage=0;renderIntroPage();if(!$('#intro').open)$('#intro').showModal()}
$('#intro-prev').onclick=()=>{introPage=Math.max(0,introPage-1);renderIntroPage()};
$('#intro-next').onclick=()=>{if(introPage===introPages.length-1)$('#intro').close();else{introPage++;renderIntroPage()}};
$('#intro-skip').onclick=()=>$('#intro').close();
$('#intro').addEventListener('close',()=>{S.introSeen=true;save()});

function ensureYiwan(){let p=S.characters.find(isYiw);if(!p){p=defaults('一万','ragdoll','',0,55,'上海');Object.assign(p,{specialRole:'yiwan',family:false,gender:'男',personality:'',preference:'晒太阳、睡觉、玩耍',location:'shanghai',citySpot:'home',action:'在家休息',coins:0});p.room=[{id:uid(),type:'catbed',cell:0,freq:80,love:90,uses:0},{id:uid(),type:'toy',cell:5,freq:70,love:85,uses:0},{id:uid(),type:'catTower',cell:10,freq:65,love:85,uses:0}];S.characters.push(p)}let sister=ensureXiaobai();p.relations[sister.id]??=95;sister.relations[p.id]??=95;return p}
function yiwanTick(p,h){p.location='shanghai';p.citySpot='home';p.event=null;let sister=ensureXiaobai(),t=S.minute%120;if(h>=23||h<7||p.energy<35){p.action='在猫窝睡觉';p.energy=clamp(p.energy+7)}else if(p.hunger<50){p.action='吃猫粮';p.hunger=clamp(p.hunger+25)}else if(sister.location==='shanghai'&&sister.citySpot==='home'&&t<30){p.action='陪猪小白玩耍';p.mood=clamp(p.mood+2);if(t===0){relation(p,sister,1);log('一万在家陪姐姐猪小白玩耍。')}}else{p.action=['在窗边晒太阳','在猫爬架上玩耍','在家舔毛','在猫窝休息'][Math.floor(S.minute/60)%4];p.energy=clamp(p.energy+2);p.mood=clamp(p.mood+.4)}}
function pengpuBackdrop(){return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="#e7e5d4"/><g fill="#c4d5b1"><rect x="15" y="50" width="390" height="102" rx="18"/><rect x="15" y="200" width="390" height="78" rx="18"/><rect x="15" y="330" width="390" height="81" rx="18"/><rect x="15" y="465" width="390" height="110" rx="18"/><rect x="520" y="60" width="260" height="470" rx="20"/></g><g stroke="#c4ad8f" stroke-width="30" fill="none"><path d="M465 0V600M0 180H800M0 306H800M0 443H800M90 0V600"/></g><g stroke="#fff3d9" stroke-width="21" fill="none"><path d="M465 0V600M0 180H800M0 306H800M0 443H800M90 0V600"/></g><path d="M485 0V600" stroke="#b95b61" stroke-width="6" stroke-dasharray="8 6"/><g fill="#a78f78" font-size="17" font-weight="600"><text x="505" y="160">共和新路</text><text x="115" y="175">临汾路</text><text x="115" y="301">闻喜路</text><text x="115" y="438">场中路</text><text x="95" y="48">平顺路</text><text x="510" y="350" fill="#a14e55">地铁1号线</text></g></svg>'}
const KAYO_TOPICS=[["想象未来也能带来安全感吗？","Yang & Xie (2026)","这项研究让88名参与者分别想象未来安全关系、回忆安全关系以及回忆购物。","两种关系启动任务之后，状态依恋安全感都高于购物控制条件。","未来想象与过去回忆之间未发现显著差异，但这不等于已经证明两者完全等效。","依恋焦虑和回避的变化较小，多重比较校正后不显著。","对于缺少安全关系记忆的人，未来想象也许提供了另一种途径。","接下来可以加入主动控制条件和延迟测量，检验效应是否持续。"],["依恋回避的双过程防御","Chun et al. (2015)","高依恋回避者真的从一开始就不注意人际威胁吗？","实验中，短暂呈现轻蔑表情时，高回避者表现出警觉。","呈现时间延长后，他们转而将注意力从轻蔑表情移开。","同时记忆七位数字时，这种注意脱离不再出现。","这支持先自动警觉、再努力回避的双过程解释。","因此，我们不能只凭外显的冷淡行为判断一个人是否在意关系威胁。"],["如何促进长期依恋安全感？","Arriaga et al. (2018)","依恋安全感增强模型（ASEM）区分缓解当下不安和修正长期工作模型。","伴侣缓解冲突有助于保护关系，但不一定改变深层不安全感。","理论预测，增强自信和积极自我表征的情境尤其有助于降低依恋焦虑。","积极的相互依赖经验可能尤其有助于降低依恋回避。","这两个过程可以协同发生，但需要区分其时间尺度。","可以通过纵向研究检验，哪些具体的关系体验能预测工作模型的持久改变。"],["生活事件会永久改变依恋吗？","Fraley et al. (2021)","超过4000人的多波次纵向研究考察了生活事件前后的依恋轨迹。","约一半事件与即时依恋变化有关，但平均而言，人们常回归原本的轨迹。","约四分之一的事件则与平均水平上的持久变化有关。","同一事件发生后，有人变得更安全，也有人变得更不安全。","个体如何评价事件，也与变化程度相关。","因此不能把一次争吵或和好直接等同于依恋特质发生永久改变。"],["依恋、正念与自我概念清晰性","Yang & Oshio (2024)","这两项研究关注依恋安全感如何与正念和自我概念清晰性联系起来。","横断研究中，依恋焦虑与较低自我概念清晰性的关联涉及描述、不评判和觉察行动。","实验比较了安全感启动与焦虑启动条件。","安全感启动组报告了更高的自我概念清晰性和觉察行动。","觉察行动在启动条件与自我概念清晰性之间发挥了中介作用。","但不能据此认为所有正念维度或依恋回避都受到了同样的影响。"],["一句日常问候的力量","Cortes & Wood (2019)","对于较低信任的人，明显的赞美与支持有时难以被接纳。","五项研究检验了询问伴侣今天过得怎么样这种日常关怀信号。","较低信任者报告伴侣询问日常经历时，关系满意度往往更高。","实验也发现，询问日常经历可以传达关心。","这种低威胁的关怀可能较少激起防御，不过低信任不等同于高依恋回避。","我们可以比较日常询问与直接安慰，检验它们何时更容易被感受到。"],["伴侣支持越多越好吗？","Girme et al. (2015)","四项研究共涉及298对伴侣，考察实际支持与依恋回避的交互。","对高回避者而言，低至中等水平的实际支持增加时，反应反而趋于消极。","但从中等提高到高水平实际支持时，困扰与疏离等结果有所改善。","低回避者在不同支持水平下总体更有韧性。","这个非线性关系特指研究中的实际支持，不能推广为所有情境都应强行增加支持。","设计研究时应考虑支持类型、强度以及接受者的依恋特质。"],["关系稳定感与少数群体的依恋","Yang & Zhai (2026)","上海603名20至29岁男性的调查比较了两种性身份群体的浪漫依恋。","同性恋男性在该样本中报告了更高的依恋焦虑和回避。","统计中介模型中，主观关系稳定感解释了组间差异，恋爱经历则没有。","这提示我们不能将群体差异简单归因于性身份本身。","社会承认与结构性压力可能影响个体对关系持续性的预期。","横断调查不能确定因果方向，未来需要纵向研究检验这些机制。"],["依恋的社会生态背景","Yang et al. (2027)","这项研究使用42个国家和地区的49,320份数据进行多层分析。","非人畜共患病原体流行程度和社会逆境较高，与较高依恋焦虑相关。","个体主义和气候需求较高，则与较低依恋焦虑相关。","各国家层面指标与依恋回避没有一致关联。","将社会逆境共同纳入模型后，若干关联减弱，提示这些背景条件存在重叠。","国家层面关联不等于个人层面因果效应，跨层解释需要谨慎。"]];
function kayoState(){if(!S.kayo||!Array.isArray(S.kayo.members))S.kayo={day:-1,phase:0,members:[],completed:0};let k=S.kayo;if(!Number.isInteger(k.sessions))k.sessions=Math.max(0,k.completed||0);return k}
function kayoAttend(c){let k=kayoState();return !!c&&k.phase>0&&k.members.includes(c.id)&&!eventOf(c)}
function kayoSchedule(day){let weekday=day%7,odd=Math.floor(day/7)%2;if(weekday===1)return {start:1020,discussion:120,dinner:60,full:true};if(!(odd?[3,5,6]:[0,3,5]).includes(weekday))return null;return {start:[1050,1020,990,1080,1050,900,930][weekday],discussion:90,dinner:40,full:false}}
function kayoTopic(){let k=kayoState();return KAYO_TOPICS[(k.topicIndex??Math.max(0,k.sessions-1))%KAYO_TOPICS.length]}
function kayoEligible(c){return !eventOf(c)&&(isKayoResident(c)||isFamily(c)&&['pig1','pig2'].includes(c.kind)||isXiaozhai(c))}
function kayoTick(){
 let k=kayoState(),day=Math.floor(S.minute/1440),m=S.minute%1440,sch=kayoSchedule(day);
 // Preserve a saved meeting and migrate old saves without resetting the game.
 if(k.phase&&!Number.isFinite(k.start)){let oldDay=k.day;k.start=oldDay*1440+1020;k.discussionEnd=oldDay*1440+1110;k.end=oldDay*1440+1200;k.topicIndex=Math.max(0,k.sessions-1)}
 if(k.phase&&(S.minute>=k.end||k.day!==day)){let members=S.characters.filter(c=>k.members.includes(c.id));for(let c of members){c.mood=clamp(c.mood+4);if(c.location==='kayo'){c.kayoSpot='lounge';c.kayoZone='sofa';c.action='聚餐后聊天休息';if(!isKayoResident(c))c.kayoGuestUntil=S.minute+30+kayoIndex(c)*10}}if(k.phase===2){k.completed++;for(let i=0;i<members.length;i++)for(let j=i+1;j<members.length;j++)relation(members[i],members[j],2);log('火曜心理学术交流会：聚餐结束，大家互相道别。')}k.phase=0;k.members=[]}
 if(!k.phase){
  if(!sch||m<sch.start||m>=sch.start+sch.discussion||k.day===day)return;
  k.day=day;let all=S.characters.filter(kayoEligible),host=all.find(c=>isFamily(c)&&c.kind==='pig1');
  let attendees=sch.full?all:all.filter(c=>isKayoResident(c)&&!c.kayoOuting&&c.energy>35||!isKayoResident(c)&&c.energy>35&&!whiteAway(c));
  if(host&&!attendees.includes(host))attendees.unshift(host);
  if(attendees.length<3)return;
  let lead=host||attendees[0];attendees=[lead,...attendees.filter(c=>c!==lead)];
  k.start=day*1440+sch.start;k.discussionEnd=k.start+sch.discussion;k.end=k.discussionEnd+sch.dinner;k.phase=1;k.topicIndex=k.sessions%KAYO_TOPICS.length;k.sessions++;k.members=attendees.map(c=>c.id);k.lastTurn=-1;
  for(let c of attendees){if(!isKayoResident(c)&&c.location!=='kayo')c.kayoPrevious={location:c.location,citySpot:c.citySpot,campusSpot:c.campusSpot};if(isKayoResident(c))c.kayoPlan=null}
  log('火曜心理学术交流会：'+lead.name+'主持讨论。今日主题：'+kayoTopic()[0]+'（'+kayoTopic()[1]+'）。');
 }
 if(k.phase===1&&S.minute>=k.discussionEnd){k.phase=2;log('火曜心理学术交流会：学术讨论结束，大家开始聚餐。')}
 for(let c of S.characters.filter(kayoAttend)){if(k.phase===1)c.skill=clamp(c.skill+.35);else{c.hunger=clamp(c.hunger+5);c.mood=clamp(c.mood+.4)}}
 if(k.phase===1){let turn=kayoTurn();if(turn!==k.lastTurn){k.lastTurn=turn;log('火曜心理学术交流会：'+kayoSpeaker()+'：'+kayoLine())}}
}
function kayoPortrait(p){if(p.kind){let c=S.characters.find(c=>c.kind===p.kind);return c?asset(c):faceAsset(p.kind,'content')}let hair='#51413b',back=p.hair==='long'?'<path d="M38 39Q20 70 27 122L55 130H107L133 122Q143 67 122 39Z" fill="'+hair+'"/>':p.hair==='medium'?'<path d="M34 40Q24 75 35 111L55 116H105L128 111Q138 67 123 40Z" fill="'+hair+'"/>':p.hair==='bun'?'<circle cx="82" cy="17" r="15" fill="'+hair+'"/>':'';let glasses=(p.glasses===true||p.glasses==='variable'&&Math.floor(S.minute/60)%2===0)?'<rect x="43" y="62" width="30" height="19" rx="7" fill="none"/><rect x="87" y="62" width="30" height="19" rx="7" fill="none"/><path d="M73 69h14" fill="none"/>':'';let pig=p.pig?'<ellipse cx="80" cy="83" rx="17" ry="11" fill="#efa98f"/><path d="M74 81v4m12-4v4" fill="none"/>':'';return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><g stroke="#59453e" stroke-width="3" stroke-linecap="round">'+back+'<path d="'+(p.slim?'M60 104Q49 113 48 143Q80 150 112 143Q111 113 100 104Z':'M52 104Q42 110 38 140Q80 151 122 140Q118 112 108 104Z')+'" fill="'+p.color+'"/><ellipse cx="35" cy="74" rx="8" ry="12" fill="#f7d2af"/><ellipse cx="125" cy="74" rx="8" ry="12" fill="#f7d2af"/><rect x="37" y="31" width="86" height="80" rx="37" fill="#f8d6b7"/><path d="M35 59Q24 35 44 25Q62 12 82 19Q109 13 124 31Q136 43 125 61L115 45Q95 54 77 39Q64 53 47 49L38 65Z" fill="'+hair+'"/>'+pig+'<ellipse cx="58" cy="72" rx="3.5" ry="4" fill="#59453e"/><ellipse cx="102" cy="72" rx="3.5" ry="4" fill="#59453e"/>'+glasses+'<path d="M73 95q7 6 14 0" fill="none"/></g></svg>')}
function kayoCard(){let k=kayoState();return '<div class="card"><b>火曜心理学术交流会</b><p class="muted">学术讨论与聚餐</p><p>'+esc(k.phase===1?'正在讨论：'+kayoTopic()[0]:k.phase===2?'大家正在聚餐':'交流会暂未开始')+'</p><button class="primary" data-kayo="1">进入火曜地图</button></div>'}
function kayoFriends(){return head('火曜心理学术交流会 的好友')+S.characters.filter(isKayoResident).map(p=>'<div class="card"><div class="avatarline"><img src="'+asset(p)+'" alt=""><div><b>'+esc(p.name)+'</b>'+([p.personality,p.job].filter(Boolean).length?'<p class="muted">'+esc([p.personality,p.job].filter(Boolean).join(' · '))+'</p>':'')+'<p>'+esc(activityText(p))+'</p></div></div>'+bars(p)+'<div class="actions"><button data-person="'+esc(p.id)+'">观察好友</button><button data-edit="'+esc(p.id)+'">编辑好友属性</button><button data-gift="'+esc(p.id)+'">送礼物</button><button data-friend-home="'+esc(p.id)+'">观察好友的家</button><button data-expressions="'+esc(p.id)+'">表情图鉴</button></div></div>').join('')}

/* V4.15: real Kayo residents; standard map and interior renderer. */
function ensureKayoResidents(){
 for(let i=3;i<KAYO_ROSTER.length;i++){let p=KAYO_ROSTER[i],c=S.characters.find(x=>x.specialRole==='kayo-resident'&&x.kayoIndex===i);
  if(!c){c=defaults(p.name,'kayo-'+i,p.role||'',0,55,'火曜');Object.assign(c,{family:false,specialRole:'kayo-resident',kayoIndex:i,personality:p.personality||'',preference:'阅读、聊天、休息',location:'kayo',kayoSpot:'lounge',kayoZone:'sofa',action:'在大家庭休息楼休息'});S.characters.push(c)}
  c.kind='kayo-'+i;for(let q of S.characters)if(q!==c){c.relations[q.id]??=60;q.relations[c.id]??=60}
 }
}
function restoreKayoGuest(c){let p=c.kayoPrevious;c.location=p?.location==='kayo'?'castle':p?.location||(isXiaozhai(c)?'nagoya':'castle');if(p){c.citySpot=p.citySpot;c.campusSpot=p.campusSpot}c.kayoPrevious=null;c.kayoGuestUntil=0}
function kayoIndex(c){return isKayoResident(c)?c.kayoIndex:Math.max(0,KAYO_ROSTER.findIndex(p=>p.kind===c.kind))}

const kayoActivities=[
 ['lounge','sofa','和朋友聊天',2,0,1.2,0],['lounge','books','阅读',.8,0,.5,.35],['lounge','sofa','休息',3,0,.7,0],['lounge','dining','喝茶',1.5,2,.7,0],['lounge','books','整理资料',.6,0,.4,.45],['lounge','kitchen','准备点心',.5,2,.8,0],['lounge','bed','休息',4,0,.4,0],['zoom','meeting','阅读心理学文献',.5,0,.3,.5],['zoom','meeting','整理交流资料',.3,0,.4,.6],['lounge','dining','吃饭',.5,10,.6,0],['lounge','bed','睡觉',8,0,.2,0],['lounge','kitchen','做饭',.4,3,.8,0],['lounge','sofa','散步',1,0,.6,0],['zoom','meeting','讨论研究想法',.4,0,.7,.5]
];
function kayoResidentTick(c,h){
 if(c.kayoOuting){if(advanceKayoOuting(c,h))return;}
 if(maybeKayoOuting(c,h))return;
 let old=c.action,plan=c.kayoPlan,night=h>=23||h<7,sleep=night||c.energy<25,meal=!sleep&&c.hunger<43;
 if(!plan||!Number.isFinite(plan.until)||S.minute>=plan.until||sleep&&plan.index!==10||meal&&plan.index!==9||!sleep&&plan.index===10&&c.energy>75){
  let choices=sleep?[10]:meal?[9]:[0,1,2,3,4,5,6,12];
  if(!sleep&&!meal&&h>=8&&h<19)choices.push(7,8,13);
  if(!sleep&&!meal&&c.name==='猪一文')choices.push(11,11);
  if(!sleep&&!meal&&c.energy<50)choices.push(2,6,6);
  if(!sleep&&!meal&&c.social>60)choices.push(0,13);
  if(choices.length>1&&plan)choices=choices.filter(x=>x!==plan.index);
  let index=pick(choices),duration=index===10?30:index===9?20:30+Math.floor(Math.random()*7)*10;
  plan=c.kayoPlan={index,until:S.minute+duration,serial:(plan?.serial||0)+1};
 }
 let v=kayoActivities[plan.index]||kayoActivities[2];c.location='kayo';c.kayoSpot=v[0];c.kayoZone=v[1];c.action=v[2];c.energy=clamp(c.energy+v[3]);c.hunger=clamp(c.hunger+v[4]);c.mood=clamp(c.mood+v[5]);c.skill=clamp(c.skill+v[6]);
 if(old!==c.action&&Math.random()<.15)log(c.name+'：'+c.action+'。');
}
// Visits use actual existing scene locations, not separate travel-event copies.
const kayoDestinations={
 tokyo:{city:'东京',label:'东京',stops:[['station','出门散步'],['park','在井之头公园散步'],['cafe','和朋友喝咖啡'],['market','逛商店街']]},
 waseda:{campus:'waseda',label:'早稻田大学',stops:[['gate','到访校园'],['lab','讨论研究想法'],['hall','交流研究资料'],['building19','参加学术交流'],['cafeteria','在食堂吃饭'],['hill','校园散步']]},
 toyo:{campus:'toyo',label:'东洋大学',stops:[['gate','到访校园'],['east','和朋友交流'],['library','阅读心理学文献'],['cafeteria','在食堂吃饭'],['courtyard','校园散步']]},
 nagoyaCampus:{campus:'nagoyaCampus',label:'名古屋大学',stops:[['gate','到访校园'],['class','讨论研究想法'],['library','阅读心理学文献'],['hall','和朋友交流'],['cafeteria','在食堂吃饭'],['pond','校园散步']]},
 nagoya:{city:'名古屋',label:'名古屋',stops:[['station','出门散步'],['park','在公园散步'],['cafe','和朋友喝咖啡'],['market','逛商店街']]}
};
function endKayoOuting(c,meeting=false){
 let v=c.kayoOuting,d=v&&kayoDestinations[v.dest];c.kayoOuting=null;c.kayoPlan=null;c.location='kayo';c.kayoSpot='lounge';c.kayoZone='sofa';c.action='回到大家庭休息楼';c.kayoNextOuting=S.minute+1440+Math.floor(Math.random()*1440);
 if(d)log(c.name+(meeting?'结束外出，回来参加交流会。':'从'+d.label+'回到大家庭休息楼。'));
}
function maybeKayoOuting(c,h){
 if(!Number.isFinite(c.kayoNextOuting))c.kayoNextOuting=S.minute+Math.floor(Math.random()*1440);
 let day=Math.floor(S.minute/1440)%7;
 if(h<9||h>=15||day===1&&h>=12||c.energy<55||c.hunger<50||S.minute<c.kayoNextOuting||S.minute%60!==kayoIndex(c)%6*10)return false;
 let visiting=S.characters.filter(p=>isKayoResident(p)&&p.kayoOuting);
 if(visiting.length>=3||Math.random()>.24)return false;
 let keys=Object.keys(kayoDestinations).filter(k=>visiting.every(p=>p.kayoOuting.dest!==k));
 if(!keys.length)return false;
 let dest=pick(keys),d=kayoDestinations[dest],long=dest.startsWith('nagoya'),duration=(long?240:150)+Math.floor(Math.random()*10)*10;
 c.kayoOuting={dest,city:d.city||'',start:S.minute,until:Math.min(S.minute+duration,Math.floor(S.minute/1440)*1440+21*60),index:0,next:S.minute+30};c.kayoPlan=null;
 log(c.name+'出门去'+d.label+'拜访交流。');return advanceKayoOuting(c,h);
}
function advanceKayoOuting(c,h){
 let v=c.kayoOuting,d=v&&kayoDestinations[v.dest];if(!d||S.minute>=v.until||h>=22||c.energy<22){endKayoOuting(c);return false}
 if(S.minute>=v.next){let options=d.stops.map((p,i)=>i).filter(i=>i!==v.index&&i!==0);
  if(c.hunger<47){let food=options.filter(i=>/吃饭|咖啡/.test(d.stops[i][1]));if(food.length)options=food}
  else if(d.campus&&Math.random()<.5){let peers=S.characters.filter(p=>p!==c&&p.location===d.campus&&!eventOf(p)&&!/睡觉/.test(p.action));let close=options.filter(i=>peers.some(p=>p.campusSpot===d.stops[i][0]));if(close.length)options=close}
  v.index=pick(options);v.next=S.minute+30+Math.floor(Math.random()*5)*10;
 }
 let [spot,action]=d.stops[v.index]||d.stops[0];c.location=d.campus||'kayo-city';if(d.campus)c.campusSpot=spot;else c.citySpot=spot;c.action=action;
 if(/吃饭|咖啡/.test(action)){c.hunger=clamp(c.hunger+8);c.energy=clamp(c.energy+2)}
 if(/研究|学术|文献|交流/.test(action))c.skill=clamp(c.skill+.4);c.mood=clamp(c.mood+.7);c.energy=clamp(c.energy+.5);
 return true;
}
function kayoMeetingRoutine(c){
 let k=kayoState(),stage=k.phase,i=kayoIndex(c),elapsed=Math.max(0,S.minute-(stage===1?k.start:k.discussionEnd));
 c.location='kayo';c.kayoSpot=stage===1?'zoom':'lounge';
 if(stage===1){c.kayoZone='meeting';c.action=c.name===kayoSpeaker()?'讨论研究想法':['听取研究报告','记录讨论要点','阅读心理学文献'][Math.floor((elapsed+i*10)/30)%3]}
 else{let r=Math.floor((elapsed+i*17)/30)%5;c.kayoZone=r<3?'dining':r===3?'sofa':'kitchen';c.action=r<3?'吃饭':r===3?'和朋友聊天':c.name==='猪一文'?'做饭':'准备点心'}
}
// Allocate unique positions across the entire scene, including activity zones.
// The stable grid and individual plan serial avoid synchronous seat shuffling.
function kayoAllocate(people,spot){
 let slots=[],out=new Map(),used=new Set(),grid=(xs,ys,zone)=>{for(let y of ys)for(let x of xs)slots.push({x,y,zone})};
 if(!spot){grid([6,18,30,42],[groundY(48),groundY(63),groundY(78),groundY(93)],'zoom');grid([58,70,82,94],[groundY(48),groundY(63),groundY(78),groundY(93)],'lounge')}
 else if(spot[0]==='zoom')grid([10,30,50,70,90],[43,65,87],'meeting');
 else grid([8,22,36,50,64,78,92],[30,50,70,90],'room');
 let preferred=c=>{let i=kayoIndex(c),serial=c.kayoPlan?.serial||0,j=(i+serial*7)%15;
  if(!spot){let x=(c.kayoSpot==='zoom'?6:58)+j%4*12;return {x,y:groundY(48+Math.floor(j/4)*15),zone:c.kayoSpot}}
  if(spot[0]==='zoom'){if(kayoState().phase===1)j=i;return {x:10+j%5*20,y:43+Math.floor(j/5)*22,zone:'meeting'}}
  if(c.kayoZone==='bed')return {x:8+i%7*14,y:i<7?30:50,zone:'room'};
  let p=({dining:[73,80],sofa:[25,80],books:[83,30],kitchen:[12,70],meeting:[50,70]})[c.kayoZone]||[25,80];return {x:p[0]+(j%3-1)*7,y:p[1]+(Math.floor(j/3)%3-1)*6,zone:'room'}
 };
 let ordered=people.slice().sort((a,b)=>(spot?.[0]==='lounge'?Number(b.kayoZone==='bed')-Number(a.kayoZone==='bed'):0)||kayoIndex(a)-kayoIndex(b));
 for(let c of ordered){let p=preferred(c),best=-1,dist=Infinity;for(let j=0;j<slots.length;j++){let q=slots[j];if(used.has(j)||q.zone!==p.zone)continue;let d=(q.x-p.x)**2+(q.y-p.y)**2;if(d<dist){dist=d;best=j}}if(best<0)best=slots.findIndex((q,j)=>!used.has(j));if(best>=0){used.add(best);out.set(c.id,slots[best])}}
 return out;
}
function kayoBackdrop(){return '<svg class="city-backdrop" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="#dce6c7"/><path d="M0 230Q180 200 400 238T800 230M208 230V90M592 230V90M400 238V600" stroke="#c6b99f" stroke-width="44" fill="none"/><path d="M0 230Q180 200 400 238T800 230M208 230V90M592 230V90M400 238V600" stroke="#f3e9d1" stroke-width="31" fill="none"/><ellipse cx="400" cy="111" rx="72" ry="48" fill="#b1cfa0"/><ellipse cx="400" cy="111" rx="36" ry="24" fill="#b3d6d8"/>'+[[55,92,.9],[750,100,.9],[58,352,.8],[739,352,.8],[80,550,.9],[720,550,.9],[355,525,.65],[445,525,.65]].map(([x,y,z])=>scenicTree(x,y,z)).join('')+scenicBench(350,350)+scenicBench(450,350)+'</svg>'}
function kayoBuilding(id){if(id==='zoom')return building('office');return '<svg viewBox="0 0 120 100" aria-hidden="true"><g stroke="#8d705a" stroke-width="2.5" stroke-linejoin="round"><rect x="10" y="31" width="100" height="58" rx="4" fill="#f3d4ac"/><path d="M5 33 60 8 115 33Z" fill="#bd8675"/><path d="M10 59H110" stroke="#c8a68a"/>'+[21,42,70,91].map(x=>'<rect x="'+x+'" y="40" width="11" height="12" rx="2" fill="#c4deda"/><rect x="'+x+'" y="66" width="11" height="12" rx="2" fill="#f9e8af"/>').join('')+'<rect x="52" y="66" width="16" height="23" rx="3" fill="#9e7860"/></g></svg>'}
function kayoZoomArt(){return '<svg class="kayo-room-art" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="#eadfc9"/><rect width="800" height="146" fill="#f8f1df"/><path d="M0 146H800" stroke="#b9a285" stroke-width="5"/><rect x="22" y="25" width="92" height="92" rx="7" fill="#c3dce0" stroke="#b29a7c" stroke-width="5"/><path d="M68 25v92M22 71h92" stroke="#fff6df" stroke-width="5"/><rect x="130" y="34" width="540" height="108" rx="10" fill="#b8cabb"/><rect x="686" y="25" width="92" height="92" rx="7" fill="#c3dce0" stroke="#b29a7c" stroke-width="5"/><path d="M732 25v92M686 71h92" stroke="#fff6df" stroke-width="5"/><path d="M400 164V600" stroke="#f7ebd3" stroke-width="38"/>'+Array.from({length:15},(_,i)=>{let x=(10+i%5*20)*8,y=(43+Math.floor(i/5)*22)*6;return '<g transform="translate('+x+' '+y+')"><rect x="-49" y="-49" width="98" height="61" rx="11" fill="#a8bba0" stroke="#83967e" stroke-width="3"/><rect x="-66" y="-86" width="132" height="44" rx="9" fill="#d6b391" stroke="#ad8c70" stroke-width="3"/><rect x="-24" y="-79" width="48" height="26" rx="3" fill="#7b9995"/><path d="M-30 -52h60" stroke="#f2e9d5" stroke-width="4"/></g>'}).join('')+'</svg><div class="kayo-dialogue"></div>'}
function kayoLoungeArt(){let beds=Array.from({length:14},(_,i)=>{let x=17+i%7*112,y=i<7?122:242;return '<g transform="translate('+x+' '+y+')"><rect width="95" height="100" rx="11" fill="#cbb095" stroke="#9c8066" stroke-width="3"/><rect x="7" y="6" width="81" height="88" rx="9" fill="#f8eddb"/><rect x="15" y="13" width="65" height="20" rx="6" fill="#fffaf0"/><rect x="9" y="38" width="77" height="54" rx="8" fill="'+['#a9c3ad','#d9b1b2','#b6c4d8','#d9c09c'][i%4]+'"/></g>'}).join('');return '<svg class="kayo-room-art" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true"><rect width="800" height="600" fill="#eddfc5"/><rect width="800" height="105" fill="#f9efde"/><path d="M0 105H800" stroke="#b99b7e" stroke-width="5"/><rect x="25" y="14" width="180" height="75" rx="8" fill="#c8dfe1" stroke="#b39472" stroke-width="5"/><path d="M115 14v75M25 51h180" stroke="#fff4dd" stroke-width="4"/><rect x="630" y="14" width="140" height="76" rx="5" fill="#b69a7d"/><path d="M636 39h128M636 64h128" stroke="#f2dfc2" stroke-width="4"/><g fill="#8bad9a"><rect x="644" y="19" width="19" height="18"/><rect x="680" y="42" width="20" height="19"/></g>'+beds+'<rect x="25" y="348" width="160" height="42" rx="6" fill="#bd9a7b"/><rect x="32" y="354" width="40" height="28" rx="4" fill="#ddd9d1"/><circle cx="120" cy="370" r="12" fill="#64716e"/><rect x="60" y="418" width="240" height="92" rx="25" fill="#9ab7a0" stroke="#799b83" stroke-width="4"/><rect x="80" y="424" width="200" height="25" rx="8" fill="#c2d5ba"/><ellipse cx="180" cy="539" rx="80" ry="30" fill="#d9b68f" stroke="#af8c6d" stroke-width="3"/><ellipse cx="558" cy="464" rx="150" ry="91" fill="#e6c498" stroke="#ad8b6d" stroke-width="4"/>'+Array.from({length:8},(_,i)=>{let t=i*Math.PI/4;return '<circle cx="'+(558+100*Math.cos(t))+'" cy="'+(464+60*Math.sin(t))+'" r="17" fill="#fff7e6" stroke="#bda88a"/>'}).join('')+'<circle cx="558" cy="464" r="30" fill="#f3e5bd" stroke="#a58b6e"/><circle cx="552" cy="458" r="9" fill="#8cab7d"/><circle cx="570" cy="471" r="8" fill="#d7a28b"/></svg><div class="kayo-dialogue"></div>'}
function kayoTurn(){let k=kayoState(),count=kayoTopic().length-2,span=Math.max(10,(k.discussionEnd||S.minute+90)-(k.start||S.minute));return Math.min(count-1,Math.floor(Math.max(0,S.minute-(k.start||S.minute))*count/span))}
function kayoSpeaker(){let k=kayoState(),people=k.members.map(id=>S.characters.find(c=>c.id===id)).filter(c=>c&&kayoAttend(c)),turn=kayoTurn(),offset=turn?Math.floor((k.sessions-1)%Math.max(1,people.length-1)):0;return people[turn?1+(turn-1+offset)%Math.max(1,people.length-1):0]?.name||people[0]?.name||'香香猪'}
function kayoLine(){return kayoTopic()[2+kayoTurn()]}
function initKayoPortraits(){for(let i=3;i<KAYO_ROSTER.length;i++){let p=KAYO_ROSTER[i],kind='kayo-'+i;let make=glasses=>decodeURIComponent(kayoPortrait({...p,glasses}).split(',')[1]).replace(/<ellipse cx="(?:58|102)" cy="72" rx="3.5" ry="4" fill="#59453e"\/>/g,'').replace('<path d="M73 95q7 6 14 0" fill="none"/>','');faceTemplates[kind]=make(p.glasses===true);facePositions[kind]=[58,102,72,80,95,.9];if(p.glasses==='variable'){faceTemplates[kind+'-glasses']=make(true);facePositions[kind+'-glasses']=facePositions[kind]}}}
initKayoPortraits();
document.addEventListener('click',ev=>{let b=ev.target.closest('button');if(!b)return;if(b.dataset.kayo){placeView=null;roomReturn=null;view='kayo';tab='life';render();return}});
let elapsed=Math.max(0,Date.now()-(S.savedAt||Date.now()));if(S.speed>0){let n=Math.min(144,Math.floor(elapsed/5000)*S.speed);for(let i=0;i<n;i++)tick()}for(let c of S.characters)refreshFeeling(c);save();render();if(!S.introSeen)showIntro();setInterval(()=>{if(S.speed>0&&!document.hidden&&!$('#intro').open){step(S.speed)}},5000);document.addEventListener('visibilitychange',()=>{if(document.hidden){save();timer=Date.now()}else if(timer){let n=$('#intro').open?0:Math.min(144,Math.floor((Date.now()-S.savedAt)/5000)*S.speed);if(n>0)step(n);timer=0}});