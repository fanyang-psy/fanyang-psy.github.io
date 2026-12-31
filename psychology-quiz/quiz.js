// C cognitive, D developmental, S social, P personality, L clinical, E educational.
// The ten triples form a 2-(6,3,2) design. Each field occurs five times.
// Each language uses the same scoring keys and the same option order.
export const fields = [...'CDSPLE'];
export const blocks = 'PSC DSP CPL ECD SEL ECS CLD DPE LDS PLE'.split(' ');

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

// In each row the first string is the situation. The next three correspond
// to the letters in the block above. No response measures ability or distress.
export const methodOrder = {};
export const scenes = {
  "zh": [
    [
      "和朋友一起吃饭，大家翻着菜单，有人很快点好了菜，有人却迟迟拿不定主意。",
      "点菜时容易犹豫的人，在其他场合也更难做决定吗？",
      "朋友点的菜会影响自己的选择吗？",
      "菜单上的选项越多，人就越难做决定吗？"
    ],
    [
      "开学第一天，大家都不太熟悉，有些人却很快交到了朋友。",
      "从童年到成年，人们交朋友的方式会怎样变化？",
      "有共同的朋友在场，两个人会更快熟悉起来吗？",
      "在不同的群体里，总是同一些人更愿意主动搭话吗？"
    ],
    [
      "晚上躺在床上，有人忍不住反复回想白天发生的不愉快的事。",
      "为什么越想忘掉一件事，反而越容易想起它？",
      "容易反复琢磨烦心事的人，在不同情境中也有这种倾向吗？",
      "当反复回想长期影响睡眠时，怎样的心理干预能帮助改善？"
    ],
    [
      "一家人一起学做面包，有人看一遍就记住了步骤，有人需要反复练习。",
      "看示范和亲手练习，哪种学习方式更有效？",
      "为什么有些制作步骤比其他步骤更容易被记住？",
      "儿童和成年人学习新操作时，记忆步骤的方式有什么不同？"
    ],
    [
      "课堂上要做小组展示，有些学生很期待，有些学生却十分紧张。",
      "同伴的支持或评价会怎样影响学生上台的意愿？",
      "怎样的演讲练习和教师反馈最能帮助学生提高表达能力？",
      "如果害怕发言已经严重影响上课，什么样的心理干预能够减轻这种困扰？"
    ],
    [
      "自习时，手机突然响了，有人看完消息就很难继续学习。",
      "怎样安排学习环境才能减少手机对学习效果的影响？",
      "为什么被消息打断后，人会忘记刚才正在做什么？",
      "看到周围的人都在看手机，会让自己也更想看吗？"
    ],
    [
      "考试开始了，有些学生明明复习过，却紧张得想不起答案。",
      "紧张为什么会妨碍记忆提取？",
      "怎样的心理辅导能缓解严重的考试焦虑？",
      "从儿童期到成年期，人们应对考试压力的方式会怎样变化？"
    ],
    [
      "学吉他一个月后，有些人依然每天练习，有些人已经放弃。",
      "随着年龄增长，孩子怎样逐渐学会自己安排练习？",
      "能坚持练琴的人，在其他活动中也更有毅力吗？",
      "练习时及时纠正错误和练习结束后再反馈，哪种更能促进学习？"
    ],
    [
      "有人在群聊里发了一条消息，过了很久都没有收到回复。",
      "如果对被忽视的担忧长期导致社交回避，怎样的心理干预能够帮助改善？",
      "青少年和成年人会怎样理解没有收到回复这件事？",
      "群里的人越多，大家是否越容易等别人先回复？"
    ],
    [
      "学棋的人连续输了几局，有人很快重新振作，有人却久久无法释怀。",
      "在棋局中容易从失败中恢复的人，在其他挫折面前也一样吗？",
      "如果失败引发持续的自责和低落，怎样的心理干预能够帮助改善？",
      "输棋后独自复盘和接受老师指导，哪种方式更能帮助棋手进步？"
    ]
  ],
  "ja": [
    [
      "友達と食事に来ました。すぐに注文を決める人もいれば、なかなか決められない人もいます。",
      "注文に迷いやすい人は、ほかの場面でも決断に迷いやすい？",
      "友達の注文は自分の選択に影響する？",
      "メニューの選択肢が多いほど決めにくくなる？"
    ],
    [
      "新学期。まだ互いをよく知らない中、すぐに友達を作る人がいます。",
      "子どもから大人になるまでに友達の作り方はどう変わる？",
      "共通の友達がいると打ち解けやすくなる？",
      "集団が変わっても同じ人が積極的に話しかける？"
    ],
    [
      "夜、布団に入っても昼間の嫌な出来事を何度も思い返してしまう人がいます。",
      "忘れようとするほど思い出してしまうのはなぜ？",
      "嫌なことを繰り返し考える人は、ほかの場面でもそうしやすい？",
      "考え込みが長く睡眠を妨げるとき、どんな心理的支援が役立つ？"
    ],
    [
      "家族でパン作りを習っています。一度で手順を覚える人も、何度も練習する人もいます。",
      "実演を見るのと自分で作るのでは、どちらが効果的に学べる？",
      "覚えやすい手順と覚えにくい手順があるのはなぜ？",
      "子どもと大人では新しい作業の手順の覚え方がどう違う？"
    ],
    [
      "授業でグループ発表をします。楽しみにする学生も、強く緊張する学生もいます。",
      "仲間の支えや評価は発表への意欲にどう影響する？",
      "どんな練習や教師の助言が発表技能の向上に役立つ？",
      "発表への恐怖が授業参加を妨げるとき、どんな心理的支援が役立つ？"
    ],
    [
      "自習中にスマホが鳴り、メッセージを見た後、勉強に戻れない人がいます。",
      "どんな学習環境ならスマホによる学習への影響を減らせる？",
      "通知で中断されると直前の作業を忘れるのはなぜ？",
      "周りがスマホを見ると自分も見たくなる？"
    ],
    [
      "試験が始まり、緊張で勉強した内容を思い出せない学生がいます。",
      "緊張はなぜ記憶の想起を妨げる？",
      "強い試験不安にはどんな心理的支援が役立つ？",
      "成長とともに試験のプレッシャーへの対処はどう変わる？"
    ],
    [
      "ギターを始めて一か月。毎日練習する人も、やめた人もいます。",
      "子どもは成長とともにどうやって自分で練習を計画するようになる？",
      "練習を続ける人はほかの活動でも粘り強い？",
      "練習中の修正と練習後の助言ではどちらが上達につながる？"
    ],
    [
      "グループチャットに投稿しても、長い間返信がありません。",
      "無視される不安で人付き合いを避け続ける場合、どんな心理的支援が役立つ？",
      "青少年と大人では返信がないことの受け止め方がどう違う？",
      "人数が多いほど、誰かが先に返信するのを待ちやすい？"
    ],
    [
      "チェスを習う人が何度も負けました。すぐ立ち直る人も、長く引きずる人もいます。",
      "負けから立ち直りやすい人はほかの失敗にも強い？",
      "失敗による自責や落ち込みが続くとき、どんな心理的支援が役立つ？",
      "一人で対局を振り返るのと先生の指導を受けるのでは、どちらが上達する？"
    ]
  ],
  "en": [
    [
      "You are eating out with friends. Some order quickly, while others struggle to decide.",
      "Do people who hesitate over menus also struggle with decisions in other settings?",
      "Does what your friends order influence your own choice?",
      "Does having more menu options make decisions harder?"
    ],
    [
      "On the first day of class, some students make friends surprisingly quickly.",
      "How does making friends change from childhood to adulthood?",
      "Does having a mutual friend help people warm up to each other?",
      "Do the same people tend to initiate conversations across different groups?"
    ],
    [
      "At bedtime, some people keep replaying an unpleasant event from the day.",
      "Why does trying to forget something sometimes make it easier to recall?",
      "Do people who dwell on unpleasant events tend to do so across situations?",
      "What psychological interventions help when persistent rumination disrupts sleep?"
    ],
    [
      "A family is learning to bake bread. Some remember the steps immediately; others need repeated practice.",
      "Which helps people learn more effectively: watching a demonstration or practicing hands-on?",
      "Why are some steps easier to remember than others?",
      "How do children and adults differ in how they remember a new procedure?"
    ],
    [
      "Students are preparing a group presentation. Some are excited, while others feel very anxious.",
      "How do peers’ support and evaluations influence willingness to present?",
      "What kinds of practice and teacher feedback best improve presentation skills?",
      "What psychological interventions help when fear of presenting seriously disrupts class participation?"
    ],
    [
      "A phone pings during a study session. Some people struggle to return to studying after checking it.",
      "What learning environment reduces the impact of phones on learning outcomes?",
      "Why can an interruption make us forget what we were doing?",
      "Does seeing others check their phones make us want to check ours?"
    ],
    [
      "An exam begins. Some students are too nervous to recall what they studied.",
      "Why does anxiety interfere with memory retrieval?",
      "What psychological support helps reduce severe test anxiety?",
      "How does coping with exam pressure change from childhood to adulthood?"
    ],
    [
      "A month into guitar lessons, some people still practice daily while others have quit.",
      "How do children learn to plan their own practice as they grow up?",
      "Are people who persist with guitar also persistent in other activities?",
      "Does feedback during practice or after practice lead to better learning?"
    ],
    [
      "Someone posts in a group chat and receives no reply for a long time.",
      "What psychological support helps when fear of being ignored leads to persistent social avoidance?",
      "How do adolescents and adults differ in interpreting the lack of a reply?",
      "Are people more likely to wait for someone else to reply in larger groups?"
    ],
    [
      "Chess learners lose several games in a row. Some bounce back quickly, while others remain upset.",
      "Do people who recover quickly from chess losses also recover quickly from other setbacks?",
      "What psychological interventions help when failure leads to persistent self-blame and low mood?",
      "Does reviewing a game alone or with a teacher lead to greater improvement?"
    ]
  ]
};

