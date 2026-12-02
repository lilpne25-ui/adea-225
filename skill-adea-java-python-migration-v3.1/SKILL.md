---
name: adea-java-python-migration
description: Guía la migración Java Swing a Python Desktop en AdeA, la unificación de aplicaciones, Oracle, pruebas de paridad y controles internos. Usar al planear, auditar, implementar o revisar lotes de adeamx-consultas y otros legados AdeA con agentes y presupuesto limitado.
---
# AdeA Migration Factory v3.1

Objetivo: migrar funciones verificadas, no traducir líneas; construir una plataforma Python modular para tres aplicaciones. Primer caso: adeamx-consultas. El Vo. Bo. gerencial para Python/unificación fue informado por el responsable; registrar evidencia y alcance antes de ejecutar cambios. No equivale a autorización de IA externa, accesos o producción.

## Inicio de cada sesión
1. Identificar fase, ticket, repositorio, commit, alcance y autorizaciones. Leer solo [contexto](references/contexto.md) y [controles](references/controles.md) si no están ya disponibles en el checkpoint vigente. Si no hay checkpoint, iniciar G0 en modo planificación. No preguntar nuevamente datos confirmados.
2. Consultar `migration/state.json` y el último checkpoint del proyecto si existen. No inventar progreso; si no existen, proponer su inicialización con [plantillas](templates/estado.json), [checkpoint](templates/checkpoint.md) y [paquete de trabajo](templates/lote.md). Solo escribir en destino autorizado.
3. Seleccionar un lote pequeño y una referencia de la tabla. Inspeccionar exclusivamente archivos autorizados y previamente sanitizados para uso con IA. Reportar evidencias por ruta, símbolo y líneas; no copiar secretos ni PII.
4. Acordar entregable, archivos permitidos, pruebas y presupuesto. En ausencia de permiso de escritura, solo plan. Ejecutar, verificar, actualizar checkpoint y parar al cerrar el lote o alcanzar un bloqueo.

## Límites innegociables
- No acceso productivo ni uso de datos reales con IA; no abrir archivos de credenciales, `.env`, `adeamx-*.properties/xml`, volcados o históricos que puedan exponer secretos. `Correo.java:44` es hallazgo de riesgo: solicitar copia sanitizada; no leer ni imprimir valor. No enviar código, documentos ni rutas sensibles a servicios no autorizados. Un Claude Code local sigue siendo un cliente de un servicio de IA remoto.
- No eludir proxy, permisos, controles de red ni políticas; no instalar dependencias, usar MCP, descargar herramientas o activar agentes sin autorización aplicable. No usar modo bypass. Sin aprobación humana: no push/merge, despliegue, cambios de BD, tickets ni llamadas reales que escriban o notifiquen.
- Preservar cambios sin commit en `Inicio.java`; no reset, stash, checkout destructivo o limpieza automática. Usar copia/worktree autorizado solo tras fijar baseline.
- Mantener Oracle y contratos existentes. Autenticación, permisos, concurrencia, Jasper y CRM son gates, no supuestos. Ningún agente firma QA, UAT o Vo. Bo.
- Diferenciar hechos del contexto, evidencia inspeccionada, hipótesis y decisiones. No llamar migrado a algo que solo compila. No afirmar cumplimiento SOC 2 por usar la skill.

## Router (leer únicamente lo necesario)
| Tarea | Referencia |
|---|---|
| G0 autorización, inventario, planificación | [Flujo](references/flujo.md), [contexto](references/contexto.md) |
| G1-G2 arquitectura y piloto | [Arquitectura](references/arquitectura.md), [migración](references/migracion.md) |
| G3 lote Swing/SQL/REST/reportes | [Migración](references/migracion.md) |
| G4 QA/paridad/concurrencia | [Pruebas](references/pruebas.md), [controles](references/controles.md) |
| G5 liberación/rollback | [Controles](references/controles.md), [pruebas](references/pruebas.md) |
| Agentes, ahorro y reanudación | [Ejecución eficiente](references/ejecucion.md) |
| Instalar, usar y formar al equipo | [Guía](README.md) |

## Secuencia obligatoria
G0 alcance y seguridad → G1 baseline/inventario → G2 arquitectura/piloto → G3 lotes → G4 QA/UAT → G5 publicación y estabilización. Gates detallados en flujo.md. No saltar gates ni convertir un resultado de script en aprobación. La meta del 30/12/2026 es una fecha objetivo que se reestima con el piloto; no reducir alcance sin acuerdo.

## Economía por defecto
Una sesión principal (modelo equilibrado autorizado), cero subagentes hasta que haya una tarea independiente. ECO mantiene cero subagentes. En NORMAL admite hasta uno independiente con autorización; en EXCEPCIONAL hasta dos con presupuesto, aprobación y archivos disjuntos. Usar herramientas locales deterministas antes que IA; no volcar repositorios completos; máximo inicial 5 archivos de código o 1 flujo por lote, ajustable con razón explícita. Hasta dos intentos de reparación por fallo; luego escalar. Resumen final breve con evidencias, pruebas, bloqueo y siguiente paso. Leer [ejecución eficiente](references/ejecucion.md) para límites, medición y handoffs.

## Resultado mínimo de cada lote
ID/ticket y commit base; cambio realizado o plan; evidencia Java→Python; pruebas ejecutadas y resultados reales (PASS/FAIL/BLOCKED/NOT_RUN); riesgos; gates pendientes; consumo medido si disponible; checkpoint y siguiente acción. Si falta evidencia, indicar BLOCKED o NOT_RUN. No producir documentos extensos duplicados.

## Continuidad con el Workspace V3.0

La guía es opcional. Las fuentes operativas siguen siendo `migration/state.json`, el checkpoint, las pruebas y las decisiones humanas. Al reanudar, confirma lote, ticket, baseline y siguiente acción autorizada. Utiliza solo extractos sanitizados y no cargues toda la guía como instrucciones permanentes. Los borradores del navegador son auxiliares. Mantén ECO por defecto y usa las exportaciones de observabilidad únicamente como registros derivados y autorizados.

## Resolver incertidumbres con la ingeniera

Consulta solo las referencias pertinentes y autorizadas, el checkpoint y [las decisiones pendientes](templates/preguntas.md). Separa hechos comprobados, hipótesis y preguntas abiertas. Reutiliza respuestas que tengan evidencia vigente. Si faltan permisos, reglas de negocio, alcance o evidencia esencial, detén la actividad afectada antes de asumir o escribir. Continúa únicamente tareas independientes ya autorizadas.

En la sesión principal usa AskUserQuestion si está disponible, o pregunta en el chat. Indica qué falta, por qué importa y qué respuesta permitiría avanzar. Ofrece alternativas cuando sean útiles. Si la ingeniera desconoce la respuesta, prepara una pregunta para el dueño confirmado en el procedimiento o la matriz de preguntas; si se desconoce, pide identificarlo. Incluye el gate afectado, impacto y evidencia requerida. La persona decide si comunica la pregunta. Registra decisión, responsable, referencia y siguiente acción en el checkpoint o registro autorizado. No envíes mensajes ni abras tickets automáticamente.

Los agentes devuelven las preguntas al orquestador junto con evidencia, intentos, alcance afectado y trabajo independiente posible. El orquestador consulta a la persona. La preferencia de preguntas adicionales nunca elimina las aclaraciones obligatorias.
