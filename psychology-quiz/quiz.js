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
      "有人总想找到最满意的菜，有人觉得差不多就行，这两种决策倾向与生活满意度有什么关系？",
      "室友选了什么菜，会影响自己最后的选择吗？",
      "离开父母独立生活后，大学生是怎样逐渐形成自己的饮食习惯的？",
      "食堂把营养信息做成图示，还是用文字说明，更能让学生理解食物搭配？",
      "为什么越担心吃错东西，有些人就越难停止反复检查食物成分？"
    ],
    [
      "刚上大学，班里的同学原本互不认识，几周后却形成了不同的朋友圈。",
      "有共同兴趣或共同朋友的人，为什么更容易成为朋友？",
      "刚认识很多新同学时，为什么有些人的名字特别容易记住？",
      "离开熟悉的中学朋友圈后，新生如何在新的关系中找到归属感和自己的位置？",
      "为什么有些人刚交到朋友就愿意分享心事，有些人却需要很久才敢信任对方？",
      "害怕被拒绝的人为什么可能越回避交流，就越觉得自己交不到朋友？",
      "新生破冰活动怎样设计，才能让大家学会更自然地与陌生人交流？"
    ],
    [
      "晚上准备睡觉时，有人突然想起白天在课堂上说错的一句话，怎么也忘不掉。",
      "为什么有些人把一次口误看成普通小事，有些人却觉得它说明自己很差劲？",
      "睡前反复回想尴尬经历时，接纳这些念头和努力压制它们，哪种方式更能缓解困扰？",
      "为什么越想忘掉那句话，反而越容易想起来？",
      "如果当时在场的是好朋友而不是陌生同学，事后还会觉得那么尴尬吗？",
      "青少年为什么特别在意同龄人的看法，这种在意又是如何随着进入成年期而改变的？",
      "课堂上怎样回应学生的错误，能让他们更愿意继续尝试发言？"
    ],
    [
      "期末复习时，有人喜欢看网课，有人喜欢自己做题，也有人看完书就能记住很多内容。",
      "为什么有些学生看完网课觉得自己已经学会了，真正做题时却发现不会？怎样让他们更准确地判断学习效果？",
      "从老师安排复习到自己安排复习，学生是怎样逐渐学会独立管理学习的？",
      "为什么有些知识看一遍就能记住，有些却很快忘记？",
      "为什么有人觉得必须准备得毫无漏洞才敢参加考试，有人却能接受自己没有复习完？",
      "和同学一起复习时，为什么有时更有动力，有时却更容易分心？",
      "为什么有些学生明明很累，却因为担心复习不够而不敢休息，结果压力越来越大？"
    ],
    [
      "课堂小组汇报时，有人主动承担主讲任务，有人却非常害怕上台。",
      "对于害怕上台的人，从面对少数熟悉同学开始逐步练习，能否减轻他们的恐惧？",
      "组员的鼓励或评价会怎样影响一个人上台的意愿？",
      "同样是性格内向的人，为什么有些人在熟悉的主题上也能非常享受公开演讲？",
      "为什么有些人一站上讲台，就突然忘记原本准备好的内容？",
      "随着独立生活经验增加，学生如何逐渐建立在集体中表达自己观点的信心？",
      "怎样的练习和老师的反馈能帮助学生提高汇报能力？"
    ],
    [
      "在图书馆自习时，手机收到一条消息，有人看完就继续学习，有人却刷了很久。",
      "从小接触智能手机的孩子，到了大学后会形成怎样的注意习惯和自我控制能力？",
      "为什么看完一条消息后，有时会忘记刚才学到了哪里？",
      "怎样安排自习环境，才能减少手机对学习效果的影响？",
      "刷手机是在享受娱乐，还是在逃避学习带来的烦躁？怎样区分这两种情况？",
      "为什么有些人即使知道刷手机会耽误学习，也很难抵抗眼前的乐趣？",
      "看到周围同学都在刷手机，自己也会更想看手机吗？"
    ],
    [
      "期末考试开始了，有些同学明明复习过，却紧张得想不起答案。",
      "看到周围同学很快交卷，会不会让自己更加紧张？",
      "如果考试时把心跳加快理解为身体正在准备应对挑战，而不是失败的预兆，会不会减少焦虑？",
      "平时增加模拟考试，能不能帮助学生在正式考试中发挥得更好？",
      "为什么面对同一场考试，有些人把它看成挑战，有些人却把它看成对自己能力的威胁？",
      "小时候主要由父母安慰的孩子，后来是怎样学会自己处理考试紧张的？",
      "为什么紧张时会突然想不起原本记住的知识？"
    ],
    [
      "新学期，有些同学制定了每天背英语单词的计划，一个月后只有部分人还在坚持。",
      "把英语学好看作自己理想生活的一部分，是否比单纯要求自己坚持更能解释长期投入？",
      "为什么有些单词明明背过很多遍，看到时还是想不起意思？",
      "每天少量复习和隔几天集中复习，哪种方式更能帮助记住单词？",
      "如果室友也每天打卡，自己会不会更愿意坚持？",
      "没完成一次打卡就觉得整个计划失败了，这种非黑即白的想法会怎样影响情绪？",
      "进入大学后，原本为了父母而学习的学生，如何逐渐找到属于自己的学习目标？"
    ],
    [
      "在班级微信群里，有人提出了一个问题，过了很久都没有人回复。",
      "如果这是课程讨论群，老师怎样组织讨论才能让学生学会更积极地回应彼此？",
      "如果一个人因为担心没人回复而不断查看群消息，这种行为会不会反过来加重他的焦虑？",
      "从中学到大学，线上交流在建立和维持友谊中的作用会发生什么变化？",
      "群里的人越多，大家是不是越容易等别人先回复？",
      "为什么有些人相信同学只是忙，有些人却很容易怀疑自己被排斥？这种差异与人际安全感有什么关系？",
      "为什么群里没人回复时，我们容易想到一些负面的解释？"
    ],
    [
      "一次课程作业成绩不理想，有人很快调整状态，有人却一直觉得自己不行。",
      "经历不同阶段的学习挫折后，人是怎样逐渐形成对自己能力的认识的？",
      "为什么有些人把成绩看作衡量自身价值的重要标准，而有些人并不这样看？",
      "如果身边同学的成绩也不理想，自己会不会觉得这次失败没那么严重？",
      "如果把一次作业失败解释为自己永远不可能成功，这种想法会怎样影响之后的情绪和行动？",
      "为什么成绩不理想时，人更容易想起以前失败的经历？",
      "老师强调成绩排名，还是强调比上次进步了多少，更能让学生愿意继续学习？"
    ]
  ],
  "ja": [
    [
      "ルームメイトと学食へ。すぐに料理を選ぶ人も、なかなか決められない人もいます。",
      "料理の種類が多いほど選びにくくなるのはなぜ？",
      "最善の料理を探す人と十分よい料理で満足する人では、生活満足度に違いがある？",
      "友達が選んだ料理は自分の選択に影響する？",
      "親元を離れた学生はどのように自分の食習慣を形成する？",
      "栄養情報を図と文章のどちらで示すと学生は理解しやすい？",
      "食べ物への不安が強いほど成分確認を繰り返してしまうのはなぜ？"
    ],
    [
      "大学に入学して数週間。初対面だった学生たちに友達の輪ができました。",
      "共通の趣味や友達がいると仲良くなりやすいのはなぜ？",
      "初対面の学生の名前で覚えやすいものがあるのはなぜ？",
      "高校までの友人関係を離れ、新入生は新しい関係の中で居場所をどう見つける？",
      "すぐに本音を話せる人と信頼するまで時間がかかる人がいるのはなぜ？",
      "拒絶を恐れる人は交流を避けるほど友達ができないと感じるのはなぜ？",
      "新入生が自然に交流する方法を学べる活動はどう設計する？"
    ],
    [
      "寝る前に授業で言い間違えたことを思い出し、頭から離れない人がいます。",
      "言い間違いを些細なことと捉える人と自分の価値を否定する人の違いは何？",
      "就寝前の恥ずかしい記憶を受け入れることと抑え込むことでは、どちらが苦痛を軽減する？",
      "忘れようとするほど思い出すのはなぜ？",
      "その場にいたのが親友なら、同じくらい恥ずかしく感じる？",
      "青年期にはなぜ仲間の評価が重要になり、成人期への移行でどう変わる？",
      "授業での間違いにどう対応すると学生はまた発言しようと思える？"
    ],
    [
      "期末試験の勉強。動画を見る人、問題を解く人、一読で覚える人がいます。",
      "動画を見て理解したと思っても問題が解けないのはなぜ？学習成果を正確に判断するには？",
      "教師に復習を管理してもらう段階から、自分で管理する力はどう育つ？",
      "一度で覚えられる知識とすぐ忘れる知識があるのはなぜ？",
      "完璧に準備しないと試験を受けられないと感じる人と、不完全な準備を受け入れられる人の違いは何？",
      "友達と勉強するとやる気が出る場合と気が散る場合があるのはなぜ？",
      "疲れていても勉強不足を恐れて休めず、ストレスが増すのはなぜ？"
    ],
    [
      "グループ発表で進んで発表する人も、強く不安を感じる人もいます。",
      "発表を恐れる人は少人数の親しい学生の前から段階的に練習すると恐怖が減る？",
      "仲間の励ましや評価は発表意欲にどう影響する？",
      "同じように内向的でも、得意なテーマなら発表を楽しめる人がいるのはなぜ？",
      "舞台に立つと準備した内容を忘れるのはなぜ？",
      "自立した生活経験を重ねる中で、集団で意見を述べる自信はどう育つ？",
      "どんな練習や教師の助言が発表技能を高める？"
    ],
    [
      "図書館で勉強中にスマホが鳴りました。すぐ勉強に戻る人も、長く見続ける人もいます。",
      "幼少期からスマホに触れる経験は大学生になるまでの注意習慣や自己調整とどう関係する？",
      "通知を見た後、勉強していた箇所を忘れるのはなぜ？",
      "どんな学習環境ならスマホによる学習への影響を減らせる？",
      "スマホ利用が楽しみなのか学習の苦痛からの回避なのか、どう区別できる？",
      "勉強が遅れると分かっていても目先の楽しさを我慢しにくい人がいるのはなぜ？",
      "周りがスマホを見ると自分も見たくなる？"
    ],
    [
      "期末試験で緊張のあまり覚えた内容を思い出せない学生がいます。",
      "周りが早く答案を提出すると自分も緊張する？",
      "試験中の動悸を失敗の兆候ではなく挑戦への準備と捉えると不安は減る？",
      "模擬試験を増やすと本番で力を発揮しやすくなる？",
      "同じ試験を挑戦と捉える人と能力への脅威と捉える人がいるのはなぜ？",
      "幼少期に親に慰めてもらっていた子どもはどうやって試験の緊張を自分で調整できるようになる？",
      "緊張はなぜ記憶の想起を妨げる？"
    ],
    [
      "毎日英単語を覚える計画を立てましたが、一か月後も続けている人は一部です。",
      "英語学習を理想の自分の一部と捉えることは、単なる努力目標より長期的な取り組みを説明する？",
      "何度覚えても意味を思い出せない単語があるのはなぜ？",
      "毎日少しずつ復習するのと数日分まとめて復習するのではどちらが覚えやすい？",
      "友達も毎日学習を記録すると自分も続けやすくなる？",
      "一度学習記録を忘れると計画全体が失敗だと考えることは感情にどう影響する？",
      "親のために勉強していた学生は大学でどう自分自身の学習目標を見つける？"
    ],
    [
      "クラスのグループチャットで質問しても長い間返信がありません。",
      "授業のチャットで互いに積極的に応答することを学ぶにはどう指導するとよい？",
      "返信がない不安から何度もチャットを確認する行動は、かえって不安を強める？",
      "中学・高校から大学にかけてオンライン交流が友人関係に果たす役割はどう変わる？",
      "人数が多いほど誰かが先に返信するのを待ちやすい？",
      "返信がないと忙しいだけと思う人と排斥されたと感じる人の違いは対人関係の安心感とどう関係する？",
      "返信がないと否定的な解釈を思いつきやすいのはなぜ？"
    ],
    [
      "課題の成績が悪く、すぐ立ち直る人も自信を失い続ける人もいます。",
      "さまざまな学習上の挫折を経験する中で、自分の能力についての理解はどう形成される？",
      "成績を自分の価値の重要な基準とする人とそうでない人がいるのはなぜ？",
      "友達の成績も悪いと自分の失敗を深刻に感じにくくなる？",
      "一度の課題の失敗を今後も成功できない証拠と考えると、感情や行動にどう影響する？",
      "成績が悪いと過去の失敗を思い出しやすいのはなぜ？",
      "順位を強調するのと前回からの進歩を強調するのでは、どちらが学習意欲を高める？"
    ]
  ],
  "en": [
    [
      "At the campus cafeteria, some roommates choose their food quickly while others take ages.",
      "Why can having more dishes make choosing harder?",
      "How does seeking the best possible choice rather than a good-enough choice relate to life satisfaction?",
      "Does what your roommates order influence your own choice?",
      "How do students develop their own eating habits after leaving home?",
      "Do diagrams or written explanations help students understand balanced meals better?",
      "Why can food-related worries lead to repeated checking of ingredients?"
    ],
    [
      "A few weeks into university, students who were strangers have formed friendship groups.",
      "Why do shared interests or mutual friends help people become friends?",
      "Why are some new classmates’ names easier to remember?",
      "How do new students find belonging and a sense of identity after leaving familiar friendship groups?",
      "Why do some people disclose personal feelings quickly while others take longer to trust new friends?",
      "Why might avoiding conversations reinforce the belief that one cannot make friends?",
      "How could orientation activities teach students to communicate naturally with strangers?"
    ],
    [
      "At bedtime, someone keeps remembering an embarrassing thing they said in class.",
      "Why do some people see a verbal slip as trivial while others take it as evidence of personal inadequacy?",
      "Does accepting embarrassing thoughts or suppressing them better reduce bedtime distress?",
      "Why does trying to forget it sometimes bring it back?",
      "Would the same mistake feel as embarrassing in front of close friends?",
      "Why does peer approval become especially important in adolescence, and how does this change in adulthood?",
      "How can teachers respond to mistakes so students keep trying to speak?"
    ],
    [
      "During exam revision, some students watch lectures, others solve practice problems, and some remember a lot after one reading.",
      "Why do students sometimes feel they have learned from a video but fail to solve problems, and how can they judge learning more accurately?",
      "How do students develop the ability to manage revision independently rather than relying on teachers?",
      "Why are some facts remembered after one reading while others are quickly forgotten?",
      "Why do some students feel they must prepare perfectly while others accept incomplete preparation?",
      "Why does studying with friends sometimes motivate us and sometimes distract us?",
      "Why can fear of insufficient revision prevent exhausted students from resting and increase their stress?"
    ],
    [
      "During a group presentation, some students volunteer to speak while others dread going onstage.",
      "Can gradually practicing before small familiar audiences reduce fear of presenting?",
      "How do classmates’ encouragement and evaluations affect willingness to speak?",
      "Why do some introverted people enjoy public speaking when the topic is familiar?",
      "Why do some people forget prepared material as soon as they stand up to speak?",
      "How does confidence in expressing opinions in groups develop through independent living experiences?",
      "What practice and teacher feedback improve presentation skills?"
    ],
    [
      "A phone notification interrupts studying in the library. Some students return to work while others keep scrolling.",
      "How might early smartphone exposure relate to attention habits and self-regulation by university age?",
      "Why can checking a message make us forget where we left off?",
      "What study environment reduces the impact of phones on learning?",
      "How can we distinguish phone use for enjoyment from phone use to escape study-related distress?",
      "Why do some people struggle to resist immediate enjoyment even when they know it will delay studying?",
      "Does seeing classmates use their phones make us want to check ours?"
    ],
    [
      "During a final exam, some students are too nervous to recall what they studied.",
      "Does seeing others finish early make us more nervous?",
      "Can interpreting a racing heart as preparation for a challenge rather than a sign of failure reduce anxiety?",
      "Does more mock-exam practice improve performance in real exams?",
      "Why do some people view the same exam as a challenge while others see it as a threat to their ability?",
      "How do children who initially rely on parental comfort learn to regulate exam anxiety independently?",
      "Why does anxiety interfere with memory retrieval?"
    ],
    [
      "Students plan to learn English vocabulary every day, but only some keep going after a month.",
      "Does seeing English proficiency as part of one's ideal self explain long-term commitment better than simply demanding persistence?",
      "Why do some words remain hard to recall after many repetitions?",
      "Does reviewing a little every day or reviewing in larger batches improve vocabulary retention?",
      "Does a roommate’s daily check-in make us more likely to persist?",
      "How does all-or-nothing thinking after missing one study session affect mood?",
      "How do students who previously studied for their parents develop their own learning goals at university?"
    ],
    [
      "Someone asks a question in the class group chat and receives no reply for a long time.",
      "How can teachers organize class chats so students learn to respond constructively?",
      "Can repeatedly checking a group chat for reassurance actually intensify anxiety?",
      "How does the role of online communication in forming and maintaining friendships change from secondary school to university?",
      "Are people more likely to wait for someone else to reply in larger groups?",
      "How does interpersonal security relate to interpreting silence as busyness versus rejection?",
      "Why do negative explanations come to mind when no one replies?"
    ],
    [
      "After receiving a poor assignment grade, some students recover quickly while others keep doubting themselves.",
      "How does understanding of one's own abilities develop through academic setbacks over time?",
      "Why do some people base their self-worth on grades while others do not?",
      "Does knowing classmates also did poorly make our own setback feel less serious?",
      "How does interpreting one poor assignment as evidence of permanent failure affect subsequent mood and behavior?",
      "Why do poor grades bring past failures to mind?",
      "Does emphasizing class rank or personal improvement better motivate students to keep learning?"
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
      "最大化决策倾向",
      "室友对选择的影响",
      "独立生活与自主性",
      "图文学习设计",
      "焦虑与反复检查"
    ],
    [
      "共同兴趣与交友",
      "人名记忆",
      "身份认同与大学适应",
      "依恋与人际信任",
      "社交焦虑的维持机制",
      "交流技能学习"
    ],
    [
      "自尊与自我评价",
      "接纳与情绪调节",
      "记忆抑制",
      "在场者与尴尬",
      "青少年社会情绪发展",
      "课堂错误反馈"
    ],
    [
      "学习监控与元认知",
      "学习自主性的发展",
      "知识记忆与遗忘",
      "完美主义",
      "同伴与学习动机",
      "压力与回避休息"
    ],
    [
      "渐进暴露",
      "同伴与发言意愿",
      "人格与情境交互",
      "紧张与记忆",
      "自主表达的发展",
      "汇报训练与反馈"
    ],
    [
      "数字环境与心理发展",
      "注意中断与记忆",
      "自习环境与手机干扰",
      "问题性使用与情绪回避",
      "冲动性与延迟满足",
      "手机使用的社会影响"
    ],
    [
      "同伴与考试紧张",
      "焦虑的认知重评",
      "模拟考试的学习效果",
      "人格与压力评价",
      "情绪调节能力的发展",
      "焦虑与记忆提取"
    ],
    [
      "理想自我与人格动机",
      "单词记忆提取",
      "分散复习的效果",
      "同伴与坚持",
      "非黑即白思维",
      "目标内化与自主发展"
    ],
    [
      "课堂讨论技能",
      "寻求确认与焦虑循环",
      "友谊的发展与数字交流",
      "群体规模与回应行为",
      "人际安全感与拒绝敏感性",
      "负面解释的认知过程"
    ],
    [
      "能力自我概念的发展",
      "条件性自尊",
      "社会比较",
      "消极归因与抑郁机制",
      "情绪与记忆",
      "成就目标与反馈"
    ]
  ],
  "ja": [
    [
      "選択肢の多さ",
      "最大化傾向",
      "友達の影響",
      "自立と食習慣",
      "図と文章による学習",
      "不安と確認行動"
    ],
    [
      "共通の趣味",
      "初対面の学生の名前で覚えやすいものがあるのはなぜ",
      "アイデンティティと大学適応",
      "愛着と対人信頼",
      "社交不安の維持",
      "新入生が自然に交流する方法を学べる活動はどう設計する"
    ],
    [
      "自尊感情と自己評価",
      "受容と感情調整",
      "記憶の抑制",
      "その場にいたのが親友なら、同じくらい恥ずかしく感じる",
      "青年期の社会情動発達",
      "授業での間違いにどう対応すると学生はまた発言しようと思える"
    ],
    [
      "学習モニタリング",
      "学習の自律性の発達",
      "記憶と忘却",
      "完全主義",
      "友達と勉強するとやる気が出る場合と気が散る場合があるのはなぜ",
      "ストレスと休息回避"
    ],
    [
      "段階的曝露",
      "仲間の影響",
      "人格と状況の相互作用",
      "舞台に立つと準備した内容を忘れるのはなぜ",
      "自己表現の発達",
      "発表練習"
    ],
    [
      "デジタル環境と発達",
      "注意と記憶",
      "学習環境",
      "問題的利用と感情回避",
      "衝動性と満足遅延",
      "周囲の影響"
    ],
    [
      "周りが早く答案を提出すると自分も緊張する",
      "不安の認知的再評価",
      "模擬試験を増やすと本番で力を発揮しやすくなる",
      "人格とストレス評価",
      "感情調整の発達",
      "不安と記憶"
    ],
    [
      "理想自己と動機",
      "何度覚えても意味を思い出せない単語があるのはなぜ",
      "分散学習",
      "友達も毎日学習を記録すると自分も続けやすくなる",
      "二分法的思考",
      "目標の内在化"
    ],
    [
      "授業のチャットで互いに積極的に応答することを学ぶにはどう指導するとよい",
      "安心確認と不安の循環",
      "友人関係の発達",
      "集団規模と返信",
      "対人安心感と拒絶敏感性",
      "返信がないと否定的な解釈を思いつきやすいのはなぜ"
    ],
    [
      "能力自己概念の発達",
      "随伴性自尊感情",
      "友達の成績も悪いと自分の失敗を深刻に感じにくくなる",
      "否定的帰属と抑うつ",
      "成績が悪いと過去の失敗を思い出しやすいのはなぜ",
      "達成目標とフィードバック"
    ]
  ],
  "en": [
    [
      "choice overload",
      "maximizing tendencies",
      "roommates’ influence",
      "autonomy and eating habits",
      "visual learning design",
      "anxiety and checking"
    ],
    [
      "shared interests and friendship",
      "Why are some new classmates’ names easier to remember",
      "identity and university transition",
      "attachment and interpersonal trust",
      "maintenance of social anxiety",
      "How could orientation activities teach students to communicate naturally with strangers"
    ],
    [
      "self-esteem and self-evaluation",
      "acceptance and emotion regulation",
      "memory suppression",
      "Would the same mistake feel as embarrassing in front of close friends",
      "adolescent socioemotional development",
      "How can teachers respond to mistakes so students keep trying to speak"
    ],
    [
      "metacognitive monitoring",
      "development of learning autonomy",
      "memory and forgetting",
      "perfectionism",
      "Why does studying with friends sometimes motivate us and sometimes distract us",
      "stress and avoidance of rest"
    ],
    [
      "graded exposure",
      "peer influence on speaking",
      "personality–situation interaction",
      "Why do some people forget prepared material as soon as they stand up to speak",
      "development of self-expression",
      "presentation practice"
    ],
    [
      "digital environments and development",
      "attention and memory",
      "study environments",
      "problematic use and emotional avoidance",
      "impulsivity and delayed gratification",
      "social influence on phone use"
    ],
    [
      "Does seeing others finish early make us more nervous",
      "cognitive reappraisal of anxiety",
      "Does more mock-exam practice improve performance in real exams",
      "personality and stress appraisal",
      "development of emotion regulation",
      "anxiety and retrieval"
    ],
    [
      "ideal self and personal motivation",
      "Why do some words remain hard to recall after many repetitions",
      "spaced review",
      "Does a roommate’s daily check-in make us more likely to persist",
      "all-or-nothing thinking",
      "goal internalization and autonomy"
    ],
    [
      "How can teachers organize class chats so students learn to respond constructively",
      "reassurance seeking and anxiety",
      "friendship development and digital communication",
      "group size and responding",
      "interpersonal security and rejection sensitivity",
      "Why do negative explanations come to mind when no one replies"
    ],
    [
      "development of ability self-concept",
      "contingent self-worth",
      "Does knowing classmates also did poorly make our own setback feel less serious",
      "negative attribution and depressive processes",
      "Why do poor grades bring past failures to mind",
      "achievement goals and feedback"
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
