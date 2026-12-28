---
title: "【转载】网页排版二十年：从《Web Design is 95% Typography》到现代界面字体排版指南"
description: "合集转载两篇跨越二十年的网页排版佳作：上篇为 Oliver Reichenstein 2006 年在 iA 发表的经典名篇《Web Design is 95% Typography》（逐段中英对照），下篇为 Cuvii 2026 年的现代数字界面《字体排版》实战笔记。"
publishDate: 2026-12-28T18:20:00+08:00
tags:
  - "转载"
  - "排版"
  - "Typography"
  - "前端"
  - "UI设计"
language: "Chinese / English"
bilingual: true
---

> **转载声明**：本文合集转载两篇主题一脉相承的网页字体排版文章，仅作个人学习与收藏整理，版权分别归原作者所有：
> 1. **上篇（中英对照）**：**Oliver Reichenstein** 于 2006 年 10 月 19 日在 **iA** 发表的经典文章 *Web Design is 95% Typography*，原文链接：[https://ia.net/topics/the-web-is-all-about-typography-period](https://ia.net/topics/the-web-is-all-about-typography-period)。可通过页面顶部切换条在「双语对照 / 仅英文 / 仅中文」间切换阅读。
> 2. **下篇（中文全文）**：**Cuvii** 的界面设计笔记《字体排版》（*Notes by Cuvii*），原文链接：[https://cuvii.dev/notes/zh/typography/](https://cuvii.dev/notes/zh/typography/)（原站包含丰富的实时交互演示，建议对照原网页体验）。

## <span class="bi-en">Part 1: Web Design is 95% Typography (iA, 2006)</span><span class="bi-sep"> · </span><span class="bi-zh">上篇：网页设计 95% 都是排版</span>

![95% Typography with Claude Garamond](https://static.ia.net/2006/10/95-Claude-Garamond-Typography.webp)

<div class="bi-en">

95% of the information on the web is written language. It is only logical to say that a web designer should get good training in the main discipline of shaping written information, in other words: Typography.

</div>
<div class="bi-zh">

互联网上 95% 的信息都是书面语言。合乎逻辑地说，网页设计师理应在塑造书面信息的核心学科上接受良好训练——换句话说，也就是**字体排版（Typography）**。

</div>

<div class="bi-en">

Back in 1969, Emil Ruder, a famous Swiss typographer, wrote on behalf of his contemporary print materials what we could easily say about our contemporary websites:

</div>
<div class="bi-zh">

早在 1969 年，著名瑞士排版大师埃米尔·鲁德（Emil Ruder）曾针对当时的印刷物写下过这样一段话，今天拿来形容当代网站也毫不违和：

</div>

<div class="bi-en">

> “Today we are inundated with such an immense flood of printed matter that the value of the individual work has depreciated, for our harassed contemporaries simply cannot take everything that is printed today. It is the typographer’s task to divide up and organize and interpret this mass of printed matter in such a way that the reader will have a good chance of finding what is of interest to him.”

</div>
<div class="bi-zh">

> “如今我们被铺天盖地的印刷品所淹没，以至于单部作品的价值都被稀释了——疲于奔命的现代人根本不可能消化今天印出来的所有内容。排版师的职责，就是将这海量的印刷品进行切分、组织与诠释，让读者有足够的机会找到自己真正感兴趣的东西。”

</div>

<div class="bi-en">

With some imagination (replace print with online) this sounds like the job description of a web designer. It is the web designer’s task “to divide up and organize and interpret this mass of printed matter in such a way that the reader will have a good chance of finding what is of interest to him”.

</div>
<div class="bi-zh">

稍微展开一点想象（把“印刷品”换成“网页内容”），这听起来简直就是网页设计师的岗位说明书。网页设计师的使命，正是“将海量信息进行切分、组织与诠释，让读者能够顺利找到自己真正感兴趣的内容”。

</div>

### <span class="bi-en">Micro-Typography vs Macro-Typography</span><span class="bi-sep"> · </span><span class="bi-zh">微观排版与宏观排版</span>

<div class="bi-en">

Typographers discern between macro-typography and micro-typography. Micro typography deals with detailed aspects of type and spacing, focusing on the readability of text:

- Tracking and Glyph-width
- Protrusion, margin kerning, or hanging punctuation
- Punctually increasing or decreasing word space
- Chunking words through word spacing or other white space

</div>
<div class="bi-zh">

排版师通常将排版区分为**宏观排版（Macro-typography）**与**微观排版（Micro-typography）**。微观排版处理字体与间距的细节，专注于文本本身的可读性：

- 字距（Tracking）与字形宽度（Glyph-width）
- 视觉出格、边距微调或标点悬挂（Hanging punctuation）
- 局部微调词距
- 通过词距或其他留白将词群分组

</div>

<div class="bi-en">

While micro typography is hard to control in format free, liquid medium as the Web, Macro typography covers many aspects of what we nowadays call Web [design](https://ia.net/dictionary/d/design):

- The Format: The basic dimensions within which we set type
- The Grid: Type size, proportion of columns
- The Hierarchy: How the different type sizes and the formatting relate to each other

</div>
<div class="bi-zh">

在网页这样没有固定版面、流动变化的媒介中，微观排版往往很难精确控制；而宏观排版则几乎涵盖了我们今天称之为“网页设计”的核心层面：

- **版式（The Format）**：编排文字的基础画幅与尺寸
- **网格（The Grid）**：字号体系与分栏比例
- **层级（The Hierarchy）**：不同字号与格式之间的主次关系

</div>

<div class="bi-en">

So to speak, web designers now do the job that typographers did 30 years ago:

> “Typography has one plain duty before it and that is to convey information in writing. No argument or consideration can absolve typography from this duty. A printed work which cannot be read becomes a product without purpose.”

</div>
<div class="bi-zh">

从某种意义上说，今天的网页设计师正在做 30 年前排版师做的工作：

> “排版面前只有一项朴素的职责，那就是以书面形式传达信息。任何辩解或考量都不能免除排版的这项职责。一件无法被阅读的印刷品，就是一件毫无意义的产品。”

</div>

<div class="bi-en">

Optimizing typography is optimizing readability, accessibility, usability(!), and overall graphic balance. Organizing blocks of text and combining them with pictures… Isn’t that what graphic designers, usability specialists, information architects do? So why is it such a neglected topic?

</div>
<div class="bi-zh">

优化排版，就是在优化可读性、无障碍性、可用性（！）以及整体的视觉平衡。组织文本块并将其与图片有机结合……这不正是平面设计师、可用性专家和信息架构师在做的事情吗？那为什么它却成了一个如此被忽视的话题？

</div>

### <span class="bi-en">Too Few Fonts? Resolution Too Low?</span><span class="bi-sep"> · </span><span class="bi-zh">字体太少？分辨率太低？</span>

<div class="bi-en">

The main—usually whiny—argument against typographical discipline online is that there are only few fonts available. The second argument is that the screen resolution is too low, which makes it hard to read pixelated or anti-aliased fonts in the first place.

</div>
<div class="bi-zh">

反对在网页上讲究排版纪律的第一个（通常也是最爱抱怨的）理由是：可用字体太少了。第二个理由则是屏幕分辨率太低，像素化或抗锯齿后的字体本身就很难读。

</div>

<div class="bi-en">

The argument that we do not have enough fonts at our disposition is as good as irrelevant: During the renaissance the typographer often had one font to work with, and yet this period produced some of the most beautiful typographical work.

</div>
<div class="bi-zh">

“手头可用字体不够多”这个理由几乎站不住脚：文艺复兴时期的排版师往往只有**一款**字体可用，可那个时代却诞生了人类历史上最美的一批排版杰作。

</div>

![Claude Garamond: Engellhoff-Berner Specimen showing the power of great typography](https://static.ia.net/2006/10/garamond-specimen.webp)

<div class="bi-en">

Typographers shouldn’t care too much what kind of fonts they have at their disposal. The choice of fonts shouldn’t be our major concern. We should use what is available and use it the best we can.

</div>
<div class="bi-zh">

排版师不应过度纠结手头有哪些字体。选字体不该是我们的首要焦虑——我们应该把手头已有的字体用到极致。

</div>

### <span class="bi-en">Choosing a Typeface Is Not Typography</span><span class="bi-sep"> · </span><span class="bi-zh">挑字体不等于做排版</span>

<div class="bi-en">

The second argument is not much better. Initially, the quality of printed letters was way worse than what we see on the screen nowadays. More importantly, if handled professionally, screen fonts are pretty well readable.

</div>
<div class="bi-zh">

第二个理由也没高明到哪去。印刷术刚诞生时，纸面铅字的清晰度远不如今天屏幕上的显示效果。更重要的是，只要处理得专业，屏幕字体的可读性其实已经相当出色。

</div>

<div class="bi-en">

Web design is not about picking great typefaces, it is how we use them. Which is a huge difference. Anyone can buy typefaces. Few can discern quality typefaces from poor choices. But only very few master typography.

</div>
<div class="bi-zh">

网页设计的关键不在于挑出多棒的字体，而在于**怎么使用它们**——这两者之间有着天壤之别。任何人都能花钱买到好字体，只有少数人能分辨字体的优劣，而真正精通排版的人更是凤毛麟角。

</div>

### <span class="bi-en">Treat Text as a User Interface</span><span class="bi-sep"> · </span><span class="bi-zh">把文字当作用户界面</span>

<div class="bi-en">

Yes, it can be annoying how different browsers and platforms render fonts. Yes, the low resolution issues make it hard to stay focused for more than five minutes. But, well, it is part of a web designer’s job to make sure that texts are easy and nice to read on all major browsers and platforms. Correct leading, word and letter spacing, active white space, and dosed use of color help readability. But that’s not quite it. A great web designer knows how to work with text not just as content, he treats text as a user interface:

</div>
<div class="bi-zh">

没错，不同浏览器和操作系统渲染字体的差异确实烦人；低分辨率屏幕也确实让人很难连续专注超过五分钟。但确保文字在所有主流浏览器和平台上都清晰好读，本来就是网页设计师的本职工作。恰当的行距、词距与字距、有意识的留白，以及克制的色彩运用都能提升可读性。但这还不够——优秀的网页设计师不仅把文字当作内容，更**把文字当作用户界面（User Interface）**来设计：

</div>

![Khoi Vinh’s website in October 2006](https://static.ia.net/2006/10/Khoi1.webp)

*2006 年的优秀排版示例：本文撰写时（2006 年 10 月）Khoi Vinh 的个人网站。*

![Screenshots from 2006, retaken in 2023 via archive.org](https://static.ia.net/2006/10/Khoi2.webp)

*好的排版不会过时：2023 年通过 [archive.org](https://web.archive.org/web/20061012171512/http://www.subtraction.com/archives/) 重新截取的 2006 年页面。*

<div class="bi-en">

Slightly more famous examples of [unornamental](https://en.wikipedia.org/wiki/Ornament_and_Crime) websites that treat text as interface are: [Google](https://www.google.com), [eBay](http://www.ebay.com), [craigslist](http://www.craigslist.org), [YouTube](https://www.youtube.com), [Flickr](http://www.flickr.com), Digg, [Reddit](http://reddit.com/search?q=typography), del.icio.us. Control over typography is not just a basic design necessity. Knowing how to treat text as a user interface is the key factor for successful Web design. Successful websites manage to create a [simple interface and a strong identity at the same time](https://ia.net/topics/the-interface-of-a-cheeseburger-2). But that’s another subject.

</div>
<div class="bi-zh">

更广为人知、几乎没有多余装饰而直接把文字当作界面的网站还有：Google、eBay、craigslist、YouTube、Flickr、Digg、Reddit、del.icio.us。驾驭排版不只是设计的基本功，懂得把文字当作用户界面，才是网页设计成功的关键。真正成功的网站能够同时做到**简洁的界面与鲜明的品牌识别度**——当然，那是另一个话题了。

</div>

<div class="bi-en">

*UPDATE: As it raised so many eyebrows, hands and questions I decided to write a [follow up](https://ia.net/topics/webdesign-is-95-typography-partii).*

</div>
<div class="bi-zh">

*后记：因为这篇文章引发了大量关注、讨论和质疑，我后来又写了一篇[续篇](https://ia.net/topics/webdesign-is-95-typography-partii)。*

</div>

### <span class="bi-en">Where to Start: Some Reading Tips</span><span class="bi-sep"> · </span><span class="bi-zh">从哪里开始：推荐书单</span>

<div class="bi-en">

- **The Elements of Typographic Style**: Renowned typographer Robert Bringhurst brings clarity to the art of typography with this masterful style guide. Perfect place to start your journey into the rabbit holes of typography.
- **Emil Ruder, Typographie**: Emil Ruder’s *Typography* is the timeless textbook from which generations of typographers and graphic designers have learned their fundamentals. Ruder, one of the great twentieth-century typographers, was a pioneer who abandoned the conventional rules of his discipline and replaced them with new rules that satisfied the requirements of his new typography.
- **Grid Systems** (Josef Müller-Brockmann): From a professional for professionals, here is the definitive word on using grid systems in graphic design. Though Müller-Brockmann first presented his interpretation of grid in 1961, this text is still useful today for anyone working in the latest computer-assisted design.
- **Grid Systems** (Kimberly Elam): Although grid systems are the foundation for almost all typographic design, they are often associated with rigid, formulaic solutions. However, the belief that all great design is nonetheless based on grid systems (even if only subverted ones) suggests that few designers truly understand the complexities and potential riches of grid composition. An excellent introduction by Kimberly Elam.
- **The Stroke** (Gerrit Noordzij): *The Stroke* puts forward a genuine theory of writing—that is, the concepts behind letters on the page, whether by pen, pencil, or brush. Starting from basic principles, Gerrit Noordzij begins with the white space that creates definition by surrounding letters. Then, using simple geometrical concepts, he describes in minute detail how the strokes of writing can be formed. Delightful.

</div>
<div class="bi-zh">

- **《字体排印风格要素》（*The Elements of Typographic Style*）**：著名排版大师 Robert Bringhurst 的传世指南，将字体排版的艺术阐释得清澈透亮，是踏入排版世界的绝佳起点。
- **埃米尔·鲁德《字体排印》（*Typographie*）**：几代排版师与平面设计师的经典教科书。作为 20 世纪最伟大的排版师之一，鲁德打破传统清规戒律，为“新字体排印学”建立了全新法则。
- **《平面设计中的网格系统》（*Grid Systems in Graphic Design*，Josef Müller-Brockmann）**：写给专业人士的权威之作。尽管首次出版于 1961 年，但对今天所有使用现代数字设计工具的人而言依然不过时。
- **《网格系统》（*Grid Systems*，Kimberly Elam）**：网格系统几乎是一切排版设计的基石，却常被误解为死板僵化。Kimberly Elam 这本极佳的入门书揭示了网格构图背后丰富的可能性。
- **《笔画》（*The Stroke*，Gerrit Noordzij）**：提出了真正的书写理论——无论使用钢笔、铅笔还是毛笔，纸面字母背后的构成逻辑是什么。作者从包围字母并赋予其定义的“留白”出发，用简洁的几何概念细致拆解了笔画的生成方式，读来妙趣横生。

</div>

---

## 下篇：字体排版（Notes by Cuvii, 2026）

2006 年，[Oliver Reichenstein](https://ia.net/about) 在 iA 发表了一篇文章，题为《[Web Design is 95% Typography](https://ia.net/topics/the-web-is-all-about-typography-period)》。

二十年后的今天，AI 已经能在浏览器里渲染三维场景、生成插画和动画，但数字产品里大部分信息还是靠文字传递。

其中有些信息，不用读字也能看出来。把一篇文章缩到看不清字，我们依然能认出标题和正文，分辨出新的一节从哪里开始。

### 字体排版与页面结构

还没开始逐字阅读，字迹与空白的分布就已经标出了页面的结构。标题标出起点，段落与留白区分出不同章节。

- **用距离区分归属**：相关的内容排得近，无关的区块隔得远。如果整页的行高和段距完全一样，扫视时就很难判断标题属于哪一段、新的一节从哪里开始。收紧标题下方、放宽标题上方，不用分隔线也能看出归属关系。就算去掉字号和颜色的差别，单凭留白比例也能辨认层级。
- **留白决定视觉密度**：字内、字间和行间的空白决定了整段文字的视觉密度。行高窄、字重大的段落退远看会显得偏深；放宽行高或降低字重，整块文字就会明显变浅。一行文字属于哪一组，常取决于离上下两行有多远。缩进和留白就能在版面上分出停顿。
- **行宽与阅读节奏**：在书籍排版中，页面上编排文字与图片的主体区域称为版心，四周的留白称为页边距。网页上的版心更灵活，正文保持适中宽度，穿插其中的图表可以排得更宽。一行排得越宽，目光从行尾折回左端跨越的距离也越远，换行时更容易串行。栏宽增加时，行高通常需要跟着放宽。
- **不同块面的视觉密度**：整页都用纯黑文字，缩到看不清字形，不同区块仍有明显的深浅差别——大标题笔画粗，在页首最醒目；连续多行正文看起来是一块均匀的灰面；短小的列表项右侧留白多，整体偏轻；章节之间的大段留白隔出明确停顿。不加图片、色块和装饰线，比例、间距与明暗就已经决定了页面的结构和阅读节奏。

### 排版与层级

排版的本质是信息传递和注意力分配。层级清晰的页面，读者还没开始阅读，一眼就能分清先看什么、略过什么。

字号、字重和颜色这些样式，以及缩进、位置和间距这些空间关系，主要用来建立层级，其次是塑造页面风格。这些手段不需要同时叠加——同一块区域里文字样式过多，处处都是强调，反而看不出重点。

很多时候，甚至不需要改动样式。即使标题与正文的字号、字重和颜色完全一致，只靠间距和缩进，两者依然能清楚分开。比如四级标题 `H4` 与正文同为 `15px`、字重同为 `600`（与正文加粗一致），只要标题上方留 `22px`、下方只留 `6px`，我们依然能一眼分辨出它是小标题。

我们很自然地会把距离较近的元素看作一组，设计里称之为**亲密性（Proximity）**。排版里常说的“内紧外松”，也是这个道理：比如设置面板里，每项设置的名称和说明只隔 `4px`，相邻两项之间隔开 `24px`，即使没有分隔线，也很容易看出每段说明对应哪个选项。

> 截至 2026 年 12 月，AI 写页面时还是喜欢大量用分隔线，算是典型的 AI slop。我在自己的 `AGENTS.md` 里禁用了分隔线，要求用间距来区分。

### 间距与阅读

#### 行宽（Measure）

在宽屏上读文章，如果文字铺满整个屏幕，换行时很容易看错行。所以通常会给正文设一个最大宽度，比如 `640px`——用 `16px` 的字号排中文，算下来一行大约能容纳 40 个汉字。

而英文字母宽窄不一，单凭字号就不太好估算一行能放多少个了。[Matthew Butterick](https://matthewbutterick.com/) 在《[Practical Typography](https://practicaltypography.com/line-length.html)》里给过一个简单的估算方法：**一行能排下两到三遍小写字母表，读起来就比较舒服。** 以 `16px` 的 Inter 为例，按这个方法算下来，正文宽度大约在 `450px` 到 `660px` 之间，换成 CSS 里的 `ch` 单位，大约是 `45ch` 到 `65ch`。

[Tailwind Typography](https://github.com/tailwindlabs/tailwindcss-typography/blob/e3714a3fe55551ce9d51eec4721183ed6b1d5cd1/src/styles.js#L1396) 用 [`65ch`](https://drafts.csswg.org/css-values-4/#font-relative-lengths)（`1ch` 取当前字体中数字「0」的步进宽度；多数英文字母比 0 窄，实际一行能排下的字符数通常会超过 65）控制英文正文的最大宽度，中文则可以用 [`40ic`](https://drafts.csswg.org/css-values-4/#font-relative-lengths)（`1ic` 取当前字体中汉字「水」的步进宽度，在大部分中文字体里与 `1em` 一样宽）。这样做的好处是，字号变了，行宽也会跟着变——比如字号从 `16px` 调到 `20px`，`40ic` 就从 `640px` 变成了 `800px`，一行依然能排下约 40 个汉字。

#### 行高（Line height）与字距（Tracking / Kerning）

一行字越长，视线从行尾往回扫的距离就越远。这时候上下两行如果挨得太近，就容易跳行，或者把刚读完的那行又读一遍。所以**行宽增加时，行高通常也要跟着调大**。

行高指的是相邻两行**基线**（多数西文字母如 a、e、x 底部对齐的参考线）之间的距离。像 `g`、`y`、`p`、`q`、`j` 这些字母，底部会伸到基线以下，这部分叫**降部（Descender）**（与之相对，像 `b`、`d`、`h` 顶部高出 x 字高的部分叫升部 Ascender）。如果容器设了 `overflow: hidden`，行高又压得太紧，降部就有可能被裁掉。

除了行宽，字号也会影响行高的取值。比如把行高固定在 `24px`，调大字号时，两条基线之间的距离没变，行间的留白就会变少。想让行高跟着字号一起变，可以把它写成字号的倍数；不过 `1.5` 倍行高用在 `15px` 正文上读起来很舒服，换成 `30px` 大标题，两行字就显得有点散了。

按字号调整时，除了调小大标题的行高，还可以收紧字母之间的距离，也就是**字距（Tracking）**（在 CSS 里用 `letter-spacing` 统一调整整段文字的字符间距）：

- **字号越大，字母间的空隙越显眼**：大标题可以设负字距（如 `letter-spacing: -0.03em`）。
- **全大写小标签**：原本就挨得很紧，稍微拉开一点反而更容易辨认（如 `letter-spacing: 0.09em`）。

与统一调整的 Tracking 不同，字体设计师根据字母形状为特定字母组合单独调整间距，叫做**字偶距（Kerning）**（比如 `AWAY` 里的 `A` 与 `Y`，或 `Today` 里大写 `T` 横画下方与小写 `o` 的微调）。

#### 版面灰度、可变字体与抗锯齿

字距和行高还会影响整段文字视觉上的深浅。有时候觉得正文的颜色有点深，稍微拉开字距，或是调大行高，看起来就淡了一些——字还是原来的颜色，只是字里行间多了些空白。这种深浅在排版里叫**版面灰度（Typographic color）**（这里的 color 指整块文字的视觉深浅，和色相无关；中文排印里也常称作版面黑度或墨色）。

如果行高和字距都已经调得很舒服了，正文看起来还是有点重，也可以试着把字重调低一些。不过有时候 `500` 稍显粗了些，换成 `400` 又觉得太细；像 Inter 这样的**可变字体（Variable font）**把字重、字宽等设计轴做进同一个字体文件，支持连续调节（页面用到多个字重时往往比分别下载多个静态文件更轻），比如 Linear 预设的正文字重用的就是 `450`（配合 `15px` 字号、`1.60` 行高、`-0.011em` 字距、`640px` 行宽、`12px` 段距）。

另外在 macOS 上，同样的 `16px` Inter、`400` 字重与完全相同的颜色，把 `-webkit-font-smoothing` 从默认 `auto` 改成 `antialiased`，整段文字也会明显淡一些。这是因为在 macOS 上 WebKit 分别控制[抗锯齿（Anti-aliasing）](https://github.com/WebKit/WebKit/blob/0ce4a04e4a141630bc7672ad9541af7f31eeeb41/Source/WebCore/platform/graphics/coretext/FontCoreText.cpp#L1346-L1358)和字体平滑，`antialiased` 关闭了字体平滑，使字母边缘过渡的灰色更接近底色，内部留白显得更大。

### 段落排版

英文通常在单词之间换行。遇到一个长单词，哪怕只差一个像素，也得整个移到下一行，原来的行尾就空出了一大截。左对齐时，每行末尾留白有多有少，段落右侧这条参差不齐的边缘，在排版里叫 **[Rag](https://goodrag.design/)**。行尾有点起伏很自然，比较显眼的是中间突然凹进去一块，或是连续几行越来越短排成了台阶。

行尾的起伏和浏览器的断行算法有关。浏览器通常采用[贪心算法（Greedy / first-fit）](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/)，每行尽量多排几个词，排不下再换到下一行，排好的行不会再回头调整。

左对齐的段落，空白都留在行尾；改成[两端对齐（`text-align: justify`）](https://www.w3.org/TR/css-text-3/#justification)后，空白会分散到单词之间。如果某一行单词很少、空格只有两三个，拉宽之后词距就会显得特别松——而且**如果某一行的词距明显偏大，问题往往出在上一行**（上一行多排了一个词，导致下一行少了一个词）。

针对网页上的常见断行问题，有几个实用手段：

- **不换行空格（`&nbsp;`）**：当需要两个词始终排在同一行时，把普通空格换成 `&nbsp;`，当前行放不下时会一起移到下一行。
- **`text-wrap: balance`**：解决标题分两行时长短悬殊，让[标题各行长度尽量接近](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style)。不过落地页上的大标题更建议按句意手动换行，尽量不拆开短语。
- **`text-wrap: pretty`**：避免段落最后一行只剩一个孤零零的词——排版里称为**孤字（Runt）**（也常被叫作 widow 或 orphan，但 CSS 里的 `widows` 和 `orphans` 属性管的是分页/分栏时被单独拆开的行），用 [`text-wrap: pretty`](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/) 让浏览器优化段落断行、减少孤字。

### 挑选字体

选择字体时经常遇到这种情况：官网上的样张很好看，用到自己的页面里总觉得哪里不对。字体官网的样张大多是超大字号的短标题，加上专门设计过的版面和配色，突出的是字形的个性；把一款字体用到正文或者 UI 上时，整段文字的疏密、深浅，以及整个页面的文字层级都会影响观感。

对于用在 UI 上的字体，还要注意小字号下的辨识度。在菜单、标签这类地方，大写 `I`、小写 `l` 和数字 `1` 容易混淆，`morning` 里的 `r` 和 `n` 挨在一起也容易看成 `m`。代码、快捷键和版本号这类需要对齐的内容，通常会用**等宽字体**（如果只想让比例字体里的数字对齐，可以改用 `font-variant-numeric: tabular-nums`）。

作者个人推荐的常用字体清单（做产品 UI 的话，Inter 和 Geist 都是很好的起点）：

- **无衬线体**：[Inter](https://rsms.me/inter/)、[Geist](https://vercel.com/font)、[Söhne](https://klim.co.nz/fonts/soehne/)、[Allo](https://allo.joshpuckett.me/)、[PP Neue Montreal](https://pangrampangram.com/products/neue-montreal)、[Suisse Int’l](https://www.swisstypefaces.com/fonts/suisse/)
- **衬线体**：[Halant](https://fonts.google.com/specimen/Halant)、[Lora](https://fonts.google.com/specimen/Lora)、[Newsreader](https://github.com/productiontype/Newsreader)、[Tiempos Text](https://klim.co.nz/fonts/tiempos-text/)、[PP Editorial New](https://pangrampangram.com/products/editorial-new)、[Season Mix](https://displaay.net/typeface/season)、[ABC Arizona Serif](https://abcdinamo.com/typefaces/arizona)、[Signifier](https://klim.co.nz/retail-fonts/signifier/)
- **等宽字体**：[Berkeley Mono](https://usgraphics.com/products/berkeley-mono)、[Söhne Mono](https://klim.co.nz/fonts/soehne-mono/)、[Paper Mono](https://paper.design/mono)、[Operator Mono](https://www.typography.com/fonts/operator/overview)、[MonoLisa](https://www.monolisa.dev/)

等宽字体和普通比例字体之间也有折中方案：写作软件 [iA Writer](https://ia.net/topics/a-typographic-christmas) 提供了三款字体——**Mono** 所有字母等宽（宽度 1）；**Duo** 将 `m` 和 `w` 放宽到 1.5；**Quattro** 在此基础上再把 `i` 和 `l` 收窄到 0.5，读长文时比纯等宽字体轻松不少。

### 字号与视觉大小

当我们谈论 `16px` 时，我们在谈论什么？**一个看不见的正方形。**

字体设计师绘制字形时，会以一个假想的正方形为基准，叫作**[字身框（em square）](https://learn.microsoft.com/en-us/typography/opentype/spec/ttch01#funits-and-the-em-square)**。在 CSS 里设成 `font-size: 16px`，浏览器就会按字身框边长为 `16px` 的比例缩放整套字形。字形在里面占多大由字体设计师决定，有些笔画甚至会超出方框。

英文看起来有多大，很大程度上取决于小写字母在这个正方形里占多高——从基线到小写字母 `x` 顶端的距离，叫 **x 字高（x-height）**。英文里常见的 `a`、`e`、`o` 也差不多这么高，所以即使字号相同，x 字高越大，整段文字看起来往往也越大。

例如同样设成 `16px`：
- **Inter** 的 x 字高约 `8.7px`
- **Atkinson Hyperlegible Next** 约 `7.9px`
- **Halant** 只有 `7.3px`
- **Newsreader** 约 `7.1px`

排在一起时 Inter 会明显大一号。正文里穿插行内代码时也很容易遇到类似问题：正文用 `16px` 的 Inter，行内代码如果也设成 `16px` 的 Paper Mono，等宽字体每个字符都比较宽，夹在正文里会显得偏大、偏重，把代码字号调小到 `14px` 视觉上就协调多了。**两种字体即使字号相同，视觉大小和版面灰度也可能差别很大。**

### 中英混排

#### 视觉大小与字重匹配

汉字和西文字母的字身框一样大，字形在框里所占的比例却不尽相同。两款独立设计的中西文字体混排在一起，即使字号相同，英文也常常显得偏小、偏低，或者笔画偏重。

思源宋体在设计时就专门[放大了内置的西文字形](https://github.com/adobe-fonts/source-han-serif/blob/release/SourceHanSerifReadMe.pdf#page=11)；Apple 中文官网用的 SF Pro SC 则反过来，[把汉字缩小了一点](https://skywt.cn/blog/apple-typography-details)。单独搭配一款西文字体时，也可以稍微把英文调大一点；如果放大后笔画偏粗，再跟着调低一点字重。

#### 中西文间距

汉字和英文、数字之间通常会留一点空隙，比如「已导出 3 个 PNG 文件」。按照 W3C《[中文排版需求](https://www.w3.org/TR/clreq/#mixed_text_composition_in_horizontal_writing_mode)》的建议，这点空隙不宜超过四分之一个汉字的宽度（日文横排里也有类似习惯，称为「[四分アキ](https://note.morisawa.co.jp/n/na6e9f79316a)」）。

- **手动加空格**：兼容性最好（[SkyWT](https://skywt.cn/blog/apple-typography-details) 研究发现 Apple 中文官网也是这么做的），但半角空格宽度随字体变化有时显得太宽，且复制文字时会一并带走。
- **CSS `text-autospace`**：CSS Text Level 4 属性，Chrome 140、Safari 18.4 和 Firefox 145 起都支持设为 `normal`（默认未开启），设置后浏览器会在汉字与英文、数字之间自动留出空隙，原文不用额外加空格。

#### 全角标点的视觉居中补偿

另一种空白来自全角标点本身。比如句号，虽然占了一个汉字的宽度，右边却空着大半个字。如果居中对齐的标题末尾有句号，这部分空白也会计入整行宽度，文字看起来就会稍微偏左。文案固定时，可以只按文字部分居中（约 `-0.5em` 补偿），让句号不计入居中宽度。

#### 中文断词与 `nowrap`

英文按空格在单词之间断行，中文几乎可以在任意两个汉字之间换行，一个完整的词经常在行尾被拆到两行里。不想让关键短词被拆开，可以给它加上 `white-space: nowrap`。

在《[Apple 官网排版细节鉴赏](https://skywt.cn/blog/apple-typography-details)》中，SkyWT 发现 Apple 官网教育页就针对宽屏、中屏和窄屏分别给「伙伴」「教育」「创造」等容易在行尾被拆开的词加了 `nowrap`；而且由于前面的词整体移到下一行，后面原本会被拆开的词有时会自然排到同一行，因此文案固定时建议从前往后按不同屏宽逐一检查。

如果是列表或用户输入等动态内容，给太多词加限制反而会让窄屏行尾空出一大片，交给浏览器默认换行就好——不过**数值和单位**最好留在同一行（比如 `128&nbsp;GB`），避免单位单独换到下一行。

### 字号体系

[Craft Agents](https://github.com/craft-ai-agents/craft-agents-oss) 的[字号体系（Type scale）](https://github.com/craft-ai-agents/craft-agents-oss/blob/4c7a8ea3b180574dd22ca99ff55d34bb4ea234a0/packages/ui/src/styles/tokens.css#L85-L103)很有意思：整个界面的绝大部分文字都集中在 `11px` 到 `16px` 之间，**每隔 `1px` 就分出一档**，用来区分快捷键、文件名（`12px`）、工具调用记录（`13px`，紧凑排布方便扫读）、面板标题（`14px`）和对话正文（`15px`，行高放宽到 `24px`）；再往上只有两档，`20px` 给设置页标题，`30px` 用在衬线大标题上。

对比来看：
- [Tailwind CSS](https://tailwindcss.com/docs/font-size) 在 `12px–16px` 之间默认只分了 `12px`、`14px`、`16px` 三档；
- [Linear](https://linear.app/) 常规字号是 `15px`，往下细分为 `13px`、`12px`、`11px` 三档。

像 Craft Agents 和 Linear 这样信息密集的产品界面，小字号往往需要分得更细。作者自己设计 UI 时，一般会先用 **`11px`、`13px`、`14px`、`15px`** 这四档把界面搭起来，再根据实际内容微调字号和行高。即便用的是同一款字体，文字排得紧凑些还是舒展些，也会直接影响一款产品的气质。

### 字体加载

打开网页时，偶尔会看到文字闪一下，这叫 **FOUT（Flash of Unstyled Text）**——在常见的 `font-display: swap` 策略下，浏览器先用系统后备字体渲染文字，等网页字体下载完成后再替换（与之相对的是 FOIT，加载完成前文字暂时空白）。

后备字体和网页字体的字宽往往不同，哪怕一行只差几个像素，也可能导致重新换行，引起**布局偏移（Layout Shift / CLS）**。优化方式包括：

1. **校准后备字体**：在 `@font-face` 里用 `size-adjust`、`ascent-override` 和 `descent-override` 校准后备字体的字宽和行高，让它尽量贴近网页字体（后两个属性 Safari 到 27.3 才支持，旧版本可用 `size-adjust` 调整字宽）。
2. **中文字体子集化与分片**：英文字体通常只有几十 KB，而中文字体动辄几 MB 到几十 MB。文案固定的页面可以按实际用到的字裁出**子集（Subset）**；内容常更新的网站则配合 `unicode-range` 按字符范围分片，让浏览器按需下载。
3. **避免单字触发整片下载**：哪怕只用到一个字，浏览器也会下载它所在的整个分片。例如双语网站的英文页，语言切换按钮里的「中」字如果用了中文网页字体，就会多下载一份字体文件——给这个按钮单独指定系统字体或做成 SVG，就能省掉这次网络请求。

### 自动化排版工具与参考资料

断行和字距细节逐段手动调整很花时间：左对齐段落作者使用了 [Good Rag](https://goodrag.design/)（把整段文字的断行、字距和词距放在一起计算，让行尾更匀称）；两端对齐段落也有类似工具 [Justif](https://github.com/lyallcooper/justif)，按整段计算断行以避免某一行词距被拉得过大。

#### 延伸参考资料

- [Summary of key rules](https://practicaltypography.com/summary-of-key-rules.html) — Matthew Butterick, *Practical Typography*
- [Web Typography](https://book.webtypography.net/) — Richard Rutter
- [Font size is useless; let’s fix it](https://tonsky.me/blog/font-size/) — Nikita Prokopov
- [Inter](https://rsms.me/inter/) — Rasmus Andersson
- [Invisible Work of Typography](https://anmoldeep.dev/writing/invisible-work-of-typography) — Anmoldeep
- [How browsers break lines](https://preetsuthar.me/writing/how-browsers-break-lines) — Preet Suthar
- [Better typography with text-wrap pretty](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/) — Jen Simmons, WebKit
- [中文排版需求](https://w3c.github.io/clreq/) — W3C
- [Apple 官网排版细节鉴赏](https://skywt.cn/blog/apple-typography-details) — SkyWT
