---
title: 全部模块 README 索引
description: DeepSeek Harness 中文 README 的产品化索引
outline: [2, 3]
---

# 全部模块 README 索引

这里收录 `packages/` 下 **268 份中文 README**。摘要与章节由脚本自动抽取，原文仍是事实来源。想找配置字段时优先看 README 的“配置”；想判断对模型的影响时看“模型体验”；想知道能否安全用于产品时看“已知限制与暂缓事项”。

> 每次 dsh 源码更新后运行 `npm run docs:sync`。本页和 Agent 目录会一起刷新。

## 快速选路

| 你在设计什么 | 先看 |
|---|---|
| 一种新的 Agent 身份或能力组合 | Preset、Persona、System Prompt、Skill |
| 会话中即时增加能力 | Extensions、Tool Cordis、Tools |
| 新交互或新界面 | Client、Host、UI Slots、HMR |
| 长任务、反复迭代、自动验收 | Goal、Workflow、Ralph、Jobs |
| 并行专家、后台同事或外部 Agent | Subagent、ACP、SDK |
| 上下文成本与长期会话 | Compaction、Session、Token Meter |
| 安全、审批、文件与命令执行 | Sandbox、Approval、FS、Shell |

## Agent 核心与会话（29）

### @deepseek-ai/dsh-agent-instructions

为每个会话加载与 AGENTS.md 兼容的工作区指令文件。该插件会将初始的用户全局指令与项目指令链注入持久历史，随后发现嵌套文件，并在成功的文件系统工具调用后报告后续变更或移除。

- 模块路径：`context/agent-instructions`
- 重点章节：生命周期 · 提示词结构 · 状态与刷新 · 配置 · 预算与有界读取
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/context/agent-instructions/README.zh.md)

### @deepseek-ai/dsh-session-reference

ctx.sessionReferenceResolver 会把其他会话准备为有界、只读快照，作为带来源信息、面向模型的上下文。它消费 ctx.sessionQuery 与后端无关的 compact 检查点标记；不需要 SQLite FTS。支持跨会话 mention 的宿主可以主动启用该服务。

- 模块路径：`context/session-reference`
- 重点章节：公开 API · 快照语义 · 配置 · 模型体验 · 引用会话背景
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/context/session-reference/README.zh.md)

### @deepseek-ai/dsh-time-context

可选的持久上下文，包含当前带时区时间、附加到当前开放请求的浏览器时区，以及在模型请求准备期间采样的经过时长。默认组合不启用它；Schedule Web overlay 会挂载它，使模型可以按用户的浏览器时区解释未明确限定时区的日期和时间。决策记录：持久 time-context Agent Note。

- 模块路径：`context/time-context`
- 重点章节：配置 · 请求时区归属 · 时序语义 · 模型体验 · 准备期时间上下文
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/context/time-context/README.zh.md)

### @deepseek-ai/dsh-tmux-context

可选启用的持久上下文，记录本 agent（智能体）进程所在的 tmux session、window、pane，以及该 window 的 pane 树布局。在准备模型请求时每轮采样一次；随附 Web／无头组合不包含它。决策记录见：tmux-context Agent Note。

- 模块路径：`context/tmux-context`
- 重点章节：配置 · 如何读取 tmux · 时序语义 · 模型体验 · 准备期 tmux 位置
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/context/tmux-context/README.zh.md)

### @deepseek-ai/dsh-agent-default-model

该部署默认值供入口在创建尚无会话级模型选择的 Agent 时使用。AgentDefaultModelConfig 提供 ctx.agentDefaultModel；dsh --profile headless 这类直接入口与 ApiProxy 这类由 Host 支撑的入口读取同一服务，而不是分别持有平行的提供方／模型默认值。

- 模块路径：`core/agent-default-model`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-default-model/README.zh.md)

### dsh-agent-loop

agent（智能体）的唯一具体实现插件和循环驱动器。其包内部实现满足 Agent 接口，并驱动会话、轮次和步骤的生命周期。

- 模块路径：`core/agent-loop`
- 重点章节：服务：AgentLoop（ctx 键：agentLoop） · 公开 API · 注入的服务 · 不变量配套入口 · 配置（Schemastery）
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-loop/README.zh.md)

### dsh-agent-tool-presentation

agent preset 用来声明「模型看到的工具是哪一种形态」的那一行：native（全部 schema）、code（只有 runcode 加一份生成的 TypeScript SDK）或 both。

- 模块路径：`core/agent-tool-presentation`
- 重点章节：为什么是一行插件，而不是把注册表搬下来 · 它做什么 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent-tool-presentation/README.zh.md)

### dsh-agent

Agent 接口、注册表、进程本地发起方作用域，以及 agent/ 事件词汇。每个插件（UI、钩子、编排器）都面向此处定义的 Agent handle 编程；它不依赖循环，因此循环可以替换。

- 模块路径：`core/agent`
- 重点章节：服务：AgentRegistry（ctx 键：agents） · 公开 API · 实时事件 · Agent 接口（types.ts） · 扩展点
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/agent/README.zh.md)

### dsh-scope

带作用域的注册原语。createScope(ctx, key) 创建一个带标签的 Cordis 上下文，其底层 fiber 拥有通过该上下文进行的每项注册。scopeOf(ctx) 读取标签；scopeTarget(base, key) 将带作用域的事件路由到键相同的监听器，同时让无作用域监听器保持全局可见。键可以构成可选的父链（bindScopePa…

- 模块路径：`core/scope`
- 重点章节：公开 API · 设计约定 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/scope/README.zh.md)

### dsh-session

事件溯源的会话日志和内存存储。Session 是 agent（智能体）全部交互历史的仅追加真源，LLM（大语言模型）消息历史由它派生。原始日志之上维护一个 surface 层（产生消息事件的有序投影），以便高效派生和压缩（compaction）。

- 模块路径：`core/session`
- 重点章节：服务：SessionStore（ctx 键：sessions） · 公共 API · 实时服务事件 · 类：Session · 无损 JSON 工具
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/session/README.zh.md)

### dsh-system-prompt

系统提示词组装注册表。插件可以贡献有序段、工具 schema 和具名变量。循环在每个步骤组装一次，并将结果渲染为完整的模型提示词。此插件拥有静态 harness 身份和全局部署 persona；agent（智能体）作用域的 persona 会遮蔽全局默认值。

- 模块路径：`core/system-prompt`
- 重点章节：配置 · 服务：SystemPrompt（ctx 键：systemPrompt） · 公开 API · 实时事件 · 关键类型
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/system-prompt/README.zh.md)

### dsh-tools

工具注册表与执行流水线。工具插件注册各自的 schema 和执行器；agent loop（智能体循环）依次让每次调用经过 tools/pre-execute（可扩展的允许／拒绝门禁）→ 已注册的单调守卫 → tools/execute（供超时／重试／指标插件使用的环绕分发包装层）→ tools/post-execute（检查／替换结果、附加上下文）→ …

- 模块路径：`core/tools`
- 重点章节：服务：ToolRuntime（ctx 键：tools） · 配置 · 公开 API · 注入的服务 · 取消
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/tools/README.zh.md)

### @deepseek-ai/dsh-session-log-export

Web Session 日志下载控制，使用 dsh-host-apiproxy 拥有的 Host 流式 ZIP 端点。Host 半包注册 /export；浏览器半包在 Session Header 中提供 111×32 的 Session log 操作，以及一个供该按钮与斜杠命令共用的下载控制器和弹窗。ZIP 生成、原始 JSONL/zstd 读取、子…

- 模块路径：`session-query/session-log-export`
- 重点章节：命令约定 · 组合 · 模型体验 · 用户 /export 控制 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session-query/session-log-export/README.zh.md)

### @deepseek-ai/dsh-session-query-sqlite

具体 ctx.sessionQuery 提供方。SqliteSessionQueryEngine 从 Service Definition 包继承精确读取、跟踪和提供方无关的过滤，并使用 SQLite FTS5 实现其两个全文方法。搜索使用实时优先的逻辑会话语料库，并按每个会话中匹配度最高的事件对跨会话结果分组。

- 模块路径：`session-query/session-query-sqlite`
- 重点章节：搜索约定 · 来源与索引生命周期 · 配置 · 分词器与限制 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session-query/session-query-sqlite/README.zh.md)

### @deepseek-ai/dsh-session-query

SessionQueryEngine 是组合式抽象 ctx.sessionQuery 约定。它对实时 ctx.sessions 和可选的动态挂载 ctx.sessionPersistence 实现精确会话历史取回、关系跟踪和与提供方无关的过滤；具体后端实现它的两个全文方法。匹配 id 只产生一条记录：实时事件优先，而 live 和 persisted …

- 模块路径：`session-query/session-query`
- 重点章节：读取 · 过滤与提取 · 全文方法 · 配置 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session-query/session-query/README.zh.md)

### @deepseek-ai/dsh-tool-session-query

位于 ctx.sessionQuery 之上、经工作区授权的模型工具。该 opt-in 包只依赖统一接口，并注册 sessionsearch、sessioneventsearch、sessiontrace、sessioneventtrace 和 sessioneventread；已发布的宿主组合默认不挂载它。

- 模块路径：`session-query/tool-session-query`
- 重点章节：配置 · 模型体验 · 系统提示词 · 工具 schema · 工具结果
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session-query/tool-session-query/README.zh.md)

### dsh-session-checkpoint-policy

已持久化的 agent（智能体）的语义持久性策略。它会在模型适配器收到请求前、顶层工具正文可产生外部副作用前，以及每个 agent/pre-step 边界为事件溯源会话创建检查点，使前一响应与有序工具结果在下一个请求前已持久化。

- 模块路径：`session/session-checkpoint-policy`
- 重点章节：插件（命名空间：session-checkpoint-policy） · 模型体验 · 中断调用 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-checkpoint-policy/README.zh.md)

### @deepseek-ai/dsh-session-persistence-jsonl

JSONL 持久会话存储后端：SessionPersistence 的一个具体实现（dsh-session-persistence seam）。每个会话有一个仅追加的逻辑 JSONL 日志，默认存储为 .jsonl.zstd；禁用压缩时使用原始 .jsonl。

- 模块路径：`session/session-persistence-jsonl`
- 重点章节：磁盘布局 · 配置 · 物理编码 · 持久性与崩溃语义 · 写入路径
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-persistence-jsonl/README.zh.md)

### @deepseek-ai/dsh-session-persistence-sqlite

SQLite 持久会话存储后端：第二个 SessionPersistence 提供方（见会话持久化），满足与 dsh-session-persistence-jsonl 相同的约定（仅追加、连续 seq、延迟实体化、在 load 时关闭中断轮次），但用 node:sqlite 行而非文件字节表达。

- 模块路径：`session/session-persistence-sqlite`
- 重点章节：存储模型 · 行上的约定语义 · 配置（schemastery） · 写入路径 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-persistence-sqlite/README.zh.md)

### @deepseek-ai/dsh-session-persistence

会话持久化是一项能力 seam。抽象的 SessionPersistence 服务（ctx.sessionPersistence）是其 Service Definition。它要求持久化后端持久存储、重新加载和列出会话，但不规定具体存储实现。该 seam 采用与 dsh-shell 相同的角色划分（见能力 seam）：本包负责 Service Defi…

- 模块路径：`session/session-persistence`
- 重点章节：服务 API（ctx.sessionPersistence） · 每个后端必须遵守的不变量 · 写入协调器 · 元数据与位置类型 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-persistence/README.zh.md)

### @deepseek-ai/dsh-session-projection-cache

持久投影缓存（ctx.sessionProjectionCache）：把每个已注册投影单元的状态持久化为检查点，基于域数据形态（domain data form）每会话一条记录（sessionprojcache 域——出厂 JSON 后端将其落在配置的存储根目录下、workspace.json 旁边）。设计权威：session-projection R…

- 模块路径：`session/session-projection-cache`
- 重点章节：写策略 · 列表读（cachedSnapshot(meta)） · 冷读（coldSnapshot(id, signal?)） · 组合 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-projection-cache/README.zh.md)

### @deepseek-ai/dsh-session-projection

会话投影 Service Definition 与驱动注册表。它拥有 ctx.sessionProjections：该注册表在已提交的会话事件上驱动每个已注册的投影单元，并向载体提供完整的最终值，目前包括 api-proxy 历史尾页和 session/projection 推送帧。领域注册的只是纯数学；驱动权归框架。session-projectio…

- 模块路径：`session/session-projection`
- 重点章节：服务：SessionProjectionRegistry（ctx 键：sessionProjections） · 公开 API · 关键类型 · 约定 · 职责
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-projection/README.zh.md)

### @deepseek-ai/dsh-session-stats

注册 sessionStats projection 单元的函数插件：从步边界、流式 chunk、工具配对与已组装的 assistant 消息折叠出全日志会话数字——轮/步计数以及 LLM、工具、首 token、解码墙钟时间——经 session-projection 缝对外提供（registry 快照、变更流，以及每一个 projection 载体：…

- 模块路径：`session/session-stats`
- 重点章节：折叠语义 · 组合 · 模型体验 · 已知局限与延后工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-stats/README.zh.md)

### @deepseek-ai/dsh-session-telemetry-otel

遥测（telemetry）seam 的 OpenTelemetry 后端，也是部署方唯一要加载的条目。其 mode 决定 seam 是实时跟随会话事件、仅在记录反馈时回放权威日志，还是将遥测留在本地。上传模式会原样组合 OTel JS SDK（LoggerProvider → BatchLogRecordProcessor → OTLP/HTTP 日志…

- 模块路径：`session/session-telemetry-otel`
- 重点章节：配置 · 哪些数据会离开本机 · 字段映射 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-telemetry-otel/README.zh.md)

### @deepseek-ai/dsh-session-telemetry

遥测（telemetry）Service Definition 声明 SessionTelemetrySink 后端约定，捕获协调器把会话记录传给实现该约定的任意上报 SDK 后端。捕获侧可跟随实时会话事件，也可按需回放权威会话日志前缀。本包调用 emit() 后就停止处理：批处理、重试、排队与丢失策略都属于后端自身的 SDK，本包既不规定也不包装。设…

- 模块路径：`session/session-telemetry`
- 重点章节：后端约定 · 共享披露 · 捕获点 · 脱敏 waterfall（瀑布式事件） · handoff 游标
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-telemetry/README.zh.md)

### @deepseek-ai/dsh-session-title-all-prompts-llm

可选的 ctx.sessionTitle 提供方，通过 ctx.llm 总结所有符合条件的用户消息。它注册 all-prompts 节奏，并在每条新用户提示词后启动新 revision，同时使用预置历史与子会话提示词。较新的 revision 会中止并取代旧工作；即使提供方忽略取消，也无法提交陈旧输出。

- 模块路径：`session/session-title-all-prompts-llm`
- 重点章节：模型体验 · 全消息标题请求 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-title-all-prompts-llm/README.zh.md)

### @deepseek-ai/dsh-session-title-first-prompt-llm

可选的 ctx.sessionTitle 提供方，通过 ctx.llm 总结第一条符合条件的用户消息。它注册 first-prompt 节奏，只在全新非 fork 会话首次创建回退时自动运行，并将结果归因于该消息的确切 seq。自动失败会保留回退，之后只能通过 ctx.sessionTitle.refresh() 重试。

- 模块路径：`session/session-title-first-prompt-llm`
- 重点章节：模型体验 · 首消息标题请求 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-title-first-prompt-llm/README.zh.md)

### @deepseek-ai/dsh-session-title-llm

由模型支持的会话标题提供方的共享实现策略。它解析辅助路由，将精确选中的用户消息封装为 JSON，记录可分发的确切请求，应用语言感知的标题指令，强制执行输入和输出预算，组合超时与调用方取消，组装流，并返回规范化文本，同时给出确切来源 seq 以及生成该文本时使用的提供方／模型路由。

