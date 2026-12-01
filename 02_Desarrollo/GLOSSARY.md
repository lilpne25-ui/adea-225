# Glosario de Ingeniería AdeA

El catálogo original para la guía está en workspace/content.json. Los formatos y roles internos se consultan en los procedimientos vigentes.

## Baseline

**Original:** baseline. Commit o versión de referencia para comparar resultados.
**Ejemplo:** Fijar el commit Java de MIG-001.
**Relacionados:** Paridad, checkpoint.

[Referencia](references/flujo.md)

## Gate

**Original:** gate. Punto de revisión con evidencia y decisión humana.
**Ejemplo:** G0 confirma alcance y permisos.
**Relacionados:** QA, UAT.

[Referencia](references/flujo.md)

## Checkpoint

**Original:** checkpoint. Registro del lote y su siguiente acción.
**Ejemplo:** Guardar resultado y evidencia antes de cerrar.
**Relacionados:** Baseline, contexto.

[Referencia](templates/checkpoint.md)

## Paridad

**Original:** parity. Equivalencia observable entre comportamientos.
**Ejemplo:** Comparar Java y Python con los mismos datos.
**Relacionados:** Fixture, QA.

[Referencia](references/pruebas.md)

## Fixture

**Original:** fixture. Datos o condiciones preparados para una prueba.
**Ejemplo:** Crédito ficticio de resultado vacío.
**Relacionados:** Paridad, QA.

[Referencia](references/pruebas.md)

## QA

**Original:** quality assurance. Validación independiente de calidad.
**Ejemplo:** Comprobar escenarios en entorno aislado con FG-04-006.
**Relacionados:** UAT, gate.

[Referencia](references/controles.md)

## UAT

**Original:** user acceptance testing. Pruebas y aceptación de la persona usuaria autorizada.
**Ejemplo:** Registrar decisión humana después de QA.
**Relacionados:** QA, gate.

[Referencia](references/flujo.md)

## HD

**Original:** help desk. Identificador de solicitud de servicio o seguimiento según procedimiento.
**Ejemplo:** Vincular publicación y estabilización.
**Relacionados:** FG-04-006, gate.

[Referencia](references/controles.md)

## OSI / SGI

**Original:** —. Roles y alcance según procedimiento. Confirma la designación vigente.
**Ejemplo:** Revisar privilegios o la adaptación de QA a Python.
**Relacionados:** Mínimo privilegio.

[Referencia](references/controles.md)

## FG-04-006

**Original:** —. Formato corporativo de matriz de validación QA.
**Ejemplo:** Identificar pruebas y desviaciones.
**Relacionados:** QA, HD.

[Referencia](references/controles.md)

## Mínimo privilegio

**Original:** least privilege. Conceder solo acceso necesario y autorizado.
**Ejemplo:** Analista con lectura en rutas sanitizadas.
**Relacionados:** OSI / SGI, permisos.

[Referencia](references/controles.md)

## Prompt

**Original:** prompt. Instrucción y datos relevantes para una tarea.
**Ejemplo:** Pedir caracterización con criterios observables.
**Relacionados:** Contexto, skill.

