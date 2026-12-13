// Notes in Chinese, English and Japanese. The interface appends each DOI link.
const RESEARCH = [
  {
    title: ["一句安心的话，和许多次的陪伴", "One kind word, many small moments", "ひとことの安心と、日々の積み重ね"],
    text: [
      "一句“我在”就可能让人安心。依恋安全感增强模型还提出，自信心的增长可能缓解依恋焦虑，依靠伴侣的良好体验可能减少依恋回避。游戏里，安全感随当下的回应起伏。双方的自我价值与能力获得肯定时，积累降低焦虑的经验；当可靠承诺真正兑现、实际支持得到接受时，积累降低回避的经验。即时安抚不等于长期依恋变化。",
      "A simple “I’m here” can be reassuring. The Attachment Security Enhancement Model proposes that growing confidence in yourself may ease attachment anxiety, while good experiences of relying on a partner may ease avoidance. In the game, felt security can shift in a moment. Recognition of either person’s competence or self-worth builds evidence against anxiety; fulfilled commitments and accepted dependable support build evidence against avoidance. Immediate reassurance is not a lasting trait change.",
      "「そばにいるよ」のひとことで、ほっとすることがあります。愛着の安定性を高めるモデルでは、自信がつくと愛着不安が、相手を頼ってよかったと思えると愛着回避が和らぐと考えます。ゲームでも安心感はその場で変化します。双方の自尊感情や能力を肯定する経験は不安、約束の履行や信頼できる援助は回避を和らげる経験として蓄積します。即時の安心と長期の変化は別です。"
    ],
    ref: "Arriaga, X. B., Kumashiro, M., Simpson, J. A., &amp; Overall, N. C. (2018). Revising working models across time: Relationship situations that enhance attachment security. <i>Personality and Social Psychology Review, 22</i>(1), 71–96.",
    doi: "10.1177/1088868317705257"
  },
  {
    title: ["那一眼，怎么忘不掉？", "Why does that look linger?", "あの表情が頭から離れない"],
    text: [
      "实验中，依恋回避较高的人很快就会注意到轻蔑的表情。脑子里要同时记住的东西多了，他们就更难把注意力移开。第 5 天和第 13 天，如果你的角色回避较高，留意一下忙碌时那个像在嘲笑你的表情会停留多久。游戏也根据一般依恋理论，让较高焦虑放大威胁事件的负面冲击，并让高回避伴侣在部分情境表现出沉默或防御性独立。这些数值和对白是设计推演，不是 Chun 等实验直接检验的结果。",
      "In experiments, people higher in attachment avoidance quickly noticed faces showing contempt. Holding more information in mind made it harder to shift attention away. On days 5 and 13, if your character is high in avoidance, notice how long a seemingly mocking smile lingers when there’s a lot on their mind. More general attachment theory also inspires stronger threat impacts with higher anxiety, and guarded or self-reliant responses with higher avoidance. Those dialogue and numerical rules are fictional extrapolations, not direct findings of Chun et al.",
      "実験では、愛着回避が高い人は、見下すような表情にすぐに気づきました。同時に覚えておくことが多いと、そこから注意をそらしにくくなりました。主人公の回避が高いときは、5日目と13日目、頭がいっぱいだと相手の苦笑いがどれくらい気になるかに注目してみてください。一般的な愛着理論も参考に、不安が高い場合の脅威への敏感さと、回避が高い場合の沈黙や防衛的な自立を一部の場面で表現します。これらの台詞や数値はChunらの実験で直接検証されたものではなく、ゲーム上の設定です。"
    ],
    ref: "Chun, D. S., Shaver, P. R., Gillath, O., Mathews, A., &amp; Jorgensen, T. D. (2015). Testing a dual-process model of avoidant defenses. <i>Journal of Research in Personality, 55</i>, 75–83.",
    doi: "10.1016/j.jrp.2015.02.002"
  },
  {
    title: ["帮多少，刚刚好？", "How much help feels right?", "どこまで手伝う？"],
    text: [
      "第 4 天和第 11 天，伴侣同意让你帮忙。研究发现，依恋回避较高的人得到的实际帮助从少量增至中等时，往往更苦恼，从中等增至充分时，苦恼反而减轻。这条曲线只用于分担任务，不能照搬到情感安慰上。",
      "On days 4 and 11, your partner agrees to some help. Among people higher in avoidance, distress tended to rise as practical help increased from a little to a moderate amount, then fall as help became substantial. The game uses this pattern only for sharing tasks. It may not apply to emotional comfort.",
      "4日目と11日目は、相手の了承を得て作業を手伝います。愛着回避が高い人では、手助けが少しから中程度に増えると負担感が強まり、十分な量になると和らぐ傾向がありました。この曲線を使うのは作業の分担だけです。気持ちに寄り添う場面にも当てはまるとは限りません。"
    ],
    ref: "Girme, Y. U., Overall, N. C., Simpson, J. A., &amp; Fletcher, G. J. O. (2015). “All or nothing”: Attachment avoidance and the curvilinear effects of partner support. <i>Journal of Personality and Social Psychology, 108</i>(3), 450–475.",
    doi: "10.1037/a0038866"
  },
  {
    title: ["我刚才想说什么？", "What was I trying to say?", "本当は、何を伝えたい？"],
    text: [
      "实验中，唤起安全感的人比唤起依恋焦虑的人更清楚自己是怎样的人。留意自己当下在做什么，可能部分解释了这项自评差异。游戏把这个发现写进了对话。练习觉察后，有些场景会多出一句表达心里话的选项。",
      "After a security prompt, people reported a clearer sense of who they were than after an attachment anxiety prompt. Awareness of their own actions helped explain this difference in self-reports. In the game, practicing awareness can unlock a new way to say what you really need.",
      "実験では、愛着不安を呼び起こした人よりも、安心感を呼び起こした人のほうが、自分がどんな人間かはっきりわかると答えました。今の自分の行動に意識を向けることが、この差に関わっていました。ゲームでは、気づきの練習をすると、本音を伝える選択肢が増えることがあります。"
    ],
    ref: "Yang, F., &amp; Oshio, A. (2024). A secure mind is a clear mind: The relationship between attachment security, mindfulness, and self-concept clarity. <i>Current Psychology, 43</i>(12), 11276–11287.",
    doi: "10.1007/s12144-023-05250-4"
  },
  {
    title: ["还没发生的温暖", "A warm moment yet to come", "これから出会うぬくもり"],
    text: [
      "和回忆独自购物相比，回想曾被支持的时刻，或想象未来与亲近的人共度的美好时光，都让参与者在当下感到更安心。研究没有发现两种方式有显著差异。游戏里，回忆和想象都能暂时提升安全感，不会直接改变焦虑或回避。",
      "People felt more secure after recalling a time they felt safe with someone or imagining a happy moment together in the future than after recalling a solo shopping trip. The two relationship tasks did not differ significantly. In the game, either activity briefly boosts security without directly changing anxiety or avoidance.",
      "一人で買い物をした経験を思い出すより、誰かといて安心した過去を振り返ったり、親しい人と楽しく過ごす未来を想像したりしたほうが、直後の安心感は高くなりました。回想と想像の間に有意な差はみられませんでした。ゲームではどちらを選んでも一時的に安心感が高まり、不安や回避は直接変わりません。"
    ],
    ref: "Yang, F., &amp; Xie, K. (2026). Imagining the future or recalling the past: Effects on state attachment security through episodic priming. <i>International Journal of Psychology, 61</i>(5), Article e70252.",
    doi: "10.1002/ijop.70252"
  },
  {
    title: ["明天，你还会来吗？", "Will you be here tomorrow?", "明日も来てくれる？"],
    text: [
      "在上海男同性恋者和男异性恋者的调查中，越觉得关系能稳定持续的人，依恋焦虑和回避往往越低。调查无法确定因果。游戏里，守约、反复失约，以及随机出现的同性婚姻制度或舆论变化，都会影响对关系的信心，进而影响焦虑和回避。任何性别组合都不会因此受到额外惩罚。",
      "In a Shanghai survey of gay and heterosexual men, perceived relationship stability correlated with lower anxiety and avoidance. Causality remains unclear. In the game, promises kept or broken and fictional shifts in marriage equality or public opinion shape confidence in a future together, indirectly affecting anxiety and avoidance. No gender pairing faces extra penalties.",
      "上海のゲイ男性と異性愛男性の調査では、関係が続くと感じる人ほど愛着不安と回避が低い傾向がありました。因果関係はわかりません。ゲームでは、約束を守るかどうかや、同性婚をめぐる制度や世論の変化が、ふたりの将来への自信を通じて不安や回避に響きます。性別の組み合わせで不利になることはありません。"
    ],
    ref: "Yang, F., &amp; Zhai, Z. (2026). Are gay men more insecurely attached than heterosexual men in romantic relationships? Perceived relationship stability, rather than relationship history, matters. <i>BMC Psychology</i>. Advance online publication.",
    doi: "10.1186/s40359-026-05621-z"
  },
  {
    title: ["小镇上的风雨", "When the town faces trouble", "町に変化が訪れたら"],
    text: [
      "在 42 个国家和地区，某些传染病越流行，平均依恋焦虑越高，长期气候越严苛，平均依恋焦虑反而越低。考虑社会逆境后，两项关联都减弱了。回避没有一致规律。跨国结果无法预测个人反应。游戏中，疫情或短期极端天气影响安全感、累积焦虑压力，属于剧情创作。",
      "Across 42 countries and regions, attachment anxiety tracked higher prevalence of certain infections and milder climates. Both links weakened after accounting for societal adversity. Avoidance showed no consistent pattern. These comparisons can’t predict individual reactions. Outbreaks and brief spells of extreme weather affecting security and anxiety are fictional scenarios.",
      "42の国と地域では、一部の感染症の流行と愛着不安の高さに関連があり、長期的な気候の厳しさは逆に不安の低さと関連していました。社会状況の厳しさを考慮すると両方の関連が弱まりました。回避に一貫した傾向はなく、国ごとの結果から個人の反応は予測できません。流行や一時的な異常気象が安心感や不安に響くのは物語上の設定です。"
    ],
    ref: "Yang, F., Deng, X., &amp; Zheng, W. (2027). Socioecological correlates of attachment anxiety and avoidance across 42 countries and regions. <i>International Journal of Psychology, 62</i>(1), Article e70287.",
    doi: "10.1002/ijop.70287"
  },
  {
    title: ["陪我坐坐，还是搭把手？", "Sit with me or lend a hand?", "そばにいてほしい？　手伝ってほしい？"],
    text: [
      "成人依恋的社会生态模型提出，生活环境可能影响人们期待的支持方式。游戏通过搬家、舆论变化等随机事件，描写两人处境的变化。第 6 天鱼灯破了，忙不过来时更需要帮忙剪鱼鳞，尚有余力时更想有人陪坐。这是剧情设定，国籍和文化背景不决定角色的偏好。",
      "The Socioecology of Adult Attachment model suggests our surroundings shape the support we expect. Moving home or a shift in public opinion can change your circumstances. On day 6, when your lantern tears, you want help cutting scales if overwhelmed or quiet company otherwise. This fictional preference depends on workload, regardless of nationality or culture.",
      "成人の愛着をめぐる社会生態学モデルでは、暮らす環境によって期待する支え方も変わると考えます。ゲームでは引っ越しや世論の変化がふたりの暮らしに影響します。6日目、ちょうちんが破れたとき、手いっぱいならうろこを切ってほしい。余裕があれば、静かにそばにいてほしい。忙しさで希望が変わるのはゲームの設定で、国籍や文化で好みを決めてはいません。"
    ],
    ref: "Selcuk, E., Ascigil, E., &amp; Gunaydin, G. (2025). A theoretical analysis and empirical agenda for understanding the socioecology of adult attachment. <i>European Review of Social Psychology, 36</i>(1), 1–34.",
    doi: "10.1080/10463283.2024.2367894"
  },
  {
    title:["一件事，会影响多久？","How long does a change last?","出来事の影響はいつまで？"],
    text:[
      "Fraley 等人追踪了 25 类生活事件。许多变化逐渐减弱，但有些影响持续更久。伴侣争吵与较持久的恋爱依恋焦虑、回避升高相关，离职与较持久的焦虑升高相关。当事人怎样理解经历也很重要。游戏选取其中一部分，把数月的变化压缩进 30 天。关键日的分支和安全感调节幅度属于游戏设计。",
      "Fraley and colleagues followed 25 kinds of life events. Many changes faded. Arguments were associated with lasting increases in romantic anxiety and avoidance, and leaving a job with increased anxiety. How people interpreted events also mattered. The game compresses selected experiences into 30 days. The turning points and their security modifiers are fictional.",
      "25種類の出来事を追跡した研究では、多くの変化は次第に薄れました。一方、恋人とのけんかは恋愛での愛着不安と回避、離職は不安の持続的な高まりと関連しました。本人の受け止め方も関わります。ゲームは一部の経験を30日間に凝縮し、節目の分岐と安心感による調整は独自に設定しました。"
    ],
    ref:"Fraley, R. C., Gillath, O., &amp; Deboeck, P. R. (2021). Do life events lead to enduring changes in adult attachment styles? A naturalistic longitudinal investigation. <i>Journal of Personality and Social Psychology, 120</i>(6), 1567–1606.",
    doi:"10.1037/pspi0000326"
  },
  {
    title:["为什么每天的心情不一样？","Why does each day feel different?","日によって気分が変わるのは？"],
    text:[
      "这项周记研究测量了对亲密朋友的依恋与每周正念。焦虑或回避越高，有觉知地行动的起点越低，随后上升得越快。研究没有直接测量每天的恋爱安全感。游戏借用这个思路，让较高的特质焦虑和回避降低安全感的起点，使早期波动更大，随后逐渐趋稳。每天的随机幅度和压力反应都是游戏设定。",
      "This diary study measured attachment to a close friend and weekly mindfulness. Higher anxiety or avoidance predicted lower initial acting with awareness and steeper increases. Daily romantic security was not measured. In this game, higher trait anxiety and avoidance lower the security baseline and widen early daily swings, which gradually settle. These are fictional mechanics.",
      "親しい友人への愛着と週ごとのマインドフルネスを調べた研究です。不安や回避が高いほど、自覚的な行動の初期値は低く、その後の伸びは大きい傾向がありました。恋愛での日々の安心感は測っていません。ゲームでは、不安や回避が高いと安心感の出発点が低く、初めの揺れが大きくなり、徐々に落ち着く設定にしました。"
    ],
    ref:"Yang, F., Ren, M., &amp; Oshio, A. (2024). The effect of attachment style on mindfulness: Findings from a weekly diary study using latent growth modeling. <i>Current Psychology, 43</i>(32), 26395–26402.",
    doi:"10.1007/s12144-024-06310-z"
  }
];
