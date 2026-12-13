const ENDINGS = [
  [
    [
      "灯下有两把椅子",
      "Room for two",
      "椅子をふたつ"
    ],
    [
      "入秋，{p}在窗边添了一把椅子。你画河上的船，{p}读书，鱼灯在头顶轻轻转。翻过一页，有人伸手来牵你。眼睛还在书上，手却找得很准。",
      "By autumn, {p} has put a second chair by the window. You sketch the boats. {p} reads. The lantern turns lazily overhead. A page turns, then a hand finds yours without a glance up from the book.",
      "秋になる頃、{p}が窓辺に椅子をもう一脚置いた。あなたは川を行く舟を描き、{p}は本を読む。頭上で魚の灯りがゆっくり回る。ページをめくった手が、本から目を離さずにあなたの手を見つけた。"
    ]
  ],
  [
    [
      "每逢下弦月",
      "Under a half moon",
      "月が半分になる頃"
    ],
    [
      "过了些日子，你们又在桥头等到了彼此。“下回还来吗？”{p}指着水里半个月亮。后来，每当月亮瘦到只剩一半，桥上就多了一盏鱼灯。",
      "Some time later, you meet again on the bridge. “Same time next month?” {p} points to half a moon in the water. From then on, whenever the moon wanes to a half, a little fish glows on the bridge.",
      "しばらくして、ふたりはまた橋の上で落ち合った。「来月もこの頃に会う？」{p}が川に映る半月を指さした。それから、月が欠けて半分になるたび、橋の上に魚の灯りがひとつともる。"
    ]
  ],
  [
    [
      "等你的时候",
      "While I wait",
      "待ち合わせの余白"
    ],
    [
      "下次约会，{p}早早到了桥头。每响起一串脚步声，就抬头去看。你赶到时，{p}松了口气，把带来的热茶递给你。“我还以为今天见不到你了。”你们沿河慢慢走，聊起下一次见面的安排。",
      "On the next date, {p} reaches the bridge early, looking up at every footstep. When you arrive, they relax and hand you warm tea. “I thought I might not see you today.” You walk along the river and talk about when to meet next.",
      "次のデート、{p}は早めに橋に着き、足音がするたびに顔を上げた。あなたが着くと、ほっとして温かいお茶を渡す。「今日は会えないかと思った」ふたりは川沿いを歩き、次に会う日の話をした。"
    ]
  ],
  [
    [
      "隔水的暗号",
      "Across the river",
      "対岸の合図"
    ],
    [
      "你在河这头画画，{p}在对岸看店。想一起吃晚饭，就把鱼灯挂到窗外。有时窗边空着。有时天还大亮，对岸已经有人拎着两双筷子往桥上走了。",
      "You paint on one bank. {p} runs the shop on the other. When you’d like company for dinner, you hang the lantern out. Some evenings the window stays bare. Other days it’s barely afternoon before two sets of chopsticks come over the bridge.",
      "あなたは川のこちらで絵を描き、{p}は対岸で店に立つ。一緒に夕飯を食べたい日は、窓に魚のちょうちんをつるす。何も掛けない夜もある。まだ日が高いうちから、二膳の箸を手に橋を渡ってくる姿が見える日もある。"
    ]
  ],
  [
    [
      "先听完这一句",
      "Let me finish",
      "最後まで聞いて"
    ],
    [
      "下桥时，提灯的线断了一股。你们在石阶上坐下，谁也没急着接。“那天我其实还没说完。”{p}点点头，把手里的线慢慢绕开。那晚，你们只谈了这一件事。",
      "A strand of the lantern cord snaps as you leave the bridge. You sit on the steps. Neither of you rushes to tie it. “There’s something I didn’t get to finish saying.” {p} nods, teasing the strands apart. That night you make time for just that one conversation.",
      "橋を下りると、ちょうちんの組みひもが一本ほつれた。石段に腰を下ろす。ふたりとも結び直すのを急がなかった。「あの日、まだ話の続きがあって」{p}がうなずき、糸をゆっくりほどいた。その晩は、その話だけをした。"
    ]
  ],
  [
    [
      "各自的渡口",
      "Separate landings",
      "それぞれの船着き場"
    ],
    [
      "渡船靠岸，你们约好先分开一阵。{p}把鱼灯交给你，自己带走了那块招牌。船开出去很远，你忽然笑了。明年卖什么都好，名字倒是已经有了。",
      "The ferry pulls in. You agree to spend some time apart. {p} hands you the lantern and keeps the sign. Far out on the water, you catch yourself smiling. Whatever {p} sells next year, the stall already has a name.",
      "渡し舟が着いた。しばらく別々に過ごすことにした。{p}はあなたにちょうちんを渡し、自分はあの看板を抱えた。岸が遠くなって、ふっと笑みがこぼれた。来年、何を売るにしても、あの店にはもう名前がある。"
    ]
  ]
];

