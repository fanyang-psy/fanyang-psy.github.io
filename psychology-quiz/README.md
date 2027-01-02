# 测测你适合哪个心理学领域？

游戏作者 **杨帆 · 楊 帆 · Fan Yang, Ph.D.**

[开始游戏](https://fanyang-psy.github.io/psychology-quiz/) · [researchmap](https://researchmap.jp/fan.yang) · [Google Scholar](https://scholar.google.com/citations?user=OyVh94cAAAAJ)

[中文](https://fanyang-psy.github.io/psychology-quiz/play-zh.html) · [日本語](https://fanyang-psy.github.io/psychology-quiz/play-ja.html) · [English](https://fanyang-psy.github.io/psychology-quiz/play-en.html)

在 X 等平台分享时，请使用上面的对应语言链接。旧的 `ja.html`、`en.html`、`zh.html` 和 `?lang=` 链接仍可打开游戏。每种语言的分享图中都包含游戏名和玩法简介，方便在只显示图片的客户端阅读。切换语言不会重置作答进度。

如需重新生成分享图，在安装了 `@napi-rs/canvas`、Open Sans 和 Noto Sans CJK 字体的环境中运行 `node tests/build-previews.mjs`。运行 `node tests/preview.mjs` 可检查各入口的分享信息。

## 玩法与计分

从 10 个日常场景里选出最想追问的问题或最想开展的研究。每次点选立即进入下一题。用键盘时，可按 A、B、C 等字母键或对应数字键作答，左方向键返回。语言默认取自浏览器偏好列表，未匹配时显示英文。手动换语言保留本轮作答进度。

| 代码 | 中文 | 日本語 | English |
|---|---|---|---|
| C | 认知心理学 | 認知心理学 | Cognitive psychology |
| D | 发展心理学 | 発達心理学 | Developmental psychology |
| S | 社会心理学 | 社会心理学 | Social psychology |
| P | 人格心理学 | パーソナリティ心理学 | Personality psychology |
| L | 临床心理学 | 臨床心理学 | Clinical psychology |
| E | 教育心理学 | 教育心理学 | Educational psychology |

每道题有 3 个选项，按研究内容各对应一个方向。每个方向出现 5 次，每对方向在同一道题中出现 2 次。4 个场景涉及研究方法，每个方向在其中出现 2 次，搭配不同的方法。选择一次点亮一格。并列最高时，玩家从并列方向中再选一次，此选择只用于决定主结果。结果说明取自玩家实际选过的两个相关问题。

本测试仅供娱乐和参考，结果不一定能准确反映你的实际情况。六个方向的得分之和固定为 10，显示本次选择中的相对偏好。分数未经信效度检验，不能作为能力评估、职业筛选或临床判断的依据。

## 素材与隐私

游戏使用专门为本项目绘制的插图、依据作者提供的参考图绘制的头像、自制矢量图标和系统字体，无外部资源或付费 API 依赖。只在当前页面内存中处理作答，浏览器本地只记忆手动选择的界面语言。结果卡在本机生成，二维码只包含游戏入口。

## 维护

- 在静态 HTTP 服务器上打开本目录，无需构建。题目、计分、领域介绍和解释短语在 `quiz.js` 中，界面译文在 `words.js` 中。
- 在此目录执行 `node tests/quiz.mjs`（Node 22.7 及以上），遍历 59,049 条答题路径。`tests/layout.html` 可并排检查三种窄屏布局。
- 如迁移域名，请同步更新页面元数据、分享链接及 `card.js` 中预先生成的入口二维码。

## 延伸阅读

- [American Psychological Association · Psychology subfields](https://www.apa.org/education-career/guide/subfields)
- [APA Dictionary of Psychology · Personality psychology](https://dictionary.apa.org/personality-psychology)
- [APA · Clinical psychology](https://www.apa.org/ed/graduate/specialize/clinical)

题目和计分规则为本游戏原创。以上读物用来了解学科方向。
