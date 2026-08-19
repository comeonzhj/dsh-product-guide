---
layout: home

hero:
  name: 给产品经理的 dsh 产品化指南
  text: 不是学习使用 dsh，而是学会用它做产品
  tagline: 从用户需求出发，选择可热插拔的 Harness 组件，把 Agent 做成能在会话中继续变化的产品。
  actions:
    - theme: brand
      text: 从产品视角开始
      link: /start/product-lens
    - theme: alt
      text: 看 10 个产品玩法
      link: /playbooks/
    - theme: alt
      text: 让 Agent 帮我设计
      link: /agent-kit/

features:
  - title: 从场景进入，不从包名进入
    details: 先回答用户需要什么变化、变化持续多久、谁批准，再映射到 preset、动态插件、Skill、Workflow 或 UI 槽位。
  - title: 每个教程都给产品验收口径
    details: 不止给 YAML 和包名，还说明用户看到什么、Agent 感知什么、何时生效、如何撤销、哪里有风险。
  - title: 人与 Agent 共用同一套知识底座
    details: VitePress 给人阅读；模块 JSON、Skill 和回答协议给 Agent 做产品方案检索与组装。
---

## 这套指南解决什么问题？

DeepSeek Harness 的 README 很完整，但它们按工程模块组织。产品经理遇到的问题通常不是“`dsh-compaction-basic` 有哪些字段”，而是“我要做一个能持续工作两小时、不会遗忘关键决定的研究 Agent，应该改哪几层”。

这套指南补的是中间那层翻译：

1. 把需求拆成身份、工具、交互、会话、编排、安全和生命周期。
2. 选择 dsh 的插件、preset 或动态 Cordis 包。
3. 明确变更是在当前会话、未来会话还是重启后生效。
4. 给出最小配置、验证办法、撤销方式和产品风险。

如果你已经知道包名，可以直接去[全部模块 README 索引](/reference/readme-index)。如果你只有一个产品创意，从[从创意到插件组合](/start/idea-to-composition)开始。