- 模块路径：`session/session-title-llm`
- 重点章节：路由与失败约定 · 配置 · 模型体验 · 辅助标题请求 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-title-llm/README.zh.md)

### @deepseek-ai/dsh-session-title

由日志支持的会话标题，提供即时确定性回退与一个可选异步提供方。每次已接受的修订都是仅写入日志的 session/title 事件；foldSessionTitle() 与 ctx.sessionTitle.get() 会选择最新事件，并返回其事件 seq 和时间戳。

- 模块路径：`session/session-title`
- 重点章节：服务：SessionTitleService（ctx 键：sessionTitle） · 配置 · 提供方约定 · 模型体验 · 会话标题状态
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/session-title/README.zh.md)

## 模型、提示词与上下文（9）

### @deepseek-ai/dsh-command-compact

通过 ctx.compaction 提供面向用户的 /compact 压缩（compaction）控制。该插件通过 ctx.commands 注册一个全局命令，因此组合中的每个命令适配器都能发现并执行它，无需模型轮次。排队手动压缩 Agent Note拥有接纳、锁与持久性决策。

- 模块路径：`compaction/command-compact`
- 重点章节：命令约定 · 组合 · 模型体验 · 用户 /compact 控制 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/compaction/command-compact/README.zh.md)

### @deepseek-ai/dsh-compaction-basic

基础压缩（compaction）后端：BasicCompactionEngine 实现 @deepseek-ai/dsh-compaction Service Definition，使用可复用的 ctx.tokenMeter 压力、token 预算保留与摘要。摘要是直接的一次性 ctx.llm.stream() 调用，它会回放会话前缀以复用提供方的 K…

- 模块路径：`compaction/compaction-basic`
- 重点章节：拥有的职责 · 配置（BasicCompactionConfig） · 用法 · 模型体验 · 会话历史
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/compaction/compaction-basic/README.zh.md)

### @deepseek-ai/dsh-compaction-tool-result-pruner

可安全回放、不依赖模型的剪枝服务（ctx.toolResultPruner）。它会将超出预算的 tool/result 表层节点改写为长度受限的头部、固定省略标记和长度受限的尾部，同时在仅追加会话日志中保留完整原始事件。

- 模块路径：`compaction/compaction-tool-result-pruner`
- 重点章节：服务 API · 配置 · 用法 · 模型体验 · 已剪枝的工具结果
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/compaction/compaction-tool-result-pruner/README.zh.md)

### @deepseek-ai/dsh-compaction

CompactionEngine（ctx.compaction）定义压缩（compaction）做什么，即判定历史记录是否过大，并将较早范围摘要为单个表层节点，但不规定如何实现。

- 模块路径：`compaction/compaction`
- 重点章节：服务 API（ctx.compaction） · 工具配对边界 · 表层约定 · 阻塞 · 事件
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/compaction/compaction/README.zh.md)

### @deepseek-ai/dsh-llm-deepseek

harness LLM（大语言模型）seam 的 DeepSeek chat-completions 适配器：直接 fetch + SSE（Server-Sent Events，由 eventsource-parser 分帧），将官方协议格式（wire format；真源：API 文档 guides/thinkingmode、guides/toolca…

- 模块路径：`llm/llm-deepseek`
- 重点章节：配置 · 动态配置（settings + credentials） · 应用归因 · 协议格式说明 · 错误
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/llm/llm-deepseek/README.zh.md)

### @deepseek-ai/dsh-llm-pi-ai

基于 @earendil-works/pi-ai 的 harness LLM（大语言模型）seam 通用多提供方适配器。一个插件实例拥有一份以路由为键的提供方 profile 字典；每个请求使用 GenerateOptions.provider 选择 profile，并针对该路由已配置的 catalog 解析 GenerateOptions.model…

- 模块路径：`llm/llm-pi-ai`
- 重点章节：配置 · Catalog 解析 · 按模型的推理（reasoning）档位 · 推理分派的 compat 开关 · 动态配置（settings + credentials）
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/llm/llm-pi-ai/README.zh.md)

### @deepseek-ai/dsh-llm-retry

一个函数插件，通过 agent loop（智能体循环）在已关闭步骤上触发的 agent/request-error waterfall（瀑布式事件）应用确切提供方重试策略。它不包装 ctx.llm.stream()：每次适配器调用仍是一次提供方尝试，每次重试都会开启新的编号轮次。

- 模块路径：`llm/llm-retry`
- 重点章节：模型体验 · 模型请求恢复 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/llm/llm-retry/README.zh.md)

### dsh-llm

提供方无关的 LLM（大语言模型）词汇与抽象服务。本包定义 agent loop（智能体循环）、会话日志和所有插件共同使用的规范词汇。

- 模块路径：`llm/llm`
- 重点章节：服务：LlmRuntime（ctx key：llm） · 公开 API · 事件 · 扩展点 · 消息（message.ts）与内容块（types.ts）
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/llm/llm/README.zh.md)

### @deepseek-ai/dsh-token-meter

通过单例 ctx.tokenMeter 服务进行具备回放感知能力的 token 测量。它从持久日志为每个会话推进一个隔离 fold，因此压缩（compaction）与其他压力敏感插件可以共享计量，无需依赖 CompactionEngine。

- 模块路径：`llm/token-meter`
- 重点章节：配置 · 测量约定 · 会话投影 · 上下文占用率是刻意为之的近似值 · 组合
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/llm/token-meter/README.zh.md)

## 工具、代码与执行环境（36）

### @deepseek-ai/dsh-code-runtime-worker-thread

这是 @deepseek-ai/dsh-code-runtime seam 的 worker 线程实现：WorkerThreadCodeRuntime 会在每次运行中使用一个全新的 Node workerthreads.Worker，输入 TypeScript，由宿主侧剥离类型，通过消息端口桥接绑定，输出 { value, logs, error? }…

- 模块路径：`code-runtime/code-runtime-worker-thread`
- 重点章节：配置 · 设计 · 未构建与已构建的 worker 入口 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/code-runtime/code-runtime-worker-thread/README.zh.md)

### @deepseek-ai/dsh-code-runtime

CodeRuntime（ctx.codeRuntime）定义代码运行时做什么，即针对宿主提供的一组异步绑定运行一段模型编写的程序，并报告 { value, logs, error? }，而不规定如何实现。

- 模块路径：`code-runtime/code-runtime`
- 重点章节：服务 API（ctx.codeRuntime） · 词汇 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/code-runtime/code-runtime/README.zh.md)

### @deepseek-ai/dsh-e2b

一个 E2B 沙箱的共享生命周期所有者。文件系统与进程管理适配器注入 ctx.e2b，等待其唯一的 SDK 句柄，因此处于同一个远程 Linux 工作树与进程环境中。本包固定使用 e2b@2.29.1；可选组合见包族索引。

- 模块路径：`e2b/e2b`
- 重点章节：配置 · 生命周期与所有权 · 模型体验 · 已知限制与延后工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/e2b/e2b/README.zh.md)

### @deepseek-ai/dsh-fs-e2b

@deepseek-ai/dsh-fs 提供方约定的 E2B 实现。它没有配置：先加载 @deepseek-ai/dsh-e2b，再用本服务取代 dsh-fs-local。该提供方使用所有者的远程 cwd 和 SDK 句柄，因此文件工具观察到的环境与 E2B 后端 Bash 进程相同。

- 模块路径：`e2b/fs-e2b`
- 重点章节：行为 · 模型体验 · 已知限制与延后工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/e2b/fs-e2b/README.zh.md)

### @deepseek-ai/dsh-subprocess-e2b

@deepseek-ai/dsh-subprocess seam 的 E2B 实现。先加载 @deepseek-ai/dsh-e2b，再用本服务取代 dsh-subprocess-local。现有的 Bash、PTY 和 LSP 消费方随后会在共享远程沙箱中执行，无需 E2B 专用的能力包。

- 模块路径：`e2b/subprocess-e2b`
- 重点章节：配置 · 行为 · 模型体验 · 已知限制与延后工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/e2b/subprocess-e2b/README.zh.md)

### @deepseek-ai/dsh-fs-local

ctx.fs 提供方约定（@deepseek-ai/dsh-fs）的本地文件系统实现。它使用宿主文件系统支持十二个 FileSystem 原语；将其作为插件加载会填充 ctx.fs。

- 模块路径：`fs/fs-local`
- 重点章节：行为 · 模型体验 · 已知限制与延期工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/fs-local/README.zh.md)

### @deepseek-ai/dsh-fs-observation-policy

fs-observation-policy 插件：它记录观测到的存在或缺失状态，并在 ctx.fs 提供方约定（@deepseek-ai/dsh-fs）之上增加编辑前读取和带防护的写入/编辑；它通过 fs/ 事件门禁参与，不是通过方法服务。该插件不注册 ctx.fsPolicy 服务，也没有公开的 read/write/edit/resolve 方法。…

- 模块路径：`fs/fs-observation-policy`
- 重点章节：四层拆分 · 门禁的参与方式 · 已观察状态是先前观察记录；新鲜度由提供方 CAS 保证 · 单 slot、先到者胜 · 不与方法耦合
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/fs-observation-policy/README.zh.md)

### dsh-fs-sandbox：强制沙箱的文件系统后端

SandboxedFileSystem 扩展 LocalFileSystem 并注册为 ctx.fs。它逐字继承全部文本存储机制（解析、stat、读取／流式读取、列出、原子写入、按读取、匹配、写入顺序执行的编辑临界区），只为 writeText/editText 增加按调用的模式围栏。读取始终直接通过：所有模式都允许读取。

- 模块路径：`fs/fs-sandbox`
- 重点章节：围栏 · 威胁模型：策略围栏，而非内核边界 · 模型体验 · 文件系统策略与拒绝 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/fs-sandbox/README.zh.md)

### @deepseek-ai/dsh-fs

FileSystem（ctx.fs）定义同一个执行世界中的存储原语，包括解析路径、公开规范化进程路径与文件 URI、检查包含关系、完整或流式读取文本、有界读取原始字节、检查／列出元数据、原子写入和应用字面量编辑，但不规定实现方式。两个变更操作都可选 接收版本防护，因此 ctx.fs 本身就是完整且不受约束的存储 seam。本包还拥有由工具分派、政策插件…

- 模块路径：`fs/fs`
- 重点章节：服务 API（ctx.fs） · fs/ 政策事件 · 提供方约定，不是政策层 · 词汇 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/fs/README.zh.md)

### @deepseek-ai/dsh-tool-fs-search

面向模型的文件系统发现工具（glob、grep）由 打包的 ripgrep 二进制（@vscode/ripgrep）支持，而不是由 ctx.fs 提供方方法或系统 rg 安装支持。注册是无条件的：二进制随 NPM 依赖一起交付，因此没有加载期可用性探针。每次调用都通过 ctx.subprocess seam 以固定 argv 向量 spawn 该二进制…

- 模块路径：`fs/tool-fs-search`
- 重点章节：部署要求：无需宿主 rg，但工作目录与文件系统需共置 · 配置 · 工具 · 两类预算、两类产物 · 错误
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/tool-fs-search/README.zh.md)

### @deepseek-ai/dsh-tool-fs

面向模型的文件系统工具（read、readimage、write、edit）及其执行器。这是文件系统栈的消费方层：拥有工具名称、JSON Schema、参数校验、提示词段、读取窗口逻辑和结果格式化。它直接通过 ctx.fs 提供方约定（@deepseek-ai/dsh-fs）读取／写入／编辑。新鲜度／观察策略由独立插件（@deepseek-ai/dsh…

- 模块路径：`fs/tool-fs`
- 重点章节：配置 · 工具（schema 见文件系统工具 schema Agent Note） · 工具就是执行器；策略是事件门禁 · fs/observed 发后即忘 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/tool-fs/README.zh.md)

### @deepseek-ai/dsh-tool-str-replace-editor

基于 ctx.fs、面向模型的独立 strreplaceeditor。它可与持久 Bash、一次性 Bash、沙箱 Bash 或其他终端接口组合。

- 模块路径：`fs/tool-str-replace-editor`
- 重点章节：配置 · 工具 · 模型体验 · 工具 schema · 工具结果
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/tool-str-replace-editor/README.zh.md)

### @deepseek-ai/dsh-lsp-stdio

ctx.lsp 的通用 stdio 语言服务器后端。一个插件实例接受一张命名服务器表，并逐配置项注册一个隔离的提供方。它通过 ctx.fs 读取，并通过 ctx.subprocess 启动，因此服务器与源文件始终位于已挂载的执行世界中。这是通用主机，而不是语言服务器目录或安装器：部署需要显式配置命令与映射，预设应放在 cordis.yml overla…

- 模块路径：`lsp/lsp-stdio`
- 重点章节：功能 · 配置 · 协议行为 · 安全边界 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/lsp/lsp-stdio/README.zh.md)

### @deepseek-ai/dsh-lsp

LSP 能力 seam：抽象 LspService（ctx.lsp）定义 harness 具备哪些语义代码导航能力（转到定义、查找引用、查找实现、悬停），并通过语言服务器提供方实现，不把模型约定绑定到本地子进程。

- 模块路径：`lsp/lsp`
- 重点章节：服务 API（ctx.lsp） · 词汇 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/lsp/lsp/README.zh.md)

### @deepseek-ai/dsh-tool-lsp

面向模型的 lsp 工具，基于 ctx.lsp：一个只读工具，通过四种操作执行精确代码导航。它拥有模型 schema、提示词指引、坐标转换、结果限制与格式化，以及 UI 呈现；不导入任何提供方。

- 模块路径：`lsp/tool-lsp`
- 重点章节：工具 · 配置 · 模型体验 · 系统提示词 · 工具 schema
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/lsp/tool-lsp/README.zh.md)

### @deepseek-ai/dsh-sandbox-local

dsh-sandbox seam 的本地实现。它选择并缓存一个平台 runner：Linux 优先选择可工作的 bwrap，否则选择 Landlock；macOS 使用 Seatbelt；Windows 使用 ACL 受限令牌 runner。多个候选项会按顺序探测，只有一个候选项时则直接选择。

- 模块路径：`sandbox/sandbox-local`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sandbox/sandbox-local/README.zh.md)

### dsh-sandbox-policy：沙箱策略归属位置（ctx.sandboxPolicy）

沙箱策略解析的唯一归属位置：部署默认 SandboxMode 与回退根目录，加上每个会话的持久模式覆盖和不可变工作区根目录。每项负责强制执行的能力在每次调用时都会收到一项解析完成的模式与根目录策略；模型在每次请求前会收到当前策略，而不会另收一份能力清单。

- 模块路径：`sandbox/sandbox-policy`
- 重点章节：为何需要共享归属位置 · 配置 · 接口 · 逐会话存储 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sandbox/sandbox-policy/README.zh.md)

### @deepseek-ai/dsh-sandbox-windows-acl

面向 harness 沙盒 seam 的 Windows 写入限制沙盒后端：一个 Node.js/koffi 实现的、对 huoyaoyuan/windows-acl-restrict-poc（10e4dfb，固定修订版本）机制的移植，挂载为 @deepseek-ai/dsh-sandbox-local 链中报告 enforcement: 'parti…

- 模块路径：`sandbox/sandbox-windows-acl`
- 重点章节：用法 · 隔离 runner · 头部验证 · 已验证边界（受限令牌固有，非本移植引入） · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sandbox/sandbox-windows-acl/README.zh.md)

### @deepseek-ai/dsh-sandbox

