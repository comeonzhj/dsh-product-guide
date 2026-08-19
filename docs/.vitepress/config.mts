import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '给产品经理的 dsh 产品化指南',
  description: '不是学习使用 dsh，而是学会用它做产品',
  base: process.env.DOCS_BASE || '/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'dsh 产品化指南',
    nav: [
      { text: '开始', link: '/start/product-lens' },
      { text: '10 个产品玩法', link: '/playbooks/' },
      { text: 'README 索引', link: '/reference/readme-index' },
      { text: 'For PM', link: '/article/dsh-is-pm-required-course' },
      { text: '给 Agent', link: '/agent-kit/' },
    ],
    sidebar: {
      '/start/': [
        { text: '从产品视角理解 dsh', link: '/start/product-lens' },
        { text: '先选产品边界', link: '/start/decision-map' },
        { text: '从创意到插件组合', link: '/start/idea-to-composition' },
      ],
      '/playbooks/': [
        {
          text: '10 个产品玩法',
          items: [
            { text: '总览', link: '/playbooks/' },
            { text: '1. 当场魔改 WebUI', link: '/playbooks/01-live-web-ui' },
            { text: '2. 原厂组件也能换', link: '/playbooks/02-everything-is-plugin' },
            { text: '3. Preset：一套新 Agent', link: '/playbooks/03-agent-presets' },
            { text: '4. 自定义对话怎么压缩', link: '/playbooks/04-compaction' },
            { text: '5. Goal：连续做八轮', link: '/playbooks/05-goals' },
            { text: '6. 当前对话临时加能力', link: '/playbooks/06-live-tools-rules' },
            { text: '7. 把权限做成产品模式', link: '/playbooks/07-permission-modes' },
            { text: '8. Workflow 与 Ralph', link: '/playbooks/08-workflow-ralph' },
            { text: '9. 连 Agent Loop 都能换', link: '/playbooks/09-agent-loop' },
            { text: '10. 从临时改造到正式产品', link: '/playbooks/10-prototype-to-product' },
          ],
        },
      ],
      '/reference/': [
        { text: '完整 README 索引', link: '/reference/readme-index' },
        { text: '配置与验证速查', link: '/reference/configuration-cheatsheet' },
      ],
      '/agent-kit/': [
        { text: 'Agent 使用说明', link: '/agent-kit/' },
        { text: '交互协议', link: '/agent-kit/interaction-contract' },
      ],
    },
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/deepseek-ai/deepseek-harness' },
    ],
    footer: {
      message: '不是学习使用 dsh，而是学会用它做产品。',
      copyright: '独立学习指南，事实以 DeepSeek Harness 源码与 README 为准。',
    },
  },
})
