# Guía de arranque para el ingeniero
Usar Claude Code autorizado, en modo Plan. Estos pasos no son autorización de acceso o escritura.

## 1. Preparar (sin tocar el legado)
- Confirmar ticket, Vo.Bo. y alcance con responsable; solicitar a OSI/Infra el espacio de trabajo y política de uso de IA, herramientas y copia sanitizada. Si no está disponible, trabajar únicamente con un ejemplo sintético y marcar G0 bloqueado.
- Identificar raíz del repo, rama/commit y cambios locales sin leer diffs con posibles secretos; no descartar Inicio.java. Pedir al responsable el baseline aprobado. Crear worktree/copia solo cuando esté autorizado; no usar cuenta administradora para saltar restricciones.
- Crear carpeta `migration/` en destino aprobado, copiar plantillas estado/lote/checkpoint/ADR/riesgos/trazabilidad. No copiar las fuentes originales allí. Mantener los registros locales con permisos y revisión de secretos.
- Registrar presupuesto y un único objetivo de sesión. Si no hay presupuesto aprobado, usar ECO, sin agentes ni gasto extra.

## 2. Inventario de bajo costo
Ejecutar inventario de nombres Git (README). Comparar con menú y clases/formularios sanitizados permitidos. No recorrer todas las clases con IA en un único prompt. Asignar IDs estables (p. ej. SCR-001), agrupar por patrón funcional y registrar faltantes. Elegir una consulta de lectura representativa. Validar con responsable funcional del registro autorizado cuál es la regla y los resultados esperados; si no se conocen, detener esa parte.

## 3. Primer lote (solo tras aprobación G0/G1 y autorización del piloto G2)
Ejemplo ilustrativo, sin datos reales:
- MIG-001: consulta de crédito, candidato BuscarCreditos. Confirmar clase/evento y DAO reales.
- Evidencia requerida: Java y commit, consulta parametrizada y permisos, filtros, campos, tratamiento de nulos, orden, errores, caso sin resultados. No inferir columnas ni tablas.
- Preparar fixtures sintéticos y capturar resultados Java en QA/dev permitido. Crear prueba unitaria con repositorio falso; si integración no disponible, marcar NOT_RUN. Elaborar ADR Qt/Oracle y autorización del diseño.
- Implementar en destino únicamente: modelo, puerto repositorio, caso de uso, vista y pruebas mínimas. Primero contrato y prueba, luego código. No construir las 57 vistas ni infraestructura masiva.
- Validar comportamiento, presentar diff al responsable, medir horas/consumo y actualizar estado. Si falla, intentar como máximo dos reparaciones pequeñas y escalar. Para continuar, seleccionar siguiente lote del checkpoint, no repetir auditoría global.

## 4. Ejemplo de prompt por sesión
`Usa adea-java-python-migration. Lote MIG-001, gate G2, HD [real], baseline [real], autorizaciones [referencias]. Objetivo: caracterizar una consulta, sin escritura. Archivos permitidos [rutas sanitizadas]. Modo ECO, cero agentes. Entrega evidencia por ruta/símbolo/línea, pruebas posibles, bloqueos y checkpoint. No uses red ni secretos.`

## 5. Preguntas para cuando se bloquea
Agrupar preguntas funcionales en una sola comunicación breve: evidencia observada, alternativas, impacto, decisión requerida, propietario. No pedir información ya resuelta ni inventar un comportamiento. Avanzar en otra tarea independiente autorizada si existe; no saltar el gate bloqueado.