进程沙箱 Service Definition。负责定义 ctx.sandbox 服务约定（SandboxProvider）与 harness 共享的限制词汇：SandboxMode（read-only／workspace-write／danger-full-access，仅限文件操作）、SandboxEnforcement（full／partial，…

- 模块路径：`sandbox/sandbox`
- 重点章节：模型体验 · 间接的限制错误 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sandbox/sandbox/README.zh.md)

### @deepseek-ai/dsh-bash-local

@deepseek-ai/dsh-shell 执行器 seam 的本地 Service Provider，构建在 @deepseek-ai/dsh-subprocess 服务之上：LocalBashExecutor 每次调用都通过 ctx.subprocess 把 bash -c <command 作为受管进程组 spawn，并负责所有 Bash 层职…

- 模块路径：`shell/bash-local`
- 重点章节：配置 · 行为 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/bash-local/README.zh.md)

### @deepseek-ai/dsh-bash-sandbox

这是使用沙箱能力的 @deepseek-ai/dsh-shell 执行器 seam 的 Service Provider。加载它时，应用它替代 @deepseek-ai/dsh-bash-local，并同时加载 ctx.sandbox 提供方（例如 @deepseek-ai/dsh-sandbox-local）及 ctx.sandboxPolicy；默…

- 模块路径：`shell/bash-sandbox`
- 重点章节：模型体验 · 间接的 Bash 工具 schema · 间接的 Bash 工具结果 · 间接的 Bash 工具错误 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/bash-sandbox/README.zh.md)

### @deepseek-ai/dsh-pwsh-local

@deepseek-ai/dsh-shell 执行器 seam 的本地 PowerShell Service Provider，基于 @deepseek-ai/dsh-subprocess 服务：PwshLocalExecutor 每次调用以受管进程的方式通过 ctx.subprocess spawn pwsh -NoLogo -NoProfile -…

- 模块路径：`shell/pwsh-local`
- 重点章节：配置 · 行为 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/pwsh-local/README.zh.md)

### @deepseek-ai/dsh-pwsh-sandbox

沙盒消费型的 ctx.shell 执行器 seam 的 PowerShell 实现：每条命令以 pwsh -NoLogo -NoProfile -NonInteractive -Command <command 运行，经 ctx.sandbox 隔离，选定模式、强制完整性、拒绝事实都盖在每次结算的结果上。它是 @deepseek-ai/dsh-bash…

- 模块路径：`shell/pwsh-sandbox`
- 重点章节：行为 · 模型体验 · 隔离生效，拒绝以命令失败呈现 · 已知限制与后续工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/pwsh-sandbox/README.zh.md)

### @deepseek-ai/dsh-shell-env

工具无关的 shell 环境插件：拥有 ctx.shellEnv 注册表，管理受信任的、每次执行收集的 DSH 变量，供模型可见的 shell 工具（dsh-tool-bash、dsh-tool-pwsh）收集进每次 shell 调用的环境。内置 shell 事实（DSHHOME、DSHSHELL=1、DSHSESSIONID）归注册表自身所有；其他插…

- 模块路径：`shell/shell-env`
- 重点章节：Config · Managed environment · Model Experience · Known Limitations and Deferred Work
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/shell-env/README.zh.md)

### @deepseek-ai/dsh-shell

ShellExecutor（ctx.shell）定义 bash 后端做什么，即运行前台命令与启动后台进程，但不规定如何实现。job id、所有权、收集、取消与通知属于通用 ctx.jobs 运行时。

- 模块路径：`shell/shell`
- 重点章节：服务 API（ctx.shell） · 词汇 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/shell/README.zh.md)

### @deepseek-ai/dsh-tool-bash-persistent

模型可见的 bash(command)，底层复用一个按所有者隔离的 ctx.terminals shell。该包拥有工具约定和 shell 复用；PTY 后端与沙箱策略由部署选择。

- 模块路径：`shell/tool-bash-persistent`
- 重点章节：配置 · 模型体验 · 工具 schema · 工具结果 · 已知限制与延后工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/tool-bash-persistent/README.zh.md)

### @deepseek-ai/dsh-tool-bash

模型侧 bash 工具，注册在 ctx.shell 执行器 seam 上。前台执行始终位于该 seam 之后；后台进程句柄会注册到通用 ctx.jobs 运行时，并通过 joboutput、joblist 和 jobkill 控制；这些工具由 @deepseek-ai/dsh-tool-jobs 提供。

- 模块路径：`shell/tool-bash`
- 重点章节：工具 · bash · 托管 shell 环境 · UI 展示 · 工具仅使用具名参数构建请求
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/tool-bash/README.zh.md)

### @deepseek-ai/dsh-tool-pwsh

注册在 ctx.shell 执行器 seam 之上的面向模型的 pwsh 工具。面向由 PowerShell 执行器（如 @deepseek-ai/dsh-pwsh-local）支撑 ctx.shell 的 Windows 组合；工具约定是 PowerShell 方言：原生 C:\... 路径与 $env:NAME 变量。行为与 dsh-tool-ba…

- 模块路径：`shell/tool-pwsh`
- 重点章节：工具 · pwsh · Managed shell environment · UI presentation · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/tool-pwsh/README.zh.md)

### @deepseek-ai/dsh-spill-local

@deepseek-ai/dsh-spill 存储 seam 的本地文件系统实现。它注册为 ctx.spillStore，将工具产生的过大文本持久化到私有的会话级文件；定位信息是文件路径，取回指引会告诉模型对该路径使用 read 或 grep。

- 模块路径：`spill/spill-local`
- 重点章节：存储布局 · 配置 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/spill/spill-local/README.zh.md)

### @deepseek-ai/dsh-spill-policy

工具结果 spill 策略：一个 tools/post-execute 转换器，用于防止过大的纯文本工具结果进入模型上下文。当最终结果超过 maxInlineBytes 时，它会通过 ctx.spillStore 保存完整文本，并将面向模型的结果替换为有界的首尾预览、后端定位信息与取回指引。

- 模块路径：`spill/spill-policy`
- 重点章节：配置 · 行为 · 范围 · 模型体验 · 过大的纯文本结果
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/spill/spill-policy/README.zh.md)

### @deepseek-ai/dsh-spill

SpillStore（ctx.spillStore）定义 spill 后端做什么，即持久化某个工具过大的文本，并返回面向模型的定位信息与取回指引；它不规定如何实现。

- 模块路径：`spill/spill`
- 重点章节：服务 API（ctx.spillStore） · 词汇 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/spill/spill/README.zh.md)

### @deepseek-ai/dsh-subprocess-local

@deepseek-ai/dsh-subprocess seam 的本地 Service Provider。LocalSubprocessRuntime 解析本地可执行文件，以显式 stdio spawn 普通 detached 进程树，并通过 node-pty 加平台进程检查实现终端进程。该实现没有任何配置：每项处置方式、限制、终端尺寸、宽限期与目录…

- 模块路径：`subprocess/subprocess-local`
- 重点章节：行为 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subprocess/subprocess-local/README.zh.md)

### @deepseek-ai/dsh-subprocess

子进程 seam（ctx.subprocess）是一个执行世界的进程部分。抽象的 SubprocessRuntime 公开可执行文件查找、普通受管 spawn 和一项终端进程原语；其词汇涵盖原始／收集式 stdio、进程与终端句柄、退出事实、进程树／会话清理，以及受管的 DSH 环境命名空间。本地实现位于 dsh-subprocess-local。

- 模块路径：`subprocess/subprocess`
- 重点章节：约定 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subprocess/subprocess/README.zh.md)

### @deepseek-ai/dsh-terminal-bash

这是一个基于 ctx.subprocess.spawnTerminal、为 ctx.terminals 提供的持久 shell 后端。它在共享 ctx.sandboxPolicy 下启动交互式 shell，保留有界的逐行输出并检测就绪状态；进程管理提供方则负责 PTY 分配、环境清理、前台进程组、信号发送和完整终端会话清理。因此，同一个 PTY 后端可…

- 模块路径：`terminal/terminal-bash`
- 重点章节：插件（terminal-bash） · 模型体验 · 当前文件策略与间接消费方 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/terminal/terminal-bash/README.zh.md)

### @deepseek-ai/dsh-terminal

限定所有者范围的持久 PTY seam。TerminalSessionService 注册为 ctx.terminals，生成不透明的会话 id，通过具名后端路由创建操作，将每个操作限制在完全相同的活跃 Agent 内，并在该 agent（智能体）或服务 dispose（资源释放）时等待后端完全停稳。

- 模块路径：`terminal/terminal`
- 重点章节：约定 · 模型体验 · 间接消费方 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/terminal/terminal/README.zh.md)

### @deepseek-ai/dsh-tool-terminal

基于 ctx.terminals 提供 6 个面向模型的工具：terminalopen、terminalsend、terminalread、terminalsignal、terminalclose 和 terminallist。每项操作都要求提供完全相同的发起 Agent，因此即使模型获知另一个 agent（智能体）的 id，也无法操作其终端。

- 模块路径：`terminal/tool-terminal`
- 重点章节：配置 · 模型体验 · 系统提示词 · 工具 schema · 工具结果与任务上下文
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/terminal/tool-terminal/README.zh.md)

## 自定义、Preset 与 Skill（19）

### @deepseek-ai/dsh-app-boot

供 app bin（dsh 与 dsh-acp-demo）共用的启动粘合层：每个 bin 都是在这些辅助函数之上构建的精简自执行组合，并以自身诊断前缀参数化。这样，Loader 故障行为只由一处负责，不会在已发布产物之间逐渐分化。

- 模块路径：`boot/app-boot`
- 重点章节：Profiles · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/boot/app-boot/README.zh.md)

### @deepseek-ai/dsh-cmdline

dsh 启动器交给它所引导应用的那条命令行。启动器只解析属于自己的 flag（--profile、--patch、配置 dump），并把其后的一切原样交给配置树，因此 flag 家族、--help 文本和解析错误都由应用自己持有，启动器不必知道它们。

- 模块路径：`boot/cmdline`
- 重点章节：启动器提供的值 · 普通提供方与注入配置 · 注入如何排列配置求值 · 共享不可变参数 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/boot/cmdline/README.zh.md)

### @deepseek-ai/dsh-base

以 profile 组合包形式交付的共享 dsh 核心：cordis.patch.yml 在空的 profile 根之上插入全部基础插件行——模型适配器、共享的 agent-default-model 选择、工具、持久化、策略、settings／credentials、遥测与宿主级 subagent provider——作为每个 profile 的 d…

- 模块路径：`bundle/base`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/bundle/base/README.zh.md)

### @deepseek-ai/dsh-headless

dsh 一次性任务组合包。cordis.patch.yml 直接叠加在 dsh-base 之上：提供编码 persona 和工具模式、禁用 HMR（热模块替换）、将 Code Mode 的 worker 作为核心执行能力挂载，并插入本包的 headless-runner 插件（配置为 {task}，从注入的 headlessStartup 提供方解析）…

- 模块路径：`bundle/headless`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/bundle/headless/README.zh.md)

### @deepseek-ai/dsh-web-app

dsh 浏览器表层组合包。cordis.patch.yml 叠加在 dsh-base 之上：设置 coding persona，插入 Web 宿主行（webserver、API 网关、workspace、投影缓存、存储）、浏览器插件名录与始终挂载的客户端插件重载链（dsh-client-hmr，在重建 watcher 改写客户端 bundle 之前保持…

- 模块路径：`bundle/web-app`
- 重点章节：模型体验 · Harness 源码与 Web 表层上下文 · 已知限制与延期工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/bundle/web-app/README.zh.md)

### dsh-credentials-local

文件型凭据提供方：四层来源，一套明确的优先级。

- 模块路径：`credentials/credentials-local`
- 重点章节：配置 · 文档本身 · 权限 · 热重载 · 安全边界
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/credentials/credentials-local/README.zh.md)

### dsh-credentials

凭据 Service Definition（ctx.credentials）。一条准则，三个推论：

- 模块路径：`credentials/credentials`
- 重点章节：接口 · 提供方 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/credentials/credentials/README.zh.md)

### @deepseek-ai/dsh-cordis-client-runner

动态双半插件包的浏览器半。host 侧 runner 把每个定义的代码留在进程内存里，并经一条 cordis/request-run 事件向打开的页面发问「要不要运行它」；本包回答这个请求、把定义变成活的浏览器插件，并把 dynamicCordisRunner/retract 事件变回干净的页面。

- 模块路径：`extensions/cordis-client-runner`
- 重点章节：它做什么 · 生命周期 · run 界面读什么、调什么 · 模型体验 · 由模型发起那次 run 的最终回答
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/cordis-client-runner/README.zh.md)

### @deepseek-ai/dsh-cordis-host-runner

由模型挂载的动态包在 host 侧的那一半：定义注册表、host 半所用的 node:vm 沙箱与 fiber 生命周期、invoke handler 表，以及由某个浏览器页面执行的 run 往返。以 ctx.dynamicCordisRunner 提供。面向模型的工具在 @deepseek-ai/dsh-tool-cordis 中；浏览器半由 @de…

- 模块路径：`extensions/cordis-host-runner`
- 重点章节：功能 · 存储立场 · 信任立场 · 配置 · 导出形状
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/cordis-host-runner/README.zh.md)

### @deepseek-ai/dsh-tool-cordis

自引用 Cordis 工具集：五个面向模型的工具，操作当前 DSH 进程中的实时运行时。注册表、vm 沙箱与浏览器广播属于 @deepseek-ai/dsh-cordis-host-runner（ctx.dynamic），本工具集注入它——只装这些工具而不装 runner 的组合永远不会激活它们。沙箱语义、动态包生命周期与组合及既定决策详见工具集 Ag…

- 模块路径：`extensions/tool-cordis`
- 重点章节：功能 · 信任立场 · 配置 · 生成的 client 槽目录 · API 报告从哪里来
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/tool-cordis/README.zh.md)

### @deepseek-ai/dsh-client-ui-cordis

Cordis 动态插件的浏览器半：一个覆盖整个框架的面板，操作 host 持有的全部定义；以及一张只读的 cordisdefine 卡片，记录某个会话定义了什么。

- 模块路径：`extensions/ui-cordis`
- 重点章节：模型体验 · 已知限制与欠账
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/ui-cordis/README.zh.md)

### dsh-agent-presets

按 preset 组装 agent（智能体）。preset 是一个目录，其中放置一份 agent.cordis.yml；roster 在整个进程内只把它挂载一次（常驻 scope），命名它的每个会话通过把自己 agent 的 scope key 认父到该挂载（dsh-scope 的父链）来加入。挂载的工具、提示词段落与投影单元只存在一份，覆盖所有已加入…

- 模块路径：`preset/agent-presets`
- 重点章节：服务：AgentPresets（ctx 键：agentPresets） · 应在何处调用 mount() · 组装子 agent · 会话实际运行的是哪个 preset · 切换空白 agent
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/preset/agent-presets/README.zh.md)

### dsh-persona

把 agent（智能体）人设做成一个可组装的行：它既可以遮蔽部署级人设，也可以拥有完整系统提示词。

- 模块路径：`preset/persona`
- 重点章节：仅限 scope 内使用 · 配置 · 模型体验 · 人设段落 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/preset/persona/README.zh.md)

### @deepseek-ai/dsh-settings-file

基于文件的设置提供方。一个 YAML 或 JSON 文档承载全部 namespace 分节；外部编辑经 ctx.settings 热发布，update() 在写锁下先重读文档再原子写回，保留用户的 YAML 注释、当前未加载插件所拥有的分节，以及任何本进程尚未观察到的磁盘变更。

- 模块路径：`settings/settings-file`
- 重点章节：配置 · 行为 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/settings/settings-file/README.zh.md)

