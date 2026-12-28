<p align="center"><strong>Astryx Expert Skill</strong><br>Guía experta para trabajar con Astryx React Design System.</p>

<p align="center"><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center"><img src="assets/readme-banner.png" alt="Astryx Expert Skill — vista general" width="100%"></p>

<p align="center">
<img src="https://img.shields.io/badge/React-19%2B-61DAFB?logo=react&logoColor=black" alt="React 19+">
<img src="https://img.shields.io/badge/AI-Skill-8A2BE2" alt="AI Skill">
<img src="https://img.shields.io/badge/TypeScript-Supported-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/StyleX-Supported-blue" alt="StyleX">
<img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

**Astryx Expert Skill** es un conjunto independiente de instrucciones para agentes de IA que ayuda a crear, personalizar, depurar y mantener aplicaciones React con **Astryx**. Propone un flujo de trabajo repetible para verificar las API de la versión instalada, componer interfaces con componentes nativos, gestionar temas y validar los resultados.

> Este es un proyecto comunitario independiente, no un producto oficial de Astryx. La API de la versión instalada, su CLI y la documentación correspondiente a esa versión son siempre la referencia principal.

## Funciones

| Área | Cobertura |
|---|---|
| Componentes | Descubrimiento, verificación de API y composición accesible |
| Páginas | Paneles, ajustes, formularios, tablas y páginas de detalle |
| Temas | Tokens, modo oscuro y personalización de marca |
| Estilos | Props nativas, CSS, Tailwind e integración documentada con StyleX |
| React + TypeScript | Patrones modernos y código tipado |
| CLI | Búsqueda, documentación, plantillas y diagnóstico |
| Accesibilidad | Semántica, teclado, foco y formularios |
| Depuración | Imports, versiones, estilos, providers y errores de compilación |
| Migración | Cambios incompatibles y actualizaciones seguras |

## Contenido

- `SKILL.md` — instrucciones principales y selección del flujo de trabajo.
- `knowledge/` — documentación técnica detallada.
- `skills/` — guías especializadas.
- `workflows/` — procesos paso a paso.
- `examples/` — ejemplos de prompts y listas de revisión.
- `templates/` — plantillas de planificación e informes de errores.
- `scripts/` — utilidades locales de inspección y validación.
- `assets/` — recursos gráficos del README.

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/ArtAstryx/AstryxSkill.git
```

Copia el contenido en el directorio de skills de tu agente de IA, por ejemplo `.agents/skills/astryx-expert`, si tu herramienta admite ese formato. Después, abre `SKILL.md` y sigue sus instrucciones. Comprueba siempre la API y el CLI en la documentación de la versión instalada de Astryx.

## Verificación

```bash
node scripts/verify-skill-links.mjs
node scripts/inspect-project.mjs
```

Estos scripts realizan comprobaciones locales; no sustituyen la instalación de dependencias, el typecheck, las pruebas ni la compilación de producción de la aplicación.

## Contribuciones

Las sugerencias y correcciones son bienvenidas. Antes de enviar cambios, revisa los enlaces, la vigencia de la documentación y la compatibilidad con la API real de Astryx.

## Licencia

MIT. Consulta el archivo [`LICENSE`](LICENSE) para más información.
