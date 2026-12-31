// C cognitive, D developmental, S social, P personality, L clinical, E educational.
// Each of the ten scenes offers all six fields.
// Each language uses the same scoring keys and the same option order.
export const fields = [...'CDSPLE'];
export const blocks = 'CPSDEL SCDPLE PLCSDE EDCPSL LSPCDE DCELPS SLEPDC PCESLD ELDSPC DPSLCE'.split(' ');

export function leading(answers) {
  const counts = Object.fromEntries(fields.map(id => [id, 0]));
  answers.forEach((id, i) => {
    if (blocks[i]?.includes(id)) counts[id]++;
  });
  const max = Math.max(...Object.values(counts));
  return { counts, max, top: fields.filter(id => counts[id] === max) };
}

export function deviceLanguage(languages) {
  for (const tag of languages) {
    const primary = tag?.toLowerCase().split(/[-_]/)[0];
    if (['zh', 'ja', 'en'].includes(primary)) return primary;
  }
  return 'en';
}

// In each row the first string is the situation. The next six correspond
// to the letters in the block above. No response measures ability or distress.
export const methodOrder = {};
export const scenes = {
  "zh": [
    [
      "和室友一起去食堂吃饭，有人很快选好了菜，有人看了半天还没决定。",
      "菜品越多，为什么反而越难选出自己想吃的菜？",
      "点菜时容易犹豫的人，平时做其他决定也容易犹豫吗？",
      "室友选了什么菜，会影响自己最后的选择吗？",
      "小时候爱吃的东西，为什么长大后可能不再喜欢？",
      "如果想让新生学会搭配一顿营养均衡的饭，怎样介绍最容易学会？",
      "如果一个人因为过度担心食物而不敢和室友一起吃饭，怎样才能帮助他？"
    ],
    [
      "刚上大学，班里的同学原本互不认识，几周后却形成了不同的朋友圈。",
      "有共同兴趣或共同朋友的人，为什么更容易成为朋友？",
      "刚认识很多新同学时，为什么有些人的名字特别容易记住？",
      "和中学时期相比，大学生交朋友的方式有什么变化？",
      "无论进入哪个新环境，是否总有一些人更擅长主动交朋友？",
      "如果一个人很想交朋友，却因为害怕被拒绝而一直不敢开口，什么能帮助他？",
      "新生破冰活动怎样设计，才能让大家学会更自然地与陌生人交流？"
    ],
    [
      "晚上准备睡觉时，有人突然想起白天在课堂上说错的一句话，怎么也忘不掉。",
      "容易反复回想尴尬经历的人，遇到其他烦心事时也会这样吗？",
      "如果这种反复回想长期影响睡眠，怎样才能帮助他们改善？",
      "为什么越想忘掉那句话，反而越容易想起来？",
      "如果当时在场的是好朋友而不是陌生同学，事后还会觉得那么尴尬吗？",
      "随着年龄增长，人们看待自己过去的尴尬经历会发生什么变化？",
      "课堂上怎样回应学生的错误，能让他们更愿意继续尝试发言？"
    ],
    [
      "期末复习时，有人喜欢看网课，有人喜欢自己做题，也有人看完书就能记住很多内容。",
      "看讲解和自己做题，哪种复习方式更能提高学习效果？",
      "从中学到大学，学生记忆和理解知识的方式会发生怎样的变化？",
      "为什么有些知识看一遍就能记住，有些却很快忘记？",
      "习惯提前复习的人，在其他事情上也更喜欢提前做好准备吗？",
      "和同学一起复习时，为什么有时更有动力，有时却更容易分心？",
      "如果复习压力大到长期失眠，怎样的帮助能让学生恢复正常生活？"
    ],
    [
      "课堂小组汇报时，有人主动承担主讲任务，有人却非常害怕上台。",
      "如果害怕上台已经严重影响正常上课，怎样的心理帮助能够减轻这种困扰？",
      "组员的鼓励或评价会怎样影响一个人上台的意愿？",
      "愿意主动上台的人，在其他场合也更愿意成为大家关注的中心吗？",
      "为什么有些人一站上讲台，就突然忘记原本准备好的内容？",
      "从中学到大学，人们对公开发言的紧张感会怎样变化？",
      "怎样的练习和老师的反馈能帮助学生提高汇报能力？"
    ],
    [
      "在图书馆自习时，手机收到一条消息，有人看完就继续学习，有人却刷了很久。",
      "从中学到大学，学生控制自己使用手机的能力会怎样变化？",
      "为什么看完一条消息后，有时会忘记刚才学到了哪里？",
      "怎样安排自习环境，才能减少手机对学习效果的影响？",
      "如果刷手机已经严重影响睡眠和学习，怎样的帮助能让人逐渐恢复正常生活？",
      "容易被手机吸引的人，在其他事情上也更容易分心吗？",
      "看到周围同学都在刷手机，自己也会更想看手机吗？"
    ],
    [
      "期末考试开始了，有些同学明明复习过，却紧张得想不起答案。",
      "看到周围同学很快交卷，会不会让自己更加紧张？",
      "对于考试焦虑严重的学生，什么样的心理辅导能够帮助他们？",
      "平时增加模拟考试，能不能帮助学生在正式考试中发挥得更好？",
      "容易在考试中担心出错的人，平时做其他事情也更担心犯错吗？",
      "从小学到大学，学生应对考试压力的方式会怎样变化？",
      "为什么紧张时会突然想不起原本记住的知识？"
    ],
    [
      "新学期，有些同学制定了每天背英语单词的计划，一个月后只有部分人还在坚持。",
      "能坚持背单词的人，在运动或其他活动中也更有毅力吗？",
      "为什么有些单词明明背过很多遍，看到时还是想不起意思？",
      "每天少量复习和隔几天集中复习，哪种方式更能帮助记住单词？",
      "如果室友也每天打卡，自己会不会更愿意坚持？",
      "如果总因没完成学习计划而陷入持续的自责和焦虑，怎样才能帮助自己摆脱这种困扰？",
      "随着年龄增长，人是怎样逐渐学会自己制定和执行学习计划的？"
    ],
    [
      "在班级微信群里，有人提出了一个问题，过了很久都没有人回复。",
      "如果这是课程讨论群，老师怎样组织讨论才能让学生学会更积极地回应彼此？",
      "如果经常担心被别人忽视，以至于不敢与人交往，怎样的心理帮助能够改善这种情况？",
      "中学生、大学生和成年人会怎样理解群里没人回复这件事？",
      "群里的人越多，大家是不是越容易等别人先回复？",
      "容易把没回复理解为被讨厌的人，在面对其他模糊的人际信号时也会这样吗？",
      "为什么群里没人回复时，我们容易想到一些负面的解释？"
    ],
    [
      "一次课程作业成绩不理想，有人很快调整状态，有人却一直觉得自己不行。",
      "随着年龄和经验增长，人们看待一次失败的方式会怎样改变？",
      "在学习中容易从失败中振作的人，遇到其他挫折时也一样吗？",
      "如果身边同学的成绩也不理想，自己会不会觉得这次失败没那么严重？",
      "如果一次失败引发了持续的自责和低落，怎样的心理帮助能够改善这种状态？",
      "为什么成绩不理想时，人更容易想起以前失败的经历？",
      "老师怎样讲解作业中的错误，最能帮助学生在下一次作业中进步？"
    ]
  ],
  "ja": [
    [
      "ルームメイトと学食へ。すぐに料理を選ぶ人も、なかなか決められない人もいます。",
      "料理の種類が多いほど選びにくくなるのはなぜ？",
      "注文に迷う人はほかの決断でも迷いやすい？",
      "友達が選んだ料理は自分の選択に影響する？",
      "子どもの頃好きだった食べ物を大人になると好まなくなるのはなぜ？",
      "新入生が栄養バランスのよい食事を選べるようになるには、どう教えるとよい？",
      "食べ物への強い不安で友達と食事できない人には何が役立つ？"
    ],
    [
      "大学に入学して数週間。初対面だった学生たちに友達の輪ができました。",
      "共通の趣味や友達がいると仲良くなりやすいのはなぜ？",
      "初対面の学生の名前で覚えやすいものがあるのはなぜ？",
      "中学・高校から大学にかけて友達の作り方はどう変わる？",
      "新しい環境でも同じ人が積極的に友達を作る？",
      "友達が欲しくても拒絶が怖くて話せない人には何が役立つ？",
      "新入生が自然に交流する方法を学べる活動はどう設計する？"
    ],
    [
      "寝る前に授業で言い間違えたことを思い出し、頭から離れない人がいます。",
      "恥ずかしい経験を繰り返し考える人はほかの悩みでもそうしやすい？",
      "考え込みが長く睡眠を妨げるとき、どんな支援が役立つ？",
      "忘れようとするほど思い出すのはなぜ？",
      "その場にいたのが親友なら、同じくらい恥ずかしく感じる？",
      "成長とともに過去の恥ずかしい経験の捉え方はどう変わる？",
      "授業での間違いにどう対応すると学生はまた発言しようと思える？"
    ],
    [
      "期末試験の勉強。動画を見る人、問題を解く人、一読で覚える人がいます。",
      "解説を見るのと問題を解くのではどちらが効果的？",
      "中学・高校から大学にかけて記憶や理解の仕方はどう変わる？",
      "一度で覚えられる知識とすぐ忘れる知識があるのはなぜ？",
      "早めに復習する人はほかのことも早めに準備する？",
      "友達と勉強するとやる気が出る場合と気が散る場合があるのはなぜ？",
      "勉強のストレスで不眠が続く学生にはどんな支援が役立つ？"
    ],
    [
      "グループ発表で進んで発表する人も、強く不安を感じる人もいます。",
      "発表への恐怖が授業参加を妨げるとき、どんな心理的支援が役立つ？",
      "仲間の励ましや評価は発表意欲にどう影響する？",
      "進んで発表する人はほかの場面でも注目を集めることを好む？",
      "舞台に立つと準備した内容を忘れるのはなぜ？",
      "中学・高校から大学にかけて発表への緊張はどう変わる？",
      "どんな練習や教師の助言が発表技能を高める？"
    ],
    [
      "図書館で勉強中にスマホが鳴りました。すぐ勉強に戻る人も、長く見続ける人もいます。",
      "中学・高校から大学にかけてスマホ利用を調整する力はどう変わる？",
      "通知を見た後、勉強していた箇所を忘れるのはなぜ？",
      "どんな学習環境ならスマホによる学習への影響を減らせる？",
      "スマホ利用が睡眠や勉強を深刻に妨げるとき何が役立つ？",
      "スマホに気を取られやすい人はほかの場面でも注意がそれやすい？",
      "周りがスマホを見ると自分も見たくなる？"
    ],
    [
      "期末試験で緊張のあまり覚えた内容を思い出せない学生がいます。",
      "周りが早く答案を提出すると自分も緊張する？",
      "強い試験不安にはどんな心理的支援が役立つ？",
      "模擬試験を増やすと本番で力を発揮しやすくなる？",
      "試験で間違いを心配する人はほかのことでも心配しやすい？",
      "小学校から大学まで試験への対処はどう変わる？",
      "緊張はなぜ記憶の想起を妨げる？"
    ],
    [
      "毎日英単語を覚える計画を立てましたが、一か月後も続けている人は一部です。",
      "単語学習を続ける人は運動などでも粘り強い？",
      "何度覚えても意味を思い出せない単語があるのはなぜ？",
      "毎日少しずつ復習するのと数日分まとめて復習するのではどちらが覚えやすい？",
      "友達も毎日学習を記録すると自分も続けやすくなる？",
      "計画を守れないことで自責や不安が続くとき何が役立つ？",
      "成長とともに学習計画を立てて実行する力はどう育つ？"
    ],
    [
      "クラスのグループチャットで質問しても長い間返信がありません。",
      "授業のチャットで互いに積極的に応答することを学ぶにはどう指導するとよい？",
      "無視される不安で交流を避ける人にはどんな心理的支援が役立つ？",
      "中高生、大学生、成人では返信がないことの受け止め方はどう違う？",
      "人数が多いほど誰かが先に返信するのを待ちやすい？",
      "返信がないと嫌われたと考える人はほかの曖昧な対人場面でもそう考える？",
      "返信がないと否定的な解釈を思いつきやすいのはなぜ？"
    ],
    [
      "課題の成績が悪く、すぐ立ち直る人も自信を失い続ける人もいます。",
      "年齢や経験とともに失敗の捉え方はどう変わる？",
      "学習の失敗から立ち直りやすい人はほかの挫折にも強い？",
      "友達の成績も悪いと自分の失敗を深刻に感じにくくなる？",
      "失敗による自責や落ち込みが続くとき、どんな心理的支援が役立つ？",
      "成績が悪いと過去の失敗を思い出しやすいのはなぜ？",
      "教師は課題の誤りをどう説明すると次の課題の改善につながる？"
    ]
  ],
  "en": [
    [
      "At the campus cafeteria, some roommates choose their food quickly while others take ages.",
      "Why can having more dishes make choosing harder?",
      "Do people who hesitate over food also hesitate over other decisions?",
      "Does what your roommates order influence your own choice?",
      "Why might foods we loved as children lose their appeal as we grow up?",
      "How could new students best learn to choose balanced meals?",
      "What helps someone whose intense food-related worries prevent eating with friends?"
    ],
    [
      "A few weeks into university, students who were strangers have formed friendship groups.",
      "Why do shared interests or mutual friends help people become friends?",
      "Why are some new classmates’ names easier to remember?",
      "How does making friends change from secondary school to university?",
      "Do the same people tend to make friends proactively across new settings?",
      "What helps someone who wants friends but fears rejection too much to speak?",
      "How could orientation activities teach students to communicate naturally with strangers?"
    ],
    [
      "At bedtime, someone keeps remembering an embarrassing thing they said in class.",
      "Do people who dwell on embarrassing moments also dwell on other worries?",
      "What support helps when persistent rumination disrupts sleep?",
      "Why does trying to forget it sometimes bring it back?",
      "Would the same mistake feel as embarrassing in front of close friends?",
      "How does our view of past embarrassing moments change with age?",
      "How can teachers respond to mistakes so students keep trying to speak?"
    ],
    [
      "During exam revision, some students watch lectures, others solve practice problems, and some remember a lot after one reading.",
      "Which improves learning more: watching explanations or solving problems?",
      "How do ways of remembering and understanding change from secondary school to university?",
      "Why are some facts remembered after one reading while others are quickly forgotten?",
      "Do students who revise early also prepare early for other tasks?",
      "Why does studying with friends sometimes motivate us and sometimes distract us?",
      "What helps students whose revision stress causes persistent insomnia?"
    ],
    [
      "During a group presentation, some students volunteer to speak while others dread going onstage.",
      "What psychological support helps when fear of presenting disrupts class participation?",
      "How do classmates’ encouragement and evaluations affect willingness to speak?",
      "Do volunteers for presentations also enjoy being the center of attention elsewhere?",
      "Why do some people forget prepared material as soon as they stand up to speak?",
      "How does public-speaking anxiety change from secondary school to university?",
      "What practice and teacher feedback improve presentation skills?"
    ],
    [
      "A phone notification interrupts studying in the library. Some students return to work while others keep scrolling.",
      "How does the ability to regulate phone use change from secondary school to university?",
      "Why can checking a message make us forget where we left off?",
      "What study environment reduces the impact of phones on learning?",
      "What helps when phone use seriously disrupts sleep and study?",
      "Are people easily distracted by phones also easily distracted elsewhere?",
      "Does seeing classmates use their phones make us want to check ours?"
    ],
    [
      "During a final exam, some students are too nervous to recall what they studied.",
      "Does seeing others finish early make us more nervous?",
      "What psychological support helps students with severe test anxiety?",
      "Does more mock-exam practice improve performance in real exams?",
      "Do students who worry about exam mistakes also worry about mistakes elsewhere?",
      "How does coping with exams change from primary school to university?",
      "Why does anxiety interfere with memory retrieval?"
    ],
    [
      "Students plan to learn English vocabulary every day, but only some keep going after a month.",
      "Are students who persist with vocabulary also persistent in sports or other activities?",
      "Why do some words remain hard to recall after many repetitions?",
      "Does reviewing a little every day or reviewing in larger batches improve vocabulary retention?",
      "Does a roommate’s daily check-in make us more likely to persist?",
      "What helps when missed study goals lead to persistent guilt and anxiety?",
      "How does the ability to plan and carry out learning develop with age?"
    ],
    [
      "Someone asks a question in the class group chat and receives no reply for a long time.",
      "How can teachers organize class chats so students learn to respond constructively?",
      "What psychological support helps when fear of being ignored leads to social avoidance?",
      "How do secondary students, university students and older adults interpret the lack of a reply?",
      "Are people more likely to wait for someone else to reply in larger groups?",
      "Do people who interpret silence as dislike interpret other ambiguous social cues similarly?",
      "Why do negative explanations come to mind when no one replies?"
    ],
    [
      "After receiving a poor assignment grade, some students recover quickly while others keep doubting themselves.",
      "How does our interpretation of failure change with age and experience?",
      "Do students who recover quickly from academic setbacks also recover quickly from other setbacks?",
      "Does knowing classmates also did poorly make our own setback feel less serious?",
      "What psychological support helps when failure leads to persistent self-blame and low mood?",
      "Why do poor grades bring past failures to mind?",
      "How can teachers explain mistakes to help students improve on their next assignment?"
    ]
  ]
};