### @deepseek-ai/dsh-settings

用户设置 Service Definition（ctx.settings）。一个提供方持有按 namespace 分节的原始文档；插件注册 namespace schema 并读取分层解析值：schema 默认值，然后注册方的组合 base（其 cordis.yml entry 配置子集），最后用户文档分节。不挂载提供方时消费方行为不变：仍只按 ent…

- 模块路径：`settings/settings`
- 重点章节：服务 API · 提供方约定 · 事件 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/settings/settings/README.zh.md)

### @deepseek-ai/dsh-skill-badge

可选的内置 skill（技能）提供方，向 ctx.skills 贡献 dsh-badge。该 skill 提供官方「powered by dsh」Markdown 片段和随包分发的 PNG，供无法可靠导入远程图片的系统使用。

- 模块路径：`skill/skill-badge`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-badge/README.zh.md)

### @deepseek-ai/dsh-skill-filesystem

ctx.skills 注册表的本地文件系统提供方。

- 模块路径：`skill/skill-filesystem`
- 重点章节：插件 · 配置 · 发现 · 目录变更检测 · skill 格式
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-filesystem/README.zh.md)

### @deepseek-ai/dsh-skill

纯 agent skill（智能体技能）提供方注册表。

- 模块路径：`skill/skill`
- 重点章节：服务：SkillRegistry（ctx 键：skills） · 公开 API · 事件 · 配置 · 调用策略
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill/README.zh.md)

### @deepseek-ai/dsh-tool-skill

面向模型的 skill（技能）目录和 skill 工具。

- 模块路径：`skill/tool-skill`
- 重点章节：目录生命周期 · 工具：skill · 模型体验 · 会话目录 · 工具 schema
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/tool-skill/README.zh.md)

## 目标、计划与工作流（14）

### @deepseek-ai/dsh-command-goal

面向用户的 /goal 控制，基于 ctx.goals 实现。该插件通过 ctx.commands 注册一个全局命令，因此每个已组合的命令适配器都能发现并执行它，无需模型轮次。用户 goal 命令 Agent Note 负责用户体验与组合决策。

- 模块路径：`goal/command-goal`
- 重点章节：命令约定 · 组合 · 模型体验 · 用户 /goal 控制 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/goal/command-goal/README.zh.md)

### @deepseek-ai/dsh-goal-round-driver

ctx.goals 的同会话续行驱动器。它通过公开 Agent 与会话服务，把 phase 为 active 且已启用续行的目标转换为连续的 Goal Round；同会话驱动器 Agent Note 记载竞态与生命周期方面的设计理由。

- 模块路径：`goal/goal-round-driver`
- 重点章节：组合 · Round 约定 · Idle 检查点 · 生命周期与持久性 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/goal/goal-round-driver/README.zh.md)

### @deepseek-ai/dsh-goal

事件溯源的同会话目标状态。该服务在 agent（智能体）的现有会话中保留一个当前待完成目标，同时将继续执行的权限作为进程本地续行启用状态。goal 领域 Agent Note 负责设计理由；goal 类型目录记录具体的数据形状。

- 模块路径：`goal/goal`
- 重点章节：配置 · 服务约定 · 扩展点 · 模型体验 · 目标状态变更
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/goal/goal/README.zh.md)

### @deepseek-ai/dsh-tool-goal

ctx.goals 的面向模型控制 API：getgoal、creategoal 和 updategoal。goal 工具 Agent Note 负责权限拆分与 Codex 风格用户体验。

- 模块路径：`goal/tool-goal`
- 重点章节：工具 · 权限 · 配置 · 模型体验 · 系统提示词
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/goal/tool-goal/README.zh.md)

### @deepseek-ai/dsh-jobs-local

@deepseek-ai/dsh-jobs 注册表约定的进程本地实现：LocalJobRegistry 把每条记录保存在内存中，按 kind 签发 <kind-N id，并且只交出全新快照，从不交出实时状态。作为插件加载后即注册为 ctx.jobs。

- 模块路径：`jobs/jobs-local`
- 重点章节：准入 · 生命周期 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/jobs/jobs-local/README.zh.md)

### @deepseek-ai/dsh-jobs

后台任务注册表约定（ctx.jobs）。抽象的 JobRegistry 及其词汇类型在同一份约定下为长时间运行的生产方提供共享 id、owner 隔离、读取、取消、等待、通知和清理；进程局部注册表位于 dsh-jobs-local。生产方插件使用其不透明 id namespace 扩展 JobKindMap。

- 模块路径：`jobs/jobs`
- 重点章节：服务约定 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/jobs/jobs/README.zh.md)

### @deepseek-ai/dsh-tool-jobs

ctx.jobs 的面向模型控制器：三个与 kind 无关的工具、完成通知和一个后台工作提示词区段。加载该插件会附加 ctx.jobs.start() 所要求的控制器。

- 模块路径：`jobs/tool-jobs`
- 重点章节：工具 · 完成通知 · 配置 · 模型体验 · 系统提示词
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/jobs/tool-jobs/README.zh.md)

### @deepseek-ai/dsh-plan-mode

按 agent（智能体）分别记录到日志的 plan 协作状态，提供由部署方配置的引导内容、用于直接进入的 /plan [message] 命令、用于直接退出的 /plan off 命令，以及经用户评审的 exitplanmode 退出方式。Plan mode 是软引导；沙箱模式和批准策略各自强制执行限制，且不读写 plan 状态。

- 模块路径：`plan/plan-mode`
- 重点章节：持久状态 · 模型与人类交互 · 会话投影 · 配置 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/plan/plan-mode/README.zh.md)

### @deepseek-ai/dsh-schedule

dsh-schedule 为未来创建的 live 根 agent（智能体）提供 3 个会话范围内的工具，用于管理持久提醒。版本 1 接受正的安全整数 afterseconds 延时、显式绝对时间 at 目标，以及至少 5 分钟的固定速率 everyseconds 间隔。会话事件日志拥有提醒状态；timer、工具值和模型 follow-up 都是该日志的…

- 模块路径：`schedule/schedule`
- 重点章节：组合 · 持久状态 · 绝对时间输入 · 管理工具 · 交付生命周期
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/schedule/schedule/README.zh.md)

### @deepseek-ai/dsh-tool-todo

面向模型的 todowrite 工具：agent（智能体）的完整任务列表，每次调用都会整体替换。

- 模块路径：`todo/tool-todo`
- 重点章节：功能 · 单一所有者 · 配置 · 验证 · 渲染
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/todo/tool-todo/README.zh.md)

### @deepseek-ai/dsh-tool-ralph

面向模型的 ralph 工具运行固定的前台工作流，把一个不可变目标依次交给多个全新子 agent（智能体）。它展示如何把专用编排策略实现为基于 ctx.workflowEngine 和 ctx.subagents 的普通插件：不会向 agent-loop 添加 Ralph 模式或全新 agent loop（智能体循环），同会话的目标领域也保持独立。策略…

- 模块路径：`workflow/tool-ralph`
- 重点章节：契约 · 生命周期与取消 · 渲染意图 · 配置 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/workflow/tool-ralph/README.zh.md)

### @deepseek-ai/dsh-tool-workflow

面向模型的 workflow 工具：运行一段扇出 subagent 的 JavaScript 编排脚本，并返回脚本的最终值。本包负责基于 ctx.workflowEngine 定义面向模型的 schema 和运行生命周期；脚本解析、执行、上限与取消位于 seam 之后，消费方仍负责面向父级的 schema 和结果包络。

- 模块路径：`workflow/tool-workflow`
- 重点章节：模型看到的内容 · 生命周期 · 渲染意图 · 配置 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/workflow/tool-workflow/README.zh.md)

### @deepseek-ai/dsh-workflow-worker-thread

本包为 WorkflowEngine 提供实现，每次运行使用一个 Node worker thread。worker 执行编排脚本；子 agent（智能体）留在宿主上，脚本通过带类型的宿主／worker 协议经由 ctx.subagents 访问它们。

- 模块路径：`workflow/workflow-worker-thread`
- 重点章节：信任与隔离边界 · 脚本约定 · 运行顺序 · 值边界 · 取消与 dispose
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/workflow/workflow-worker-thread/README.zh.md)

### @deepseek-ai/dsh-workflow

工作流 seam（扩展点，ctx.workflowEngine）执行由模型编写、可扇出 subagent 的编排脚本。该 seam 定义脚本、运行、结果、错误和事件契约；引擎负责决定如何隔离并执行脚本。

- 模块路径：`workflow/workflow`
- 重点章节：服务与运行契约 · 事件 · 失败纪律 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/workflow/workflow/README.zh.md)

## 多 Agent 与外部 Agent（15）

### @deepseek-ai/dsh-acp

通过 JSON-RPC stdio 提供的仅面向自动化的 ACP（Agent Client Protocol） 服务器。程序化客户端可以创建新 harness agent（智能体）、发送文本／图片提示词、收集已提交的 assistant 文本／图片、按策略响应一次性权限请求并取消工作。仓库中的主要客户端是 dsh-subagent-acp。

- 模块路径：`acp/acp`
- 重点章节：插件 · 协议约定 · 生命周期 · 运行 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/acp/acp/README.zh.md)

### @deepseek-ai/dsh-sdk-client

以子进程方式驱动 DeepSeek Harness 运行时、走 stdio JSON-RPC 的 TypeScript 客户端 SDK——Python SDK（deepseek-harness）的设计孪生，共享同一个运行时对端、协议与分层：DeepSeekHarness 是高层自有运行 API，HarnessClient 是低层协议客户端。包（pack…

- 模块路径：`sdk/client`
- 重点章节：DeepSeekHarness · HarnessClient · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sdk/client/README.zh.md)

### @deepseek-ai/dsh-sdk-protocol

DeepSeek Harness SDK 运行时的共享协议格式（wire format）：一个按换行分帧的 JSON-RPC 2.0 传输类，加上协议两端共同使用的具名请求、结果与通知类型。包根枚举协议消费方接口；源模块不支持深层导入。服务端是 dsh-sdk-jsonrpc-server 插件；客户端是 dsh-sdk-client（TypeScri…

- 模块路径：`sdk/protocol`
- 重点章节：传输 · 协议类型 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sdk/protocol/README.zh.md)

### @deepseek-ai/dsh-sdk-jsonrpc-server

jsonrpc 插件通过 stdio 提供以换行符分隔的 JSON-RPC，使进程外 SDK 客户端能够驱动 harness agent（智能体）。HarnessSdkJsonRpcServer 负责协议方法和通知；传输与具名协议类型位于 dsh-sdk-protocol，与客户端 SDK 共享；jsonrpc-demo 提供外围的 cordis.ym…

- 模块路径：`sdk/server`
- 重点章节：组装 · 配置 · stdout 即协议 · 关闭与退出语义 · 协议说明
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sdk/server/README.zh.md)

### @deepseek-ai/dsh-subagent-acp

ACP（Agent Client Protocol）提供方会在全新的子进程中运行每个 subagent，并作为 Agent Client Protocol 客户端驱动它。这是 spawn 与 fork 的进程外替代方案：子 agent（智能体）拥有自己的运行时、会话、模型配置和工具。

- 模块路径：`subagent/subagent-acp`
- 重点章节：启动与所有权 · 能力与上下文 · 配置 · 结束原因映射 · 进程边界
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent-acp/README.zh.md)

### @deepseek-ai/dsh-subagent-claude-code

本包（package）注册固定的 claude-code subagent 提供方。每次接受运行请求后，它都会在发起委托的会话工作区中调用官方 Claude Agent SDK，通过共享子进程服务解析原生 claude 可执行文件，提交一个自包含的文本任务，并通过共享的 dsh-subagent 结果约定仅返回最终答案。

- 模块路径：`subagent/subagent-claude-code`
- 重点章节：启动与所有权 · 原生设置与交互 · 能力与上下文 · 配置 · 产品兼容性与证据
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent-claude-code/README.zh.md)

### @deepseek-ai/dsh-subagent-codex

本包注册固定的 codex subagent 提供方。每次接受运行请求后，它都会在发起委托的会话工作区中启动官方 codex app-server --stdio 命令，创建一个临时 Codex 线程，提交一个自包含的文本任务，并通过共享的 dsh-subagent 结果约定仅返回最终答案。

- 模块路径：`subagent/subagent-codex`
- 重点章节：启动与所有权 · 能力与上下文 · 配置 · 产品兼容性与证据 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent-codex/README.zh.md)

### @deepseek-ai/dsh-subagent-dsh-sdk

SDK 提供方会在全新的子进程中把每个 subagent 作为完整的 DeepSeek Harness 运行时运行，并经由 TypeScript SDK 客户端 通过 stdio JSON-RPC 驱动。它是 subagent-acp 之外的第二个进程外后端，差异在协议格式（wire format）和子进程约定：ACP（Agent Client Pro…

- 模块路径：`subagent/subagent-dsh-sdk`
- 重点章节：启动与所有权 · 停止原因映射 · 能力与上下文 · 配置 · 进程边界
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent-dsh-sdk/README.zh.md)

### @deepseek-ai/dsh-subagent-fork-in-process

fork 提供方会创建一个进程内子 agent（智能体），并以父 agent 已完成的对话轮次作为初始内容。它与 spawn 共用全部运行机制；唯一的行为差异是会话初始内容。

- 模块路径：`subagent/subagent-fork-in-process`
- 重点章节：初始内容边界 · 启动与能力 · 配置 · 模型体验 · 子 agent 历史与包络
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent-fork-in-process/README.zh.md)

### @deepseek-ai/dsh-subagent-in-process-driver

本包是两个进程内提供方共用的运行驱动器。spawn 不传入会话初始内容；fork 传入父 agent（智能体）已完成轮次的前缀。其余机制，包括深度、子 agent 创建、可选的子 agent 定制、结果读取、取消和 dispose（资源释放），都在此共用同一套实现。

- 模块路径：`subagent/subagent-in-process-driver`
- 重点章节：启动约定 · 取消与所有权 · spawn 与 fork 输入 · 结构化输出 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent-in-process-driver/README.zh.md)

### @deepseek-ai/dsh-subagent-spawn-in-process

spawn 提供方会在当前进程中创建一个全新的子 Agent。子 agent（智能体）有自己的会话，看不到父 agent 的对话历史，并复用宿主的 agent 工厂及 LLM（大语言模型）/工具服务。

- 模块路径：`subagent/subagent-spawn-in-process`
- 重点章节：行为 · 能力 · 配置 · 模型体验 · 子 agent 请求
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent-spawn-in-process/README.zh.md)

### @deepseek-ai/dsh-subagent

subagent seam 允许一个 agent（智能体）通过具名提供方把工作委派给子 agent。调用方统一使用 ctx.subagents 服务 API；提供方决定子 agent 在当前进程、其他进程，还是通过未来的传输方式运行。

- 模块路径：`subagent/subagent`
- 重点章节：服务 API · 能力 · 持久化描述符 · 委派深度 · 委派策略
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/subagent/README.zh.md)

### @deepseek-ai/dsh-tool-subagent-control

可选的全局具名 sendmessage、interruptagent 与 listagents 工具是 ctx.subagents 之上的轻量适配器。绑定提供方的 @deepseek-ai/dsh-tool-subagent 实例会为每种传输注册不同的委派工具；这个单独加载的包只注册一次共享控制工具，因此多个委派工具绝不会重复注册全局控制工具。根插件注…

- 模块路径：`subagent/tool-subagent-control`
- 重点章节：模型体验 · 工具 schema · 中断结果 · 投递结果 · 列表结果
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/tool-subagent-control/README.zh.md)

### @deepseek-ai/dsh-tool-subagent-report

