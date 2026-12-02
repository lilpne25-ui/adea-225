# Registro preliminar de riesgos — borrador (no formato oficial)
Completar con Sistemas (STRIDE) y Usuario Solicitante (AMEF), validar escalas oficiales antes de asignar puntuación. No inventar severidad/frecuencia/detectabilidad.

| ID | Flujo / amenaza o modo de fallo | Efecto | Control / mitigación | Prueba | Responsable | Estado |
|---|---|---|---|---|---|---|
| R01 | Suplantación/privilegio (STRIDE S/E) | Acceso a PII | Identidad aprobada, mínimo privilegio, revocación | Acceso denegado por operación | Sistemas/OSI | Pendiente |
| R02 | Manipulación SQL (T) | Integridad/confidencialidad | Binds y allowlist | Entradas adversas sintéticas | Desarrollo/DBA | Pendiente |
| R03 | Repudio (R) | Acción no atribuible | Auditoría protegida sin PII | Trazabilidad de acción | Sistemas | Pendiente |
| R04 | Divulgación (I) | Credenciales/PII | Sanitización, secretos corporativos | Inspección autorizada y redacción | OSI | Pendiente |
| R05 | Denegación servicio (D) | Bloqueo y saturación | Timeouts, pools, carga | Concurrencia controlada | Infra/DBA | Pendiente |
| R06 | Mesa duplicada / pérdida de lock | Procesamiento duplicado | Contrato propietario, ownership, fail-safe | Contención Java-Python | Negocio/Desarrollo | Pendiente |
| R07 | Notificación CRM doble | Efecto externo duplicado | Contrato de idempotencia/reconciliación | Timeout y repetición sintética | Negocio/DBA | Pendiente |
| R08 | Jasper incompatible | Reporte inválido | Prueba runtime y layout | Comparación de artefactos | QA | Pendiente |
| R09 | Calendario sin capacidad | Entrega incompleta | Medición piloto y revisión semanal | Proyección por flujo | Gerencia | Pendiente |
| R10 | Rollback incompleto | Datos o efectos inconsistentes | Coexistencia y reconciliación | Simulación aislada | Infra/QA/Negocio | Pendiente |