// One shared example also serves as a tie-breaker. Only fields tied at
// the top can appear on the extra screen. It never changes the raw counts.
export const guide = {
  zh: {
    C: ["认知心理学","脑海里发生了什么？","你喜欢把思考的过程拆开来看。我们注意到了什么，怎样记住它，又如何在需要时想起来？认知心理学也研究语言、推理和决策。","为什么有些人明明记住了演讲稿，上台后却突然想不起内容？"],
    D: ["发展心理学","人在一生中怎样改变？","你会把时间拉长，追问同一个人在不同阶段有什么变化。发展心理学从婴儿期研究到老年，关注成长经历和环境怎样参与塑造这些变化。","不同年龄的人在演讲比赛中，应对紧张的方式有什么不同？"],
    S: ["社会心理学","身边的人怎样影响我？","你常把一个人的行为放回人际关系中去理解。社会心理学研究他人的在场、期待和群体规范怎样影响个人的判断、情绪与行动。","观众的反应会怎样影响选手的演讲表现？"],
    P: ["人格心理学","换个场合，还是原来的我吗？","你对人与人之间比较持久的差异感兴趣。人格心理学会比较一个人在不同时间和场合的表现，研究性格怎样形成，又会怎样改变。","在演讲比赛中表现自信的人，在其他场合也更自信吗？"],
    L: ["临床心理学","困扰从何而来，怎样判断帮助是否有效？","你关心心理困扰怎样影响日常生活，也想知道什么能带来改善。临床心理学研究困扰如何出现和延续，怎样评估，以及如何检验干预效果。","对于因强烈的演讲恐惧而反复回避比赛的人，怎样的心理干预能够帮助他们？"],
    E: ["教育心理学","怎样教、怎样学更有效？","你在意怎样让人学得更好。教育心理学研究学习动机、教学方法和课堂环境，也关心怎样给反馈才能帮助学习者进步。","不同的赛前练习方式，会怎样影响选手的演讲表现？"]
  },
  ja: {
    C: ["認知心理学","頭の中で何が起きている？","考える過程を一つずつたどりたい。人は何に注意を向け、どう記憶し、必要なときに思い出すのでしょう。言語や推論、意思決定も研究の対象です。","原稿を覚えていたのに、舞台に立つと思い出せなくなるのはなぜ？"],
    D: ["発達心理学","人は一生を通じてどう変わる？","時間をかけて、一人の人の変化を追いかけたい。発達心理学では、乳児期から老年期まで、経験や環境が心の変化にどう関わるかを調べます。","年齢によって発表時の緊張への対処はどう違う？"],
    S: ["社会心理学","周りの人は私にどう影響する？","ある人の行動を、人との関わりから理解したい。社会心理学は、他者の存在や期待、集団の暗黙のルールが判断や感情、行動に及ぼす影響を調べます。","聴衆の反応は発表の出来にどう影響する？"],
    P: ["パーソナリティ心理学","場面が変わっても自分らしさは残る？","人それぞれの違いが、どこまで続くのかを知りたい。時期や場面をまたいで一人ひとりの行動を比べ、性格の成り立ちや変化を調べます。","発表で自信を示す人は、ほかの場面でも自信がある？"],
    L: ["臨床心理学","心のつらさを理解し、支援の効果を確かめるには？","心の悩みが暮らしにどう響き、何が改善につながるかに関心があります。臨床心理学では、困りごとが生じて長引く仕組みを探り、状態の見立てや支援の効果を検討します。","強い発表恐怖で参加を避け続ける人には、どんな心理的支援が役立つ？"],
    E: ["教育心理学","どんな教え方、学び方が役立つ？","どうすればもっとよく学べるかに関心があります。教育心理学は、学習意欲、教え方、学習環境を研究し、成長につながるフィードバックを探ります。","大会前の練習方法によって発表の出来はどう変わる？"]
  },
  en: {
    C: ["Cognitive psychology","What happens inside the mind?","You like to unpack the steps in a thought. What gets our attention? How do we store and retrieve a memory? Cognitive psychologists also study language, reasoning and decision making.","Why do some contestants forget a speech they had memorized once they step onstage?"],
    D: ["Developmental psychology","How do we change over a lifetime?","You want to follow a person’s story over time. Developmental psychologists study what changes from infancy to old age and how our surroundings and experiences shape that path.","How does coping with speech anxiety differ across ages?"],
    S: ["Social psychology","How do other people shape our choices?","You see a person’s actions in the context of their relationships. Social psychology explores how other people, their expectations and the unwritten rules of groups shape what we think, feel and do.","How do audience reactions influence contestants’ performance?"],
    P: ["Personality psychology","What stays the same across situations?","You notice lasting differences between people. Personality researchers compare behavior across times and settings to see how traits develop, when they show up and how they change.","Are confident speakers also confident in other situations?"],
    L: ["Clinical psychology","What keeps distress going, and what helps?","You care about how distress affects daily life and what makes things better. Clinical psychologists study how difficulties arise and persist, how to assess them and how to tell if support is working.","What psychological support helps people who repeatedly avoid contests because of intense fear of public speaking?"],
    E: ["Educational psychology","How can we help people learn?","You want to find out what helps people learn. Educational psychologists study motivation, teaching methods, learning environments and how feedback can help students improve.","How do different rehearsal methods affect contestants’ performance?"]
  }
};