可选的子级作用域 report 工具是 ctx.subagents.reportFrom() 之上的轻量适配器。它为每个可继续的进程内子级提供一条返回通道，指向启动该子级的 Agent（智能体），并安装指示子级使用该通道的提示词 section。本包注册的是可继续子级设置贡献，而不是全局工具，因此该工具及其指引只存在于这些子级内部。根 Agent、一次…

- 模块路径：`subagent/tool-subagent-report`
- 重点章节：模型体验 · 工具 schema · 上报结果 · 父级可见的报告 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/tool-subagent-report/README.zh.md)

### @deepseek-ai/dsh-tool-subagent

基于一个已配置 ctx.subagents 提供方、面向模型的委派工具。更换提供方只会改变传输，不会改变执行约定。

- 模块路径：`subagent/tool-subagent`
- 重点章节：提供方选择与生命周期 · 配置 · 并发 · 模型体验 · 工具 schema
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/tool-subagent/README.zh.md)

## WebUI 与交互（62）

### @deepseek-ai/dsh-attachment-local

这是 @deepseek-ai/dsh-attachment 的私有本地实现。对象存放在 <DSHHOME/attachments/v1/objects/<sha256-prefix/<sha256，并通过不透明的 sha256: 标识符寻址。每个进程都会通过将每个祖先目录项逐级同步到文件系统根目录，为某个 home 一次性证明其持久性，因此绝不会把另…

- 模块路径：`attachment/attachment-local`
- 重点章节：模型体验 · 已知限制与待完成工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/attachment/attachment-local/README.zh.md)

### @deepseek-ai/dsh-attachment

持久附件服务边界。ctx.attachments 校验并持久提交不可变图片字节，随后返回可序列化的 ImageAttachmentRef；消费方绝不会在会话事件中持久保存浏览器路径、对象 URL、提供方 URL 或 base64。

- 模块路径：`attachment/attachment`
- 重点章节：模型体验 · 已知限制与待完成工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/attachment/attachment/README.zh.md)

### @deepseek-ai/dsh-client-connection

协议消费层：客户端插件的 apply 会挂载 ctx.connection（共享 API 客户端 + 当前页面的 loopback 状态 + 可观察且按 generation 生效的 hostDescription + 单消费方流循环启动器）；导出表层携带协议约定类型、AbstractApiClient 抽象，以及循环的 sink／配置类型。每次就绪握…

- 模块路径：`client/connection`
- 重点章节：/api 浏览器信任栅栏 · /api WebSocket 下行 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/connection/README.zh.md)

### @deepseek-ai/dsh-client-hmr

为通过脚本加载的客户端插件提供热重载。web 组合包无条件挂载该行；没有重建 watcher（pnpm run dev:web）改写客户端 bundle 时，轮询观察不到变化，链路保持空闲。

- 模块路径：`client/hmr`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/hmr/README.zh.md)

### @deepseek-ai/dsh-client-locale

locale 插件：LocaleRuntime——zh／en 偏好以 locale.preference 存储在 $DSHHOME/settings.yaml 中；若没有显式 Host 值，全新浏览器会暂时使用 navigator 请求的语言（按主子标签匹配；若其请求的语言本应用都不提供，则使用 zh）。Host 读取在插件激活后执行，因此 setti…

- 模块路径：`client/locale`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/locale/README.zh.md)

### @deepseek-ai/dsh-client-modules

客户端模块系统：Node 内部 ESM loader 的浏览器端对等实现，以惰性 CJS 表实现。web 外壳挂载 vendored cordis Loader 来治理配置项（fiber 生命周期、inject 等待、update/refresh），并通过其 internal 约定注入该包的 ClientModuleLoader；vendored 一侧…

- 模块路径：`client/modules`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/modules/README.zh.md)

### @deepseek-ai/dsh-client-runtime

客户端 cordis 启动与不依赖 React 的对象服务：SlotRegistry 包装 SlotCore 并提供 renderer 数据源；SessionRuntime 拥有 Session 对象、列表与 scope 状态，以及供已注册 conversation view target 共用的事件窗口与历史分页。WorkspaceRuntime 依…

- 模块路径：`client/runtime`
- 重点章节：Slot 声明注入 · Workspace 与 Session 列表 · New Session 与 blank 镜像 · 待处理队列投影 · Conversation 组装
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/runtime/README.zh.md)

### @deepseek-ai/dsh-client-schema-form

面向 settings 编辑器的 schema／草稿模型层。wire 侧的 settings.describe 携带每个 namespace 的序列化 schemastery schema（schema.toJSON() 的 ref 封装）；rehydrateSchema 用 new Schema(json) 将其还原（rehydrate）为活的校验器…

- 模块路径：`client/schema-form`
- 重点章节：约定 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/schema-form/README.zh.md)

### dsh-client-ui-agent-preset

agent preset 的各个表层：General 设置中的一行，用于选择新建会话据以组装的 preset；新建会话界面上的一枚 chip，用于选择下一个会话的 preset；会话标题旁的一个只读标签；以及一个设置页分区，用于管理名单——复制、删除、默认值，以及通往 preset 自身文件的入口。

- 模块路径：`client/ui-agent-preset`
- 重点章节：为什么它是"新建会话"的偏好设置 · 新建会话 chip · 会话标题旁的标签 · 它读什么、写什么 · 管理分区
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-agent-preset/README.zh.md)

### @deepseek-ai/dsh-client-ui-attachment

纯 React 附件原子组件（零 cordis）：输入框草稿图片栏（AttachmentRail）、聊天历史图片画廊（MessageImage/ImageGallery）、原图灯箱（ImageLightbox）与整页拖放遮罩（DropOverlay）。所有文案都由持有方插件在自己的语言命名空间中解析后经 label props 传入，此包不读取任何应用…

- 模块路径：`client/ui-attachment`
- 重点章节：附件栏 · 消息图片与灯箱 · 拖放遮罩 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-attachment/README.zh.md)

### @deepseek-ai/dsh-client-ui-commands

客户端命令 API（ctx.commandUi）：以会话为 key 的命令目录缓存、带 matchSpace／matchEnter 决策钩子的 / 命令 source、三类派发（execute／popupSelect／leadingInput），以及面向业务包的 popupSelect 注册。Web 命令 Agent Note 记录了这项决策。

- 模块路径：`client/ui-commands`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-commands/README.zh.md)

### @deepseek-ai/dsh-client-ui-conversation

会话领域：骨架（标题栏／标签页／编辑器／空状态）、聊天视图（分组步骤摘要流、流式尾部隔离与轮次状态）、编辑器 dock（与输入区一同 sticky 的会话统计行）、输入区 dock（队列行加 todo 计划条）、详情壳层，以及按 scope 寻址的 ConversationController。工具展示属于 ui-tool。

- 模块路径：`client/ui-conversation`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-conversation/README.zh.md)

### @deepseek-ai/dsh-client-ui-deliverables

产出文件与可点击文件引用功能的属主。Node 侧向系统提示词 registry 注册最终回复指引；浏览器侧把已完成轮次末尾的产出文件行注册到 chat 视图的 conversation.chat.turnTail slot，并将收尾正文中匹配的行内代码引用转换为链接。正式提供的组合中只有 Web patch 加载本包；从 cordis.yml 中删去这…

- 模块路径：`client/ui-deliverables`
- 重点章节：模型体验 · 可点击文件引用指引 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-deliverables/README.zh.md)

### @deepseek-ai/dsh-client-ui-directory-picker-browse

应用内目录浏览界面：浏览式选取交互的浏览器半边。它通过 ui-workspace 的两个 directory-flow 洞（conversation.hero.workspace.directoryFlow 与 sidebar.workspaces.directoryFlow）装入「选择工作区目录」对话框，经 ctx.workspaces 驱动本地 H…

- 模块路径：`client/ui-directory-picker-browse`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-directory-picker-browse/README.zh.md)

### @deepseek-ai/dsh-client-ui-directory-picker-native

原生目录选择界面：原生选取交互的浏览器半边。它通过 ui-workspace 的两个 directory-flow 洞（conversation.hero.workspace.directoryFlow 与 sidebar.workspaces.directoryFlow）装入一个无渲染占位者，每次收到 open 请求就用 ctx.workspaces…

- 模块路径：`client/ui-directory-picker-native`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-directory-picker-native/README.zh.md)

### @deepseek-ai/dsh-client-ui-goal

Goal 界面插件（浏览器端部分）：GoalBar 条带是 conversation.input.dock composer 上下文堆栈中的第二张独立卡片（order 10，位于 Todo 之后、Queue 之前）。活值经 useProjection('goal') 到达——host 计算的全量值由历史尾页播种、由 session/projection…

- 模块路径：`client/ui-goal`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-goal/README.zh.md)

### @deepseek-ai/dsh-client-ui-input-trigger

输入触发流水线插件：光标处的 / 与 @ 检测（词边界 + guard tier 规则）、分组候选菜单，以及把 pick 路由到已注册 source。ctx.inputTriggers 拥有 source roster，并按会话 scope（sessionOf）各解析一个 InputTriggerController；对话接线层在 controller…

- 模块路径：`client/ui-input-trigger`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-input-trigger/README.zh.md)

### @deepseek-ai/dsh-client-ui-jobs

Web 后台任务特性的归属方：向 conversation.session.header.actions 贡献一个条目，列出当前会话可见的 ctx.jobs 记录。数据完全来自 dsh-client-runtime 从 session/jobs 帧折叠出的 jobsBySession 列表镜像，因此本包不发任何 RPC，除弹层开合外不持有任何状态。

- 模块路径：`client/ui-jobs`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-jobs/README.zh.md)

### @deepseek-ai/dsh-client-ui-layout

外壳插件：三栏 AppFrame（拖动手柄与让步链）加 ctx.layout 面板几何服务；它注册到运行时拥有的 root slot，并声明 sidebar、conversation、details 和 conversation.empty。侧边栏的缩放边界是不可见命中条带，详情栏边界则保留其浮动胶囊；让步期间只有详情栏会收缩并随后自动关闭。关闭的侧边…

- 模块路径：`client/ui-layout`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-layout/README.zh.md)

### @deepseek-ai/dsh-client-ui-message-feedback

单条消息反馈插件的浏览器侧：一对 Like/Dislike 按钮加一个可选备注，作为 conversation.chat.assistant-actions 条带的 feedback 条目（order 10）贡献。该条带由 ui-conversation 声明，渲染在已定稿助手消息的 IconActions 行内、复制与分支之间，因此控件沿用该行的样式…

- 模块路径：`client/ui-message-feedback`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-message-feedback/README.zh.md)

### @deepseek-ai/dsh-client-ui-model-selection

模型选择插件（浏览器侧）：两个入口共用一份会话级目录，由 ModelDirectoryResolver（ctx.modelDirectories）持有。对于普通会话，/model popupSelect 贡献项（经 ctx.commandUi 注册）与 composer 的具名 conversation.input.model slot 都通过同一个 …

- 模块路径：`client/ui-model-selection`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-model-selection/README.zh.md)

### @deepseek-ai/dsh-client-ui-permission-presets

面向两种不同生命周期的浏览器权限界面。「通用」设置行读取显式暴露的 permission Settings 描述符，从 host 的动态 defaultPreset enum 中推导选项，并携带描述符的 revision 写入一条 settings.mutate 路径操作。它的 observable 经 slot 系统的 hooks 格传递，因此 Re…

- 模块路径：`client/ui-permission-presets`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-permission-presets/README.zh.md)

### @deepseek-ai/dsh-client-ui-plan

Plan mode 状态徽章，纯浏览器 surface 插件。浏览器侧占用会话声明的 conversation.input.plan 单实例 seat（位于 access 模式控件右侧）；node 侧是空 apply（roster 行）。plan 行为本身——/plan 命令、边界或空闲即时提交的 plan/mode 状态、plan 投影单元与 pol…

- 模块路径：`client/ui-plan`
- 重点章节：模型体验 · 已知局限与延后工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-plan/README.zh.md)

### @deepseek-ai/dsh-client-ui-primitives

纯 React 原子组件（零 cordis）：StateDot、DisclosureRow、icds 图标、Button/Pill/Menu/Modal/Input、Toast 短时横幅、OnboardingSurface 首次使用接管层（portal 到 body 的遮罩加不透明展示层，在且仅在自身生命周期内保持 root 为 inert）、mark…

- 模块路径：`client/ui-primitives`
- 重点章节：悬浮卡片 · Toast · Markdown 渲染 · 终端输出 · Read 渲染
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-primitives/README.zh.md)

### @deepseek-ai/dsh-client-ui-settings-general

设置外壳、无特定功能归属文案与持久化产品引导 namespace。它以触发控件和模态设置面板占用 sidebar.settings，把 settings.section 账本投影成导航、把 settings.onboarding 账本投影成每次只挂载一个步骤的引导流程，并在设置页面上注册所有不属于单一功能的内容：触发器、标题栏与关闭控件内容、本地配置文…

- 模块路径：`client/ui-settings-general`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-settings-general/README.zh.md)

### @deepseek-ai/dsh-client-ui-settings-models

模型设置与产品引导插件。同一个 client Cordis 插件会注册 Models 页面和两个有序的首次使用弹窗：版本化内测声明，以及按条件显示的 DeepSeek 官方凭据步骤。两个步骤共用同一套弹窗组件，并继续由 settings.onboarding 排序。Models 平面把三个协议领域汇聚为一个共享快照：llm.providers（可配置提…

- 模块路径：`client/ui-settings-models`
- 重点章节：模型列表与端点询问 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-settings-models/README.zh.md)

### @deepseek-ai/dsh-client-ui-settings-plugin-inventory

Web 设置中的只读插件列表标签页。浏览器插件注册一个 id 为 all 的本地化 settings.plugins.tab 贡献；“插件”分区拥有导航入口与标签栏。插件激活期间不会读取 Remote；首次选择该标签页时才挂载组件，并通过 api-remotes 懒调用 ctx.remote.pluginInventory.list()。

- 模块路径：`client/ui-settings-plugin-inventory`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-settings-plugin-inventory/README.zh.md)

### dsh-client-ui-settings-plugins

插件设置分区及其插件配置标签页。该分区拥有标题与紧凑的标签栏；功能插件通过 settings.plugins.tab 贡献页面。本包自己的标签页为每个配置由用户拥有的 Host 插件展示一张可展开卡片。卡片展示插件名称及其管辖范围；就地展开后是绑定到该插件 settings 命名空间的手写控件，每个字段标注用户是否覆盖过它，并提供重置回部署组装值的入口。

- 模块路径：`client/ui-settings-plugins`
- 重点章节：这里会出现什么 · 扩展点 · 写入 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-settings-plugins/README.zh.md)

### @deepseek-ai/dsh-client-ui-settings

设置领域的底座，承担两项职责，本身不含任何呈现内容。它提供 ctx.settingsScope——每个偏好设置行绑定自己那份持久化命名空间分区所用的宿主传输层；并声明由注册方填充的设置 slot 类型：settings.trigger／settings.header／settings.close（界面框架内容）、settings.action（内容标题…

- 模块路径：`client/ui-settings`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-settings/README.zh.md)

### @deepseek-ai/dsh-client-ui-sidebar

侧边栏外壳插件：负责字标、New Session 操作、布局持有的折叠控件、可感知滚动的区域 seat，以及固定在底部的 Settings seat。ui-workspace 持有渲染到 sidebar.workspaces 的 Workspace 与 Session 浏览器；本包既不派生其中的行，也不持有其视图偏好。折叠到布局拥有的 56px 轨道仍…

- 模块路径：`client/ui-sidebar`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-sidebar/README.zh.md)

### @deepseek-ai/dsh-client-ui-skill

