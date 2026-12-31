// C cognitive, D developmental, S social, P personality, L clinical, E educational.
// The ten triples form a 2-(6,3,2) design. Each field occurs five times.
// Each language uses the same scoring keys and the same option order.
export const fields = [...'CDSPLE'];
export const blocks = 'ECS DSP CPL ECD SEL PSC CLD DPE LDS PLE'.split(' ');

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
export const methodOrder = { 3: "EIQ", 5: "IQE", 8: "QIE", 9: "QEI" };
export const scenes = {
  zh: [
    ["自习时，一声提示音，大家都去摸手机。",
      "把手机放到教室外，能让学生学得更好吗？",
      "看完一条消息，为什么会忘了刚才要做什么？",
      "看到别人拿起手机，自己也会更想看吗？"],
    ["开学第一天，两个新同学聊了起来。",
      "从小学到大学，交朋友的方式会怎么变？",
      "有共同的朋友在场，两个人会更快熟起来吗？",
      "换到不同的班级，主动搭话的总是同一类人吗？"],
    ["灯关了，脑子里还在回放白天的事。",
      "越想把一件事抛到脑后，为什么反而越想得起来？",
      "睡前爱反复琢磨的人，白天也常这样吗？",
      "当担忧长期影响睡眠，什么样的帮助能改善睡眠？"],
    ["路过面包店，一阵香味让你想起了小时候。",
      "比较看示范和亲手练习，哪种更能教会新手做面包。",
      "听大家讲，一阵香味是怎样唤起一段往事的。",
      "比较不同年龄的人最容易被哪些气味勾起回忆。"],
    ["过山车缓缓爬上了最高点。",
      "朋友们都说敢坐，一个人会更愿意试试吗？",
      "用过山车来讲物理，会比只看课本更容易懂吗？",
      "有人怕高到连天桥都不敢过，怎样帮他恢复日常出行？"],
    ["菜单翻了好几遍，还是没点好菜。",
      "和爱点新菜的人聊聊，他们旅行时是否也爱尝鲜。",
      "调查大家因同伴推荐而改变选择的频率。",
      "改变菜单上菜品的数量，看点菜用时会不会变。"],
    ["考卷发下来了，熟悉的答案突然想不起来了。",
      "紧张的时候，为什么学过的东西会想不起来？",
      "怎样判断心理辅导有没有减轻考试焦虑？",
      "随着年龄增长，学生应对考试压力的方式会怎么变？"],
    ["学吉他一个月了，有人还在天天练。",
      "孩子长大后，会怎样学着自己安排练习？",
      "能坚持练琴的人，做别的事也更有毅力吗？",
      "老师边听边纠正，还是等弹完再说，哪种更能帮人进步？"],
    ["消息发到群里，过了很久也没人回。",
      "了解害怕被拒绝的困扰和回避社交的程度有何关联。",
      "听青少年和成年人分别谈谈，他们怎样理解这阵沉默。",
      "改变模拟群聊的人数，看看人多时大家会不会等别人先回。"],
    ["一盘棋输了，只差最后一步。",
      "调查一个人在不同事情上受挫后，是否都能很快振作。",
      "和专业团队一起比较，哪种支持更能缓解输棋后持续的低落。",
      "请学棋的人聊聊，输棋后怎样复盘最能帮助自己进步。"]
  ],
  ja: [
    ["自習中。通知音が鳴ると、みんながポケットに手を伸ばした。",
      "スマホを教室の外に置くと、学習の成果は上がる？",
      "メッセージを読むと、さっきまで何をしようとしていたか忘れるのはなぜ？",
      "周りの人がスマホを手にすると、自分も見たくなる？"],
    ["新学期。初めて会った二人が話し始めた。",
      "小学生から大学生になるまでに、友達の作り方はどう変わる？",
      "共通の友達がその場にいると、打ち解けるのは早くなる？",
      "クラスが替わっても、自分から話しかけるのはいつも同じタイプの人？"],
    ["電気を消しても、昼間の出来事が頭をぐるぐる。",
      "忘れようとするほど、かえって思い出すのはなぜ？",
      "寝る前にあれこれ考え込む人は、昼間もそうしやすい？",
      "心配で眠れない日が続くとき、どんな支援が睡眠の改善につながる？"],
    ["パン屋の香りで、子どもの頃をふと思い出した。",
      "パン作りの初心者が、実演を見る場合と自分で作る場合で、上達の度合いを比べる。",
      "香りをきっかけに、どうやって思い出がよみがえったかを聞く。",
      "どんな香りで昔を思い出すのか、年代別に比べる。"],
    ["ジェットコースターがゆっくり頂上へ。",
      "友達がみんな乗ると言ったら、自分も挑戦したくなる？",
      "ジェットコースターを例に物理を教えると、教科書だけで学ぶよりわかりやすい？",
      "高い所が怖くて歩道橋も渡れない人に、どんな支援が役立つ？"],
    ["何度メニューを見ても、注文が決まらない。",
      "初めての料理を頼む人に、旅先でも新しいことに挑戦するかを聞く。",
      "友達の勧めで注文を変えることがどれくらいあるかを調べる。",
      "メニューの品数を変えて、注文するまでの時間を比べる。"],
    ["試験が始まった。覚えたはずの答えが出てこない。",
      "緊張すると、覚えたことが思い出せなくなるのはなぜ？",
      "カウンセリングで試験への不安が和らいだか、どう確かめる？",
      "年齢とともに、試験のプレッシャーへの対処はどう変わる？"],
    ["ギターを始めて１か月。今も毎日練習する人がいる。",
      "子どもは成長するにつれて、どうやって自分で練習の予定を立てるようになる？",
      "練習を続けられる人は、ほかのことにも粘り強く取り組む？",
      "演奏中に直し方を教わるのと、弾き終えてから教わるのとでは、どちらが上達する？"],
    ["グループチャットに投稿しても、返事が来ない。",
      "拒絶されることへの不安と、人付き合いを避ける傾向との関連を調べる。",
      "中高生と大人に、返信が来ないことをどう受け止めるかを聞く。",
      "模擬チャットの人数を変え、自分から返信する人の割合を比べる。"],
    ["チェスであと一手のところで負けてしまった。",
      "同じ人が別の場面で失敗したときにも、すぐ立ち直れるかを調べる。",
      "専門家と一緒に、長引く落ち込みを和らげる二つの支援方法の効果を比べる。",
      "チェスを習っている人に、負けた試合をどう振り返ると上達につながるかを聞く。"]
  ],
  en: [
    ["One phone pings. Everyone in the study group reaches for theirs.",
      "Do students learn more when phones stay outside the classroom?",
      "Why can reading one text make you forget what you were about to do?",
      "Does seeing someone check their phone make you reach for yours?"],
    ["Two new classmates strike up a conversation.",
      "How does making friends change from primary school to university?",
      "Do two people warm up faster if a mutual friend is there?",
      "Is it usually the same kind of person who breaks the ice, even in a new class?"],
    ["Lights out. Your mind is still replaying the day.",
      "Why does trying to forget something sometimes bring it right back?",
      "Do people who dwell on things at bedtime do it during the day, too?",
      "When worry keeps people up night after night, what helps them sleep better?"],
    ["The smell of a bakery takes you back to childhood.",
      "Compare how well beginners learn to bake by watching a demonstration or practicing hands-on.",
      "Ask people to describe how a smell brought a specific memory back.",
      "Compare which smells bring back memories for different age groups."],
    ["A roller coaster inches toward the top.",
      "Would you be more willing to ride if all your friends were going?",
      "Is physics easier to learn with a roller coaster example than a textbook alone?",
      "What could help someone whose fear of heights keeps them from crossing a footbridge?"],
    ["You’ve read the menu three times and still can’t decide.",
      "Ask adventurous eaters if they also seek new experiences when traveling.",
      "Find out how often a friend’s recommendation changes someone’s order.",
      "Change the number of dishes on a menu and time how long it takes to order."],
    ["The exam starts. Suddenly, a familiar answer escapes you.",
      "Why can feeling nervous make it hard to recall what you studied?",
      "How could we tell whether counseling has eased test anxiety?",
      "How do students handle exam pressure differently as they grow up?"],
    ["A month into guitar lessons, some people still practice daily.",
      "How do children learn to plan their own practice as they grow up?",
      "Do people who stick with the guitar also stick with other pursuits?",
      "Do students learn faster if the teacher gives tips as they play or after they finish?"],
    ["You post in a group chat. Hours pass without a reply.",
      "Explore the link between distress about rejection and avoiding social contact.",
      "Ask teens and adults how they interpret the silence.",
      "Vary the size of a simulated group chat. Do people wait longer to reply in bigger groups?"],
    ["You lose a chess game by a single move.",
      "Find out if the same people bounce back quickly from different kinds of setbacks.",
      "Work with a clinical team to compare two ways of easing lasting distress after a loss.",
      "Ask chess students how reviewing a lost game helps them improve."]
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
  zh: [
    ["自习环境与学习效果","消息引起的分心","别人看手机的影响"],
    ["交友方式的变化","共同朋友的影响","谁总爱先开口"],
    ["挥之不去的念头","反复琢磨的倾向","担忧带来的失眠"],
    ["学做面包的方法","气味唤起的回忆","不同年龄的气味记忆"],
    ["朋友的带动作用","用过山车教物理","恐高对生活的影响"],
    ["爱尝鲜的性格","同伴如何影响点菜","太多选择带来的犹豫"],
    ["考试时突然想不起答案","怎样缓解考试焦虑","不同年龄如何应对考试"],
    ["孩子如何学会安排练习","做事的毅力","老师何时给反馈"],
    ["害怕被拒绝的困扰","不同年龄如何理解沉默","群聊人数的影响"],
    ["受挫后的恢复力","如何改善持续的低落","从棋局中学习"]
  ],
  ja: [
    ["自習環境と学習の成果","通知で注意がそれる仕組み","周りがスマホを見る影響"],
    ["友達の作り方の変化","共通の友達の影響","自分から話す人の特徴"],
    ["忘れたいのに浮かぶ記憶","考え込む傾向","心配で眠れない悩み"],
    ["パン作りの学び方","香りが呼び起こす記憶","香りの記憶の年代差"],
    ["友達につられる行動","身近な物理の教え方","高い所への恐怖"],
    ["新しいものを好む性格","友達の注文の影響","選択肢の多さと迷い"],
    ["試験中に思い出せない理由","試験不安への支援","試験への対処の変化"],
    ["子どもの計画性の育ち","粘り強さ","助言のタイミング"],
    ["拒絶される不安","沈黙の受け止め方の年代差","グループの人数の影響"],
    ["失敗から立ち直る力","長引く落ち込みへの支援","対局の振り返り方"]
  ],
  en: [
    ["study environments","digital distractions","how others influence phone use"],
    ["how friendships change with age","the role of mutual friends","who tends to break the ice"],
    ["thoughts that keep coming back","a tendency to dwell on things","worry that disrupts sleep"],
    ["ways of learning to bake","memories triggered by smells","age differences in scent memories"],
    ["peer influence","teaching physics with a roller coaster","a fear of heights"],
    ["a taste for novelty","friends’ influence on what we order","choice overload"],
    ["memory lapses in exams","easing test anxiety","changes in coping as we grow"],
    ["how children learn to plan","persistence across activities","when to give feedback"],
    ["distress about rejection","age differences in reading silence","the impact of group size"],
    ["bouncing back after setbacks","easing persistent low mood","learning from a lost game"]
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
