import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(here, '..')
const workspaceRoot = path.resolve(projectRoot, '..')
const harnessRoot = path.join(workspaceRoot, 'deepseek-harness')
const packagesRoot = path.join(harnessRoot, 'packages')
const githubBase = 'https://github.com/deepseek-ai/deepseek-harness/blob/master/'

const categoryRules = [
  ['Agent 核心与会话', /^(core|session|session-query|context)\//],
  ['模型、提示词与上下文', /^(llm|prompt|compaction|token-meter)\//],
  ['工具、代码与执行环境', /^(tools|code-runtime|shell|subprocess|terminal|fs|lsp|e2b|sandbox|approval|spill)\//],
  ['自定义、Preset 与 Skill', /^(preset|skill|extensions|bundle|boot|settings|credentials)\//],
  ['目标、计划与工作流', /^(goal|plan|todo|workflow|schedule|jobs|task)\//],
  ['多 Agent 与外部 Agent', /^(subagent|acp|sdk)\//],
  ['WebUI 与交互', /^(client|host|interaction|web|attachment|feedback)\//],
  ['协议、API 与基础设施', /^(api|jsonrpc|typert|persistence|telemetry|runtime-diagnostics|util)\//],
  ['示例与测试支持', /^(examples|test-support)\//],
]

function categoryFor(relativeDir) {
  return categoryRules.find(([, matcher]) => matcher.test(relativeDir))?.[0] ?? '其他模块'
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const target = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...await walk(target))
    else if (entry.name === 'README.zh.md') files.push(target)
  }
  return files
}

function cleanInline(value) {
  return value
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
    .replace(/[`*_>#]/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractSummary(markdown) {
  const body = markdown
    .replace(/^# .+$/m, '')
    .replace(/^\[English\].+$/m, '')
    .split('\n')
  const paragraphs = []
  let current = []
  let fenced = false
  for (const line of body) {
    if (line.startsWith('```')) {
      fenced = !fenced
      continue
    }
    if (fenced || line.startsWith('#') || line.startsWith('|') || line.startsWith('- ') || line.startsWith('<')) continue
    if (!line.trim()) {
      if (current.length) paragraphs.push(current.join(' '))
      current = []
      continue
    }
    current.push(line.trim())
    if (current.join(' ').length > 240) break
  }
  if (current.length) paragraphs.push(current.join(' '))
  const summary = cleanInline(paragraphs.find(Boolean) ?? '该模块 README 未提供独立摘要，请查看原文。')
  return summary.length > 180 ? `${summary.slice(0, 177)}…` : summary
}

function extractHeadings(markdown) {
  return [...markdown.matchAll(/^#{2,3}\s+(.+)$/gm)]
    .map((match) => cleanInline(match[1]))
    .filter(Boolean)
    .slice(0, 12)
}

const files = (await walk(packagesRoot)).sort()
const modules = await Promise.all(files.map(async (file) => {
  const markdown = await readFile(file, 'utf8')
  const sourcePath = path.relative(harnessRoot, file).split(path.sep).join('/')
  const relativeDir = path.relative(packagesRoot, path.dirname(file)).split(path.sep).join('/')
  const h1 = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? relativeDir
  return {
    id: relativeDir.replaceAll('/', '--'),
    package: cleanInline(h1),
    module: relativeDir,
    category: categoryFor(relativeDir),
    summary: extractSummary(markdown),
    headings: extractHeadings(markdown),
    sourcePath,
    sourceUrl: `${githubBase}${sourcePath}`,
  }
}))

const counts = new Map()
for (const module of modules) counts.set(module.category, (counts.get(module.category) ?? 0) + 1)

const lines = [
  '---',
  'title: 全部模块 README 索引',
  'description: DeepSeek Harness 中文 README 的产品化索引',
  'outline: [2, 3]',
  '---',
  '',
  '# 全部模块 README 索引',
  '',
  `这里收录 \`packages/\` 下 **${modules.length} 份中文 README**。摘要与章节由脚本自动抽取，原文仍是事实来源。想找配置字段时优先看 README 的“配置”；想判断对模型的影响时看“模型体验”；想知道能否安全用于产品时看“已知限制与暂缓事项”。`,
  '',
  '> 每次 dsh 源码更新后运行 `npm run docs:sync`。本页和 Agent 目录会一起刷新。',
  '',
  '## 快速选路',
  '',
  '| 你在设计什么 | 先看 |',
  '|---|---|',
  '| 一种新的 Agent 身份或能力组合 | Preset、Persona、System Prompt、Skill |',
  '| 会话中即时增加能力 | Extensions、Tool Cordis、Tools |',
  '| 新交互或新界面 | Client、Host、UI Slots、HMR |',
  '| 长任务、反复迭代、自动验收 | Goal、Workflow、Ralph、Jobs |',
  '| 并行专家、后台同事或外部 Agent | Subagent、ACP、SDK |',
  '| 上下文成本与长期会话 | Compaction、Session、Token Meter |',
  '| 安全、审批、文件与命令执行 | Sandbox、Approval、FS、Shell |',
  '',
]

for (const [category] of [...categoryRules, ['其他模块']]) {
  const rows = modules.filter((module) => module.category === category)
  if (!rows.length) continue
  lines.push(`## ${category}（${rows.length}）`, '')
  for (const module of rows) {
    const section = module.headings.slice(0, 5).join(' · ') || '查看原文目录'
    lines.push(
      `### ${module.package}`,
      '',
      `${module.summary}`,
      '',
      `- 模块路径：\`${module.module}\``,
      `- 重点章节：${section}`,
      `- [中文 README 原文](${module.sourceUrl})`,
      '',
    )
  }
}

const docsReference = path.join(projectRoot, 'docs', 'reference')
const publicKit = path.join(projectRoot, 'docs', 'public', 'agent-kit')
const localSkill = path.join(projectRoot, 'agent-kit', 'dsh-product-designer')
const localKitReferences = path.join(localSkill, 'references')
await Promise.all([docsReference, publicKit, localKitReferences].map((dir) => mkdir(dir, { recursive: true })))
await writeFile(path.join(docsReference, 'readme-index.md'), `${lines.join('\n')}\n`)

const catalog = {
  generatedAt: new Date().toISOString(),
  source: 'deepseek-ai/deepseek-harness packages/**/README.zh.md',
  moduleCount: modules.length,
  categoryCounts: Object.fromEntries(counts),
  modules,
}
const catalogText = `${JSON.stringify(catalog, null, 2)}\n`
await writeFile(path.join(publicKit, 'dsh-module-catalog.json'), catalogText)
await writeFile(path.join(localKitReferences, 'dsh-module-catalog.json'), catalogText)

const skillSource = path.join(localSkill, 'SKILL.md')
await cp(skillSource, path.join(publicKit, 'SKILL.md'))
await cp(path.join(localKitReferences, 'selection-matrix.md'), path.join(publicKit, 'selection-matrix.md'))
await cp(skillSource, path.join(publicKit, 'SKILL.txt'))
await cp(path.join(localKitReferences, 'selection-matrix.md'), path.join(publicKit, 'selection-matrix.txt'))
await mkdir(path.join(projectRoot, 'docs', 'article'), { recursive: true })
await cp(
  path.join(projectRoot, 'articles', '透彻理解-dsh-是-ai-产品经理的必修课.md'),
  path.join(projectRoot, 'docs', 'article', 'dsh-is-pm-required-course.md'),
)
console.log(`Generated README index and Agent catalog for ${modules.length} modules.`)