skill（技能）调用 source 的浏览器端：把 / 触发的 skill source 注册进 ctx.inputTriggers。普通会话的候选来自 skill.list RPC，以每次调用的 ClientSessionContext 投影中的 {sessionId} 寻址，host 从会话 header 解析 cwd。宿主提供每一个用户可调用的…

- 模块路径：`client/ui-skill`
- 重点章节：skill 工具行 · 模型体验 · 用户显式 skill 调用 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-skill/README.zh.md)

### @deepseek-ai/dsh-client-ui-slots

Slot 注册表纯核心、slot 终端设计：SlotMap 声明合并、SlotCore 上唯一的 register 组合 API、四 share 组件 props 类型家族、store seat 类型家族，以及 renderer 安装约定。只使用 React 类型；该包不依赖 React，也不依赖 Cordis。

- 模块路径：`client/ui-slots`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-slots/README.zh.md)

### @deepseek-ai/dsh-client-ui-subagent

Web subagent 功能 owner：向 conversation.session.header.actions 贡献可懒加载展开的目录树，向会话编辑器链贡献按原因区分的只读替代呈现，并保留注册到 ctx.inputTriggers 的既有 @ 引用 source。

- 模块路径：`client/ui-subagent`
- 重点章节：模型体验 · 用户提示词中的 subagent label 文本 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-subagent/README.zh.md)

### @deepseek-ai/dsh-client-ui-theme

主题插件：基于 --dsw- token 基础样式表（静态尺度 + 别名语义层）的 ThemeRuntime。该服务拥有实时主题偏好（light／dark／system），将 system 通过 prefers-color-scheme 解析为实际主题，并发布不可变的 ThemeSnapshot，通过 theme/change 事件通知变化；它绝不接触…

- 模块路径：`client/ui-theme`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-theme/README.zh.md)

### @deepseek-ai/dsh-client-ui-tool

Client 工具展示插件。ui-conversation 通过 conversation.chat.node 的匹配 key 分发每个已排序的 tool-call Conversation Node；本包渲染其中的 root 及其 Code Dispatch 子调用，并把每个原子调用通过 keyed slot tool.call.toolview 分…

- 模块路径：`client/ui-tool`
- 重点章节：渲染约定 · 原子工具视图 · 模型体验 · 已知限制与后续工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-tool/README.zh.md)

### @deepseek-ai/dsh-client-ui-trajectory

Trajectory 渲染按轮次组织的事件记录表，其中可选择用户、助手、工具和嵌套子工具记录。较粗的分割线标示轮次边界，紧凑的行内标记标识步骤，主记录表仅保留索引、事件和内容；选择记录则会打开局部检查器，查看 token 用量、耗时、输入、输出和计时。可滚动的概述区域默认保持滚动条滑块透明，直到鼠标悬停该区域或其中包含键盘焦点时才显示，同时不改变滚动条…

- 模块路径：`client/ui-trajectory`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-trajectory/README.zh.md)

### @deepseek-ai/dsh-client-ui-user-questions

Web 提问功能插件：其浏览器侧把 question 条目注册到会话拥有的 conversation.composer 键控 slot 中。其主机侧刻意为空——在那里挂载 dsh-tool-ask-user 会把工具放进注册表的全局层，而全局层会并入每一个 agent（智能体），无论它由哪个 preset 组装，于是一个「两工具」的 benchmark…

- 模块路径：`client/ui-user-questions`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-user-questions/README.zh.md)

### @deepseek-ai/dsh-client-ui-workflow-run

这个浏览器插件把持久化的顶层工作流运行重建为独立 Chat 节点。它消费由 dsh-tool-workflow 拥有的四类 tool-workflow/ Session 事件，注册一个 ConversationNodeDefinition，并通过 keyed conversation.chat.node slot 渲染，不改变现有工作流工具卡。

- 模块路径：`client/ui-workflow-run`
- 重点章节：持久状态与回放 · 展示与导航 · 装配 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-workflow-run/README.zh.md)

### @deepseek-ai/dsh-client-ui-workspace

共享 Workspace 浏览器与选择器插件。WorkspaceBrowser 填充侧边栏的 sidebar.workspaces slot，WorkspacePicker 则填充页面局部 Session Intent 主视觉区的 conversation.hero.workspace slot；两个界面使用同一套 Workspace 菜单和添加流程。

- 模块路径：`client/ui-workspace`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-workspace/README.zh.md)

### @deepseek-ai/dsh-client-web-react

slot 终端设计的外壳侧 React 胶水：createSlotRenderer（外壳安装到运行时 SlotRegistry 的 SlotRenderer 实现）、SessionProvider（由框架接入的 render prop，也作为标准 seat 注入到声明会话 scope 子 slot 的配置项）、bindSnapshotSelector（…

- 模块路径：`client/web-react`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/web-react/README.zh.md)

### @deepseek-ai/dsh-client-web

Web 外壳内核：new AppWebEntry(el, seams?).run() 通过两阶段启动（web2）挂载整个客户端。第一阶段（模块侧）：构建客户端模块系统（@deepseek-ai/dsh-client-modules），以主机推送的配置项图（window.DSHBOOT）为基础，并行预取 immediately 层级；执行组合包只会注册 …

- 模块路径：`client/web`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/web/README.zh.md)

### @deepseek-ai/dsh-command-feedback

与触发方式无关的会话反馈，以及面向用户的 /feedback 采集。本包导出 recordFeedback(session, text)；该函数会追加一个仅写入日志的 feedback/record 事件。该插件通过 ctx.commands 注册一个全局命令，因此每个已组合的命令适配器都能发现它；随附的 Web 客户端无需模型轮次即可执行。

- 模块路径：`feedback/command-feedback`
- 重点章节：命令约定 · 会话共享披露 · 本插件做什么、不做什么 · 组合 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/feedback/command-feedback/README.zh.md)

### @deepseek-ai/dsh-message-feedback

本包提供由 Host 拥有、针对单条已完成 assistant 消息的可编辑反馈。它注册 ctx.messageFeedback，在 storage-domain 中为每个 Session 持久化一条绑定生命周期的伴随记录（sidecar），并发布 Host messageFeedback.list、messageFeedback.put 与 mess…

- 模块路径：`feedback/message-feedback`
- 重点章节：配置 · 数据、生命周期与持久性 · 服务与 Host Remote 契约 · Compare-and-set 与幂等性 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/feedback/message-feedback/README.zh.md)

### @deepseek-ai/dsh-host-apiproxy

所有客户端共用的 API 网关由三部分组成：TypeScript API 约定（src/api/，不依赖 Node，可从浏览器导入）、fetch 载体对（src/fetch/：宿主侧的 toFetchHandler，以及客户端侧的 AbstractApiClient 与平台子类）和宿主侧实现（src/api-proxy.ts：createApiProx…

- 模块路径：`host/apiproxy`
- 重点章节：共享 Agent 默认值（agent-default-model Settings 分节） · 约定层（/api） · 载体层（/client + 根路径） · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/apiproxy/README.zh.md)

### @deepseek-ai/dsh-host-directory-picker-auto

目录选择 seam 的自适应选择器：一个只有 node 半侧的插件，在启动时一次性判定宿主处境，并把匹配的双面后端——-native 或 -browse——作为真实的 Loader 条目挂进内存根树（绝不持久化到配置文件；根树的 write() 是 no-op）。由于后端以普通条目的形式到达，其 browser half 被 client 模块表发现的…

- 模块路径：`host/directory-picker-auto`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/directory-picker-auto/README.zh.md)

### @deepseek-ai/dsh-host-directory-picker-browse

目录选择 seam 的应用内浏览后端：BrowseDirectoryPicker 以 browse 能力注册 ctx.directoryPicker——基于 Node 标准库（跨 OS 适配本就由它承担）提供单层目录列举与子目录创建。宿主屏幕上不渲染任何东西，因此该后端能服务原生后端无法触及的远程客户端。

- 模块路径：`host/directory-picker-browse`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/directory-picker-browse/README.zh.md)

### @deepseek-ai/dsh-host-directory-picker-native

目录选择 seam 的原生 OS 选择器后端：NativeDirectoryPicker 以 native 能力注册 ctx.directoryPicker，其 pick(signal) 每次调用打开一个原生选择器并解析出所选绝对路径（取消时为 null）。平台工具不经 shell 调用：macOS 使用 osascript，Linux 使用 Zeni…

- 模块路径：`host/directory-picker-native`
- 重点章节：模型体验 · 已知限制与延期工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/directory-picker-native/README.zh.md)

### @deepseek-ai/dsh-host-directory-picker

web GUI 宿主的工作区目录选择是一项能力 seam。抽象的 DirectoryPicker 服务（ctx.directoryPicker）是其 Service Definition。该服务只提供一个方法：capability()，它返回一个可辨识联合类型，说明操作者如何选择目录。后端之间的用户交互不同，不只是实现不同：{ kind: 'nativ…

- 模块路径：`host/directory-picker`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/directory-picker/README.zh.md)

### @deepseek-ai/dsh-host-frontend-static

Web 壳的 SPA dist 服务器：一个函数插件（配置为 {distIndex}），占据 webserver 的唯一回退席位，并按壳层锁定的语义服务已构建的前端目录——越出 dist 根目录的遍历返回 403，任何未命中项都以 HTTP 200 回退到 index.html（SPA 路由），未知扩展名按 application/octet-stre…

- 模块路径：`host/frontend-static`
- 重点章节：模型体验 · 已知限制与延期工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/frontend-static/README.zh.md)

### @deepseek-ai/dsh-host-plugin-inventory

当前 Cordis Loader 树的只读 Host 投影。PluginInventoryGateway 注册 pluginInventory 服务，并发布一个由 Typert 生成的直接 Remote：pluginInventory/list。每次调用都直接读取 ctx.loader.entries()，跳过结构性的 group 行，再按 Loade…

- 模块路径：`host/plugin-inventory`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/plugin-inventory/README.zh.md)

### @deepseek-ai/dsh-host-webserver

Web HTTP 与 upgrade route 注册插件（默认导出 WebServer，配置为 {host, port}）：一个在激活时开始监听的 node:http 服务器，提供 ctx.webServer。register(route) 添加具名的 exact／prefix HTTP route；registerUpgrade(route) 添加…

- 模块路径：`host/webserver`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/webserver/README.zh.md)

### @deepseek-ai/dsh-commands

由插件负责、供交互式 UI 适配器使用的面向用户命令注册表。插件命令注册 Agent Note定义了其边界与分发约定。

- 模块路径：`interaction/commands`
- 重点章节：服务约定 · 组合 · 模型体验 · 直接面向用户的命令 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/interaction/commands/README.zh.md)

### @deepseek-ai/dsh-permission-presets

通过 ctx.permissionPresets（PermissionPresetService）提供面向用户的权限预设。每个配置名称都会将 sandbox/mode 与 approval/policy 组成一组；默认项为 workspace-write（workspace-write + ask）和 danger-full-access（danger…

- 模块路径：`interaction/permission-presets`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/interaction/permission-presets/README.zh.md)

### @deepseek-ai/dsh-tool-ask-user

模型侧 askuserquestion 工具，基于 ctx.userQuestions 实现。当模型需要确认、选择结果或缺失的信息才能继续时，它可以借此向用户提出简明问题。

- 模块路径：`interaction/tool-ask-user`
- 重点章节：工具 · 职责 · 模型体验 · 工具 schema · 工具调用历史与结果
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/interaction/tool-ask-user/README.zh.md)

### @deepseek-ai/dsh-user-approval

与通道无关的一次性审批 seam。ctx.approval.request(req) 返回 allowed-once、rejected、cancelled 或 unavailable；应答者缺失或失败时会以拒绝方式关闭，授权也只适用于所请求的操作。确切事件签名见 approval.md 的生成区块。

- 模块路径：`interaction/user-approval`
- 重点章节：模型体验 · 当前审批策略上下文 · 工具结果 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/interaction/user-approval/README.zh.md)

### @deepseek-ai/dsh-user-questions

用户交互 Service Definition。它定义 ctx.userQuestions，供面向模型的工具或权限插件在需要暂停工作并询问人类决定时使用。

- 模块路径：`interaction/user-questions`
- 重点章节：服务：UserQuestionService（ctx 键：userQuestions） · 公开 API · 关键类型 · 呈现意图 · 职责
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/interaction/user-questions/README.zh.md)

### @deepseek-ai/dsh-tool-web

面向模型的 web 工具套件 websearch 与 webfetch，构建于 web 能力 seam（ctx.web）之上。它只负责面向模型的事项：工具名称、JSON Schema、snakecase 参数名称、提示词区段、结果数量上限、结果格式、HTML→markdown 呈现，以及 UI 呈现投影——presentCall、presentResu…

- 模块路径：`web/tool-web`
- 重点章节：工具 · 配置 · 稳定注册 · 模型体验 · 系统提示词
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/web/tool-web/README.zh.md)

### @deepseek-ai/dsh-web-fetch-http

一个匿名公共 HTTP(S) WebFetchProvider，用于 harness web 能力 seam（ctx.web）。它获取具体 URL，返回状态码和长度受限的解码内容。

- 模块路径：`web/web-fetch-http`
- 重点章节：职责拆分 · 传输卫生 · 配置 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/web/web-fetch-http/README.zh.md)

### @deepseek-ai/dsh-web-search-deepseek

由 DeepSeek 支持的 WebSearchProvider，用于 harness web 能力 seam（ctx.web）。它调用 DeepSeek 的 Anthropic 兼容 Messages API（POST {baseURL}/messages），启用原生 websearch20250305 服务器工具，并把 DeepSeek 返回的结构…

- 模块路径：`web/web-search-deepseek`
- 重点章节：与专用搜索端点的区别 · 配置 · 映射 · 请求日志 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/web/web-search-deepseek/README.zh.md)

### @deepseek-ai/dsh-web-search-exa

由 Exa 支持的 WebSearchProvider，用于 harness web 能力 seam（ctx.web）。它调用 Exa 的 POST /search 端点并请求高亮摘要内容，把扁平 results[] 映射为 seam 规范化的 WebSearchResult。

- 模块路径：`web/web-search-exa`
- 重点章节：配置 · 映射 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/web/web-search-exa/README.zh.md)

### @deepseek-ai/dsh-web-search-perplexity

由 Perplexity 支持的 WebSearchProvider，用于 harness web 能力 seam（ctx.web）。它调用 Perplexity 的 OpenAI 兼容 POST /chat/completions 端点，把生成答案与引用映射为 seam 规范化的 WebSearchResult。

- 模块路径：`web/web-search-perplexity`
- 重点章节：配置 · 映射 · 模型体验 · 辅助 Perplexity 请求 · 间接的会话工具结果
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/web/web-search-perplexity/README.zh.md)

### @deepseek-ai/dsh-web

WebRuntime（ctx.web）定义 harness 具备哪些 web 访问能力（搜索 web、抓取 URL），并通过多个提供方实现，不把模型约定绑定到某个厂商的 API 形状。

- 模块路径：`web/web`
- 重点章节：服务 API（ctx.web） · 选择 · 词汇 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/web/web/README.zh.md)

## 协议、API 与基础设施（14）

### @deepseek-ai/dsh-api-gateway

为 Host 与 Client 两侧的 Cordis 环境提供 Typert RPC endpoint。Host 入口提供 ctx.typertGateway，@deepseek-ai/dsh-api-gateway/client 则提供 ctx.remote；两者使用同一份生成的 InvocationDescriptor 约定，并将业务选择交给 AP…

- 模块路径：`api/gateway`
- 重点章节：Host 服务：TypertGatewayService（ctx key：typertGateway） · Client 服务：ClientRemote（ctx key：remote） · 模型体验 · 已知限制与延期工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/api/gateway/README.zh.md)

