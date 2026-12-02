# Gates de migración (propuesta operativa)
Cada gate requiere evidencia vinculada a ticket/commit, decisión humana registrada y estado PASS/FAIL/BLOCKED/NOT_RUN. `state.json` es un registro, no un mecanismo de autorización. Un gate bloqueado impide pasar al siguiente en ese flujo; tareas independientes de solo lectura autorizadas pueden continuar.

| Gate | Trabajo del ingeniero | Evidencia y salida | Dueño de decisión |
|---|---|---|---|
| G0 | Charter, ADR cambio Python, alcance 3 apps/57 ventanas, permisos IA/datos, baseline, riesgos STRIDE/AMEF iniciales, Mantis | Evidencia Vo.Bo., ruta/commit, matriz permisos, ambientes y lote autorizado | Gerente Sistemas, OSI/SGI, Infra según control |
| G1 | Inventario reproducible de ventanas/menús, formularios, servicios, llamadas dinámicas, SQL, dependencias/reportes | 54 vs 57 reconciliado o bloqueos documentados, IDs estables, mapa de flujos y casos de caracterización, estimación inicial | Responsable + responsable funcional del registro autorizado/usuario |
| G2 | ADR de arquitectura, spike Oracle/auth/Jasper/REST, piloto pequeño | Prueba en ambiente permitido, comparación Java/Python, costo y horas reales, decisión alcance/fecha | Sistemas + responsables seguridad/negocio |
| G3 | Migrar lotes por patrón; PR y tests; mantener coexistencia | Trazabilidad 1:1, tests de regresión y datos, revisión código, controles por lote | Responsable y revisores |
| G4 | QA independiente, seguridad, carga, UAT | FG-04-006 oficial, evidencias SAST/DAST/deps, cobertura acordada, UAT firmado, sin defectos bloqueantes | QA, Usuario Solicitante, OSI/SGC según aplique |
| G5 | Publicación aprobada, rollback y estabilización | Release reproducible, HD publicación, cierre de versión, Vo.Bo., monitoreo 10 días hábiles, retiro legacy solo tras aprobación | Jefe Desarrollo, QA, Gerencia y roles aplicables |

## Plan piloto
Orden propuesto: BuscarCreditos (consulta), autenticación/roles (contrato antes de escritura), LecturaMesaTrabajo (REST), ReimpresionRemito (Jasper), una ventana de escritura identificada en auditoría. Si faltan permisos: usar contratos/mock explícitos, no contar prueba simulada como integración. Elegir primero una vertical fina de lectura. En G2 calcular tiempo de análisis+implementación+revisión+pruebas y retrabajo por patrón, no por LOC.

## Calendario candidato (no compromiso)
30 nov–4 dic G0/G1 y primera consulta; 7–11 dic base y pruebas técnicas; 14–18 dic piloto adicional; 21–24 dic QA y seguridad; 28–30 dic candidata a demo o entrega según alcance aprobado. Días hábiles/capacidad y vacaciones reales a confirmar. Un ingeniero, 57 ventanas y 200 usuarios: no prometer migración total sin evidencia. Al cerrar piloto estimar rangos por complejidad y dependencias; reservar QA/UAT, recalcular semanalmente. Escalar si proyección supera fecha; opciones: apoyo, alcance faseado aprobado o replanificación; nunca omitir controles.

## Inventario
Registrar ID de ventana, clase/form, menú/reflexión, permisos, eventos, widgets, servicios/DAO, SQL/procedimientos, transacciones, reportes, rutas, dependencias, casos de error, PII, criticidad/uso, pruebas, responsable y estado. Revisar ventanas generadas, paneles embebidos, diálogos dinámicos y ventanas sin `.form`. Fuente por ruta/símbolo/línea y commit. No equiparar número de archivos con número de ventanas.
