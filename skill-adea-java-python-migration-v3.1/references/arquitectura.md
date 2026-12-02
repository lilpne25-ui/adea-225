# Arquitectura candidata Python Desktop
Propuesta a ratificar, no estándar ya autorizado. Elegir versión Python soportada por AdeA y compatibilidad Oracle/Qt; candidato 3.13. PySide6 + Qt Widgets + Qt Designer/QSS para formularios operativos; validar licencia Qt/LGPL o comercial y dependencias. Módulos Python con puertos/repositorios, casos de uso, dominio y presentación; no microservicios innecesarios. No imponer framework RAG ni dependencia nueva para piloto.

```
Desktop (shell, navegación, sesión, componentes Qt)
  -> módulos consultas / app-02 / app-03 (identidad pendiente)
  -> casos de uso y puertos (sin import de Qt en dominio)
  -> adaptadores Oracle, REST, Jasper, archivos, identidad
```
API interna opcional: Desktop -> servicio centralizado (FastAPI candidato) -> Oracle/REST/Jasper. Recomendable evaluar para credenciales centralizadas, auditoría y 200 usuarios, pero requiere infraestructura, autenticación/autorización server-side, TLS y operación. Acceso Oracle directo limitado a entorno de prueba aprobado con cuenta mínima; no convertirlo en decisión productiva por defecto. Comparar topología, pool total, disponibilidad, latencia, segmentación, identidad, soporte offline, operación, licencias y rollback. No replicar el contrato Java JAR: documentar transición de menú/identidad con contenedor, posible lanzador aprobado o aplicación autónoma. No pasar contraseñas por argumentos.

## Unificación
Inventariar las otras dos apps cuando se identifiquen. Mapa de capacidades por módulo y reglas compartidas con divergencias; distinguir reutilización real de similitud. Core mínimo: navegación, identidad, autorización, configuración, logging/auditoría, errores, componentes visuales. Mantener límites funcionales, evitar import circular; resolver colisiones de nombre, roles, tablas, transacciones y flujos. No fusionar esquemas Oracle ni reescribir procedimientos por defecto. Unificar después de probar paridad de cada módulo.

## Estructura candidata
`src/adea/core/`, `modules/consultas/{domain,application,infrastructure,ui}/`, `integrations/{oracle,rest,jasper}/`, `design_system/`, `tests/{unit,characterization,integration,ui}/`, `migration/`, `docs/adr/`. Core solo cuando hay patrón probado; no crear módulos vacíos ni generadores masivos antes del piloto. Reutilizar estándares autorizados. Instalación Windows reproducible con PyInstaller/Nuitka según prueba, dependencias fijadas, firma y canal de distribución aprobado. No incluir secretos ni datos de prueba reales en binario.