[Referencia](https://code.claude.com/docs/en/interactive-mode)

## Contexto

**Original:** context. Información disponible para el modelo durante una interacción.
**Ejemplo:** Cargar solo referencias de G2 para el piloto.
**Relacionados:** Prompt, checkpoint.

[Referencia](https://code.claude.com/docs/en/memory)

## Skill

**Original:** skill. Procedimiento reusable que Claude puede cargar para una tarea.
**Ejemplo:** Invocar adea-java-python-migration.
**Relacionados:** Subagente, prompt.

[Referencia](https://code.claude.com/docs/en/skills)

## Subagente

**Original:** subagent. Asistente delegado con su propio contexto y herramientas asignadas.
**Ejemplo:** Revisión independiente de paridad.
**Relacionados:** Skill, mínimo privilegio.

[Referencia](https://code.claude.com/docs/en/sub-agents)

## Hook

**Original:** hook. Acción configurada ante un evento del cliente.
**Ejemplo:** Evaluar un hook sin instalarlo.
**Relacionados:** OTLP, permisos.

[Referencia](https://code.claude.com/docs/en/hooks)

## MCP

**Original:** Model Context Protocol. Protocolo para conectar herramientas y recursos.
**Ejemplo:** Un servidor corporativo solo bajo autorización.
**Relacionados:** Permisos, skill.

[Referencia](https://code.claude.com/docs/en/mcp)

## OTLP

**Original:** OpenTelemetry Protocol. Protocolo de exportación de telemetría hacia un receptor compatible.
**Ejemplo:** Métricas agregadas a un colector autorizado.
**Relacionados:** Métrica, hook.

[Referencia](https://code.claude.com/docs/en/monitoring-usage)

## Métrica

**Original:** metric. Medición numérica de eventos o recursos.
**Ejemplo:** Tokens de entrada/salida disponibles por modelo.
**Relacionados:** OTLP, contexto.

[Referencia](https://code.claude.com/docs/en/monitoring-usage)

## ADR

**Original:** architecture decision record. Registro de alternativas y decisión arquitectónica.
**Ejemplo:** Documentar Python Desktop y evidencia formal.
**Relacionados:** Gate, baseline.

[Referencia](templates/adr.md)

## Oracle

**Original:** Oracle Database. Motor de datos utilizado en el legado.
**Ejemplo:** Validar tipos, binds y transacciones en QA autorizado.
**Relacionados:** Paridad, QA.

[Referencia](references/migracion.md)

## Jasper

**Original:** JasperReports. Motor y artefactos de reportes que requieren compatibilidad.
**Ejemplo:** Conservar el contrato de impresión y probar con fixtures.
**Relacionados:** QA, fixture.

[Referencia](references/migracion.md)

## STRIDE

**Original:** STRIDE. Método para clasificar amenazas de diseño.
**Ejemplo:** Revisar límites de identidad y datos en G0.
**Relacionados:** OSI / SGI, gate.

[Referencia](references/flujo.md)

## AMEF

**Original:** FMEA. Análisis de modos y efectos de falla.
**Ejemplo:** Registrar riesgo de una consulta que genere resultados incompletos.
**Relacionados:** Gate, QA.

[Referencia](references/flujo.md)

## FG-03-021

**Original:** —. Matriz de privilegios según PG-04-001.
**Ejemplo:** Verificar que el rol pueda hacer solo la operación asignada.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## FG-04-002

**Original:** —. Formato de gestión de usuarios externos según PG-04-002.
**Ejemplo:** Registrar una solicitud de acceso externo cuando aplique.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## FG-04-004

**Original:** —. Formato de entrega de usuario externo según PG-04-002.
**Ejemplo:** Referenciar la entrega sin copiar valores sensibles.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## FG-04-013

**Original:** —. Registro de atención de requerimientos de Soporte Aplicativo.
**Ejemplo:** Documentar la atención de un entregable de reportes.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## FG-04-014

**Original:** —. Inventario de reportes.
**Ejemplo:** Registrar el reporte que corresponda a un HD.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## SAST / DAST

**Original:** —. Análisis de seguridad estático y dinámico. Confirmar el criterio aplicable a la aplicación de escritorio.
**Ejemplo:** Conservar referencias de QA y seguridad sin material confidencial.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## ES-04-001

**Original:** —. Estándar citado en el contexto. Su versión completa queda pendiente de verificar.
**Ejemplo:** Obtener evidencia formal antes de confirmar el alcance Python.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## PII

**Original:** —. Información que identifica o puede identificar a una persona.
**Ejemplo:** Usar datos Dummy y excluir datos de acreditados.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## FG-04-017

**Original:** —. Formato mencionado para liberaciones de base de datos; confirma versión y aplicabilidad.
**Ejemplo:** Consultar el proceso de DML aprobado sin ejecutar cambios.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

## OTel

**Original:** —. Marco de instrumentación para métricas, logs y trazas.
**Ejemplo:** Evaluar exclusivamente métricas agregadas antes de desplegar.
**Relacionados:** Evidencia, gate.

[Referencia](TELEMETRY_ARCHITECTURE.md)

## JSONL

**Original:** —. Formato de un objeto JSON por línea.
**Ejemplo:** Registrar cada evento de avance con identificador único.
**Relacionados:** Evidencia, gate.

[Referencia](TELEMETRY_ARCHITECTURE.md)

## Mantis

**Original:** —. Sistema mencionado como destino de tickets en el contexto.
**Ejemplo:** Usar solo un ID existente y autorizado.
**Relacionados:** Evidencia, gate.

[Referencia](references/controles.md)

