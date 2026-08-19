---
title: 配置与验证速查
description: 产品方案中最容易混淆的配置层级和验收口径
---

# 配置与验证速查

## 配置层级

| 层级 | 主要用途 | 典型文件/入口 |
|---|---|---|
| Profile | 一个可启动产品的组合包列表与用户 patch | Harness home 下的 profile、`cordis.patch.yml` |
| Bundle | 可分发的一层 Cordis 配置项 | 包内 `cordis.patch.yml` |
| Overlay | 按 id 替换配置或插入新行 | profile patch、home patch、`--patch` |
| Preset | 一个会话级 Agent 组合 | `<preset>/agent.cordis.yml` |
| Dynamic package | 当前进程内的临时插件 | `cordis_define` / `cordis_run` |
| Settings | 用户层未来默认值或实时读取设置 | `$DSH_HOME/settings.yaml` |

查看机器实际启动的配置树：

```sh
dsh --profile web --dump-config
```

任何配置字段都应回到 dsh 自动生成的 [`docs/config-catalog.zh.md`](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/config-catalog.zh.md) 核对。

## 验收矩阵

| 声称的能力 | 至少验证 |
|---|---|
| 当前会话热改 | 下一步请求发生变化；stop 后恢复；重启后消失 |
| preset | 两个新会话能力隔离；未来默认变化不影响旧会话 |
| UI 热更新 | 当前页面变化；页面刷新；插件崩溃 fallback；业务状态不丢 |
| Skill | 发现、加载、禁用、删除、同名 scope 遮蔽 |
| 持久状态 | flush 后重启/恢复；日志可重建；损坏时明确失败 |
| 权限 | 直接执行路径真正拒绝，而不只是隐藏按钮或 schema |
| Goal/Workflow | 预算耗尽、取消、失败、恢复、部分结果 |
| Subagent | 并发、通知、transcript、interrupt 与 dispose 的差异 |

## README 阅读顺序

1. 第一段：模块边界。
2. 配置：可调旋钮。
3. 模型体验：prompt、schema、token、KV Cache。
4. 生命周期/事件：什么时候生效和撤销。
5. 已知限制：产品承诺不能越过的边界。