const LAMPS = [
  [
    ["飞鱼灯", "Winged fish", "翼のある魚"],
    [
      "风一吹，{p}又举起了那条鱼。“{me}，它还会飞！”",
      "A breeze lifts the paper wings. {p} holds up your fish. “Look, {me}! It still flies!”",
      "風が吹き、{p}がまたあの魚を掲げた。「見て、{me}！　まだ飛べるよ！」"
    ]
  ],
  [
    ["双尾灯", "Two tails", "しっぽがふたつ"],
    [
      "有人问双尾鱼往哪边游。{p}眨眨眼。“看今天听谁的。”",
      "Which way does a fish with two tails swim? {p} winks. “Depends whose turn it is to steer.”",
      "しっぽがふたつある魚はどっちに泳ぐの？　{p}がウインクした。「今日はどっちが舵を取るか、かな」"
    ]
  ],
  [
    ["泡泡灯", "Blue bubbles", "青い泡"],
    [
      "{p}把指尖贴回那两个蓝泡泡。“瞧，严丝合缝。”",
      "{p} presses two fingertips to the blue bubbles. “See? Still a perfect fit.”",
      "{p}が青い泡ふたつに指先を重ねた。「ほら、ぴったり」"
    ]
  ]
];

const NEW_ENDINGS=[[["感情升温","Growing closer","深まる絆"],["{p}笑着向你伸出手：“和你在一起，我越来越自在了。明天也见面吧。”","{p} reaches out with a smile. “I feel more at ease with you every day. See you tomorrow?”","{p}が笑顔で手を差し出す。「一緒にいると、どんどん自然でいられる。明日も会おうね」"]],[["分手","Parting ways","別れ"],["{p}轻声说：“我们努力过，但也许不适合继续做恋人。”你们道别，给彼此留下空间。","{p} speaks softly. “We tried, but perhaps we aren't right as partners.” You say goodbye and give each other space.","{p}が静かに言う。「頑張ったけど、恋人として続けるのは難しいかも」互いの未来を尊重し、別れを告げる。"]],[["闪婚","A whirlwind wedding","スピード婚"],["{p}笑得眼睛弯起来，拿出一对戒指：“如果你也愿意，我们一起走向下一段人生吧。”你们决定共同规划未来。","{p} smiles and takes out two rings. “If you want this too, let's build our future together.” You decide to plan it together.","{p}が目を細め、指輪を二つ取り出す。「君も望むなら、これからの人生を一緒に考えたい」二人で未来を計画することにした。"]],[["犹豫","Taking a step back","迷い"],["{p}望着你：“我还不确定我们适不适合做恋人。能不能先退一步，像朋友一样相处？”","{p} looks at you. “I'm not sure we're right as partners. Could we take a step back and be friends for now?”","{p}があなたを見つめる。「恋人として合うか、まだ分からない。少し戻って、友達として付き合ってみない？」"]],[["不欢而散","A painful fallout","けんか別れ"],["一直没解决的矛盾终于爆发。{p}声音颤抖：“我受够了这种不确定。”这次争吵之后，你们没有再约见。","Unresolved conflicts finally erupt. {p}'s voice trembles. “I can't take this uncertainty anymore.” You do not arrange another meeting.","解決しなかったすれ違いがついに爆発した。{p}が震える声で言う。「もう、この不安に耐えられない」次の約束はなかった。"]],[["人间蒸发","Disappearing","音信不通"],["约好的地方没有出现{p}的身影。消息一直未读。你等了一会儿，最后决定离开，把时间留给自己。","{p} never arrives at your meeting place. Your messages stay unread. After waiting, you leave and make time for yourself.","待ち合わせ場所に{p}は現れない。メッセージも未読のまま。しばらく待ってから、あなたは帰り、自分の時間を大切にすることにした。"]]];