// One shared example also serves as a tie-breaker. Only fields tied at
// the top can appear on the extra screen. It never changes the raw counts.
export const guide = {
  zh: {
    C: ["认知心理学","脑海里发生了什么？","你喜欢把思考的过程拆开来看。我们注意到了什么，怎样记住它，又如何在需要时想起来？认知心理学也研究语言、推理和决策。","讲到一半忘词，为什么看到一个关键词就能接着讲？"],
    D: ["发展心理学","人在一生中怎样改变？","你会把时间拉长，追问同一个人在不同阶段有什么变化。发展心理学从婴儿期研究到老年，关注成长经历和环境怎样参与塑造这些变化。","从小学到成年，人们应对上台紧张的方式会怎么变？"],
    S: ["社会心理学","身边的人怎样影响我？","你常把一个人的行为放回人际关系中去理解。社会心理学研究他人的在场、期待和群体规范怎样影响个人的判断、情绪与行动。","台下坐的是朋友还是陌生人，会影响一个人怎么讲吗？"],
    P: ["人格心理学","换个场合，还是原来的我吗？","你对人与人之间比较持久的差异感兴趣。人格心理学会比较一个人在不同时间和场合的表现，研究性格怎样形成，又会怎样改变。","喜欢上台讲话的人，在陌生的聚会上也常主动开口吗？"],
    L: ["临床心理学","困扰从何而来，怎样判断帮助是否有效？","你关心心理困扰怎样影响日常生活，也想知道什么能带来改善。临床心理学研究困扰如何出现和延续，怎样评估，以及如何检验干预效果。","有人因害怕发言而反复缺课。怎么判断得到的帮助是否让他更愿意回到课堂？"],
    E: ["教育心理学","怎样教、怎样学更有效？","你在意怎样让人学得更好。教育心理学研究学习动机、教学方法和课堂环境，也关心怎样给反馈才能帮助学习者进步。","练习演讲时，老师给出具体示范，会比只指出问题更能帮助学生进步吗？"]
  },
  ja: {
    C: ["認知心理学","頭の中で何が起きている？","考える過程を一つずつたどりたい。人は何に注意を向け、どう記憶し、必要なときに思い出すのでしょう。言語や推論、意思決定も研究の対象です。","話の途中で言葉に詰まっても、キーワード一つで続きを思い出せるのはなぜ？"],
    D: ["発達心理学","人は一生を通じてどう変わる？","時間をかけて、一人の人の変化を追いかけたい。発達心理学では、乳児期から老年期まで、経験や環境が心の変化にどう関わるかを調べます。","小学生から大人になるまでに、人前での緊張への対処はどう変わる？"],
    S: ["社会心理学","周りの人は私にどう影響する？","ある人の行動を、人との関わりから理解したい。社会心理学は、他者の存在や期待、集団の暗黙のルールが判断や感情、行動に及ぼす影響を調べます。","聞き手が友達か初対面の人かで、話し方は変わる？"],
    P: ["パーソナリティ心理学","場面が変わっても自分らしさは残る？","人それぞれの違いが、どこまで続くのかを知りたい。時期や場面をまたいで一人ひとりの行動を比べ、性格の成り立ちや変化を調べます。","人前で話すのが好きな人は、初対面の人が多い集まりでも自分から話す？"],
    L: ["臨床心理学","心のつらさを理解し、支援の効果を確かめるには？","心の悩みが暮らしにどう響き、何が改善につながるかに関心があります。臨床心理学では、困りごとが生じて長引く仕組みを探り、状態の見立てや支援の効果を検討します。","発表が怖くて欠席が続く人にとって、支援が教室に戻る助けになったかどう確かめる？"],
    E: ["教育心理学","どんな教え方、学び方が役立つ？","どうすればもっとよく学べるかに関心があります。教育心理学は、学習意欲、教え方、学習環境を研究し、成長につながるフィードバックを探ります。","発表の練習で、先生が改善点だけを伝える場合と具体的なお手本も示す場合で、上達の度合いは変わる？"]
  },
  en: {
    C: ["Cognitive psychology","What happens inside the mind?","You like to unpack the steps in a thought. What gets our attention? How do we store and retrieve a memory? Cognitive psychologists also study language, reasoning and decision making.","Why can a single keyword jog your memory when you lose your place in a talk?"],
    D: ["Developmental psychology","How do we change over a lifetime?","You want to follow a person’s story over time. Developmental psychologists study what changes from infancy to old age and how our surroundings and experiences shape that path.","How does coping with stage fright change from childhood to adulthood?"],
    S: ["Social psychology","How do other people shape our choices?","You see a person’s actions in the context of their relationships. Social psychology explores how other people, their expectations and the unwritten rules of groups shape what we think, feel and do.","Do people give a different talk depending on whether the audience is friends or strangers?"],
    P: ["Personality psychology","What stays the same across situations?","You notice lasting differences between people. Personality researchers compare behavior across times and settings to see how traits develop, when they show up and how they change.","Do people who enjoy giving talks also start conversations at parties full of strangers?"],
    L: ["Clinical psychology","What keeps distress going, and what helps?","You care about how distress affects daily life and what makes things better. Clinical psychologists study how difficulties arise and persist, how to assess them and how to tell if support is working.","If fear of public speaking keeps someone out of class, how can we tell whether support helps them return?"],
    E: ["Educational psychology","How can we help people learn?","You want to find out what helps people learn. Educational psychologists study motivation, teaching methods, learning environments and how feedback can help students improve.","Do students improve more when teachers demonstrate a speaking technique as well as pointing out what needs work?"]
  }
};