### @deepseek-ai/dsh-api-remotes

为本应用选定的 Host Remote 能力提供双侧 BFF。Host 入口负责 Agent/Session 身份策略；Client 入口以运行时值形式导入生成的 /remote 产物，通过 ctx.remote.$mount() 挂载每项贡献，并重新导出对应的声明合并。Client 业务包依赖该外观，而不依赖 Gateway 实现或单独的 Remot…

- 模块路径：`api/remotes`
- 重点章节：转发的 Host 事件 · 构建边界 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/api/remotes/README.zh.md)

### dsh-invariants

用于包自有运行时不变量检查的可配置注册表服务。根插件注册 ctx.invariants；它不包含产品检查或产品包导入。每个工作区包都发布一个 ./invariant 配套入口，用于注册其精确 npm 包名。

- 模块路径：`runtime-diagnostics/invariants`
- 重点章节：服务：InvariantRegistry（ctx.invariants） · 包配套入口 · 组合 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/runtime-diagnostics/invariants/README.zh.md)

### @deepseek-ai/dsh-typert-generator

TypeScript 项目分析器和模型驱动的 Typert 生成器。在生成任何产物之前，它会先将开发者编写的源类型树转换为独立于编译器的 FaceModel 和 TypeGraph 数据。静态分析无需 Cordis 即可消费该模型；各产物生成组件均不会接收 TypeScript 抽象语法树（AST）或类型检查器对象。

- 模块路径：`typert/generator`
- 重点章节：分析模型 · 产物生成与选择性发布 · 本仓库的 Cordis 投影 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/typert/generator/README.zh.md)

### @deepseek-ai/dsh-typert-loader

生成的 Typert 产物所用的 Loader 集成，仅支持 Node。该插件需要 ctx.loader 和 ctx.typert；它本身不提供注册表。

- 模块路径：`typert/loader`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/typert/loader/README.zh.md)

### @deepseek-ai/dsh-typert-protocol

该包提供不依赖编译器的声明，由业务包、生成的 Typert 产物、宿主网关和客户端 API 共享。它负责 Remote 服务基类、装饰器、显式绑定回退、可通过声明合并扩展的协议映射、调用描述符、编解码器和提供方约定；它不执行 TypeScript 分析，也不注册具体 Cordis 服务。

- 模块路径：`typert/protocol`
- 重点章节：Remote 声明 · Typert 协议 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/typert/protocol/README.zh.md)

### @deepseek-ai/dsh-typert-registry

生成的 Typert 产物所用的运行时注册表。每个注册项包含某个包在一个 face 上的业务反射信息，以及可选的运行时 Zod schema；ctx.typert 会以原子方式同时注册两者，并在发起调用的 Cordis fiber 释放时一并移除它们。TypeScript 分析和代码生成由 dsh-typert-generator 负责。

- 模块路径：`typert/registry`
- 重点章节：公开 API · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/typert/registry/README.zh.md)

### dsh-atomic-write

零依赖的原子文件替换，供绝不允许在磁盘上留下不完整、被符号链接劫持或权限过宽内容的文件型存储共用：用户设置文档（dsh-settings-file）与凭据存储（dsh-credentials-local）。

- 模块路径：`util/atomic-write`
- 重点章节：接口面 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/atomic-write/README.zh.md)

### dsh-brand

Branded<B 名义类型原语：一个微小的仅类型包，无运行时代码，也不依赖其他 harness 包；所有负责跨边界 id 的包都会共享它。

- 模块路径：`util/brand`
- 重点章节：Branded 是什么 · 策略：为跨包边界的 id 添加品牌
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/brand/README.zh.md)

### dsh-home-paths

DeepSeek Harness 用户数据的共享文件系统路径辅助工具。

- 模块路径：`util/home-paths`
- 重点章节：DSH 主目录 · 监听路径 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/home-paths/README.zh.md)

### dsh-launch-environment

把本次运行的环境冻结为一份不可变快照，并记住每个值来自哪一层。消费方用它而不是 process.env 解析面向用户的值，因为各层的可信程度并不相同，而压平后的视图无法区分它们。

- 模块路径：`util/launch-environment`
- 重点章节：解析 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/launch-environment/README.zh.md)

### dsh-native-command

宿主原生 OS 集成共享的零依赖免 shell execFile 运行器：一次 runNativeCommand(command, args, signal) 调用直接 spawn 可执行文件（绝不拼 shell 字符串），以 utf8 捕获 stdout/stderr，把调用方的 abort 传播为子进程终止，并在 Windows 上隐藏瞬时控制台窗…

- 模块路径：`util/native-command`
- 重点章节：接口面 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/native-command/README.zh.md)

### dsh-output-retention

一个轻依赖的保留库：为必须限制返回上下文量的工具提供有界的面向模型输出。调用方将项或文本分片送入有界对象，然后取回保留的内容和精确的省略元数据。

- 模块路径：`util/output-retention`
- 重点章节：对外接口 · 资源模式 · truncated 是预算事实，绝不表示「不完整」 · 字节，而非字符 · 工具映射
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/output-retention/README.zh.md)

### dsh-timeout

超时的时序与分类部分：一个零依赖纯函数库（无运行时 harness 依赖），由每个需要限制调用方超时提示、启动 deadline，并在之后区分「已超时」与「已取消」的能力共享。

- 模块路径：`util/timeout`
- 重点章节：对外接口 · timeoutMs <= 0 哨兵值 · 使用形态 · 哪些操作不设置超时 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/timeout/README.zh.md)

## 示例与测试支持（9）

### @deepseek-ai/dsh-acp-demo

ACP（Agent Client Protocol）自动化服务器应用：默认 agent（智能体）主干、客户端通过 @deepseek-ai/dsh-acp 创建的 agent、JSONL 持久化，以及语义检查点机制，并通过一个 JSON-RPC stdio bin 对外提供服务。程序化客户端创建新会话；此包不挂载人工交互 UI。

- 模块路径：`examples/acp-demo`
- 重点章节：组合 · 配置 · Bin · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/examples/acp-demo/README.zh.md)

### @deepseek-ai/dsh-agent-spine-demo

将默认的不含执行器、不含 UI 的 agent（智能体）主干作为一个 Cordis 组合包插件。它加载每个 harness agent 所需的固定服务集合，包括本地 skill（技能）提供方，并将循环的 agents 列表作为自身配置转发。因此，应用包只需添加入口和可替换后端，就能组合出可工作的 agent。

- 模块路径：`examples/agent-spine-demo`
- 重点章节：它加载的插件树 · 有意留在组合包外的组件 · 配置 · 为何使用代码组合包，而非共享 YAML include · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/examples/agent-spine-demo/README.zh.md)

### @deepseek-ai/dsh-sdk-jsonrpc-demo

只包含 bin 的应用，启动外部 cordis.yml；其 jsonrpc 入口通过按换行分隔的 stdio 为 SDK 客户端提供服务。配置负责组合主干、后端和服务插件。发布的 dsh-jsonrpc-agent bin 从配置项目解析裸插件。Python SDK 的 dsh-jsonrpc-agent-pkg 单文件可执行运行时改用 lib/pac…

- 模块路径：`examples/jsonrpc-demo`
- 重点章节：配置发现 · 退出生命周期 · stdout 是协议 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/examples/jsonrpc-demo/README.zh.md)

### @deepseek-ai/dsh-acp-snapshot

ACP（Agent Client Protocol）快照套件工具包：无密钥快照层（pnpm run test:snapshot，见测试策略）背后的共享机制。示例只需场景表和 fixture（测试前置数据）目录就能获得完整快照套件；每项比较/保护机制都位于此处，受每文件覆盖率门禁约束，而不是在每个示例中复制。

- 模块路径：`test-support/acp-snapshot`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/test-support/acp-snapshot/README.zh.md)

### @deepseek-ai/dsh-agent-loop-testkit

为运行具体 AgentLoop 的测试共享挂载先决依赖。mountAgentLoopTestDependencies(ctx, options?) 按依赖顺序安装 LLM（大语言模型）、会话、系统提示词、工具和 agent（智能体）服务，然后在 agent loop 挂载前返回。

- 模块路径：`test-support/agent-loop-testkit`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/test-support/agent-loop-testkit/README.zh.md)

### @deepseek-ai/dsh-client-test-runtime

面向客户端功能测试的 jsdom slot 测试运行时：真实 Cordis Context、生产 SlotRegistry 与 web-react 渲染器，围绕带类型的 session/workspace 测试替身组装。功能套件无需逐套件手搭机器即可测遍声明、注册、scope、store、inject、渲染、更新与销毁——且不存在任何生产逻辑的第二份实现。

- 模块路径：`test-support/client-runtime`
- 重点章节：模型体验 · 已知限制与延期工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/test-support/client-runtime/README.zh.md)

### @deepseek-ai/dsh-llm-mock-server

可编脚本的 OpenAI 兼容 HTTP／SSE（Server-Sent Events）服务器，用于在无提供方密钥的情况下测试真实 LLM（大语言模型）适配器、agent loop（智能体循环）和恢复策略。它接受 POST /chat/completions 和 POST /v1/chat/completions；每个已接受请求按到达顺序消费一个已配置…

- 模块路径：`test-support/llm-mock-server`
- 重点章节：独立使用 · 行为脚本 · 随机模式 · 时序与内容控制 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/test-support/llm-mock-server/README.zh.md)

### @deepseek-ai/dsh-llm-replay

用于无密钥快照测试的 LLM（大语言模型）回放插件。它根据已记录的会话 JSONL fixture（测试前置数据）重建模型流，使测试无需 API 密钥即可针对固定的模型 transcript（文本记录）启动真实 agent（智能体）。配置 providers 后，它会注册仅用于回放的适配器，其模型目录可供测试模型发现功能的场景使用；未配置 provid…

- 模块路径：`test-support/llm-replay`
- 重点章节：fixture 的工作方式 · 嵌套 agent：每会话键控 · 配置 · 导出项 · 插件导出形态
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/test-support/llm-replay/README.zh.md)

### @deepseek-ai/dsh-loader-smoke

用于测试通过 Cordis Loader 启动应用和 cordis.yml 的共享子进程 harness。resolveExampleLaunch 选择本地 src mode（tsx 和根 tsconfig 路径）或 CI lib mode（普通 Node 和包导出）；选择依据为显式 mode 或 DSHEXAMPLEMODE。

- 模块路径：`test-support/loader-smoke`
- 重点章节：模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/test-support/loader-smoke/README.zh.md)

## 其他模块（61）

### 包

npm scope 为 @deepseek-ai/dsh-；Cordis Service 子类和函数插件通过 ctx.effect()、ctx.on() 或 ctx.waterfall() 注册。规则见包与根规则。

- 模块路径：``
- 重点章节：层级结构 · 依赖
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/README.zh.md)

### acp/：Agent Client Protocol 自动化

ACP（Agent Client Protocol）组通过该协议将 harness 中的 agent（智能体）公开给程序化客户端。它是互操作传输层，不是展示或人机交互层；配对的进程外 subagent 客户端在 subagent/subagent-acp，因为它实现的是 subagent 提供方接口。

- 模块路径：`acp`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/acp/README.zh.md)

### api/：Remote API 层

面向应用的 Remote 技术栈。remotes 负责 BFF 策略和选定的业务 API，gateway 则实现 Host 与 Client 环境共用的 Typert 一元 RPC endpoint。

- 模块路径：`api`
- 重点章节：已知限制与延期工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/api/README.zh.md)

### attachment/：持久附件能力族

持久二进制附件 seam 及其本地文件系统实现。两者均为产品包。

- 模块路径：`attachment`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/attachment/README.zh.md)

### boot/：共享的 app bin 启动粘合层

由 apps/cli 和 examples/ demo bin 共享、与渠道无关的启动库。

- 模块路径：`boot`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/boot/README.zh.md)

### bundle/ — profile 插件组合包

Profile 组合包：在 manifest（元数据清单）中声明 "dsh": { "bundle": { "patch": "./cordis.patch.yml" } } 的 npm 包，因此可作为 patch 层安装进 dsh --profile 组合（profile 约定）。组合包的实体是它的 patch 列表；有些组合包还附带由其 patch…

- 模块路径：`bundle`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/bundle/README.zh.md)

### client/ — web GUI 浏览器端

dsh web GUI 的浏览器侧：shell 启动、浏览器与宿主通信、共享 UI 服务和功能插件。编写规则见 AGENTS.md；宿主半侧是 host/。除 test-runtime 外，均为名为 @deepseek-ai/dsh-client-<name 的产品包。

- 模块路径：`client`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/README.zh.md)

### code-runtime/ — 代码执行能力家族

代码执行能力 seam（参见能力 seam）：运行时 Service Definition，用于对宿主提供的异步绑定执行模型编写的程序，并捕获它打印和返回的内容；可替换的提供方；以及工具注册表的 Code Mode Consumer（tools: { mode: code }，即 runcode 工具和按所加载运行时 language 生成的 SDK）…

- 模块路径：`code-runtime`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/code-runtime/README.zh.md)

### compaction/ — 压缩能力家族

一个压缩（compaction）能力家族（参见能力 seam）：Service Definition、摘要提供方、无模型工具结果修剪配套工具，以及用户命令 Consumer。这些全是产品包。

- 模块路径：`compaction`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/compaction/README.zh.md)

### context/ — 请求上下文扩展

在不定义工具的情况下添加模型可见的请求上下文的产品插件。agent-instructions 包含在默认 dsh-agent-spine-demo 组合包中，可通过组合包配置禁用；time-context、tmux-context 和 session-reference 需主动启用。

- 模块路径：`context`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/context/README.zh.md)

### core/ — 产品 API 主干

构成 harness 默认控制主干的会话日志、系统提示词组装、工具注册表、agent（智能体）词汇、部署默认模型选择和具体循环。这些是产品包，即插件和消费方构建所依赖的稳定接口。

- 模块路径：`core`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/core/README.zh.md)

### credentials/：凭据引用

凭据能力家族将引用解析与提供方分离：

- 模块路径：`credentials`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/credentials/README.zh.md)

### e2b/ — E2B 远程运行时家族

这是一个实验性提供方组合 POC，把一个文件系统／进程执行环境放进 E2B Linux 沙箱。E2B 只提供沙箱生命周期与两个基础 OS 适配器；提供方无关的消费方在其上构建更高层能力。

- 模块路径：`e2b`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/e2b/README.zh.md)

### examples/：开箱可运行的演示组合包

预先组合的插件组合包，供轻量叶节点 cordis.yml 加载，无需手工组装主干和运行入口。这些是 演示／参考 包；npm 名称的 -demo 后缀表明每个包都不属于产品对外接口，直接查看包名即可辨认。仓库根目录 examples/ 下的可运行叶节点与 Python SDK 运行时 是消费方；每个消费方都只包含可替换后端和一个组合包入口。

- 模块路径：`examples`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/examples/README.zh.md)

### extensions/：agent（智能体）修改自身运行时

agent 修改自身运行时：检查已加载的插件与服务接口、定义并运行模型编写的动态包（dynamic package）并再次撤下，外加受限 repository Plugin 运行时。两个浏览器半的包住在这里而不是 packages/client/，因为它们是本子系统双半包的其中一半；host 聚合把它们排除在外，让两个契约面各自保有独立的编译 prog…

- 模块路径：`extensions`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/extensions/README.zh.md)

### feedback/：记录的人类反馈

反馈家族公开两份刻意分离的契约：写入权威 Session 日志的不可变评价，以及挂在单条 assistant 消息上的可编辑本地伴随记录（sidecar）反馈。两者都不会进入模型对话。