// A result always has at least two supporting choices (10 answers, six fields).
// Quote the first and last of that player's choices for the highlighted field.
const interests = {
  "zh": [
    [
      "选择过载",
      "决策犹豫的个体差异",
      "室友对选择的影响",
      "饮食偏好的发展",
      "营养知识的学习",
      "饮食担忧与支持"
    ],
    [
      "共同兴趣与交友",
      "人名记忆",
      "交友方式的发展",
      "主动交友的个体差异",
      "拒绝恐惧与支持",
      "交流技能学习"
    ],
    [
      "反复思考的个体差异",
      "反刍与睡眠干预",
      "记忆抑制",
      "在场者与尴尬",
      "尴尬体验的发展",
      "课堂错误反馈"
    ],
    [
      "复习方法的效果",
      "学习认知的发展",
      "知识记忆与遗忘",
      "计划性的个体差异",
      "同伴与学习动机",
      "学习压力与睡眠"
    ],
    [
      "发言恐惧的干预",
      "同伴与发言意愿",
      "关注偏好的个体差异",
      "紧张与记忆",
      "发言紧张的发展",
      "汇报训练与反馈"
    ],
    [
      "自我控制的发展",
      "注意中断与记忆",
      "自习环境与手机干扰",
      "手机使用困扰的支持",
      "分心的个体差异",
      "手机使用的社会影响"
    ],
    [
      "同伴与考试紧张",
      "考试焦虑干预",
      "模拟考试的学习效果",
      "犯错担忧的个体差异",
      "压力应对的发展",
      "焦虑与记忆提取"
    ],
    [
      "毅力的个体差异",
      "单词记忆提取",
      "分散复习的效果",
      "同伴与坚持",
      "学习自责与支持",
      "学习计划能力的发展"
    ],
    [
      "课堂讨论技能",
      "社交回避的干预",
      "理解沉默的年龄差异",
      "群体规模与回应行为",
      "人际解释的个体差异",
      "负面解释的认知过程"
    ],
    [
      "失败理解的发展",
      "跨情境的挫折恢复力",
      "社会比较",
      "持续低落的干预",
      "情绪与记忆",
      "作业反馈与学习"
    ]
  ],
  "ja": [
    [
      "選択肢の多さ",
      "決断の個人差",
      "友達の影響",
      "子どもの頃好きだった食べ物を大人になると好まなくなるのはなぜ",
      "新入生が栄養バランスのよい食事を選べるようになるには、どう教えるとよい",
      "食べ物への強い不安で友達と食事できない人には何が役立つ"
    ],
    [
      "共通の趣味",
      "初対面の学生の名前で覚えやすいものがあるのはなぜ",
      "交友の発達",
      "積極性の個人差",
      "友達が欲しくても拒絶が怖くて話せない人には何が役立つ",
      "新入生が自然に交流する方法を学べる活動はどう設計する"
    ],
    [
      "考え込みの個人差",
      "睡眠への支援",
      "記憶の抑制",
      "その場にいたのが親友なら、同じくらい恥ずかしく感じる",
      "成長とともに過去の恥ずかしい経験の捉え方はどう変わる",
      "授業での間違いにどう対応すると学生はまた発言しようと思える"
    ],
    [
      "復習方法",
      "学習の発達",
      "記憶と忘却",
      "早めに復習する人はほかのことも早めに準備する",
      "友達と勉強するとやる気が出る場合と気が散る場合があるのはなぜ",
      "勉強のストレスで不眠が続く学生にはどんな支援が役立つ"
    ],
    [
      "発表恐怖への支援",
      "仲間の影響",
      "進んで発表する人はほかの場面でも注目を集めることを好む",
      "舞台に立つと準備した内容を忘れるのはなぜ",
      "中学・高校から大学にかけて発表への緊張はどう変わる",
      "発表練習"
    ],
    [
      "中学・高校から大学にかけてスマホ利用を調整する力はどう変わる",
      "注意と記憶",
      "学習環境",
      "スマホ利用が睡眠や勉強を深刻に妨げるとき何が役立つ",
      "スマホに気を取られやすい人はほかの場面でも注意がそれやすい",
      "周囲の影響"
    ],
    [
      "周りが早く答案を提出すると自分も緊張する",
      "試験不安への支援",
      "模擬試験を増やすと本番で力を発揮しやすくなる",
      "試験で間違いを心配する人はほかのことでも心配しやすい",
      "対処の発達",
      "不安と記憶"
    ],
    [
      "粘り強さ",
      "何度覚えても意味を思い出せない単語があるのはなぜ",
      "分散学習",
      "友達も毎日学習を記録すると自分も続けやすくなる",
      "計画を守れないことで自責や不安が続くとき何が役立つ",
      "計画性の発達"
    ],
    [
      "授業のチャットで互いに積極的に応答することを学ぶにはどう指導するとよい",
      "対人回避への支援",
      "沈黙の解釈の年代差",
      "集団規模と返信",
      "返信がないと嫌われたと考える人はほかの曖昧な対人場面でもそう考える",
      "返信がないと否定的な解釈を思いつきやすいのはなぜ"
    ],
    [
      "年齢や経験とともに失敗の捉え方はどう変わる",
      "立ち直りの個人差",
      "友達の成績も悪いと自分の失敗を深刻に感じにくくなる",
      "落ち込みへの支援",
      "成績が悪いと過去の失敗を思い出しやすいのはなぜ",
      "課題への助言"
    ]
  ],
  "en": [
    [
      "choice overload",
      "individual differences in indecisiveness",
      "roommates’ influence",
      "Why might foods we loved as children lose their appeal as we grow up",
      "How could new students best learn to choose balanced meals",
      "What helps someone whose intense food-related worries prevent eating with friends"
    ],
    [
      "shared interests and friendship",
      "Why are some new classmates’ names easier to remember",
      "friendship development",
      "individual differences in sociability",
      "What helps someone who wants friends but fears rejection too much to speak",
      "How could orientation activities teach students to communicate naturally with strangers"
    ],
    [
      "individual differences in rumination",
      "support for rumination and sleep",
      "memory suppression",
      "Would the same mistake feel as embarrassing in front of close friends",
      "How does our view of past embarrassing moments change with age",
      "How can teachers respond to mistakes so students keep trying to speak"
    ],
    [
      "revision methods",
      "development of learning strategies",
      "memory and forgetting",
      "Do students who revise early also prepare early for other tasks",
      "Why does studying with friends sometimes motivate us and sometimes distract us",
      "What helps students whose revision stress causes persistent insomnia"
    ],
    [
      "support for presentation anxiety",
      "peer influence on speaking",
      "Do volunteers for presentations also enjoy being the center of attention elsewhere",
      "Why do some people forget prepared material as soon as they stand up to speak",
      "How does public-speaking anxiety change from secondary school to university",
      "presentation practice"
    ],
    [
      "How does the ability to regulate phone use change from secondary school to university",
      "attention and memory",
      "study environments",
      "What helps when phone use seriously disrupts sleep and study",
      "Are people easily distracted by phones also easily distracted elsewhere",
      "social influence on phone use"
    ],
    [
      "Does seeing others finish early make us more nervous",
      "support for test anxiety",
      "Does more mock-exam practice improve performance in real exams",
      "Do students who worry about exam mistakes also worry about mistakes elsewhere",
      "development of coping",
      "anxiety and retrieval"
    ],
    [
      "individual differences in persistence",
      "Why do some words remain hard to recall after many repetitions",
      "spaced review",
      "Does a roommate’s daily check-in make us more likely to persist",
      "What helps when missed study goals lead to persistent guilt and anxiety",
      "development of planning"
    ],
    [
      "How can teachers organize class chats so students learn to respond constructively",
      "support for social avoidance",
      "age differences in interpreting silence",
      "group size and responding",
      "Do people who interpret silence as dislike interpret other ambiguous social cues similarly",
      "Why do negative explanations come to mind when no one replies"
    ],
    [
      "How does our interpretation of failure change with age and experience",
      "resilience across situations",
      "Does knowing classmates also did poorly make our own setback feel less serious",
      "support for persistent low mood",
      "Why do poor grades bring past failures to mind",
      "assignment feedback"
    ]
  ]
};

