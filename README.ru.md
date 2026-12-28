<p align="center"><strong>Astryx Expert Skill</strong><br>Экспертный набор инструкций для работы с Astryx React Design System.</p>

<p align="center"><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center"><img src="assets/readme-banner.png" alt="Astryx Expert Skill — обзор проекта" width="100%"></p>

<p align="center">
<img src="https://img.shields.io/badge/React-19%2B-61DAFB?logo=react&logoColor=black" alt="React 19+">
<img src="https://img.shields.io/badge/AI-Skill-8A2BE2" alt="AI Skill">
<img src="https://img.shields.io/badge/TypeScript-Supported-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/StyleX-Supported-blue" alt="StyleX">
<img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

**Astryx Expert Skill** — независимый набор инструкций для AI-агентов, который помогает создавать, настраивать, отлаживать и поддерживать React-приложения на базе **Astryx**. Он задаёт повторяемый процесс: проверять API установленной версии, правильно собирать интерфейсы из компонентов, работать с темами и проверять результат.

> Это независимый community-проект, а не официальный продукт Astryx. Фактический API установленной версии, её CLI и документация соответствующей версии всегда имеют приоритет.

## Возможности

| Раздел | Что покрывает |
|---|---|
| Компоненты | Поиск компонентов, проверка API, доступная композиция интерфейсов |
| Страницы | Панели управления, настройки, формы, таблицы и страницы деталей |
| Темы | Токены, тёмный режим, настройка фирменного оформления |
| Стили | Нативные props, CSS, Tailwind и документированная интеграция StyleX |
| React + TypeScript | Современные шаблоны компонентов и типизация |
| CLI | Поиск, документация компонентов, шаблоны и диагностика |
| Доступность | Семантика, клавиатурная навигация, фокус и формы |
| Отладка | Импорты, версии пакетов, стили, провайдеры и ошибки сборки |
| Миграция | Проверка изменений и безопасное обновление версий |

## Содержимое

- `SKILL.md` — главные инструкции и маршрутизация задач для AI-агента.
- `knowledge/` — подробная техническая база знаний.
- `skills/` — специализированные инструкции.
- `workflows/` — пошаговые рабочие процессы.
- `examples/` — примеры запросов и чек-листы.
- `templates/` — шаблоны планирования и отчёта об ошибке.
- `scripts/` — локальные скрипты проверки и анализа проекта.
- `assets/` — графические материалы README.

## Установка

Клонируйте репозиторий:

```bash
git clone https://github.com/ArtAstryx/AstryxSkill.git
```

Скопируйте содержимое набора в каталог навыков вашего AI-агента, например `.agents/skills/astryx-expert`, если такой формат поддерживается вашим инструментом. Затем откройте `SKILL.md` и следуйте инструкциям. Для использования CLI и API сверяйтесь с документацией именно установленной версии Astryx.

## Проверка

```bash
node scripts/verify-skill-links.mjs
node scripts/inspect-project.mjs
```

Скрипты выполняют локальные проверки; они не заменяют установку зависимостей, typecheck, тесты и production build самого приложения.

## Вклад в проект

Предложения и исправления приветствуются. Перед отправкой изменений проверьте ссылки, актуальность документации и соответствие инструкций реальному API Astryx.

## Лицензия

MIT. Подробности — в файле [`LICENSE`](LICENSE).