- 模块路径：`feedback`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/feedback/README.zh.md)

### fs/：文件系统能力族

文件系统栈包括：提供方约定（执行世界路径、有界文本 I/O 与带可选版本防护的原子变更）、本地实现、政策门禁插件（已观察状态、编辑前读取、版本防护的写入/编辑）、面向模型的文件工具与执行器，以及基于 ripgrep 的发现工具。全部都是产品包。

- 模块路径：`fs`
- 重点章节：文件 I/O 不设超时
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/fs/README.zh.md)

### goal/：持久化的同会话目标

agent 会话的持久目标状态，独立于消费它的面向模型工具与续行策略。goal 状态是所属会话日志的一部分；消费方依赖 dsh-goal，绝不依赖具体的 agent loop（智能体循环）。

- 模块路径：`goal`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/goal/README.zh.md)

### guard/ — 循环卫生 guard 家族

行为 guard 插件监视 agent loop（智能体循环）中的无效模式，并强制执行单次调用预算。guard 是核心服务和扩展点的自包含消费方，而非可替换能力。

- 模块路径：`guard`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/guard/README.zh.md)

### @deepseek-ai/dsh-repeat-tool-reminder

这是一个仅提供建议的循环中断器，而非面向模型的工具：它不会出现在工具列表中，不会否决或改写调用，只增加一种行为。它监视每个 agent（智能体）的工具调用流，统计以完全相同的规范化参数连续调用同一工具的次数；达到所配置的连续次数时，它会注入逐级增强的提示，要求模型停止重复、重新阅读上一次结果，并改用其他方案或结束任务。究竟是换一种方式重试、收集更多证据…

- 模块路径：`guard/repeat-tool-reminder`
- 重点章节：配置 · 链语义 · 提醒传递 · 模型体验 · 首个阈值的上下文消息
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/guard/repeat-tool-reminder/README.zh.md)

### dsh-tool-call-timeout-policy

工具调用超时强制执行器：单个 tools/execute 环绕分发监听器，会在 exec.signal 上设置单次调用的协作式截止时间；适用于声明了 timeoutMs 且声明位于其 ToolDefinition 上的工具。该截止时间先到时，它返回结构化 TOOLTIMEOUT 结果。预算从工具自身的声明中读取（ToolDefinition.timeo…

- 模块路径：`guard/timeout-policy`
- 重点章节：插件（命名空间：timeout-policy） · 行为 · 协作式，而非硬终止 · 与其他 tools/execute 包装层组合 · 模型体验
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/guard/timeout-policy/README.zh.md)

### hooks/ — 钩子桥接与共享协议

hooks 子系统让用户像使用 Claude Code 和 Codex 一样，在生命周期节点扩展 agent（智能体）：把桥接插件指向现有 hooks.json（或设置），即可忠实运行这些外部 shell 钩子。规范扩展接口本身是 harness 的类型化拦截点（参见拦截扩展点 Agent Note）；「原生钩子」只是这些扩展点上的普通 Cordis …

- 模块路径：`hooks`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/hooks/README.zh.md)

### @deepseek-ai/dsh-hook-protocol

Claude Code／Codex hook 协议格式（wire format）的共享核心。它不是 Cordis 插件：不注册也不注入任何内容。它是一个库，提供两个桥接插件（@deepseek-ai/dsh-hooks-claude-code、@deepseek-ai/dsh-hooks-codex）导入的方言无关原语，使两者都无需重复实现协议中相同的部分。

- 模块路径：`hooks/hook-protocol`
- 重点章节：共享内容（此处）与各方言内容（桥接） · 原语 · hook/ 会话事件 · 模型体验 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/hooks/hook-protocol/README.zh.md)

### @deepseek-ai/dsh-hooks-claude-code

一个 Cordis 插件，在 harness 的规范拦截点上运行用户现有 Claude Code hook 配置（hooks.json 或 settings 文件的 hooks key）中受支持的 command hook 子集。它是 hooks 子系统的 CC 方言部分，负责桥接中 CC 格式的逐事件 stdin payload、CC 的 env 和…

- 模块路径：`hooks/hooks-claude-code`
- 重点章节：配置 · Hook 点 → 类型化 Decision · 上下文源 · 模型体验 · Hook 提供的上下文
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/hooks/hooks-claude-code/README.zh.md)

### @deepseek-ai/dsh-hooks-codex

一个 Cordis 插件，在 harness 的规范拦截点上运行用户现有 Codex hook 配置的受支持子集。它是 hooks 子系统中采用 Codex 方言 的一侧。方言无关原语来自 @deepseek-ai/dsh-hook-protocol；该桥接负责处理 Codex 形状的 payload、matcher 模式和决策映射。

- 模块路径：`hooks/hooks-codex`
- 重点章节：配置 · Hook 点 → 类型化 Decision · 上下文源 · 模型体验 · Hook 提供的上下文
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/hooks/hooks-codex/README.zh.md)

### host/ — Web GUI 宿主侧

dsh Web GUI 的宿主侧：所有客户端形态共享的 API 网关，以及承载它的普通 HTTP 服务器。浏览器侧位于 client/；组合应用是 apps/cli，它启动 dsh-base 组合包 来提供 apps/web。这些全是产品包。

- 模块路径：`host`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/host/README.zh.md)

### identity/ — 共享身份

跨产品领域共享的身份值。这些值不表示经过身份验证的账户。

- 模块路径：`identity`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/identity/README.zh.md)

### @deepseek-ai/dsh-anonymous-user-id

会话遥测、直接反馈确认与 DeepSeek 提供方请求共用的匿名身份。getOrCreateAnonymousUserId() 返回一个限定于单个 harness home 的随机 UUID v4，并以裸行形式持久化到 $DSHHOME/.anonymous-user-id（未设置 DSHHOME 时为 ~/.dsh/.anonymous-user-i…

- 模块路径：`identity/anonymous-user-id`
- 重点章节：存储约定 · 组合 · 模型体验 · 已知限制与暂缓工作
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/identity/anonymous-user-id/README.zh.md)

### interaction/：人机协作平面

人与运行中的 agent（智能体）协作所经由的服务与插件——提问、审批、权限预设、命令。这些是产品包：由用户直接操作的真实接口。

- 模块路径：`interaction`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/interaction/README.zh.md)

### jobs/：后台任务能力家族

本家族为长时间运行的工具提供一套按所有者隔离的后台任务协议，用于观察、取消、等待和完成通知。

- 模块路径：`jobs`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/jobs/README.zh.md)

### llm/ — LLM 能力家族

LLM（大语言模型）seam 及其提供方适配器。llm 包同时承担 Service Definition 和 Consumer 角色：抽象服务、内容块词汇和流式分片组装器。提供方适配器注册到 ctx.llm。这些全是产品包。

- 模块路径：`llm`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/llm/README.zh.md)

### lsp/ - LSP 能力家族

语言服务器能力 seam：LSP Service Definition、通用 stdio 提供方，以及面向模型的 lsp 工具。这些全是产品包。

- 模块路径：`lsp`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/lsp/README.zh.md)

### MCP — 模型上下文协议

将 harness 与 MCP 生态系统桥接的包。

- 模块路径：`mcp`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/mcp/README.zh.md)

### @deepseek-ai/dsh-mcp-client

MCP 客户端桥接插件：连接外部 Model Context Protocol 服务器，把它们的工具注册到 ctx.tools，使模型能够通过服务器限定名称（mcp<serverName<rawName）将其作为原生工具使用。

- 模块路径：`mcp/mcp-client`
- 重点章节：用法 · 配置 · 工具命名 · 行为 · 消费的服务
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/mcp/mcp-client/README.zh.md)

### plan/：plan 协作状态

Plan mode 是按 agent（智能体）记录的协作状态，而不是通用模式注册表或能力 seam。

- 模块路径：`plan`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/plan/README.zh.md)

### preset/：按会话组装 agent

agent preset 是一个目录，其中放置一份 agent.cordis.yml。把它挂载到某个 agent（智能体）的 scope 上下文之下，该会话就获得自己的工具与提示词段落，而其他在运行的会话各自保持不变，因此一个进程可以同时运行多个组装方式不同的 agent。

- 模块路径：`preset`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/preset/README.zh.md)

### sandbox/：进程沙箱能力家族

本家族将逐会话限制策略应用于进程执行。它覆盖与宿主共享文件系统和内核的子进程；隔离环境会替换完整的能力实现，而不是在此注册。

- 模块路径：`sandbox`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sandbox/README.zh.md)

### schedule/：仅限 Session 内的提醒

Schedule 家族负责管理提醒，其持久状态保存在原 Session 日志中。进程内 owner 只会在该 Session 拥有 live 根 Agent 时等待；cold Session 再次 live 后会恢复逾期工作，但这不意味着存在外部通知渠道。

- 模块路径：`schedule`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/schedule/README.zh.md)

### sdk/：从另一进程驱动 Harness 运行时

本组包含用于从另一进程驱动 Harness 运行时的协议栈。调用方提供运行时可执行文件及其 cordis.yml；本组不创建、配置、构建或启动开发者项目。TypeScript SDK 决策负责客户端约定，工具链移除负责产品边界。

- 模块路径：`sdk`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/sdk/README.zh.md)

### session-query/：会话检索能力家族

本家族提供经过授权的实时与持久会话日志检索，且独立于压缩（compaction）。

- 模块路径：`session-query`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session-query/README.zh.md)

### session/：持久会话数据平面

这是围绕 core/session 内存中运行的服务构建的持久功能族：包括持久化 seam 及其存储后端和检查点策略、提供日志派生全量值的投影 seam、日志支持的标题，以及外发会话遥测。它们全部都是产品包（package）。session-query/ 仍是同级独立组：读取／工具接口的消费不依赖持久化内部实现。

- 模块路径：`session`
- 重点章节：持久化 · 投影 · 标题 · 遥测
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/session/README.zh.md)

### settings/：用户设置能力族

该包族通过注册的命名空间与可替换存储提供方解析用户可编辑配置。

- 模块路径：`settings`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/settings/README.zh.md)

### shell/ — bash 能力家族

该能力家族涵盖规范执行器 seam、其实现、共享 shell 环境和面向模型的工具。这些全是产品包。

- 模块路径：`shell`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/shell/README.zh.md)

### skill/：skill（技能）能力家族

本家族发现可复用的 agent（智能体）指令，并通过与提供方无关的目录和 loader 将其公开给模型。

- 模块路径：`skill`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/README.zh.md)

### spill/：工具输出 spill 能力家族

本家族持久化过大的工具输出，并以有界预览和取回定位信息替换内联结果。

- 模块路径：`spill`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/spill/README.zh.md)

### storage/：非会话存储家族

本家族通过具名后端和类型化数据形式，持久化会话事件日志以外的应用数据。

- 模块路径：`storage`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/storage/README.zh.md)

### @deepseek-ai/dsh-storage-domain

DeepSeek Harness 存储中心的领域数据形式：在所有已配置的后端注册后，公开可注入的 ctx.storageDomain 服务及对应的 ctx.storage.domain 投影。一个领域通过 defineDomain（zod 记录 schema、从 z.infer 派生的类型）声明一次，通过 DomainFacility.open 打开，…

- 模块路径：`storage/storage-domain`
- 重点章节：配置 · 模型体验 · 持久领域状态 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/storage/storage-domain/README.zh.md)

### @deepseek-ai/dsh-storage-json

存储中心的 JSON 后端：配置根目录下每个单元使用一个人类可读的 <unit.json 文件，注册为后端 json。设计见领域 KV 存储 Agent Note。

- 模块路径：`storage/storage-json`
- 重点章节：模型 · 配置 · 模型体验 · 已存领域记录 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/storage/storage-json/README.zh.md)

### @deepseek-ai/dsh-storage-sqlite

存储中心的 SQLite 后端：注册为后端 sqlite，通过一个数据库提供 kv facet；该数据库由 node:sqlite 操作，可以是单个文件，也可以是 :memory:。设计与取舍见领域 KV 存储 Agent Note。

- 模块路径：`storage/storage-sqlite`
- 重点章节：存储模型 · 配置（schemastery） · 模型体验 · 已存领域记录 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/storage/storage-sqlite/README.zh.md)

### @deepseek-ai/dsh-storage

非会话数据的存储中心（ctx.storage）：具名后端注册表加已挂载的数据形式设施。中心自身不执行 IO：后端拥有介质，数据形式拥有语义。存储家族概述列出了这些包；领域 KV 存储 Agent Note记录了设计理由。

- 模块路径：`storage/storage`
- 重点章节：结构 · 模型体验 · 后端与形式注册 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/storage/storage/README.zh.md)

### subagent/：subagent 能力家族

本家族允许一个 agent（智能体）将工作委派给子 agent。多个具名提供方可在同一上下文中共存。

- 模块路径：`subagent`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subagent/README.zh.md)

### subprocess/：子进程能力家族

这里集中提供一个执行世界的共享进程基底：可执行文件查找、具有原始或收集式 stdio 的完全明确指定的受管子进程树，以及一项底层终端进程原语，负责 PTY 分配、前台进程组和提供方仍可观察到的会话成员清理。命令默认值补全、shell 语义、时限、协议分帧、就绪状态与呈现留在消费方：bash 执行器、LSP 主机、PTY shell 后端与 ACP（Ag…

- 模块路径：`subprocess`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/subprocess/README.zh.md)

### terminal/：持久 PTY 能力家族

PTY 的全称是 Pseudo-Terminal（伪终端）。这项能力提供持久且限定所有者范围的终端会话，适用于需要跨工具调用保留状态或使用交互式 stdin 的工作流。PTY 是单次 bash 与文件系统工具的补充，不会取代后两者更严格的逐操作约定。

- 模块路径：`terminal`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/terminal/README.zh.md)

### test-support/：开发和测试基础设施

这些包为仓库开发、测试和示例提供支持，而不是产品 API。其兼容性取决于所服务的开发需求。

- 模块路径：`test-support`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/test-support/README.zh.md)

### todo/：todo／规划能力家族

面向模型的 todo 能力。它是单一产品包，因为一个 agent（智能体）会话拥有该列表；不存在可替换的提供方约定。

- 模块路径：`todo`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/todo/README.zh.md)

### Typert

Typert 将源代码分析、运行时存储和 Loader 发现机制分离。

- 模块路径：`typert`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/typert/README.zh.md)

### util/：底层共享工具

这些零依赖包提供由多个能力家族共享的小型原语。业务语义仍归各个消费这些原语的能力所有。

- 模块路径：`util`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/util/README.zh.md)

### web/：web 能力家族

本家族提供与提供方无关的 web 搜索和抓取操作，以及消费这些操作的面向模型工具。

- 模块路径：`web`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/web/README.zh.md)

### workflow/：动态工作流能力家族

本家族通过 subagent 运行由模型编写的编排工作流，并将通用工具与固定策略工具公开给模型。

- 模块路径：`workflow`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/workflow/README.zh.md)

### workspace/：workspace 实体家族

本家族拥有持久 workspace：带标题和有序会话成员关系的用户目录。

- 模块路径：`workspace`
- 重点章节：查看原文目录
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/workspace/README.zh.md)

### @deepseek-ai/dsh-workspace

DeepSeek Harness 的 Workspace 实体注册表（ctx.workspaceRegistry）：通过领域数据形式存储持久 workspace 记录、稳定 workspace 顺序和按新到旧排列的候选会话索引。消费方看到 Workspace 接口；实体实现保持包私有。

- 模块路径：`workspace/workspace`
- 重点章节：结构 · 模型体验 · Workspace 记录与会话记账 · 已知限制与暂缓事项
- [中文 README 原文](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/workspace/workspace/README.zh.md)

