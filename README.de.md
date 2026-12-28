<p align="center"><strong>Astryx Expert Skill</strong><br>Expertenleitfaden für das Astryx React Design System.</p>

<p align="center"><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center"><img src="assets/readme-banner.png" alt="Astryx Expert Skill — Projektübersicht" width="100%"></p>

<p align="center">
<img src="https://img.shields.io/badge/React-19%2B-61DAFB?logo=react&logoColor=black" alt="React 19+">
<img src="https://img.shields.io/badge/AI-Skill-8A2BE2" alt="AI Skill">
<img src="https://img.shields.io/badge/TypeScript-Supported-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/StyleX-Supported-blue" alt="StyleX">
<img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

**Astryx Expert Skill** ist eine unabhängige Sammlung von Anweisungen für KI-Agenten. Sie unterstützt beim Erstellen, Anpassen, Debuggen und Warten von React-Anwendungen mit **Astryx**. Der Skill bietet einen wiederholbaren Ablauf, um APIs der installierten Version zu prüfen, native Komponenten zu kombinieren, Themes zu verwalten und Ergebnisse zu validieren.

> Dies ist ein unabhängiges Community-Projekt und kein offizielles Astryx-Produkt. Maßgeblich sind immer die API, CLI und Versionsdokumentation der tatsächlich installierten Astryx-Version.

## Funktionen

| Bereich | Umfang |
|---|---|
| Komponenten | Komponenten finden, APIs prüfen und barrierefreie Oberflächen erstellen |
| Seiten | Dashboards, Einstellungen, Formulare, Tabellen und Detailseiten |
| Themes | Tokens, Dark Mode und Markenanpassungen |
| Styling | Native Props, CSS, Tailwind und dokumentierte StyleX-Integration |
| React + TypeScript | Moderne Komponenten- und Typisierungsmuster |
| CLI | Suche, Komponentendokumentation, Vorlagen und Diagnose |
| Barrierefreiheit | Semantik, Tastaturbedienung, Fokus und Formulare |
| Debugging | Imports, Paketversionen, Styles, Provider und Build-Fehler |
| Migration | Breaking Changes und sichere Versionsupdates |

## Inhalt

- `SKILL.md` — zentrale Anweisungen und Aufgabensteuerung für KI-Agenten.
- `knowledge/` — ausführliche technische Wissensbasis.
- `skills/` — spezialisierte Anleitungen.
- `workflows/` — Schritt-für-Schritt-Arbeitsabläufe.
- `examples/` — Prompt-Beispiele und Review-Checklisten.
- `templates/` — Vorlagen für Planung und Fehlerberichte.
- `scripts/` — lokale Prüf- und Analysewerkzeuge.
- `assets/` — Grafiken für die README-Dateien.

## Installation

Repository klonen:

```bash
git clone https://github.com/ArtAstryx/AstryxSkill.git
```

Kopiere den Inhalt in das Skill-Verzeichnis deines KI-Agenten, zum Beispiel `.agents/skills/astryx-expert`, sofern dein Tool dieses Format unterstützt. Öffne anschließend `SKILL.md` und folge den Anweisungen. Prüfe API und CLI immer anhand der Dokumentation deiner installierten Astryx-Version.

## Prüfung

```bash
node scripts/verify-skill-links.mjs
node scripts/inspect-project.mjs
```

Die Skripte führen lokale Prüfungen durch. Sie ersetzen weder die Installation der Abhängigkeiten noch Typecheck, Tests oder den Production-Build der Anwendung.

## Mitwirken

Vorschläge und Korrekturen sind willkommen. Prüfe vor einem Beitrag die Links, die Aktualität der Dokumentation und die Übereinstimmung mit der tatsächlichen Astryx-API.

## Lizenz

MIT. Weitere Informationen stehen in der Datei [`LICENSE`](LICENSE).