// A result always has at least two supporting choices (10 answers, six fields).
// Quote the first and last of that player's choices for the highlighted field.
const interests = {
  "zh": [
    [
      "跨情境的决策犹豫",
      "朋友对选择的影响",
      "选项数量与决策难度"
    ],
    [
      "交友方式的发展",
      "共同朋友的影响",
      "主动搭话的个体差异"
    ],
    [
      "记忆抑制",
      "反复思考的个体差异",
      "反刍与睡眠干预"
    ],
    [
      "示范与实践的学习效果",
      "操作步骤的记忆",
      "程序学习的年龄差异"
    ],
    [
      "同伴对发言意愿的影响",
      "演讲训练与反馈",
      "发言恐惧的干预"
    ],
    [
      "学习环境与手机干扰",
      "中断与记忆",
      "他人对手机使用的影响"
    ],
    [
      "焦虑与记忆提取",
      "考试焦虑干预",
      "压力应对的发展"
    ],
    [
      "练习计划能力的发展",
      "毅力的个体差异",
      "反馈时机与学习"
    ],
    [
      "社交回避的干预",
      "理解沉默的年龄差异",
      "群体规模与回应行为"
    ],
    [
      "跨情境的挫折恢复力",
      "持续低落的干预",
      "复盘方式与学习效果"
    ]
  ],
  "ja": [
    [
      "決断の迷いやすさ",
      "友達の影響",
      "選択肢の多さ"
    ],
    [
      "友達の作り方の発達",
      "共通の友達の影響",
      "積極性の個人差"
    ],
    [
      "記憶の抑制",
      "考え込みの個人差",
      "反すうと睡眠への支援"
    ],
    [
      "実演と実践の学習効果",
      "手順の記憶",
      "手順学習の年齢差"
    ],
    [
      "仲間と発表意欲",
      "発表練習と助言",
      "発表への恐怖への支援"
    ],
    [
      "学習環境とスマホ",
      "中断と記憶",
      "周囲のスマホ利用の影響"
    ],
    [
      "不安と記憶の想起",
      "試験不安への支援",
      "ストレス対処の発達"
    ],
    [
      "練習計画の発達",
      "粘り強さの個人差",
      "助言のタイミング"
    ],
    [
      "対人回避への支援",
      "沈黙の解釈の年齢差",
      "集団規模と返信行動"
    ],
    [
      "失敗からの立ち直り",
      "長引く落ち込みへの支援",
      "振り返りと学習効果"
    ]
  ],
  "en": [
    [
      "indecisiveness across situations",
      "friends’ influence on choices",
      "choice overload"
    ],
    [
      "the development of friendships",
      "mutual friends",
      "individual differences in sociability"
    ],
    [
      "memory suppression",
      "individual differences in rumination",
      "support for rumination and sleep"
    ],
    [
      "learning through demonstration and practice",
      "memory for procedures",
      "age differences in procedural learning"
    ],
    [
      "peer influence on willingness to present",
      "presentation practice and feedback",
      "support for fear of presenting"
    ],
    [
      "study environments and phone distractions",
      "interruptions and memory",
      "social influence on phone use"
    ],
    [
      "anxiety and memory retrieval",
      "support for test anxiety",
      "development of coping"
    ],
    [
      "development of practice planning",
      "individual differences in persistence",
      "feedback timing"
    ],
    [
      "support for social avoidance",
      "age differences in interpreting silence",
      "group size and responding"
    ],
    [
      "resilience across situations",
      "support for persistent low mood",
      "review methods and learning"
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
