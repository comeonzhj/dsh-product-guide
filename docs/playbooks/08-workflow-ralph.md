---
title: Workflow 与 Ralph
description: 选择多 Agent 如何协作，而不只是决定有没有多 Agent
---

# Workflow 与 Ralph

<div class="product-card">
  <p class="decision">一句话玩法：同样是“自动做下去”，可以是同一个 Agent 续跑、多个 Agent 按流程协作，也可以每轮换一个全新 Agent。</p>
</div>

## 三种自动化先分清

| 方式 | 怎么工作 | 适合什么 |
|---|---|---|
| Goal | 同一个 Agent 在同一会话继续下一轮 | 保留完整上下文的持续任务 |
| Workflow | 多个 Agent 按一段程序分阶段协作 | 批量分析、并行研究、结构化汇总 |
| Ralph | 每轮启动一个全新 Agent，读取共享工作区和交接说明 | 反复实现、测试、评审和修复 |

## Workflow：把多 Agent 分工写成流程

假设要分析 30 份用户访谈。

一种做法是让总控 Agent 临时决定怎么派活；另一种做法是写成固定流程：

1. 第一批 Agent 并行提取问题、原话和影响。
2. 第二批 Agent 对结果做聚类。
3. 第三批 Agent 专门寻找反例和被忽略的人群。
4. 最后一个 Agent 汇总，输出结构化结论。

dsh 的 Workflow 允许模型写这样一段编排程序，给每一阶段定义输入、输出和并行关系。

适合把它做成产品模板，而不是让每位用户看到 JavaScript。产品可以提供“批量访谈分析”“多角色方案评审”“代码仓库并行体检”等固定 Workflow。

## Ralph：每一轮都换一个新 Agent

同一个 Agent 连续修改时，容易被自己前面的思路带着走。

Ralph 每一轮都启动全新 Agent，不带父会话历史，只读取共享工作区和上一轮留下的交接说明。

例如：

- 第 1 轮实现功能并运行测试。
- 第 2 轮由新 Agent 查看代码和失败测试，继续修复。
- 第 3 轮再换一个 Agent，从审阅者视角检查。
- 持续到完成、卡住或达到轮数上限。

它适合需要反复迭代，但不希望每一轮继承全部对话惯性的任务。

## Skills 和 Subagents 在这里是什么位置

Subagent 是 Workflow 和 Ralph 可以调用的“执行者”；Skill 是这些执行者按需读取的方法。

它们是重要材料，但真正的产品玩法是如何把材料组合成一套用户能理解的自动化方式。

进一步学习：`packages/workflow/tool-workflow/README.zh.md`、`packages/workflow/tool-ralph/README.zh.md`、`packages/subagent/README.zh.md`。
