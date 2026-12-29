---
title: "【转载】字体排版（Notes by Cuvii）"
description: "全文转载 Cuvii 的现代界面《字体排版》深度笔记：从页面结构、亲密性与层级、行宽行高与字距、版面灰度与抗锯齿、段落断行、挑选字体、x 字高与视觉大小、中英混排细节、字号体系到字体加载与 CLS 优化。"
publishDate: 2026-12-28T18:20:00+08:00
tags:
  - "转载"
  - "排版"
  - "Typography"
  - "前端"
  - "UI设计"
language: "Chinese"
---

> **转载声明**：本文全文转载自 **Cuvii** 的界面设计笔记《字体排版》（*Notes by Cuvii*），原文链接：[https://cuvii.dev/notes/zh/typography/](https://cuvii.dev/notes/zh/typography/)。本文完整保留原文结构、正文与 26 张界面排版示意图，仅作个人学习与收藏整理，版权归原作者所有（原网页支持交互式滑块与参数切换，建议前往原站体验）。

2006 年，[Oliver Reichenstein](https://ia.net/about) 在 iA 发表了一篇文章，题为《[Web Design is 95% Typography](https://ia.net/topics/the-web-is-all-about-typography-period)》。

二十年后的今天，AI 已经能在浏览器里渲染三维场景、生成插画和动画，但数字产品里大部分信息还是靠文字传递。

其中有些信息，不用读字也能看出来。把一篇文章缩到看不清字，我们依然能认出标题和正文，分辨出新的一节从哪里开始。

![界面笔记·第一章：字体排版与页面结构](/images/posts/20261228-cuvii-typography/fig-00.png)

## 排版与层级

排版的本质是信息传递和注意力分配。层级清晰的页面，读者还没开始阅读，一眼就能分清先看什么、略过什么。

字号、字重和颜色这些样式，以及缩进、位置和间距这些空间关系，主要用来建立层级，其次是塑造页面风格。

这些手段不需要同时叠加。同一块区域里文字样式过多，处处都是强调，反而看不出重点。

很多时候，甚至不需要改动样式。即使标题与正文的字号、字重和颜色完全一致，只靠间距和缩进，两者依然能清楚分开。

![用间距、字重、颜色与字号建立层级](/images/posts/20261228-cuvii-typography/fig-01.png)

把上面图里的字号、字重和颜色都打开，四级标题 `Handoff checklist` 的字号和正文一样都是 `15px`，字重也和正文里加粗的 `review three things` 相同，但我们依然能一眼分辨出它是小标题。因为上下间距不一样：标题上方是 `22px`，下方只有 `6px`。

我们很自然地会把距离较近的元素看作一组，设计里称之为亲密性（Proximity）。

排版里常说的内紧外松，也是这个道理。比如下面的设置面板，每项设置的名称和说明只隔 `4px`，相邻两项之间隔开 `24px`，即使没有分隔线，也很容易看出每段说明对应哪个选项。

![分组间距与亲密性示意](/images/posts/20261228-cuvii-typography/fig-02.png)

截至 2026 年 12 月，AI 写页面时还是喜欢大量用分隔线，算是典型的 AI slop。我在自己的 `AGENTS.md` 里禁用了分隔线，要求用间距来区分。

## 间距与阅读

在宽屏上读文章，如果文字铺满整个屏幕，换行时很容易看错行。所以我会给正文设一个最大宽度，比如 `640px`。用 `16px` 的字号排中文，算下来一行大约能容纳 40 个汉字。

而英文字母宽窄不一，单凭字号就不太好估算一行能放多少个了。[Matthew Butterick](https://matthewbutterick.com/) 在[《Practical Typography》](https://practicaltypography.com/line-length.html)里给过一个简单的估算方法。一行能排下两到三遍小写字母表，读起来就比较舒服。

以 `16px` 的 Inter 为例，按这个方法算下来，正文宽度大约在 `450px` 到 `660px` 之间，换成 CSS 里的 `ch` 单位，大约是 `45ch` 到 `65ch`。

![行宽与小写字母表估算示意](/images/posts/20261228-cuvii-typography/fig-03.png)

[Tailwind Typography](https://github.com/tailwindlabs/tailwindcss-typography/blob/e3714a3fe55551ce9d51eec4721183ed6b1d5cd1/src/styles.js#L1396) 用 [`65ch`](https://drafts.csswg.org/css-values-4/#font-relative-lengths)（`1ch` 取当前字体中数字「0」的步进宽度；多数英文字母比 0 窄，实际一行能排下的字符数通常会超过 65）控制英文正文的最大宽度，中文则可以用 [`40ic`](https://drafts.csswg.org/css-values-4/#font-relative-lengths)（`1ic` 取当前字体中汉字「水」的步进宽度；在大部分中文字体里，`1ic` 和 `1em` 一样宽）。这样做的好处是，字号变了，行宽也会跟着变。比如字号从 `16px` 调到 `20px`，`40ic` 就从 `640px` 变成了 `800px`，一行依然能排下约 40 个汉字。

一行字越长，视线从行尾往回扫的距离就越远。这时候上下两行如果挨得太近，就容易跳行，或者把刚读完的那行又读一遍。所以行宽增加时，行高通常也要跟着调大。

行高（Line height）指的是相邻两行基线（多数西文字母如 a、e、x 底部对齐的参考线）之间的距离。像 `g`、`y`、`p`、`q`、`j` 这些字母，底部会伸到基线以下，这部分叫降部（Descender；与之相对，像 `b`、`d`、`h` 顶部高出 x 字高的部分叫升部 Ascender）。如果容器设了 `overflow: hidden`，行高又压得太紧，降部就有可能被裁掉。

![降部被裁掉与完整显示对比](/images/posts/20261228-cuvii-typography/fig-04.png)

除了行宽，字号也会影响行高的取值。比如把行高固定在 `24px`，调大字号时，两条基线之间的距离没变，行间的留白就会变少。

想让行高跟着字号一起变，可以把它写成字号的倍数。下面的正文和大标题都用了 `1.5` 倍行高。这个比例用在正文上读起来很舒服，换成大标题，两行字就显得有点散了。

![统一间距与按字号调整行高字距对比](/images/posts/20261228-cuvii-typography/fig-05.png)

切换到按字号调整后，大标题的两行字靠得更近了，每一行也短了一点。因为在调小行高的同时，我还收紧了字母之间的距离，也就是字距（Tracking；在 CSS 里用 `letter-spacing` 统一调整整段文字的字符间距，和只调特定字母对的字偶距 Kerning 不同）。

字号越大，字母间的空隙越显眼，所以我把大标题的 `letter-spacing` 设成了 `-0.03em`。小标签用的是全大写字母，原本就挨得很紧，稍微拉开一点反而更容易辨认，图里用的是 `0.09em`。

![SPACE 字距调整示意](/images/posts/20261228-cuvii-typography/fig-06.png)

调整 `SPACE` 的字距时，每个字母的间隔都会跟着一起变。但有时候，我们只想调整其中两个字母之间的距离。

比如下面的 `AWAY`，两个 A 后面分别跟着 W 和 Y。W 左边的一笔一直斜到底，Y 的两笔在中间交会，左下方就多出了一块空白。试着把 Y 往左挪一点，看看整个词是不是更紧凑了。

字体设计师会根据字母形状，为特定的字母组合单独调整间距，这叫字偶距（Kerning；比如 `Today` 里的大写 T 横画下方空着一块，把小写 o 往左挪一点，整个词看起来会更紧凑）。

![AWAY 字偶距示意](/images/posts/20261228-cuvii-typography/fig-07.png)

字距和行高还会影响整段文字视觉上的深浅。有时候觉得正文的颜色有点深，稍微拉开字距，或是调大行高，看起来就淡了一些。字还是原来的颜色，只是字里行间多了些空白。这种深浅在排版里叫版面灰度（Typographic color；这里的 color 指整块文字的视觉深浅，和色相无关，中文排印里也常称作版面黑度或墨色）。

如果行高和字距都已经调得很舒服了，正文看起来还是有点重，也可以试着把字重调低一些。

不过，有时候 `500` 稍显粗了些，换成 `400` 又觉得太细。像 Inter 这样的可变字体（Variable font；把字重、字宽等设计轴做进同一个字体文件，支持连续调节，页面用到多个字重时往往比分别下载多个静态文件更轻），可以在这两档之间自由调整粗细。比如下面的 Linear 预设，正文字重用的就是 `450`。

![Linear Issue 描述排版参数与 Inter Variable 可变字体示意](/images/posts/20261228-cuvii-typography/fig-08.png)

下面这两段文字，右边的看起来淡一些。两边用的都是 `16px` 的 Inter，字重也都是 `400`，连文字颜色都一样。

我在 macOS 上截这两张图时，只改了 `-webkit-font-smoothing` 的值。切换到深色背景，再看看 `town` 里的 `o` 和 `w`。

![macOS 下 auto 与 antialiased 字体平滑对比](/images/posts/20261228-cuvii-typography/fig-09.png)

放大了看，`o` 的圆弧和 `w` 的斜线边缘都有深浅不一的灰色像素。有了这些过渡色，在原来的字号下就不太看得出锯齿了。这种处理叫[抗锯齿](https://github.com/WebKit/WebKit/blob/0ce4a04e4a141630bc7672ad9541af7f31eeeb41/Source/WebCore/platform/graphics/coretext/FontCoreText.cpp#L1346-L1358)（Anti-aliasing；在 macOS 上，WebKit 分别控制抗锯齿和字体平滑，`antialiased` 只关闭了字体平滑）。

左边用的是默认值 `auto`，也做了抗锯齿处理。右边改成 `antialiased` 后，`o` 内圈的灰色更接近底色，中间的空白也就显得大了一点。

## 段落排版

英文通常在单词之间换行。遇到一个长单词，哪怕只差一个像素，也得整个移到下一行，原来的行尾就空出了一大截。

左对齐时，每行末尾的留白有多有少，段落右侧这条参差不齐的边缘，在排版里叫 [Rag](https://goodrag.design/)。行尾有点起伏很自然，比较显眼的是中间突然凹进去一块，或是连续几行越来越短，排成了台阶。

行尾的起伏和浏览器的断行算法有关。浏览器通常采用[贪心算法](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/)（Greedy；WebKit 团队也称这种逐行断开的方式为 first-fit，CSS 规范允许浏览器自行选择默认的断行算法），每行尽量多排几个词，排不下再换到下一行，排好的行不会再回头调整。

![your 换行前后的留白对比](/images/posts/20261228-cuvii-typography/fig-10.png)

*点按卡片，比较 your 换行前后的留白。*

不过，有时回头调整一下，效果会好很多。比如上图中，第二行放不下 automatically，但放得下第一行末尾的 your。把 your 移到第二行，前两行的留白就均匀了许多。

左对齐的段落，空白都留在行尾。改成[两端对齐](https://www.w3.org/TR/css-text-3/#justification)（`text-align: justify`）后，段落右侧也会对齐，这些空白会分散到单词之间。像 `device. Changes will sync` 这一行，一共只有三个空格，拉宽之后就显得特别松。

![左对齐、逐行断开两端对齐与整段断行两端对齐对比](/images/posts/20261228-cuvii-typography/fig-11.png)

*调整行宽，比较两种两端对齐方式下词与词之间的空隙。*

浏览器逐行断开时，每一行都会尽量排满。上一行多排一个词，下一行就可能少一个词，词距也会被拉得更宽。所以如果某一行的词距明显偏大，问题可能出在上一行。

印刷品的版面尺寸固定，遇到这种情况可以逐行微调字距和词距，也可以手动换行。网页要适配多种屏幕尺寸，逐行调整的难度就高了很多。

有时候，我们只需要两个词排在同一行，具体是哪一行并不重要。这时可以把两个词之间的普通空格换成不换行空格（`&nbsp;`）。两个词就成了一个整体，当前行放不下时，会一起移到下一行。

![手动换行 br 与不换行空格 nbsp 对比](/images/posts/20261228-cuvii-typography/fig-12.png)

不换行空格需要手动添加，另一些断行问题可以由浏览器自动处理。比如标题或正文的最后一行只剩一个词，也就是排版里说的孤字（Runt；也常被叫作 widow 或 orphan，但 CSS 里的 `widows` 和 `orphans` 属性管的是分页和分栏时被单独拆开的行），用 CSS 的 `text-wrap` 就可以让浏览器根据行宽调整断行位置。

![text-wrap: balance 与 pretty 效果对比](/images/posts/20261228-cuvii-typography/fig-13.png)

*同样的行宽，留意 photos 和 itself 前面多了哪些词。*

标题分成两行时，我更喜欢上下两行差不多长，所以通常会用 [`text-wrap: balance`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style)（让标题各行的长度尽量接近）。

但如果是落地页上的标题，我会按句意换行，尽量不把一个短语拆开。两句话即使一长一短，也可以各占一行。

![落地页标题按句意换行与两行等长对比](/images/posts/20261228-cuvii-typography/fig-14.png)

正文对断行的要求没那么高，最后一行短一些也很自然，用 [`text-wrap: pretty`](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/)（优化段落断行，减少孤字）尽量避免孤字就好。

## 挑选字体

选择字体时经常遇到这种情况：官网上的样张很好看，用到自己的页面里总觉得哪里不对。

字体官网的样张大多是超大字号的短标题，加上专门设计过的版面和配色，突出的是字形的个性。把一款字体用到正文或者 UI 上时，整段文字的疏密、深浅，以及整个页面的文字层级都会影响观感。

对于用在 UI 上的字体，还要注意小字号下的辨识度。在菜单、标签这类地方，大写 `I`、小写 `l` 和数字 `1` 容易混淆，`morning` 里的 `r` 和 `n` 挨在一起也容易看成 `m`。代码、快捷键和版本号这类需要对齐的内容，通常会用等宽字体（每个字符占相同宽度的字体；如果只想让比例字体里的数字对齐，可以改用 `font-variant-numeric: tabular-nums`）。

以下是我个人很喜欢的几款字体。做产品 UI 的话，Inter 和 Geist 都是很好的起点。

- 无衬线体：[Inter](https://rsms.me/inter/)、[Geist](https://vercel.com/font)、[Söhne](https://klim.co.nz/fonts/soehne/)、[Allo](https://allo.joshpuckett.me/)、[PP Neue Montreal](https://pangrampangram.com/products/neue-montreal)、[Suisse Int’l](https://www.swisstypefaces.com/fonts/suisse/)
- 衬线体：[Halant](https://fonts.google.com/specimen/Halant)、[Lora](https://fonts.google.com/specimen/Lora)、[Newsreader](https://github.com/productiontype/Newsreader)、[Tiempos Text](https://klim.co.nz/fonts/tiempos-text/)、[PP Editorial New](https://pangrampangram.com/products/editorial-new)、[Season Mix](https://displaay.net/typeface/season)、[ABC Arizona Serif](https://abcdinamo.com/typefaces/arizona)、[Signifier](https://klim.co.nz/retail-fonts/signifier/)
- 等宽字体：[Berkeley Mono](https://usgraphics.com/products/berkeley-mono)、[Söhne Mono](https://klim.co.nz/fonts/soehne-mono/)、[Paper Mono](https://paper.design/mono)、[Operator Mono](https://www.typography.com/fonts/operator/overview)、[MonoLisa](https://www.monolisa.dev/)

![精选字体搭配预览](/images/posts/20261228-cuvii-typography/fig-15.png)

等宽字体和普通的比例字体之间，也有一些折中的做法。写作软件 [iA Writer](https://ia.net/topics/a-typographic-christmas) 提供了三款字体，主要区别在于字宽。Mono 里所有字母等宽，`i` 和 `m` 占一样的宽度。Duo 里 `m` 和 `w` 更宽一些，Quattro 又在此基础上收窄了 `i` 和 `l`，读长文时比纯等宽字体轻松不少。

![iA Writer Mono / Duo / Quattro 字宽对比](/images/posts/20261228-cuvii-typography/fig-16.png)

*以标准字符宽度为 1：Duo 将 m 和 w 放宽到 1.5，Quattro 再将 i 和 l 收窄到 0.5。*

## 字号与视觉大小

当我们谈论 `16px` 时，我们在谈论什么？

一个看不见的正方形。

字体设计师绘制字形时，会以一个假想的正方形为基准，叫作[字身框](https://learn.microsoft.com/en-us/typography/opentype/spec/ttch01#funits-and-the-em-square)（em square；在 CSS 里设成 `font-size: 16px`，浏览器就会按字身框边长为 `16px` 的比例缩放整套字形）。字号指的就是这个正方形的边长。字形在里面占多大，由字体设计师决定，有些笔画甚至会超出方框。

![16px 字身框中不同字体的实际占比](/images/posts/20261228-cuvii-typography/fig-17.png)

英文看起来有多大，很大程度上取决于小写字母在这个正方形里占多高。从基线到小写字母 `x` 顶端的距离，叫 x 字高（x-height）。英文里常见的 `a`、`e`、`o` 也差不多这么高，所以即使字号相同，x 字高越大，整段文字看起来往往也越大。

![Inter 与 Newsreader 的 x 字高占比示意](/images/posts/20261228-cuvii-typography/fig-18.png)

*同字号下，基线到小写 x 顶端的高度就是 x 字高；切换字体可以看到这段高度占比的变化。*

比如同样设成 `16px`，Inter 的 x 字高约 `8.7px`，Halant 只有 `7.3px`，排在一起时 Inter 会明显大一号。把下面的图切到对齐 x 字高，另外几款字体的字号会相应调大，四行文字的视觉大小就接近了。

![四款字体在统一 16px 与对齐 x 字高下的对比](/images/posts/20261228-cuvii-typography/fig-19.png)

*对齐 x 字高后，四行文字看起来大小更接近，整行宽度仍有差别。*

正文里穿插行内代码时，也很容易遇到类似的问题。比如正文用 `16px` 的 Inter，行内代码如果也设成 `16px` 的 Paper Mono，等宽字体每个字符都比较宽，夹在正文里会显得偏大、偏重。把代码字号调小到 `14px`，视觉上就更协调了。两种字体即使字号相同，视觉大小和版面灰度也可能差别很大。

![16px 正文与行内代码字号搭配示意](/images/posts/20261228-cuvii-typography/fig-20.png)

*拖动滑块调整行内代码字号，感受它在什么尺寸下与 16px 正文最接近。*

## 中英混排

中文字体里一般都自带一套西文字母和数字。像下面这行「导出 PNG 文件」，既可以全部用思源黑体，也可以把里面的英文单独换成 Inter 或 Geist。

![思源黑体与 Inter/Geist 中英混排基线与顶边对比](/images/posts/20261228-cuvii-typography/fig-21.png)

汉字和西文字母的字身框一样大，字形在框里所占的比例却不尽相同。两款独立设计的中西文字体混排在一起，即使字号相同，英文也常常显得偏小、偏低，或者笔画偏重。

思源宋体在设计时，就专门[放大了内置的西文字形](https://github.com/adobe-fonts/source-han-serif/blob/release/SourceHanSerifReadMe.pdf#page=11)；Apple 中文官网用的 SF Pro SC 则反过来，[把汉字缩小了一点](https://skywt.cn/blog/apple-typography-details)。单独搭配一款西文字体时，也可以稍微把英文调大一点；如果放大后笔画偏粗，再跟着调低一点字重。

除了字号和字重，中英文之间的间距也会影响混排效果。汉字和英文、数字之间通常会留一点空隙，比如「已导出 3 个 PNG 文件」。

按照[《中文排版需求》](https://www.w3.org/TR/clreq/#mixed_text_composition_in_horizontal_writing_mode)的建议，这点空隙不宜超过四分之一个汉字的宽度。日文横排里也有类似的习惯，留四分之一个全角字符，称为「[四分アキ](https://note.morisawa.co.jp/n/na6e9f79316a8)」。

在网页上，最简单的做法就是敲个空格。[SkyWT](https://skywt.cn/blog/apple-typography-details) 在研究 Apple 中文官网的排版时发现，Apple 也是这么做的。有些页面偶尔还会漏掉一两个空格，他猜测这些空格是编辑文案时手动加上去的。

手动加空格的好处是不用考虑浏览器的兼容性。不过，半角空格的宽度取决于所用的字体，有时一个空格就显得太宽了。而且空格本身也是文案的一部分，复制文字时会一并带走。

现在也可以用 CSS 的 `text-autospace`（CSS Text Level 4 属性，控制汉字与西文字母、数字之间的自动留白，常用值为 `normal` 或 `no-autospace`）来处理这段间距。Chrome 140、Safari 18.4 和 Firefox 145 起都可以把它设为 `normal`，只是默认没有开启。设置之后，浏览器会在汉字和英文、数字之间自动留出空隙，原文里不用额外加空格。

另一种空白来自全角标点本身。比如句号，虽然占了一个汉字的宽度，右边却空着大半个字。如果标题末尾有一个句号，居中对齐时，这部分空白也会计入整行的宽度，所以文字看起来会稍微偏左。

![全角句号居中时的视觉重心偏移与 -0.5em 视觉补偿](/images/posts/20261228-cuvii-typography/fig-22.png)

文案固定时，可以只按文字部分居中，句号不计入居中宽度。很考验 div 居中的熟练度。

除了字形和空白，中文在换行上也和英文不同。英文按空格在单词之间断行，中文几乎可以在任意两个汉字之间换行，排到行尾时，一个完整的词经常会被拆到两行里。

不想让一个词被拆开，可以给它加上 `white-space: nowrap`。Apple 官网教育页的一段中文文案里，「伙伴」「教育」「创造」等几个词就是这样处理的。

在[《Apple 官网排版细节鉴赏》](https://skywt.cn/blog/apple-typography-details)里，[SkyWT](https://skywt.cn/) 去掉了这些样式，按原页面在不同屏幕下的宽度重新排版，发现宽屏下的「伙伴」「创造」和中屏下的「教育」「发挥」，正好都会在行尾被拆开。

窄屏下还有个有意思的细节。「伙伴」「建立」和「每个人」都会被拆开，其中只有「建立」没有加 `nowrap`。因为前面的「伙伴」整个移到下一行后，后面几行的断行位置也跟着变了，「建立」两个字刚好排在了同一行。

![中文自然换行与 white-space: nowrap 保护词语效果对比](/images/posts/20261228-cuvii-typography/fig-23.png)

*拖动卡片左右边缘调整宽度，对比自然换行与保护词语下的断行效果。*

文案固定时，可以在宽屏、中屏和窄屏下各看一遍，从前往后调整。每给一个词加上 `nowrap`，都可以再看看后面几行的变化，有些词可能已经不需要单独处理了。

列表和用户输入的内容经常变化，给太多词加上限制，窄屏上行尾反而容易空出一大片，交给浏览器默认换行就好。

不过，数值和单位最好还是留在同一行。比如「128 GB」，中间用不换行空格 `&nbsp;` 连接，就能避免 `GB` 单独换到下一行。

## 字号体系

[Craft Agents](https://github.com/craft-ai-agents/craft-agents-oss) 是我非常喜欢的一款桌面端产品，它的[字号体系（Type scale）](https://github.com/craft-ai-agents/craft-agents-oss/blob/4c7a8ea3b180574dd22ca99ff55d34bb4ea234a0/packages/ui/src/styles/tokens.css#L85-L103)很有意思。整个界面的绝大部分文字都集中在 `11px` 到 `16px` 之间，每隔 `1px` 就分出一档，用来区分快捷键、文件名、工具调用、面板标题和对话正文。再往上只有两档，`20px` 给设置页标题，`30px` 用在衬线大标题上。

![Craft Agents 对话界面中 12px/13px/14px/15px 四档字号分工](/images/posts/20261228-cuvii-typography/fig-24.png)

*同一个 Craft Agents 对话界面里，相邻的四个字号各有分工：12px 给标签和文件名，13px 给工具调用记录，14px 给面板标题，15px 给气泡与回答正文。*

图里的同一条回复中，工具调用记录用的是 `13px`，排得比较紧凑，方便快速扫读。下面的回答往往有好几段，字号用 `15px`，行高也从 `18px` 放宽到 `24px`。

同样在 `12px` 到 `16px` 之间，[Tailwind CSS](https://tailwindcss.com/docs/font-size) 默认分了 `12px`、`14px` 和 `16px` 三档，Craft Agents 则分了五档。

[Linear](https://linear.app/) 的做法也比较接近，常规字号是 `15px`，往下还有 `13px`、`12px` 和 `11px` 三档，而 Tailwind CSS 在 `15px` 以下只有 `14px` 和 `12px` 两档。

像 Craft Agents 和 Linear 这样信息密集的界面，小字号往往需要分得更细一些。

我自己设计 UI 时，一般会先用 `11px`、`13px`、`14px` 和 `15px` 这四档把界面搭起来，再根据实际内容微调字号和行高。即便用的是同一款字体，文字排得紧凑些还是舒展些，也会影响一款产品的气质。

## 字体加载

打开网页时，偶尔会看到文字闪一下，这种现象叫 FOUT（Flash of Unstyled Text；在常见的 `font-display: swap` 策略下，浏览器会先用后备字体渲染文字，等网页字体下载完成后再替换，切换瞬间的闪烁就是 FOUT，与之相对的是 FOIT，即字体加载完成前文字暂时空白）。这是因为浏览器先用系统自带的后备字体显示了文字，等网页字体下载好后再切换过去。

后备字体和网页字体的字宽往往有所不同，哪怕一行文字的宽度只差几个像素，也可能导致重新换行，引起布局偏移（Layout Shift）。

![后备字体 Georgia 切换至网页字体 Newsreader 引起的 24px 布局偏移](/images/posts/20261228-cuvii-typography/fig-25.png)

*相同宽度下，后备字体 Georgia 略宽，加载前标题多折了一行；网页字体 Newsreader 加载完成后回到一行，正文随之上移 24px。*

要减少这种布局偏移（对应 Core Web Vitals 中的 CLS 指标，用来衡量页面加载期间内容意外位移的幅度），可以在 `@font-face` 里用 `size-adjust`、`ascent-override` 和 `descent-override` 校准后备字体的字宽和行高，让它尽量贴近网页字体。后面这两个 Safari 支持得比较晚，到 27.3 才加上，旧版本只能用 `size-adjust` 调整字宽。虽然单个字母的宽窄还会有细微差别，但已经能明显减少重新换行和布局偏移。

英文字体通常只有几十 KB，加载很快，难点主要在更换字体时的布局偏移；中文字体动辄几 MB 到几十 MB，整包加载会慢很多。

如果是落地页、文档页这类文案固定的页面，可以按实际用到的字裁出子集（Subset）来减小体积；内容经常更新的网站，则可以配合 `unicode-range`（`@font-face` 描述符，声明一份字体文件覆盖的码位范围，页面出现对应字符时浏览器才会下载该分片）按字符范围分片，让浏览器按需下载。

不过，哪怕只用到一个字，浏览器也会下载它所在的整个分片。比如双语网站的英文页面，语言切换按钮里的「中」字如果用了中文网页字体，就会多下载一份字体文件。给这个按钮单独指定系统字体，或者做成 SVG，就能省掉这次网络请求。

## 最后

断行和字距这些细节，逐段手动调整很花时间。左对齐的段落，我用的是 [Good Rag](https://goodrag.design/)，它会把整段文字的断行、字距和词距放在一起调整，让行尾更匀称。这一章里的不少断行，就是用它的引擎提前算好的。

两端对齐的段落也有类似的工具，比如 [Justif](https://github.com/lyallcooper/justif)，同样是按整段来计算断行，避免某一行的词距被拉得过大。

## 参考资料

- [Summary of key rules](https://practicaltypography.com/summary-of-key-rules.html) — Matthew Butterick, *Practical Typography*
- [Web Typography](https://book.webtypography.net/) — Richard Rutter
- [Font size is useless; let’s fix it](https://tonsky.me/blog/font-size/) — Nikita Prokopov
- [Inter](https://rsms.me/inter/) — Rasmus Andersson
- [Invisible Work of Typography](https://anmoldeep.dev/writing/invisible-work-of-typography) — Anmoldeep
- [How browsers break lines](https://preetsuthar.me/writing/how-browsers-break-lines) — Preet Suthar
- [Better typography with text-wrap pretty](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/) — Jen Simmons, WebKit
- [中文排版需求](https://w3c.github.io/clreq/) — W3C
- [Apple 官网排版细节鉴赏](https://skywt.cn/blog/apple-typography-details) — SkyWT
