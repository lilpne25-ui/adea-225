# Regresión funcional · Studio V4

Se ejecutó [qa.cjs](workspace/studio/qa.cjs) sobre el HTML generado abierto por file://. Chrome 156.0.8078.48 y Edge 158.0.4370.45 completaron todos los recorridos a 390, 768, 1024, 1440 y 1920 px. Altura de prueba de 860 px. No se observaron excepciones de página ni solicitudes HTTP/S originadas por el HTML en esos recorridos.

- Apariencia persistente después de recargar y respuesta al cambio de apariencia del sistema.
- Búsqueda con teclado, glosario contextual, acceso a la Academia y guía de continuidad.
- Tres campos guiados, editor libre, bloques reordenables, sustitución de variables, salida XML escapada, texto plano, evaluación determinista y portapapeles real.
- Selección de G4, recurso del implementador Python, filtro de comandos, caso sintético de paridad fallida y control de estabilización.
- A 1440 px en ambos navegadores, carga de escenario, guardado y recuperación del borrador, comparación de versiones, exportación e importación de plantilla, modo continuidad y acceso directo a G3 desde búsqueda.
- Los cuatro textos históricos coincidieron literalmente con sus nodos en V3 en ambos navegadores. La impresión de controles produjo [PDF Chrome](output/studio-v4/chrome-controles.pdf) y [PDF Edge](output/studio-v4/msedge-controles.pdf).
- `python scripts/selftest.py` completó 11 pruebas del paquete con fixtures locales. Las comprobaciones no representan aceptación operativa de la migración.

## Reproducción

Desde la raíz, ejecuta `python scripts/build_workspace.py --studio`. Para la regresión, define ADEA_PLAYWRIGHT con la ruta a playwright-core local y ejecuta `node workspace/studio/qa.cjs`. La guía se abre directamente en el navegador.

Claude Code instalado informó 2.1.292. Su ayuda local confirmó las opciones de continuación y reanudación. La biblioteca conserva la descripción condicionada por cuenta y permisos y distingue el comando de la skill de los comandos del cliente. Se consultaron la [lista oficial de comandos](https://code.claude.com/docs/en/commands), la [referencia CLI](https://code.claude.com/docs/en/cli-reference) y [skills](https://code.claude.com/docs/en/skills). Las pruebas del frontend copiaron ejemplos y no ejecutaron comandos en Claude ni iniciaron sesiones autenticadas.

## V4.1 · Resultados ejecutados

Chrome 156.0.8078.48 y Edge 158.0.4370.45. Regresión heredada en 390, 768, 1024, 1440 y 1920 px. Suma pruebas específicas en ambos navegadores para descarga offline y hash, instalación con rutas completas e incompletas, portapapeles, clasificación de migración, contexto opcional, ECO sin agentes, límite de uno y dos agentes, bloqueo de delegación incompleta, selección y retirada, rutas pendientes, XML analizable y continuidad existente/nueva/bloqueada. Cero solicitudes HTTP/S y excepciones en los recorridos finales. Hubo una excepción al cambiar el escenario de continuidad antes de crear sus campos; se corrigió y se repitió la matriz.

El verificador local instaló en un repositorio temporal sintético, validó nombres contra allowlist, bytes y hashes, rechazó conflicto y miembro con recorrido de directorios y copió solo el agente elegido. Se ejecutaron 7 pruebas del paquete extraído y 11 del repositorio de desarrollo. La prueba de archivos no representa activación en Claude. Siete evaluaciones de comportamiento en evals/casos.md permanecen NOT_RUN. Claude Code 2.1.292 informó sesión sin autenticación. Reconocimiento real por cuenta, proveedor, /agents, Sonnet 5.5 y Medium pendientes de comprobación interactiva.

## Foundation 0.1 · 30 de noviembre de 2026
Las tres suites en src/tests cubren la regresión histórica, las funciones de migración y las vistas Foundation. Chrome 156.0.8078.48 y Edge 158.0.4370.45 completaron la matriz a 390, 768, 1024, 1440 y 1920 px. Se verificaron foco/teclado, búsqueda global, fichas por familia, nodos de arquitectura, presentación de ocho pasos, consulta educativa, editor en tres modos, portapapeles, XML, descarga de ZIP, modos y límites de agentes. La regresión de prompts compara los cuatro textos con una referencia congelada independiente. No se observaron excepciones de página, desbordamiento horizontal del documento ni solicitudes HTTP/S durante los recorridos offline. El SHA-256 operativo permanece 640da64cf22755be73b8d93de417d62b54d1775c23b075662a26abb5b6a22e03. El generador también verifica el CRC, la lista y las huellas de los miembros.
Las pruebas de comportamiento con Claude autenticado siguen NOT_RUN. Las propuestas carecen de definiciones operativas, conectores y pruebas de ejecución. Esta validación del navegador no mide aprobación corporativa, productividad ni aceptación por usuarios.

El empaquetador verifica CRC y genera el HTML desde el ZIP de desarrollo extraído en un directorio temporal. Se compara byte por byte con la edición de presentación. Para repetir el flujo: python scripts/package_foundation.py. Entorno de referencia: Python 3.14.3, compresor 1.3.1.zlib-ng; marcas de tiempo ZIP fijas, entradas ordenadas, DEFLATE nivel 9. En otro runtime se comparan primero SHA-256 de los miembros. La skill se transporta como bytes inmutables. También se probaron pantalla completa, lectura modal de referencias, 11 tests de utilidades y 7 del paquete operativo en instalación sintética.