const insights = {
  zh: {
    C: "认知心理学把思考的过程拆开来看，研究人怎样分配注意、提取记忆和做决定。",
    D: "发展心理学追踪人从婴儿期到老年的变化，探索成长经历和环境怎样塑造这些变化。",
    S: "社会心理学研究身边的人怎样影响我们，哪怕对方只是坐在那里，什么也没说。",
    P: "人格心理学研究人与人之间相对持久的差异，也追问同一个人换了场合，哪些特点依然会显现。",
    L: "临床心理学关心心理困扰为什么会持续、怎样影响生活，以及如何判断一种帮助是否有效。",
    E: "教育心理学研究教学方法、学习动机和反馈，寻找能帮助不同学习者进步的办法。"
  },
  ja: {
    C: "認知心理学は、注意を向け、記憶をたどり、判断するまでの心の働きを一つずつ解き明かします。",
    D: "発達心理学は、乳児期から老年期に至る心の変化を追い、経験や環境がどう関わるかを探ります。",
    S: "社会心理学は、たとえ誰かが黙ってそこにいるだけでも、私たちの考えや行動がどう変わるかを調べます。",
    P: "パーソナリティ心理学は、人それぞれの違いに注目し、場面が変わっても表れるその人らしさを探ります。",
    L: "臨床心理学は、心のつらさが長引く仕組みや暮らしへの影響を調べ、支援の効果を確かめます。",
    E: "教育心理学は、教え方や学習意欲、フィードバックに注目し、一人ひとりの学びを支える方法を探ります。"
  },
  en: {
    C: "Cognitive psychology unpacks how we pay attention, retrieve memories and make decisions.",
    D: "Developmental psychology traces how we change from infancy to old age and how our experiences shape that path.",
    S: "Social psychology asks how others shape our thoughts and actions, even when all they do is sit beside us.",
    P: "Personality psychology explores enduring differences between people and the traits we carry from one situation to the next.",
    L: "Clinical psychology asks what keeps distress going, how it affects everyday life and how to tell when support helps.",
    E: "Educational psychology looks at teaching, motivation and feedback to find ways to help different learners make progress."
  }
};

export function describe(lang, id, answers) {
  const examples = [];
  answers.forEach((choice,i)=>{
    if (id === choice) examples.push(interests[lang][i][blocks[i].indexOf(choice)]);
  });
  const a = examples[0], b = examples.at(-1);
  const lead = {
    zh:'你对「'+a+'」和「'+b+'」都很好奇。',
    ja:'「'+a+'」と「'+b+'」に興味を引かれたようです。',
    en:'You were curious about '+a+' and '+b+'. '
  };
  return lead[lang]+insights[lang][id];
}
