---
title: "【转载】当智能体替你干活时，如何保持批判性思维（中英对照）"
description: "转载并中英对照翻译 Addy Osmani 长文《Critical thinking when agents do the work》：从认知卸载、听从到认知投降的光谱，剖析 AI 智能体工作流下的认知债务、验证习惯、编排税与监督悖论。"
publishDate: 2026-12-02T16:00:00+08:00
tags:
  - "转载"
  - "AI"
  - "Agent"
  - "批判性思维"
  - "软件工程"
language: "Chinese / English"
bilingual: true
---

> **转载声明**：本文转载并翻译自 **Addy Osmani（[@addyosmani](https://x.com/addyosmani)）** 于 2026 年 11 月发表的 X Article 原创长文，原文标题 *Critical thinking when agents do the work*，原文链接：[https://x.com/addyosmani/status/2117512471930167377](https://x.com/addyosmani/status/2117512471930167377)。本文采用逐段中英对照排版（可在顶部切换「双语对照 / 仅中文 / 仅英文」），仅作个人学习与收藏整理，版权归原作者所有。

<div class="bi-en">

Back in the day, critical thinking was taught as approaching new info with humble curiosity and a healthy dose of skepticism - take in different views, form your own opinion. Still true, but increasingly, nothing in my day-to-day forces critical thinking on me now that so much of my work runs through agents. For the engineers and product people who have fully bought into agentic workflows (running multiple sessions in parallel and expecting the models to improve), I'm here to say: I'm a big fan of these tools. I'm not writing this to advocate for less agentic workflows.

</div>
<div class="bi-zh">

过去我们学到的批判性思维，是指带着谦逊的好奇心和适度的怀疑去接触新信息——兼听不同观点，形成自己的判断。这至今依然成立；但随着越来越多日常工作交给了智能体，现实中几乎已经没有什么东西会**倒逼**我进行批判性思考了。对那些已经全面拥抱智能体工作流（同时并行多个会话、并期待模型持续变强）的工程师和产品人，我想先表个态：我非常喜欢这些工具，写这篇文章并不是为了劝大家少用智能体工作流。

</div>

<div class="bi-en">

My goal is to help you maintain critical thinking in a world where it's easy to offload anything to an agent.

</div>
<div class="bi-zh">

我的目标，是帮助你在“几乎什么都能轻松外包给智能体”的世界里，依然守住批判性思维。

</div>

<div class="bi-en">

In the past, most of our cognitive and aesthetic processing happened in the space between question and answer. That space is now measured in seconds. The more you use agentic workflows, the more difficult it becomes (though not in the way I think people expected): as the models improve, the percentage of obvious errors is lower. Many (most?) outputs will be well-written and mostly correct, but they won't demand a second look.

</div>
<div class="bi-zh">

过去，我们大部分认知加工与审美判断，都发生在“提出问题”和“得到答案”之间的空隙里。如今这段空隙被压缩到了以秒计算。智能体工作流用得越多，保持批判性思维反而越难（尽管困难的方式和很多人预想的不太一样）：随着模型越来越强，低级明显的错误比例越来越低。许多（甚至大多数？）输出写得流畅体面、大差不差，它们根本不会促使你再看第二眼。

</div>

<div class="bi-en">

Even if you are running many agents at a time, you still only have one pair of eyes on the outputs.

</div>
<div class="bi-zh">

哪怕你同时开着许多个智能体在跑，盯着这些产出的依然只有你这一双眼睛。

</div>

<div class="bi-en">

You have to build critical thinking into your day, because by default nothing will do it for you.

</div>
<div class="bi-zh">

你必须刻意把批判性思维编织进日常工作里，因为默认情况下，不会有任何机制替你这么做。

</div>

<div class="bi-en">

Part of the reason it's hard to self-correct for this is that agentic workflows are pleasant. Getting fast, pleasant, often-correct answers is refreshing in a busy day, but that's also why it's easy to relax your vigilance.

</div>
<div class="bi-zh">

这件事之所以很难靠本能自我纠正，部分原因在于智能体工作流实在太顺手了。在忙碌的一天里，能快速拿到既赏心悦目又往往正确的答案，确实让人如释重负——但也正因如此，我们才格外容易放松警惕。

</div>

## <span class="bi-en">Offloading, deferral and surrender</span><span class="bi-sep"> · </span><span class="bi-zh">卸载、听从与投降</span>

<div class="bi-en">

When discussing this with people, I describe it as a spectrum:

</div>
<div class="bi-zh">

和别人聊起这个话题时，我常把它描述成一条连续的光谱：

</div>

<div class="bi-en">

At the top: cognitive offloading, the act of delegating tasks to the AI, but maintaining ownership of the result. I do this all day. You should, too. In the middle: deferral, where the output of the tool becomes your new input; the result has ceased to be a hypothesis. At the bottom: cognitive surrender - the AI's output quietly becomes your own, you feel no need to check it.

</div>
<div class="bi-zh">

最顶端是**认知卸载（cognitive offloading）**：把任务委派给 AI，但自己始终掌握对结果的所有权。我每天都在这么做，你也应该这样。中间地带是**听从（deferral）**：工具的输出直接变成了你的下一步输入，结果不再被当作有待检验的假设。最底端则是**认知投降（cognitive surrender）**：AI 的输出悄无声息地变成了你的答案，你甚至觉得已经没有检查的必要了。

</div>

<div class="bi-en">

Cognitive surrender is a term coined by Steven Shaw and Gideon Nave at Wharton. It fits neatly what I've been seeing: as trust (or laziness) increases, people drift down the spectrum. The transition is rarely observed, because the steps are each gradual and seem reasonable. You read the last answer well, so you skim the next one. You just scan the skeleton of the one after that. Then you get asked about a line and can't explain it, even with your agent's help.

</div>
<div class="bi-zh">

“认知投降”是沃顿商学院的 Steven Shaw 和 Gideon Nave 提出的概念。它精准概括了我最近观察到的现象：随着信任度（或者懒惰程度）上升，人会沿着这条光谱一路下滑。这种滑坡几乎难以察觉，因为每一步都很平缓，听起来都合情合理。上一份回答你认真读完了，所以下一份就只是扫了一眼；再下一份只看了个大纲。直到某天有人问起其中一行代码，你却怎么也解释不清——哪怕开着智能体帮忙也说不明白。

</div>

<div class="bi-en">

That's cognitive surrender. It's how cognitive debt accumulates. It's usually discovered when you try to apply a mental model of the system and it doesn't exist. Margaret-Anne Storey has written about how this shows up in teams as an eroding understanding of a shared system theory. I've written about the code equivalent, comprehension debt (a term coined by Jeremy Twei). In the moment, it's completely invisible. The codebase looks pristine and the tests pass. It doesn't become obvious until you have to make a change to the system and realize that nobody understands it anymore. The same applies when you've read the table of contents of a strategy doc or spec and signed off on it.

</div>
<div class="bi-zh">

这就是认知投降，也是**认知债务（cognitive debt）**不断累积的过程。它通常要到你想调用头脑中对系统的心智模型、却发现那套模型根本不存在时才会暴露。Margaret-Anne Storey 曾写过，这种现象在团队层面表现为成员对共享系统理论的理解逐渐流失；我也写过它在代码层面的对应物——**理解债务（comprehension debt**，由 Jeremy Twei 提出）。在发生的当下，它完全隐形：代码库看起来干净整洁，测试也全绿通过。直到你必须动手改造系统，才猛然发现团队里已经没人真正理解它了。当你只瞄了一眼战略文档或需求规格书的目录就签字批准时，同样如此。

</div>

<div class="bi-en">

To be clear, I'm not advocating for the impossible. It's impossible to maintain the full mental model of a large modern codebase. The Claude Code team has said publicly that they rebuild understanding on demand: when they need to understand a part, they ask Claude to explain that slice, rather than holding the full model in their heads. As I've written about before, this sort of debt is more recoverable than most engineers expect. You don't need to maintain the full model as long as you can rebuild it locally as needed. You just need to know what you don't have.

</div>
<div class="bi-zh">

先说明白，我并不是在提倡不可能做到的事。在一个庞大的现代代码库里，指望人脑始终装下完整的心智模型是不现实的。Claude Code 团队公开分享过，他们的做法是**按需重建理解**：当需要搞懂某个模块时，让 Claude 专门讲解那一块，而不是在脑子里时刻装着整套模型。就像我之前写过的，这类债务比大多数工程师想象的更容易偿还——只要你能在需要时局部重建出心智模型，就不需要时刻记住全局。你真正需要的，是**清楚地知道自己缺了哪一块**。

</div>

<div class="bi-en">

Where the stakes are low, feel free to delegate entirely. When you can't explain the answer to a question, even by way of your agent, you've ceded ownership.

</div>
<div class="bi-zh">

在风险很低的场景下，完全可以放心彻底委派；但当你连借助智能体都无法向别人解释答案时，你就已经交出了所有权。

</div>

<div class="bi-en">

This isn't always a problem, either. Just recently, I was recording a course and had to select one out of three similarly-rated hotels to use as a recording location. I didn't have time to manually review all the reviews, so I delegated the decision to an AI. It worked, and I'd do the same thing again. However, I wouldn't do that when deciding how to invest our money, how to advise our kids on their careers, or at work: what we should build, what changes affect what users, whether it's safe to ship. Take the handoff where being wrong is cheap, keep the reasoning where others will have to deal with the consequences.

</div>
<div class="bi-zh">

当然，彻底委派也不总是坏事。前阵子我在录制一门课程，需要从三家评分差不多的酒店里挑一家当录课场地。我没时间逐条翻看所有评价，就直接把决定交给了 AI。效果很好，下次我还会这么做。但我绝不会用同样的方式来决定怎么投资家里的积蓄、怎么给孩子提职业建议，或者在工作上决定该做什么功能、某次改动会影响哪些用户、现在发布是否安全。**在犯错代价低的地方大胆交出去；在别人必须承担后果的地方，把推理留在自己手里。**

</div>

## <span class="bi-en">The questions I ask myself</span><span class="bi-sep"> · </span><span class="bi-zh">我常问自己的问题</span>

<div class="bi-en">

When I didn't know what I thought, I'd usually go back to a basic list of questions like these: How do I know that I'm working on the right problem? How do I know that I'm solving it the right way? Is there evidence that supports my conclusion? How do I know that I'm finished? Most times, this is just who, what, where, why, when and how. When written out, it looks absurdly child-like, but it forces you to think in terms of categories that you'd otherwise ignore. These days, it's too easy to simply skip all of this and ask your agent what it thinks you should do. These are the new versions of these questions that I ask myself now.

</div>
<div class="bi-zh">

以前当我拿不准自己怎么想时，通常会回到一份最基础的问题清单：我怎么知道自己在解决正确的问题？我怎么知道解法是对的？有哪些证据支持我的结论？我怎么知道已经做完了？大多数时候，无非就是 5W1H（who、what、where、why、when、how）。写下来显得有点幼稚，但它能逼着你去审视那些平时会忽略的维度。如今我们太容易直接跳过这一步，张口就问智能体“你觉得我该怎么办”。下面是我现在问自己的新版清单：

</div>

<div class="bi-en">

Did I formulate a hypothesis before asking? Before I run an agent on any non-trivial task, I write down, even just in my head, what I think the answer might be. It's OK if it's a bad guess. You're always welcome to change your mind in light of new information. Once you've read a well-written response, though, it's hard to imagine any other possibility. If you have no guidance whatsoever, ask for what Thariq Shihipar calls a blind spot pass: give the model what you know and have it find your unknown unknowns.

</div>
<div class="bi-zh">

**提问之前，我先形成假设了吗？** 在把任何非平凡任务交给智能体之前，我会先写下（哪怕只在脑子里过一遍）自己预期的答案大概长什么样。猜得不好也没关系，拿到新信息后你随时可以改主意。但一旦你先读了一篇写得头头是道的回复，就很难再想象出其他可能性了。如果实在毫无头绪，可以做一次 Thariq Shihipar 所谓的**盲点排查（blind spot pass）**：把你已知的信息交给模型，让它帮你找出那些“你不知道自己不知道”的盲区。

</div>

<div class="bi-en">

Am I asking it to help me think or to offload thinking from me? Both are OK, as long as you know which one you're doing.

</div>
<div class="bi-zh">

**我是让它帮我思考，还是替我省掉思考？** 两者都可以，只要你自己清楚当下在做的是哪一种。

</div>

<div class="bi-en">

What would have to be true for this to be wrong? Then go find out. A model's self-assessment of confidence is much less valuable than an actual test you can perform, so give it one.

</div>
<div class="bi-zh">

**如果这个结论是错的，什么条件必须成立？** 然后去验证它。模型对自己有多自信，远不如一个你能亲手跑通的测试有价值——所以给它设计一个测试。

</div>

<div class="bi-en">

Have I heard the counter argument from a different angle? When I've taken a hard stance on something that's somewhat open-ended, I'll ask more than one model to argue the opposite side, then review the output and form my own opinion. This takes longer, but I end up knowing much more about the subject.

</div>
<div class="bi-zh">

**我听过来自不同角度的反方观点吗？** 当我对某个相对开放的问题站定强硬立场时，我会让不止一个模型站在反面替对手辩护，再通读它们的论点，形成自己的判断。这样确实更花时间，但最后我对这个主题的理解会深得多。

</div>

<div class="bi-en">

Would I bet on this in front of the person who has to maintain it? This applies to code and to anything else that you're delivering. I believe that this is the bar for answerability.

</div>
<div class="bi-zh">

**面对以后要接手维护的人，我敢拿这个结果押注吗？** 这条标准不仅适用于代码，也适用于你交付的任何东西。我认为这就是“能交代得过去”的底线。

</div>

<div class="bi-en">

What am I no longer practicing? Maybe it's some of the routine debugging. I'm OK with letting some of that go, but I want it to be intentional.

</div>
<div class="bi-zh">

**哪些技能我已经不再练习了？** 也许是一些例行公事的排查调试。放弃其中一部分我完全能接受，但我希望这是出于有意识的选择。

</div>

## <span class="bi-en">Verification as a habit</span><span class="bi-sep"> · </span><span class="bi-zh">把验证变成习惯</span>

<div class="bi-en">

I've been writing a lot about verification lately because I believe that the bottleneck has shifted from coding to being sure you're right. When you give an agent the means to verify what it's doing, whether that be by way of end-to-end tests, property tests, or by way of actual app interactions, it can make a change, run the verification test, read the output, and attempt again all before you've looked at anything. This is what Boris Cherny calls "give Claude a way to verify its work" and I believe that this is one of the most critical components of achieving great results. Rather than reading every line, you'll be building these loops and reviewing the evidence.

</div>
<div class="bi-zh">

我最近写了很多关于验证的文章，因为我相信瓶颈已经从“写代码”转移到了“确定自己是对的”。当你给智能体提供自我验证的手段——无论是端到端测试、属性测试，还是直接操作真实应用——它就能在完全不需要你介入之前，自己改代码、跑测试、读输出、再重试。这就是 Boris Cherny 所说的“给 Claude 一种验证自己工作的方式”，也是拿到高质量结果最关键的一环。你不再需要逐行通读，而是搭建这些验证闭环并审查证据。

</div>

<div class="bi-en">

You can also surrender verification. "Is there evidence that supports my conclusion?" becomes "Did the check turn green?" Agents make it so cheap to create tests that you'll see a lot of green, and you could have a passing test that doesn't catch a broken feature. If the test is written with the same mistake as the feature, it'll pass. And a green check only conveys one property. It's too easy to imagine it covers everything.

</div>
<div class="bi-zh">

但验证这件事同样可能沦为“投降”。“有没有证据支持我的结论？”不知不觉就退化成了“检查变绿了吗？”。智能体让写测试的成本极低，你会看到满屏绿灯，却很可能出现“测试全过、功能照样坏着”的情况。如果测试本身就带着和实现代码一样的错误假设，它当然会通过。而且一个绿灯只能证明某一项性质，人却太容易脑补成它覆盖了所有情况。

</div>

<div class="bi-en">

When a check goes green, ask what it proved. Then ask what it didn't.

</div>
<div class="bi-zh">

每当检查变绿时，先问它**证明了什么**，再问它**没证明什么**。

</div>

<div class="bi-en">

Define "verified" upfront, because post-facto, you'll rationalize any outcome.

</div>
<div class="bi-zh">

**事先定义好什么叫“已验证”**，因为事后你总能为任何结果找到合理化的借口。

</div>

<div class="bi-en">

The finish line for agent work should be something tangible: a test passing, a screenshot, a log or trace. This ensures that the criteria for finishing the work is factual, and not up for interpretation (and surrender) based on something like "it looks like it's done." When you receive a finish notification from an agent, before you look at the summary, first review the code snippet of the command executed and its output.

</div>
<div class="bi-zh">

智能体工作的终点线必须是具象的事实：跑通的测试、截图、日志或调用链路追踪。这能保证“完成标准”建立在客观事实之上，而不是全凭感觉（最终滑向投降）的“看起来好像做完了”。当收到智能体的完成通知时，在看它的总结之前，先看它实际执行了什么命令、以及命令返回的原始输出。

</div>

<div class="bi-en">

Claude Code can also self-critique (via a subagent in a fresh context) its own work as a sanity check, and it's worth baking that into the loop so it runs every time, not just when you remember. I still ask at the end "Did I miss anything?" That sounds silly, but so often, when I finish some complex feature work using a frontier model, look at it, review it, and then ask, "Did I miss anything?" It will then come back with two or three more things. That's why I always ask.

</div>
<div class="bi-zh">

Claude Code 也可以通过一个全新上下文里的子智能体，对自己的工作做一次自我批评式的合理性检查（sanity check）；很值得把这一步直接固化进工作循环里，让它每次自动跑，而不是靠临时想起才做。而且我至今在收尾时还是会问一句：“我漏掉什么了吗？”听起来有点傻，但实在太多次了——我用前沿模型做完一个复杂功能、自己也检查评审过一遍，最后顺口问一句“有没有漏掉什么？”，它居然真能再找出两三处遗漏。这就是为什么我每次都问。

</div>

<div class="bi-en">

None of this needs to be the norm, of course; knowing when to go deep is a skill. My favorite rule of thumb from our write-up on how the Claude Code team does code review is: "If you can't say what the checks would miss, ask for a real review rather than a quick approval."

</div>
<div class="bi-zh">

当然，不必事事都如此大动干戈；知道什么时候该深挖，本身就是一项技能。在我们总结 Claude Code 团队如何做代码审查的文章里，我最喜欢的一条经验法则是：“**如果你说不清现有检查可能会漏掉什么，那就要求一次真正的评审，而不是快速点通过。**”

</div>

<div class="bi-en">

This applies beyond code as well. If an agent has synthesized fifty customer calls for you, or a competitive analysis, check a couple of the source documents to make sure the summary is accurate. Check a number that your recommendation depends on to make sure it's being calculated correctly.

</div>
<div class="bi-zh">

这条原则在代码之外同样适用。如果智能体替你汇总了 50 通客户访谈，或者出了一份竞品分析，抽查几份原始文档，确认摘要没有跑偏；把你的核心建议所依赖的关键数字拎出来，核对一遍计算逻辑是否正确。

</div>

<div class="bi-en">

Agents have made verification cheap to set up. What's difficult for you is knowing what good verification looks like.

</div>
<div class="bi-zh">

智能体让搭建验证流程变得很便宜；真正难的是，你要知道**什么样的验证才算好验证**。

</div>

## <span class="bi-en">Actually paying attention to what's generated</span><span class="bi-sep"> · </span><span class="bi-zh">真正把注意力放在生成的内容上</span>

<div class="bi-en">

Say an agent gives you a 600-line PR. You roughly look at the structure. You don't read every line. The variable names look reasonable and the tests pass, so you approve it. But somewhere in the middle there's a subtle ordering change in a transaction boundary, or a flipped default on an edge case you never thought about. You did review it, I guess, but only for what you already knew you'd find.

</div>
<div class="bi-zh">

假设智能体交给你一个 600 行的 PR。你大致扫了眼结构，没逐行读；变量命名看着挺合理，测试也全过了，于是你点了批准。可就在代码中间某处，藏着一个事务边界里不起眼的执行顺序改动，或者某个你压根没想到的边界条件下被悄悄反转的默认值。你倒确实“审过”了，但你只审出了那些你本来就预料到会看到的东西。

</div>

<div class="bi-en">

Writing code and reviewing it are different skills, and there's a point where reviewing turns into rubber stamping. So read the diff as if the AI didn't write it, and then look past the diff at what the agent decided. Over a long session it makes a lot of small decisions for you: the defaults, what's out of scope, which requirement it reinterprets when two of them clash.

</div>
<div class="bi-zh">

写代码和审代码是两项不同的技能，而审查一旦过了某个临界点就会变成走过场的“盖橡皮图章”。所以读 diff 时，要当成这不是 AI 写的去读，而且要穿透 diff 去看**智能体替你做了哪些决定**。在一次漫长的会话里，它会悄无声息地替你拍板很多小决定：默认值怎么设、哪些算超出范围、两条需求冲突时它按哪种方式重新解释。

</div>

<div class="bi-en">

You won't see any of that in a summary that says everything went well, so ask it to list the decisions and assumptions it made. Then quiz yourself. Pick a few lines at random and ask, what about this line? What about that one? For a document, close it and try to write out the main argument from memory. Some have a habit I like for long sessions: have Claude write a report on the change, and then give you a quiz at the bottom, where the rule is "I only merge after I pass the quiz perfectly."

</div>
<div class="bi-zh">

这些东西绝不会出现在一句“一切顺利”的摘要里。所以要主动让它列出自己做过的所有决定和前提假设，然后考考自己：随机挑几行代码问自己，这行是干嘛的？那行又是干嘛的？如果是文档，合上它，试着凭记忆把核心论点写出来。有些人面对长会话时有一个我很喜欢的习惯：让 Claude 写一份变更说明报告，并在文末出一套小测验，定下规矩——“只有测验满分通过，我才合并代码”。

</div>

<div class="bi-en">

Understand what you're shipping well enough to defend it. Because at some point, someone could ask.

</div>
<div class="bi-zh">

对你准备交付的东西，理解深度要足以让你为它辩护——因为迟早会有人来问你。

</div>

<div class="bi-en">

Agents can also guard your attention. For example, I have an open source project that receives a lot of pull requests. I'll use agents to help determine what's incoming, what's contrary to our guidelines, and where my attention is likely required. I rarely let the agents self-determine this, but they can narrow it down to where I should focus my attention, and then I can actually think about whether these changes are solving the right problem in the right way.

</div>
<div class="bi-zh">

智能体也可以用来守卫你的注意力。比如我维护着一个每天都会收到大量 PR 的开源项目。我会用智能体先帮我判断新提交了什么、哪些地方违反了项目规范、哪里最可能需要我亲自介入。我很少让智能体直接拍板，但它们能把范围收窄，帮我把精力聚焦到真正该花心思的地方——去思考这些改动到底是不是在用正确的方法解决正确的问题。

</div>

<div class="bi-en">

Then there's volume, and you have to be honest with yourself about it. I've called this the orchestration tax. It's the gap between what your agents generate and what you'd feel comfortable putting your name on. If finished work is piling up faster than you can get through it, another session won't help until you've fixed that: tighten the checks so less of it needs you, or slow down.

</div>
<div class="bi-zh">

再就是产出量的问题，这一点必须对自己诚实。我把这叫做**编排税（the orchestration tax）**：也就是智能体产出的总量，与你真正敢署上自己名字负责的量之间的落差。如果“已完成”的工作堆积得比你消化审查的速度还快，在解决这个瓶颈之前，再多开一个会话毫无意义——要么收紧自动化检查让更少内容需要人工介入，要么自己降速。

</div>

<div class="bi-en">

When you're producing more than you can stand behind, you're no longer reviewing. You're hoping.

</div>
<div class="bi-zh">

当你产出的东西已经多到超出你能兜底的范围，你就不再是在审查，而是在**祈祷好运**了。

</div>

## <span class="bi-en">Quality in, quality out</span><span class="bi-sep"> · </span><span class="bi-zh">高质量输入，才有高质量输出</span>

<div class="bi-en">

The human mental model is still involved, but instead of in the middle, it's at the front and end. You're putting your energy into the front-end of the task description and context, as well as the back-end of reviewing the output. This is why good input is so important to the quality of output, and I view good prompting as a critical thinking skill.

</div>
<div class="bi-zh">

人类的心智模型依然在场，只是从流程的“中间”移到了“两端”。你把精力投入在前端的任务描述与上下文构建，以及后端的产出审查上。正因如此，高质量的输入对输出质量至关重要，我也把写好提示词（prompting）视为一项批判性思维能力。

</div>

<div class="bi-en">

Historically, if you made a non-specific request, someone would challenge it, and you might realize, "Oh wait, I actually didn't figure this out." An agent often won't stop you there. It fills in what you left out and hands back something that looks done, even though the idea behind it is still fuzzy. I've written about this as intent debt, the implicit goals, constraints and rationale that may exist in artifacts you didn't write. Unlike other kinds of debt, nobody else can fix this one for you. The intent has to come from you.

</div>
<div class="bi-zh">

过去，如果你提了一个含糊不清的需求，同事会直接反问你，你很快就会意识到：“哦等等，这块我其实还没想清楚。”但智能体通常不会在这里拦住你。它会自动补全你遗漏的空白，交回一份看起来已经做完的成品，尽管背后的想法依然模糊。我曾把这种现象称为**意图债务（intent debt）**——那些隐含在你并未亲手写下的产物里的目标、约束与取舍理由。和其他债务不同，这笔债没人能替你修：意图只能来自你自己。

</div>

<div class="bi-en">

Your prompt is a reflection of your understanding of the problem, and if you can't express it clearly, it may not be clear in your own mind.

</div>
<div class="bi-zh">

提示词是你对问题理解程度的一面镜子；如果你没法把它清楚地写出来，那很可能在你自己脑子里它也还不清晰。

</div>

<div class="bi-en">

Write your own request brief in your own words before you ask for help. Describe the audience, out-of-scope items, and the definition of done. When your second round of corrections hasn't got you there, stop tweaking and rewrite your prompt.

</div>
<div class="bi-zh">

求助之前，先用自己的话写一份任务简报：说明受众是谁、哪些不在范围内、以及完成的定义是什么。如果改了两轮提示词还是达不到预期，别再微调打补丁了，停下来重写整个提示词。

</div>

<div class="bi-en">

You can have the agent help you with this too. I like the distinction Andy Clark makes between delegating to an AI system and collaborating with it. In the latter case, you're in a virtuous cycle of mutual amplification: your prompts sharpen your output, sharpen your next prompt and sharpen your mental model of the problem. If it's not clear, ask the agent to interview you about what it doesn't understand. If you close the session having refined your own mental model, that's a sign of success.

</div>
<div class="bi-zh">

这一步你同样可以让智能体配合。我很喜欢 Andy Clark 对“委派给 AI 系统”与“与 AI 系统协作”的区分。在协作模式下，你会进入一种**双向增强（mutual amplification）**的良性循环：你的提示词让输出更精准，输出反过来打磨你的下一轮提示词，同时也让你的问题心智模型越来越清晰。如果有地方没想透，就让智能体针对它不理解的部分来“采访”你。如果一次会话结束时，你自己对问题的理解也更精进了，那就是成功的标志。

</div>

<div class="bi-en">

Also be careful about the input. It's easy for each agent to just pass the previous agent's summary into its context, and before long the third agent hasn't read the original document.

</div>
<div class="bi-zh">

同时也要留心输入链条的失真。如果每个智能体都只是把上一个智能体的摘要塞进上下文，用不了几步，第三个智能体就压根没读过原始文档了。

</div>

<div class="bi-en">

You also need your own standards for output. I've played around with AI in lots of different creative mediums, and most of it never gets shown because it doesn't meet my standards. Things are all coming out nicely formatted and confident, so polish is no longer a useful signal.

</div>
<div class="bi-zh">

你还需要有自己的产出标准。我在很多不同的创作媒介里都玩过 AI，但绝大多数成品从未公开过，因为它们达不到我的标准。现在所有产出都排版精美、语气笃定，“看起来很精致”已经不再是有效的质量信号。

</div>

<div class="bi-en">

AI may have made it faster to produce, but if I wouldn't feel comfortable attributing the output to myself, I won't output it.

</div>
<div class="bi-zh">

AI 确实加快了生产速度，但只要一份东西让我不愿意署上自己的名字，我就不会把它发出去。

</div>

<div class="bi-en">

When something doesn't meet your standards, note why in shared config, a hook or a test so that it doesn't happen again. That's how taste compounds, and noting why something didn't make the cut is good practice on its own.

</div>
<div class="bi-zh">

当产出不达标时，把原因沉淀进共享配置、钩子（hook）或测试用例里，防止下次重蹈覆辙。这就是品味产生复利的方式，而且顺手记录“为什么这份结果没过关”，本身就是极好的刻意练习。

</div>

## <span class="bi-en">"But the models will be better at this than me"</span><span class="bi-sep"> · </span><span class="bi-zh">“可模型迟早会比我更擅长这个”</span>

<div class="bi-en">

If you're as bullish on the future of this space as many people around me are, you've probably had this thought for a couple of sections. In a year or two, the model will be able to detect what I'd be able to detect, so why bother maintaining the skill?

</div>
<div class="bi-zh">

如果你像我身边许多人一样，对这个领域的未来极度乐观，读到这里恐怕已经冒出这个念头好几回了：过一两年，模型自己就能查出所有我能查出的问题，那我还费劲维持这些能力干嘛？

</div>

<div class="bi-en">

You may be right on a lot of that detection, and I've been arguing for increasingly pushing detection to agents myself. But here's why I think it still matters: at the end of the day, someone is responsible for what ships. Regardless of how much AI helped, a human has to take responsibility.

</div>
<div class="bi-zh">

在很多检测类工作上，你可能确实说得没错，我自己也一直在主张把更多检测环节交给智能体。但我之所以认为人的能力依然重要，原因很简单：**归根结底，总得有人为最终发布出去的东西负责。** 无论 AI 帮了多少忙，承担责任的必须是人。

</div>

<div class="bi-en">

The question of how much to trust an agent for any given task is itself a judgment call. Part of staying calibrated is reviewing the work, because what the models get wrong keeps changing. Anthropic's own research on its engineers and researchers calls out the trap as the paradox of supervision: "supervising Claude requires the very coding skills that may atrophy from AI overuse."

</div>
<div class="bi-zh">

面对某项具体任务，究竟该在多大程度上信任智能体，这本身就是一次判断。保持校准感的一部分方式就是亲自审阅产出，因为模型会犯哪类错误也在不断变化。Anthropic 针对自家工程师和研究员的内部研究点出了这个陷阱，称之为**监督悖论（the paradox of supervision）**：“监督 Claude 所需的，恰恰正是那些可能因过度使用 AI 而萎缩的编程技能。”

</div>

<div class="bi-en">

These are some of the things that matter most to me and that a better model won't solve: what are you building, why is it worth it, who does it impact and what are you willing to sacrifice? Those are all questions you need to answer. An agent can be helpful in working them through, and I would like it to be, but ultimately they're still yours.

</div>
<div class="bi-zh">

在我看来，有些最核心的问题是更强的模型也无法替你解决的：你在构建什么？为什么值得做？它会影响谁？你愿意为此牺牲什么？这些问题都必须由你来回答。智能体可以在推演过程中提供帮助——我也乐意让它帮忙——但最终拍板的仍然是你。

</div>

<div class="bi-en">

You may offload the work and much of the auditing, but not the accountability.

</div>
<div class="bi-zh">

你可以卸载掉执行工作，甚至卸载掉大部分审计检查，但**唯独不能卸载责任**。

</div>

## <span class="bi-en">Practices for the everyday</span><span class="bi-sep"> · </span><span class="bi-zh">日常可落地的练习</span>

<div class="bi-en">

You don't need to do all this rigorously. Just plug in what works for your workflow.

</div>
<div class="bi-zh">

你不需要把下面这些全部严格照搬，挑适合自己工作流的嵌进去就行。

</div>

<div class="bi-en">

Once a week, write a bit of code without an agent, or do one real thing that would suck if you forgot how to do it. (I've called this a calibration exercise, but I don't mean it as a moral one.) Once a month, write down what you've stopped doing and decide which of those you're okay not doing. One question from an old blog post of mine remains as valid as ever: How lost would you be if AI didn't exist?

</div>
<div class="bi-zh">

每周找点时间，不靠智能体手写一点代码，或者亲手做一件“如果忘了怎么做会很糟糕”的真实工作。（我曾把这叫做“校准练习”，但绝不是为了站在道德高地上说教。）每个月，列一份清单写下你已经不再亲手做的事，然后主动决定哪些是你心甘情愿放手的。我早年博客里提过的一个问题至今依然有效：**如果 AI 明天消失，你会变得多手足无措？**

</div>

<div class="bi-en">

If something is above your comprehension, go learn it. If I'm writing and I run into a phrase I haven't seen before, I could Google a one-line explanation and include it. I prefer to do a little research to properly understand it, so I can see where it fits.

</div>
<div class="bi-zh">

遇到超出理解范围的东西，就去真正学懂它。如果写作时碰到一个没见过的新词，我当然可以随手搜一句一句话解释就塞进文章里；但我更愿意花点时间稍微研究一下，真正搞明白它的来龙去脉，这样才知道它到底该放在什么位置。

</div>

<div class="bi-en">

Checking the machine properly is real work, and pretending otherwise is how teams end up not doing it. It isn't free, so schedule it as a line item and you'll actually get it done.

</div>
<div class="bi-zh">

认真核查机器的产出是实打实的工作；假装它不算工作量，正是许多团队最终干脆不做检查的原因。核查不是免费的，把它作为正式工作项排进日程，你才会真正去落实。

</div>

<div class="bi-en">

Skills that you stop exercising are going to go away, and probably faster than you might guess. Keep doing the ones you're not willing to let go.

</div>
<div class="bi-zh">

停止锻炼的技能终会生疏退化，而且速度可能比你想象的更快。那些你不愿失去的能力，请继续亲手用起来。

</div>

## <span class="bi-en">What to bring with you</span><span class="bi-sep"> · </span><span class="bi-zh">可以带走的核心清单</span>

<div class="bi-en">

Be intentional. An agent can quiz you, interview you and show you its evidence, but only if you set that up. So set it up.

</div>
<div class="bi-zh">

**保持刻意。** 智能体可以考你、采访你、向你展示证据，但前提是你主动这样设置。所以，动手把它配好。

</div>

<div class="bi-en">

Be honest about your place on the spectrum. If you can't explain the answer, even with an agent's help, you've surrendered it.

</div>
<div class="bi-zh">

**诚实面对自己处在光谱的哪个位置。** 如果连借助智能体都解释不清答案，那你其实已经交出所有权了。

</div>

<div class="bi-en">

Have a hypothesis. Formulate one before asking, even if it's bad.

</div>
<div class="bi-zh">

**先有假设。** 提问之前先写下自己的判断，哪怕只是个粗糙的猜测。

</div>

<div class="bi-en">

A green check means one thing. What did it check? What did it not check?

</div>
<div class="bi-zh">

**绿灯只代表一件事。** 追问它检查了什么、以及没检查什么。

</div>

<div class="bi-en">

Look for evidence. Read what it ran and what it returned before reading the summary.

</div>
<div class="bi-zh">

**看证据。** 在读总结之前，先看它实际跑了什么命令、返回了什么结果。

</div>

<div class="bi-en">

Read to know what decisions it made. What did it decide for you?

</div>
<div class="bi-zh">

**带着“它替我做了哪些决定”的视角去读。** 它在不知不觉中替你拍了哪些板？

</div>

<div class="bi-en">

Craft your prompt. How you write what you prompt shows how much you understood the problem.

</div>
<div class="bi-zh">

**打磨你的提示词。** 你怎么写提示词，就暴露了你把问题想清楚了多少。

</div>

<div class="bi-en">

Set a bar, and stick to it. If you wouldn't put your name on it, it doesn't go out.

</div>
<div class="bi-zh">

**立好标准并守住底线。** 如果你不愿意署上自己的名字，就别把它发出去。

</div>

<div class="bi-en">

Keep yourself in the game by manually applying the skills that matter. One thing you could do: Before you ask, write down what you think will happen, and after the agent is done, write down one thing it didn't check. Let me know if that changes the way you read the output. Think independently. Ask better questions. Take responsibility for the outcome.

</div>
<div class="bi-zh">

通过亲手运用那些真正重要的技能，让自己始终留在牌桌上。你可以从一件最小的事开始：**在提问之前，先写下你预期会发生什么；等智能体做完之后，再写下一件它没有检查的事。** 试试看，这会不会改变你阅读输出的方式。独立思考，提出更好的问题，为结果负责。

</div>
