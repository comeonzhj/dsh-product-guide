# 给产品经理的 dsh 产品化指南

这不是一份“如何使用 DeepSeek Harness”的产品手册，而是一份“如何把 DeepSeek Harness 当作产品材料”的工作台。

## 本地运行

```sh
npm install
npm run docs:dev
```

构建静态站点：

```sh
npm run docs:build
```

## 同步上游 README

`npm run docs:sync` 会扫描相邻的 `../deepseek-harness/packages/**/README.zh.md`，重新生成：

- `docs/reference/readme-index.md`：按产品能力分类的完整中文 README 索引。
- `docs/public/agent-kit/dsh-module-catalog.json`：供 Agent 检索的模块目录。
- `agent-kit/references/dsh-module-catalog.json`：随本地 Skill 分发的同一份目录。

生成物只保存路径、摘要、标题和章节结构，不复制上游正文。这样既能跟随 dsh 更新，又把原 README 保持为唯一事实来源。

## 给 Agent 使用

把 `agent-kit/dsh-product-designer/` 目录复制为 Agent 的 Skill，或直接让 Agent 读取其中的 `SKILL.md`。它会先把产品创意翻译成产品约束，再从目录和本指南中选择 dsh 的插件、preset 与 UI 槽位，输出验证路径和风险，而不是只报一串包名。
