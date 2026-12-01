# Revisión visual · Studio V4

Se revisaron las capturas de las ediciones anteriores y las diez vistas de Studio. El [contacto de pantallas](output/studio-v4/revision-visual.jpg) reúne los estados finales. Comparaciones de [escritorio](output/studio-v4/comparativa-1440.png) y [móvil](output/studio-v4/comparativa-390.png).

| Vista | Observación tras las dos pasadas |
|---|---|
| Portada clara y grafito | El buscador precede al editor y al índice. Se redujo la escala del despiece para despejar el título. El PNG original conserva la superficie blanca. |
| Editor | Tres campos principales, etiquetas visibles y ejemplos plegados. La vista previa se alinea con el constructor en escritorio y pasa debajo en móvil. |
| Roadmap | Seis nodos horizontales en escritorio y recorrido vertical en móvil. El contenido seleccionado lleva identificador explícito. |
| Recursos | Diagrama a la izquierda y ficha a la derecha. La familia seleccionada permite elegir un archivo específico. |
| Comandos y academia | Comandos en monoespaciada y lecciones en serif. Sus filas se expanden en el mismo lugar. |
| Búsqueda y glosario | El diálogo central permite actuar sobre resultados. El panel lateral permite leer definiciones manteniendo el contexto. |
| Móvil | Se conservan búsqueda, editor y controles de cabecera. Los enlaces secundarios siguen al editor. |

## Accesibilidad y alcance

Contrastes calculados según luminancia relativa WCAG en seis pares de texto y fondo. Tinta/porcelana 15.25:1, texto secundario/porcelana 6.72:1, tinta clara/grafito 16.61:1, secundario/superficie oscura 8.92:1, blanco/azul observado 10.92:1 y acento claro/superficie oscura 10.14:1. Se contrastaron con el umbral AA de 4.5:1 de texto normal. Las pruebas de teclado cubrieron Ctrl+K, flechas, Enter y Escape. Las pruebas de layout comprobaron el ancho del documento en las vistas indicadas en el script. El movimiento reducido estuvo activo en la matriz de regresión.

Los recorridos automatizados para encontrar un término, redactar un prompt, consultar G4 y retomar un lote cubren tareas de primera visita. Quedan fuera del alcance una evaluación con ingenieras usuarias, una prueba de lector de pantalla y una certificación integral WCAG 2.2 AA. Las capturas fijas documentan composición; los efectos se pueden inspeccionar en el HTML.

## Revisión V4.1

Capturas en output/studio-v41. La inspección visual de las hojas de contacto llevó a acercar el acceso de instalación al encabezado y el contexto al campo de objetivo, y a hacer visible el paso actual con un borde. Se revisaron las dos apariencias, intro, instalación, modos, recursos, edición profesional, evaluación, agente y continuidad. El PDF de controles usa la cabecera con marca. Pruebas con teclado y movimiento reducido cubiertas por la regresión heredada. El alcance sigue siendo revisión visual y automatizada local; no se realizó evaluación de usuarios ni auditoría integral de accesibilidad.

## Foundation · revisión interna
Se contrastaron los dos bocetos y las capturas de V4.1 con Inicio, Agent Studio, MSA, Academy, arquitectura, motor, horizontes y editor. Se inspeccionaron fotogramas de tres grabaciones reales. El carril global, el objeto por capas, la composición catálogo/ficha y la vista de relaciones sustituyen la composición de V4.1. La segunda pasada mejoró la disponibilidad inmediata del titular, añadió representación editorial en Academy y distinguió los vínculos futuros por trazo. El buscador, campos y gates se probaron con teclado. Cinco capas animadas en modo normal y cero con reducción en ambos navegadores.
| Criterio | Valoración interna | Límite observado |
|---|---|---|
| Dirección e identidad | 23/25 | Marca de baja resolución, sin variante oscura autenticada. |
| Movimiento e interacción | 18/20 | Observación local en Chromium; no hay estudio perceptual. |
| Simplicidad de consulta | 17/20 | El editor profesional conserva controles avanzados extensos. |
| Preservación funcional | 15/15 | Alcance local verificado; validación de Claude separada. |
| Claridad empresarial | 9/10 | Roadmap corporativo pendiente. |
| Accesibilidad y rendimiento | 8/10 | Sin auditoría integral de lector de pantalla o hardware de presentación. |
**Autoevaluación de diseño: 90/100.** Es un juicio interno sobre el entregable, separado de las pruebas reproducibles. No se realizó investigación con usuarios reales.

Contraste calculado por luminancia relativa, sobre pares de texto y superficies definidas: 18212e/f4f5f2 14.81:1, 4d5967/e4edf1 6.01:1, c0d0da/15242f 10.02:1, ffffff/1d3a77 10.92:1, a3cde7/1a2a36 8.71:1. Umbral de referencia WCAG AA para texto normal: 4.5:1. Las medidas parciales no acreditan conformidad integral.
