# Academia contextual AdeA

Doce microlecciones con explicación, ejercicio sintético y comprobación. Estimaciones de 4 a 6 min por lección. Cada una se puede abrir desde su ancla en la [guía offline](Guia_uso_skill_AdeA_V3.html#academia). Practica sin conectarte a Claude y consulta después la fuente oficial.

## 1. Fundamentos de Claude Code · 4 min

Claude Code trabaja desde un directorio y utiliza herramientas bajo permisos efectivos.

**Ejemplo.** En un repo sintético, ubica README y pide un plan de lectura.
**Práctica.** Describe objetivo, carpeta y salida esperada.
**Comprobación.** ¿Dónde se valida el alcance? En el ticket y el lote autorizados.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-0) · [Fuente de Anthropic](https://academy.claude.com/es/courses/claude-code-101)

## 2. Herramientas y permisos · 5 min

El modo Plan orienta la sesión. Las políticas y permisos efectivos gobiernan las acciones.

**Ejemplo.** Revisa /permissions antes de abrir una copia de Java.
**Práctica.** Separa qué se puede leer y dónde se puede escribir.
**Comprobación.** ¿Una instrucción habilita permisos? No. La política efectiva y la autorización humana los determinan.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-1) · [Fuente de Anthropic](https://code.claude.com/docs/en/permissions)

## 3. Prompt engineering · 6 min

Define una tarea, límites y un resultado comprobable. Agrega ejemplos cuando resuelven ambigüedad.

**Ejemplo.** Pide tres casos de consulta y sus resultados esperados.
**Práctica.** Reescribe «migra todo» como un encargo de una ventana.
**Comprobación.** ¿Qué permite revisar la respuesta? Un criterio observable y evidencia asociada.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-2) · [Fuente de Anthropic](https://academy.claude.com/courses/ai-fluency-framework-foundations/effective-prompting-techniques)

## 4. Context engineering · 5 min

Selecciona solo la información necesaria para resolver la siguiente decisión. Si el contexto crece, conserva referencias y resúmenes.

**Ejemplo.** Adjunta solo el contrato sanitizado de la consulta.
**Práctica.** Selecciona dos referencias entre inventario, QA y el repo entero.
**Comprobación.** ¿Dónde guardas una decisión durable? En ADR y checkpoint autorizados.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-3) · [Fuente de Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

## 5. Skills y Markdown · 4 min

SKILL.md identifica un procedimiento reusable. Referencias y scripts se consultan según la tarea.

**Ejemplo.** Invoca la skill explícitamente para MIG-001.
**Práctica.** Encuentra qué referencia corresponde a G4.
**Comprobación.** ¿Dónde se valida paridad? En las pruebas del lote y QA, con references/pruebas.md como guía.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-4) · [Fuente de Anthropic](https://academy.claude.com/es/courses/introduction-to-agent-skills)

## 6. Subagentes y delegación · 5 min

Un subagente trabaja con contexto propio y devuelve un resultado concreto. AdeA empieza en ECO.

**Ejemplo.** Si hay autorización, pide una revisión de paridad separada y de solo lectura.
**Práctica.** Redacta una delegación con archivos, salida y límite.
**Comprobación.** ¿Qué devuelve el agente? Hallazgos y referencias. Las aprobaciones corresponden a responsables humanos.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-5) · [Fuente de Anthropic](https://academy.claude.com/courses/introduction-to-subagents)

## 7. Memoria y continuidad · 6 min

La memoria guía al asistente y /compact resume la sesión. El estado operativo vive en los archivos del proyecto.

**Ejemplo.** Cierra con ticket, gate, pruebas y siguiente acción.
**Práctica.** Retoma MIG-001 leyendo solo estado y checkpoint.
**Comprobación.** ¿Qué registro determina el avance? Estado, checkpoint, evidencia y decisión humana.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-6) · [Fuente de Anthropic](https://code.claude.com/docs/en/memory)

## 8. Hooks y automatización · 5 min

Un hook ejecuta una acción al ocurrir un evento. Su configuración debe revisarse como código.

**Ejemplo.** Ensaya la cola con un evento sintético y sin hooks activos.
**Práctica.** Describe cómo recuperar una salida interrumpida.
**Comprobación.** ¿Es suficiente SessionEnd? No. Una salida abrupta puede omitirlo.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-7) · [Fuente de Anthropic](https://code.claude.com/docs/en/hooks)

## 9. MCP y conexiones externas · 4 min

MCP conecta herramientas externas. Antes de usar un servidor verifica origen, permisos y datos destinados.

**Ejemplo.** Mantén el inventario en un script local salvo necesidad aprobada.
**Práctica.** Clasifica una búsqueda local y una consulta a un servicio.
**Comprobación.** ¿Una skill concede acceso a un MCP? Solo la configuración y la autorización efectiva permiten el acceso.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-8) · [Fuente de Anthropic](https://code.claude.com/docs/en/mcp)

## 10. Economía de tokens · 4 min

Lee referencias a demanda, usa lotes pequeños y registra consumo solo si existe una fuente.

**Ejemplo.** En ECO entrega contrato y pruebas de un flujo.
**Práctica.** Reduce una solicitud que adjunta toda la aplicación.
**Comprobación.** ¿El costo estimado equivale a factura? Son magnitudes distintas; usa la fuente de facturación correspondiente.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-9) · [Fuente de Anthropic](https://code.claude.com/docs/en/costs)

## 11. Migración Java a Python · 6 min

Caracteriza el comportamiento antes de implementar. Conserva contratos Oracle, reportes y concurrencia que hayan sido confirmados.

**Ejemplo.** Compara BuscarCreditos con tres casos sintéticos.
**Práctica.** Escribe una tabla esperado/observado para un resultado vacío.
**Comprobación.** ¿Cuándo usar NOT_RUN? Cuando la prueba no fue ejecutada.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-10) · [Fuente de Anthropic](https://academy.claude.com/es/courses/claude-code-in-action)

## 12. Evidencias, QA y seguridad · 6 min

AdeA separa pruebas locales, QA aislado y aceptación humana. Verifica formatos vigentes.

**Ejemplo.** Referencia FG-04-006 y UAT en el lote autorizado.
**Práctica.** Clasifica implementación, verificación y aceptación.
**Comprobación.** ¿Compilar confirma aceptación? La aceptación exige la decisión y evidencia humana correspondientes.

[Abrir en Workspace](Guia_uso_skill_AdeA_V3.html#leccion-11) · [Fuente de Anthropic](https://code.claude.com/docs/en/permissions)

Amplía con [AI Fluency](https://academy.claude.com/courses/ai-fluency-framework-foundations), [contexto y costo](https://academy.claude.com/tutorials/parametric-memory-and-context) y [catálogo](https://academy.claude.com/).
