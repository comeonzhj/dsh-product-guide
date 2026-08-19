---
title: Preset：一套新 Agent
description: 把常用组件组合成用户可以直接选择的会话类型
---

# Preset：一套新 Agent

<div class="product-card">
  <p class="decision">一句话玩法：不是让用户配置几十个插件，而是让他在新建会话时选择自己要哪一种 Agent。</p>
</div>

## Preset 是什么

Preset 可以理解为一份“Agent 装机方案”。

它不是一段提示词模板。一个 preset 可以同时决定：

- Agent 的角色和工作规则；
- 默认带哪些工具；
- 可以读取哪些 Skills；
- 使用哪种权限；
- 是否允许自动续跑；
- 如何压缩长对话；
- 是否带专用界面。

## 一个产品例子

企业知识产品可以提供四种 preset：

| 用户选择 | 装好的 Agent |
|---|---|
| 资料查询 | 只读，只能搜索、阅读和引用 |
| 内容起草 | 可以写草稿，发布动作需要确认 |
| 运营执行 | 可以调用业务工具，带 Goal 和后台任务 |
| 合规审阅 | 使用专用检查清单、工具白名单和结果卡片 |

用户选择的是工作目的，不是底层组件。

## 怎么创作 preset

dsh 的 preset 是一个目录，里面最重要的是 `agent.cordis.yml`，也就是这套 Agent 要装哪些插件。旁边还可以放展示名称、说明、Skills、本地插件和相关文件。

最推荐的创作方式不是从空白开始，而是复制一套已知可用的 preset，再继续修改。这样用户和 Agent 都是在一个能启动、能回退的基础上工作。

示意结构：

```text
research-room/
  agent.cordis.yml
  preset.yml
  skills/
```

## 为什么只影响新会话

一个会话工作之后，已经使用了某些工具、规则和状态。中途把整套 Agent 换掉，早期历史可能变得无法解释。

所以 preset 的主要产品入口应该放在“创建会话”时。用户可以随时修改未来默认值，正在工作的会话继续保持原来的配置。

只有完全空白、尚未产生内容的 Agent 才适合直接更换 preset。

## 和临时插件如何分工

- 当前任务突然需要一项新能力：用临时插件。
- 这项能力反复出现：整理进 preset。
- 需要影响整个产品的默认行为：放进 profile 或正式组合包。

进一步学习：`packages/preset/agent-presets/README.zh.md`、`packages/preset/persona/README.zh.md`。

<!--
发布后补图：Preset 设置页、复制入口、新会话选择，以及两个 preset 的工具差异。
-->
