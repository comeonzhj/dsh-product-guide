---
title: 从创意到插件组合
description: 把产品创意翻译成 dsh 的可实现方案
---

# 从创意到插件组合

假设产品创意是：

> 做一个“发布会作战室 Agent”。它能在会中持续接收信息，把问题派给不同专家，维护一块风险看板，直到所有阻塞项关闭。

不要马上搜包名。先拆产品约束：

| 约束 | 产品判断 | dsh 映射 |
|---|---|---|
| 身份 | 固定为作战室总控 | preset persona |
| 输入 | 会中持续追加，不是一次性问答 | Agent inbox / followup |
| 状态 | 风险项要跨轮次保留 | Goal 或自定义 SessionEvent 投影 |
| 分工 | 多个专家并行，能继续追问 | continuable Subagent |
| 交互 | 当前页面出现风险看板 | browser-half 动态 Cordis 包或正式 UI 插件 |
| 自动化 | 只要还有阻塞就继续推进 | Goal round driver 或固定 Workflow |
| 安全 | 新 UI 和外部动作要人工批准 | cordis run 全局审批 + permission preset |
| 固化 | 先在一场发布会试验，再做正式产品 | dynamic package → 正式插件/preset |

## 输出一个合格方案应包含什么

一个可执行的 dsh 产品方案至少要回答：

1. 用户从哪里进入，第一屏看到什么。
2. 哪些组件预装，哪些由 Agent 在会话中创建。
3. 每个变化的作用域、生效时机和生命周期。
4. 最小配置或 `cordis.patch.yml` 行。
5. 哪些内容进入模型上下文，会增加多少固定提示词或工具 schema。
6. 用户如何批准、观察、停止、撤销和固化。
7. 如何验收：看 UI、看工具目录、看会话日志，还是看重启后的状态。
8. 哪些只是 dsh 已支持的事实，哪些需要另写业务插件。

## 交给 Agent 的推荐提示词

```text
我想做一个“发布会作战室 Agent”：会中持续收信息，自动拆风险项，派给多个专家并行处理，并在当前 WebUI 出现一块风险看板。

请基于 dsh-product-guide 的 Agent kit：
1. 先拆成产品约束；
2. 给出最小可行组合和正式产品组合；
3. 区分当前会话热改、未来会话 preset 与部署级修改；
4. 为每个组件给出配置、用户体验、风险、撤销和验收；
5. 不确定的字段回到 deepseek-harness 原 README 或配置目录核对。
```

完整的 Agent 回答格式见[交互协议](/agent-kit/interaction-contract)。
