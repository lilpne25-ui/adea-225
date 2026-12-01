# Economía de tokens y coordinación multiagente
Inspirado en Claude Academy y documentación oficial listada en fuentes.md. Progressive disclosure: SKILL.md contiene router, no manual completo; leer una referencia por tarea más controles aplicables. No precargar esta skill completa en cada agente. Los archivos auxiliares son fuente de contexto, no todos deben entrar en cada prompt.

## Presupuesto operativo inicial (ajustable, no límite técnico)
| Modo | Uso | Agentes | Límite inicial de trabajo |
|---|---|---|---|
| ECO (default) | inventario/consulta/edición simple | sesión principal, 0 agentes | 1 flujo, 5 archivos código, 2 intentos reparación |
| NORMAL | diseño o lote con dependencia | principal + 1 agente independiente | 1 lote, 5–10 archivos con aprobación |
| EXCEPCIONAL | bloqueo complejo o revisión independiente | principal + hasta 2 agentes | presupuesto y alcance explícitos; sin equipos persistentes |
No activar varios agentes para tareas triviales. Modelos: alias Haiku si permitido y tareas rutinarias de solo lectura; Sonnet como candidato equilibrado para implementación; Opus solo para bloqueo de arquitectura/riesgo y aprobación de consumo. Si política/plan no permite el alias, no forzar modelo ni facturación extra. No asumir ahorros porcentuales. Medir `/usage` según versión/plan, tokens si disponibles y créditos autorizados; no mezclar gasto API con límites de suscripción. Alertar al 70% del presupuesto acordado y parar al límite, salvo aprobación. Si no hay telemetría, controlar lotes/turnos y registrar consumo no disponible; no afirmar hard cap. No habilitar créditos adicionales. Los límites de agentes, archivos e intentos son instrucciones, no mecanismos de seguridad. Infra puede imponer permisos y cuotas gestionadas por separado.

## Flujo de contexto mínimo
1. Preprocesar con scripts locales: nombres, hashes/commit, conteos y resultados resumidos. No pasar 73,600 líneas, todos los logs ni SGI entero al modelo. No RAG obligatorio: empezar con búsqueda textual/AST/index local, considerar RAG solo si el piloto demuestra necesidad y OSI aprueba embeddings/tratamiento.
2. Entregar al agente solo ID, rutas autorizadas, símbolos, contrato, criterio de aceptación y referencia específica. No incluir credenciales/PII. Respuesta <= 350 palabras salvo evidencia que requiera más; guardar artefacto local y comunicar ruta.
3. Una sola persona/agente edita un archivo compartido por vez. Si trabajos disjuntos autorizados, worktrees separados desde commit fijo, sin cambios simultáneos de core. Agentes no hacen merge ni se autodespachan. Revisar diff y pruebas independientemente. Si un agente no está instalado o no tiene acceso, continuar en sesión principal sin inventar ejecución.
4. Al finalizar lote guardar checkpoint y matriz; compactar contexto o abrir nueva sesión por módulo, conservando ID, commit, decisiones, evidencia, fallos y próximo paso. No borrar registros. Evitar releer fuentes sin cambio de hash. Mantener instrucciones breves de proyecto; no duplicar esta skill en CLAUDE.md.

## Handoff
Orquestador humano/responsable de ingeniería del lote define lote. Analista de solo lectura -> contrato y riesgos. Implementador -> diff local y tests. Verificador -> revisión independiente, no corrige sus hallazgos. Agentes adicionales (Oracle/UX/seguridad) son roles que puede asumir sesión principal, no siete agentes permanentes. El ingeniero toma decisiones y consulta a responsable funcional del registro autorizado; QA/OSI/SGI conservan autoridad. Verificador IA no sustituye QA formal.
