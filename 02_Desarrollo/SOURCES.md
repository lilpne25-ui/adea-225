# Fuentes oficiales de Claude

Consultadas el **29 de noviembre de 2026**. Cliente observado: **Claude Code 2.1.292**. Para fuentes sin versión mínima publicada en el apartado revisado se registra «según cliente». El contenido formativo se parafraseó y se adaptó al proyecto.

| Fuente oficial | Uso en Workspace | Versión o disponibilidad |
|---|---|---|
| [Claude Academy](https://academy.claude.com/) | Catálogo formativo | Cursos públicos; registro de avance según cuenta |
| [Claude Code 101](https://academy.claude.com/es/courses/claude-code-101) | Terminal, contexto, herramientas | Según cliente |
| [Claude Code en acción](https://academy.claude.com/es/courses/claude-code-in-action) | Planificación y verificación | Según cliente |
| [Introducción a Agent Skills](https://academy.claude.com/es/courses/introduction-to-agent-skills) y [Skills](https://code.claude.com/docs/en/skills) | SKILL.md, carga según tarea y argumentos | Según cliente y configuración |
| [Subagentes](https://code.claude.com/docs/en/sub-agents), [curso](https://academy.claude.com/courses/introduction-to-subagents) y [creación](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent) | Configuración, contexto y delegación | El asistente antiguo de creación por /agents se retiró en 2.1.198 |
| [Memoria](https://code.claude.com/docs/en/memory) | CLAUDE.md, AGENTS.md, importaciones | Carga directa de AGENTS.md desde 2.1.277 y sujeta a precedencia/política; alias del plugin de instrucciones desde 2.1.285 |
| [Hooks](https://code.claude.com/docs/en/hooks) | Eventos y orden de automatización | Valida condiciones del evento y cliente; ejemplos desactivados |
| [Permisos](https://code.claude.com/docs/en/permissions) y [Settings](https://code.claude.com/docs/en/settings) | Reglas efectivas, precedencia y alcance | Según configuración y política gestionada |
| [Monitoreo](https://code.claude.com/docs/en/monitoring-usage) | Señales, privacidad y atributos | Ciertas dimensiones cambian entre versiones. Los cambios de atribución descritos para 2.1.324 no corresponden al cliente 2.1.292 |
| [Modo interactivo](https://code.claude.com/docs/en/interactive-mode), [comandos](https://code.claude.com/docs/en/commands) y [CLI](https://code.claude.com/docs/en/cli-reference) | Terminal y continuidad | CLI cotejada con --help. Los comandos de sesión se documentan como dependientes de cliente y política; el desglose de /usage depende del plan |
| [Costos](https://code.claude.com/docs/en/costs) | Uso, estimaciones y presupuesto | Según plan y fuente de facturación |
| [Claude Platform](https://platform.claude.com/docs/) y [prompt engineering](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) | Formatos, ejemplos, claridad y XML | Guía de práctica |
| [Context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) y [lección de contexto](https://academy.claude.com/tutorials/parametric-memory-and-context) | Contexto por demanda y continuidad | Guía de práctica |
| [AI Fluency](https://academy.claude.com/courses/ai-fluency-framework-foundations) y [lección de prompting](https://academy.claude.com/courses/ai-fluency-framework-foundations/effective-prompting-techniques) | Delegación, descripción y verificación | Guía formativa |
| [MCP](https://code.claude.com/docs/en/mcp) | Conectores, alcance y autorizaciones | Según cliente y configuración |

Nativo Claude: CLI, permisos, skills, subagentes, contexto, hooks y métricas documentadas. AdeA: G0–G5, ECO, formatos, prompts históricos, controles y aceptación. Workspace: editor offline, panel de importación y currículo local. Propuesta pendiente: red corporativa, colector y hooks ejecutables. Ninguna función del Workspace otorga certificación Anthropic ni aprobación operativa.
En el cliente 2.1.292, confirma de forma explícita el protocolo OTLP si se aprueba un piloto. El valor predeterminado de protocolo descrito para URLs HTTP exige 2.1.323 o posterior.

## Studio V4.1 · fuentes del 29/11/2026

| Fuente oficial | Capacidad documentada | Uso en Studio |
|---|---|---|
| [https://academy.claude.com/](https://academy.claude.com/) | Formación oficial | Aprendizaje y enlaces de ampliación |
| [https://code.claude.com/docs/en/skills](https://code.claude.com/docs/en/skills) | Descubrimiento e invocación de skills | Instalación de proyecto y primer encargo |
| [https://code.claude.com/docs/en/sub-agents](https://code.claude.com/docs/en/sub-agents) | Agentes definidos en Markdown, herramientas y delegación en lenguaje natural | Definiciones .claude/agents y comprobación en /agents |
| [https://code.claude.com/docs/en/tools-reference](https://code.claude.com/docs/en/tools-reference) | Herramientas y restricciones de disponibilidad, incluida AskUserQuestion | Preguntar en sesión principal con alternativa en chat |
| [https://code.claude.com/docs/en/model-config](https://code.claude.com/docs/en/model-config) | Modelo, alias y esfuerzo dependientes de modelo y proveedor | Preparación manual |
| [https://code.claude.com/docs/en/commands](https://code.claude.com/docs/en/commands) | /model, /effort, /agents y /permissions | Comprobar opciones de esa sesión |
| [https://code.claude.com/docs/en/interactive-mode](https://code.claude.com/docs/en/interactive-mode) | Interacción con el cliente | Preparar la sesión local |
| [https://code.claude.com/docs/en/permissions](https://code.claude.com/docs/en/permissions) | Permisos efectivos y decisiones de herramientas | Separar rutas declaradas de autorizaciones |
| [https://code.claude.com/docs/en/settings](https://code.claude.com/docs/en/settings) | Ámbitos y prioridad de settings | Preservar configuración corporativa |
| [https://code.claude.com/docs/en/memory](https://code.claude.com/docs/en/memory) | Instrucciones de proyecto y continuidad | Separar memoria del registro operativo |
| [https://code.claude.com/docs/en/cli-reference](https://code.claude.com/docs/en/cli-reference) | --resume, --continue, --effort y --model | Seleccionar la conversación correcta |
| [https://code.claude.com/docs/en/how-claude-code-works](https://code.claude.com/docs/en/how-claude-code-works) | Sesión y ejecución de herramientas | Separar interfaz y trabajo en repositorio |
| [https://platform.claude.com/docs/en/models/sonnet-5-5/overview](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) | Sonnet 5.5, identificador y proveedores | Candidato de instalación sujeto a disponibilidad; Medium es una elección propuesta |
| [https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) | Estructura de prompts | Preguntas, contexto y entregable |
| [https://www.anthropic.com/research/effective-context-engineering-for-ai-agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | Contexto pertinente por tarea | Selección explícita de referencias |
| [https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) | Capacidades de Artifacts | Portabilidad propuesta |
| [https://support.claude.com/en/articles/9547008-share-artifacts](https://support.claude.com/en/articles/9547008-share-artifacts) | Distribución y acceso al compartir | Revisión previa de adjuntos |
| [https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans) | Controles organizacionales | Pendiente de autorización |

ECO, NORMAL, EXCEPCIONAL, los gates y el registro de preguntas son convenciones AdeA. La ayuda local de Claude Code 2.1.292 reconoce --effort, --model, --continue y --resume. La sesión no está autenticada y la disponibilidad por cuenta queda por comprobar.
