---
title: 给 Agent 的 dsh 产品设计底座
description: 让 Agent 把产品创意翻译为可验证的 dsh 组合方案
---

# 给 Agent 的 dsh 产品设计底座

本项目同时提供 `dsh-product-designer` Skill 和机器可读模块目录。

## 文件

- [SKILL.md（纯文本下载）](./SKILL.txt)：核心工作流与输出规范。
- [selection-matrix.md（纯文本下载）](./selection-matrix.txt)：按生命周期和产品 concern 选组件。
- [dsh-module-catalog.json](./dsh-module-catalog.json)：从 268 份中文 README 自动抽取的模块、摘要、章节和源链接。

可安装目录位于项目根下：

```text
agent-kit/dsh-product-designer/
  SKILL.md
  agents/openai.yaml
  references/
    selection-matrix.md
    dsh-module-catalog.json
```

## 它和普通 RAG 的区别

目录只负责发现候选模块。Skill 要求 Agent 回到当前源码的配置目录、工具目录和原 README 核对字段，再按产品结果、生命周期、权限、撤销和验收输出方案。它不会把一个生成摘要当成技术事实来源。

## 示例

```text
使用 $dsh-product-designer 设计一个“尽调作战室”：
用户上传材料后，Agent 自动拆成法务、财务、技术三个可继续子 Agent；
当前页面需要一块风险矩阵；所有外部提交必须人工批准；
先做当前会话可体验的 MVP，再给出正式插件和 preset 的固化方案。
```
