# QA y pruebas diferenciales
Antes de implementar: fijar baseline Java/commit, preparar casos sintéticos con expected observable y efectos Oracle/REST/reportes. Si Java no puede ejecutarse, usar evidencia estática + validación funcional humana; marcar paridad dinámica NOT_RUN. Separar prueba unitaria (mock) de integración real autorizada y UAT.

| Capa | Pruebas mínimas |
|---|---|
| Dominio | límites, nulos, Decimal/redondeo, fechas, reglas y errores |
| Oracle | binds, tipos, transacción/rollback, cardinalidad/orden, permisos y procedimientos; DB QA aislada |
| UI | eventos, validación, navegación, roles, foco, cancelación, doble clic, no congelamiento, mensajes sin PII |
| REST | contrato HTTP, errores 4xx/5xx/timeout, contención Java+Python, ownership, duplicados y recuperación |
| CRM | estatus y notificación una vez, error ambiguo, sin efectos reales en pruebas |
| Jasper | comparación de texto/columnas/páginas/formatos con datos dummy; diferencias aprobadas; impresión sandbox |
| Seguridad | SAST, secret scan local sin valores, auditoría deps/licencias, pruebas negativas auth, rutas, SQL, export y auditoría |
| Operación | instalación, actualización, rollback, interrupción red/DB, cierre de app, acceso revocado |

Comparador: ejecutar Java y Python en fixtures equivalentes y aislados; restaurar snapshot entre escrituras por equipo autorizado. Comparar valores tipados, estados, efectos, errores, permisos y auditoría. Normalizar solo no determinismo aprobado (timestamps, IDs), no ocultar diferencias. Guardar caso, versión, expected/actual redactados, evidencia, resultado. No ejecutar dos escrituras simultáneas sobre datos reales.

Carga: objetivo reportado ~200 usuarios concurrentes, no 200 hilos GUI locales. Medir workload representativo, concurrencia ramp-up, p50/p95/p99, errores, conexiones Oracle, bloqueos, CPU/memoria, timeouts; comparar baseline y umbrales acordados con DBA/negocio. Carga solo en ambiente autorizado, no producción. Si no hay 200 usuarios simulados, declarar límite probado.

Cobertura: objetivo contextual 80% de lógica, confirmar ramas/líneas y exclusiones con QA; no excluir lógica crítica para alcanzar meta. Pytest/pytest-qt/coverage candidatos, sin instalación automática. Casos críticos (auth, escritura, lock, CRM) deben pasar; riesgos altos resueltos o excepción formal por responsables, nunca por agente. Definir DoD por flujo: código, casos de referencia, pruebas reales, revisión, evidencias y aprobación según gate. `NOT_RUN`, `BLOCKED` y `FAIL` no se contabilizan PASS. QA usa FG-04-006 oficial, no la plantilla interna de esta skill. UAT requiere usuario solicitante y firma; Vo.Bo. QA independiente.

## Release y rollback
Conservar instalador/commit anterior, esquema compatible, configuración por entorno, mecanismo de desactivación módulo y retorno a Java, procedimiento de reconciliación de efectos externos y datos; ensayo en QA. No borrar Legacy, ni cambiar menús productivos sin autorización. Plan de monitoreo 10 días hábiles según PG-04-005; registrar incidentes y criterios de retiro aprobados.
