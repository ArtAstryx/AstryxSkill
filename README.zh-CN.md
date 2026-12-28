<p align="center"><strong>Astryx Expert Skill</strong><br>Astryx React Design System 专家指南。</p>

<p align="center"><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center"><img src="assets/readme-banner.png" alt="Astryx Expert Skill 项目概览" width="100%"></p>

<p align="center">
<img src="https://img.shields.io/badge/React-19%2B-61DAFB?logo=react&logoColor=black" alt="React 19+">
<img src="https://img.shields.io/badge/AI-Skill-8A2BE2" alt="AI Skill">
<img src="https://img.shields.io/badge/TypeScript-Supported-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/StyleX-Supported-blue" alt="StyleX">
<img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

**Astryx Expert Skill** 是一套面向 AI 编程代理的独立指令集，可帮助开发者构建、定制、调试和维护基于 **Astryx** 的 React 应用。它提供可重复的工作流程，用于核实当前安装版本的 API、组合原生组件、管理主题并验证最终结果。

> 本项目是独立的社区项目，并非 Astryx 官方产品。实际安装版本的 API、CLI 以及对应版本的文档始终是最终依据。

## 功能

| 领域 | 内容 |
|---|---|
| 组件 | 查找组件、核实 API、构建无障碍界面 |
| 页面 | 仪表盘、设置、表单、数据表和详情页 |
| 主题 | 主题 token、深色模式和品牌定制 |
| 样式 | 原生 props、CSS、Tailwind 及有文档支持的 StyleX 集成 |
| React + TypeScript | 现代组件模式与类型安全代码 |
| CLI | 搜索、组件文档、模板和诊断 |
| 无障碍 | 语义结构、键盘操作、焦点和表单 |
| 调试 | 导入、包版本、样式、Provider 和构建错误 |
| 迁移 | 破坏性变更检查与安全升级 |

## 项目内容

- `SKILL.md` — AI 代理的核心指令和任务路由。
- `knowledge/` — 详细技术知识库。
- `skills/` — 专项技能说明。
- `workflows/` — 分步骤工作流程。
- `examples/` — 提示词示例和审查清单。
- `templates/` — 实施计划和错误报告模板。
- `scripts/` — 本地检查与项目分析脚本。
- `assets/` — README 图片资源。

## 安装

克隆仓库：

```bash
git clone https://github.com/ArtAstryx/AstryxSkill.git
```

如果你的 AI 工具支持该格式，请将内容复制到其技能目录，例如 `.agents/skills/astryx-expert`。然后打开 `SKILL.md` 并按照其中的说明操作。请始终根据当前安装的 Astryx 版本文档核实 API 和 CLI 用法。

## 检查

```bash
node scripts/verify-skill-links.mjs
node scripts/inspect-project.mjs
```

这些脚本只执行本地检查，不能替代应用本身的依赖安装、类型检查、测试或生产构建。

## 参与贡献

欢迎提交建议和修正。提交前请检查链接、文档时效性，以及说明是否符合实际 Astryx API。

## 许可证

MIT。详情请查看 [`LICENSE`](LICENSE) 文件。
