Astryx Expert Skill

<p align="center">
<strong>Your AI-powered expert guide to the Astryx React Design System.</strong>
</p>

<p align="center">
A comprehensive AI skill for building, customizing, and understanding React applications with Astryx.
</p>

<p align="center">
<img src="https://img.shields.io/badge/React-19%2B-61DAFB?logo=react&logoColor=black" alt="React 19+"/>
<img src="https://img.shields.io/badge/AI-Skill-8A2BE2" alt="AI Skill"/>
<img src="https://img.shields.io/badge/TypeScript-Supported-3178C6?logo=typescript&logoColor=white" alt="TypeScript"/>
<img src="https://img.shields.io/badge/StyleX-Supported-blue" alt="StyleX"/>
<img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License"/>
</p>

Overview

Astryx Expert Skill is a specialized AI skill designed to help AI coding agents understand and work professionally with the Astryx React Design System.

It gives AI agents structured knowledge about Astryx architecture, components, APIs, styling, theming, customization, and development workflows.

Instead of generating generic React interfaces, the skill guides AI agents to use Astryx's native components, follow its design principles, and produce consistent, maintainable, production-ready code.

Whether you're building a dashboard, SaaS application, admin panel, settings page, or a complete product interface, Astryx Expert helps your AI agent work with Astryx more effectively.

Features
Component Knowledge — Understand component APIs, properties, variants, states, and composition patterns.
Styling & Customization — Work with StyleX, CSS, Tailwind, and native component styling APIs.
Theme System — Understand themes, design tokens, CSS variables, dark mode, and component overrides.
Layout Architecture — Build complex interfaces using Astryx layout primitives and compound components.
React Integration — Follow modern React 19+ and TypeScript development practices.
CLI Integration — Discover components, documentation, templates, and themes using the Astryx CLI.
Accessibility — Preserve keyboard navigation, focus management, semantic structure, and accessible interactions.
Version Awareness — Verify component APIs against the installed Astryx version.
Anti-Hallucination Rules — Avoid invented components, props, variants, and undocumented APIs.
Production-Oriented Workflow — Follow structured implementation, customization, debugging, and validation processes.
What Can It Do?
Task	Description
Build interfaces	Create complete React pages using Astryx
Explore components	Discover components and their APIs
Customize components	Modify appearance using supported styling methods
Create themes	Work with design tokens and theme configuration
Build layouts	Compose complex responsive interfaces
Debug issues	Diagnose styling, import, and configuration problems
Understand APIs	Explain props, variants, states, and component behavior
Improve existing projects	Refactor generic React UI into Astryx components
Create reusable patterns	Build consistent application-level UI components
Supported Technologies
Technology	Purpose
React 19+	UI framework
TypeScript	Type safety
Astryx	Component system
StyleX	Component styling
CSS	Custom styling
Tailwind CSS	Utility-first styling
Next.js	React application framework
Vite	Development environment

Compatibility depends on the installed Astryx release and the project's configuration.

Installation
Option 1 — Clone the repository
bash
git clone https://github.com/YOUR_USERNAME/astryx-expert-skill.git


Copy the skill into your project's agent skills directory:

bash
mkdir -p .agents/skills/astryx-expert

cp astryx-expert-skill/SKILL.md \
  .agents/skills/astryx-expert/SKILL.md


Your project should look like this:

text
your-project/
├── .agents/
│   └── skills/
│       └── astryx-expert/
│           └── SKILL.md
├── src/
├── package.json
└── ...

Option 2 — Install manually
Download SKILL.md from this repository.
Create a folder named astryx-expert.
Place SKILL.md inside it.
Add the folder to your AI agent's supported skills directory.

For other agents, use their documented skill discovery conventions.

Usage

Once installed, your AI agent can use Astryx Expert when working with Astryx projects.

Example prompts:

Build a dashboard

text
Build a modern analytics dashboard using Astryx.
Use native Astryx components and follow its layout
and styling conventions.


Explore a component

text
Explain how the Dialog component works in Astryx.
Show its API, props, variants, composition patterns,
and customization options.


Customize a component

text
Customize the Astryx Button component.
Investigate its native styling API first,
then implement the required visual changes.


Create a theme

text
Create a custom Astryx theme with a consistent
color palette, typography, spacing, and dark mode.


Debug an existing project

text
Inspect my Astryx installation and identify
why my components are not rendering correctly.


Refactor existing UI

text
Refactor this React interface to use native
Astryx components wherever possible.
Preserve existing functionality.

Customization Methods

Astryx Expert teaches AI agents to select the appropriate customization method instead of immediately writing custom CSS.

The recommended priority is:

Native component properties.
Theme tokens.
Theme component overrides.
StyleX (xstyle).
CSS and Tailwind.
Swizzle and source customization.

This approach helps maintain consistency with the Astryx design system while reducing unnecessary overrides.

Documentation Discovery

The skill encourages agents to verify information using official documentation and the installed package version.

Examples of CLI commands:

bash
npx @astryxdesign/cli component --list

npx @astryxdesign/cli component Button --detail full

npx @astryxdesign/cli docs

npx @astryxdesign/cli theme list

npx @astryxdesign/cli template --list


The AI should prioritize installed TypeScript declarations, official documentation, and CLI output over assumptions or outdated examples.

Project Structure
text
astryx-expert-skill/
│
├── SKILL.md
├── README.md
├── LICENSE
└── .gitignore

Planned Knowledge Base

The project is designed to evolve into a more comprehensive documentation system:

text
astryx-expert-skill/
│
├── SKILL.md
│
├── knowledge/
│   ├── components.md
│   ├── component-apis.md
│   ├── styling.md
│   ├── theming.md
│   ├── layouts.md
│   ├── patterns.md
│   ├── accessibility.md
│   ├── examples.md
│   └── cli.md
│
├── README.md
└── LICENSE

Design Principles

Astryx Expert follows several core principles:

Native First — Prefer native Astryx components over custom implementations.
Composition First — Build complex interfaces from smaller components.
Tokens First — Use semantic design tokens instead of arbitrary values.
Theme First — Prefer theme customization for consistent global changes.
Accessibility First — Preserve accessible behavior.
Documentation First — Verify APIs before implementation.
Version Awareness — Respect the installed version.
Minimal Customization — Avoid unnecessary CSS overrides and source modifications.
Roadmap
Initial Astryx Expert skill.
React and TypeScript development guidelines.
Component discovery workflow.
Styling and customization guidelines.
Theme and design token guidelines.
CLI integration guidelines.
Complete component reference.
Detailed API documentation for every component.
Automated documentation extraction.
Component usage examples.
Advanced theme customization reference.
Ready-to-use UI patterns.
Version-aware knowledge base generation.
Automated API verification.
Contributing

Contributions are welcome!

You can help improve Astryx Expert by:

Adding component documentation.
Improving usage examples.
Documenting styling techniques.
Adding theme customization patterns.
Fixing incorrect or outdated information.
Improving AI instructions.
Adding real-world implementation examples.

Before submitting changes, make sure all documented APIs are verified against the relevant Astryx version.

Disclaimer

Astryx Expert Skill is an independent community project.

It is not an official Astryx product and is not affiliated with or endorsed by the Astryx maintainers.

Astryx remains the source of truth for its official APIs, components, and documentation.

License

This project is distributed under the MIT License.

See LICENSE for details.

<p align="center">
<strong>Built for AI agents. Designed for better Astryx development.</strong>
</p>
