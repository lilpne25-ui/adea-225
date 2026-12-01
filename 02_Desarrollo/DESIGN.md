# AdeA Studio · Engineering Reference & AI Toolkit

## Dirección V4

Una mesa editorial de consulta para la ingeniera que trabaja en Claude Code. El primer gesto es buscar o abrir el editor. El contexto de proyecto y sus controles se consultan cuando la tarea los necesita.

La composición procede del [estudio de dos direcciones](VISUAL_REFERENCES.md). En escritorio, un título serif y una búsqueda de ancho completo encabezan una lámina azul de Prompt Studio y un índice lateral. Los iconos de trazo comparten peso y caja. La ilustración SVG original representa tres capas de un editor en proyección oblicua. En móvil se conserva el orden de consulta y el roadmap pasa a vertical.

La guía conserva la marca PNG documentada en [BRAND_ASSETS.md](BRAND_ASSETS.md). El azul observado es #1D3A77. Los fondos porcelana #F7F8FA, grafito #101217 y superficie #191D24 son elecciones de interfaz. El PNG conserva sus píxeles y proporción en una superficie blanca, incluso al imprimir.

Georgia del sistema da forma al título y a las lecturas. Inter lleva etiquetas y texto de trabajo. JetBrains Mono distingue prompts, rutas y comandos. Se eligió Inter por la claridad de sus etiquetas cortas, junto con JetBrains Mono para reconocer la sintaxis. Las copias locales de Inter y JetBrains Mono provienen del catálogo Google Fonts y se distribuyen bajo SIL Open Font License 1.1. Los archivos de licencia acompañan a las fuentes en workspace/studio y al HTML generado. Las tres familias se resuelven offline. La apariencia se persiste localmente con la misma preferencia de V3.

## Auditoría y límites de producto

Se comprobó el CRC del ZIP V3 de 66 miembros y se revisaron HTML, generador, catálogo JSON, layout, estilos, lógica, regresión de navegador, skill principal, índice de referencias, documentación de marca, QA y capturas existentes. La portada y la navegación de nueve destinos competían con el editor; los dos formularios de importación precedían a la consulta. La pareja editor/preview, los cuatro prompts, los controles y el simulador ya aportaban valor.

V4 reutiliza el catálogo, las funciones del laboratorio y los fragmentos históricos. El generador excluye la actividad, los eventos y la importación del estado de la aplicación publicada. Los documentos y scripts de observabilidad siguen separados. La continuidad remite a los registros reales del proyecto. La V3 y las ediciones anteriores conservan sus archivos.

**Construcción:** `python scripts/build_workspace.py --studio`. La plantilla y los activos V4 están en `workspace/studio/`. El archivo V3 congelado aporta las secciones existentes, y `workspace/content.json` y la lógica compartida de `workspace/workspace.js` aportan el contenido y el laboratorio. [Movimiento](MOTION_SYSTEM.md) · [Revisión visual](VISUAL_QA.md) · [Regresión](FUNCTIONAL_REGRESSION.md).

---

# AdeA Engineering Design System

## Intención

La guía sirve a quien necesita preparar, ejecutar, revisar o retomar un lote con Claude Code. La idea visual sale del trabajo mismo: Java y Python convergen en el mismo caso sintético, y la comparación deja evidencia. El plano SVG de apertura hace visible esa relación. El movimiento breve recorre la línea de evidencia y se detiene.

## Identidad y composición · V2.1

| Decisión | Aplicación |
|---|---|
| Blanco frío `#f8f9fc` y tinta `#151f30` | Superficie editorial de lectura y jerarquía principal |
| Azul del logotipo `#1d3a77` y azul profundo de interfaz `#112641` | Acciones, navegación y superficie del diagrama |
| Hielo `#c9dffc` y gris azulado `#47566a` | Hito de evidencia, acción de copiado y texto de apoyo |
| Segoe UI y sistema | Títulos de 3.2–6 rem en escritorio, texto base de 16 px y medidas de lectura de hasta 72 caracteres |
| Cascadia Mono y Consolas | Rutas, comandos, identificadores y vista previa del prompt |
| Retícula | Contenedor de 1320 px máximo, márgenes fluidos y espaciado de sección de 48–92 px |
| Marca y diagrama | PNG corporativo ADEA MX en superficies claras. El SVG técnico conserva la geometría de la V2 y adopta los azules complementarios |

La marca conserva la proporción original, con espacio óptico en las tres ubicaciones. El rótulo «Ingeniería» es texto de la interfaz, separado del archivo corporativo. La paleta de interfaz toma el azul observado en el PNG como punto de partida. [Procedencia y alcance de los colores](BRAND_ASSETS.md).

La apertura contrapone un titular de gran tamaño con un plano técnico. El arranque usa filas ordenadas y acciones de copiado junto a cada comando. El roadmap concentra siete campos por gate en un solo panel. La consola comparte una superficie entre variables y vista previa. Los documentos internos usan desplegables nativos y el simulador utiliza una tabla comparativa. A 650 px o menos, las columnas se apilan y los gates quedan en dos filas.

## Comportamiento

- La barra persistente es la única superficie translúcida. Las anclas reservan espacio para el encabezado.
- El estado seleccionado se expresa por texto, forma y atributo semántico. El selector de gates indica qué ficha se está consultando. Las aprobaciones viven en la evidencia del proyecto.
- El copiado informa el resultado y selecciona el texto cuando el navegador deniega el portapapeles. El Prompt Studio mantiene borradores por escenario solo en memoria. Restablecer recupera los marcadores del prompt correspondiente.
- Los controles nativos reciben foco visible. La interfaz incluye enlace para saltar al contenido, etiquetas de formulario, contornos de alto contraste y mensajes de estado.
- La animación dura dos segundos y respeta la preferencia de movimiento reducido. La impresión muestra el inventario de gates, los prompts originales y los procedimientos desplegados. La apertura y el pie imprimen el PNG corporativo sobre blanco con márgenes A4 de 14 mm.
- El HTML reúne CSS, JavaScript y SVG propios. Las fuentes de sistema permiten abrirlo sin conexión. Los enlaces del pie sirven para consultar las fuentes.

## Alcance editorial

Los gates se desarrollaron con `references/flujo.md`, `SKILL.md` y la guía anterior. Los cuatro prompts, las cuatro reglas, el cierre de lote, las citas de procedimientos y la advertencia se recuperaron del HTML original. Las salidas del simulador pertenecen al caso ficticio `DEMO-001`.

## Engineering Workspace V3.0

Se conserva la V2.1 y su logotipo ADEA MX con sus bytes originales. El tema oscuro ofrece una superficie clara detrás del PNG y conserva sus colores. El selector Claro, Oscuro y Sistema persiste localmente. El azul `#1d3a77` sigue siendo una muestra del activo, y los fondos oscuros `#111b2b` y `#192941` son de interfaz. Los textos secundarios oscuros usan `#bbcbe2`.

El inicio presenta la siguiente acción, un plano SVG y seis pasos. Los detalles del lote se abren cuando hacen falta. Las herramientas de trabajo comparten una columna de entrada y otra de salida. La navegación adaptable mantiene visibles los destinos principales, la búsqueda cruza secciones, lecciones y términos, y el panel de glosario conserva el lugar de lectura. El movimiento dura dos segundos y se desactiva si se pide reducción.

Las vistas de actividad usan jerarquía tabular. Los registros sintéticos, importados y ausentes se identifican con texto. El HTML se genera desde `workspace/`, las versiones históricas y el esquema de eventos. No requiere fuentes, scripts o imágenes externas.

## AdeA Studio Design Language · V4.1

La edición conserva el índice editorial y la geometría de V4. Configurar Claude Code parte de la introducción y utiliza tres pasos con una única selección. En el editor, el control de construcción cambia el método de escritura y el segmento ECO/NORMAL/EXCEPCIONAL cambia el encargo operativo. La vista previa conserva tinta monoespaciada y fondo grafito. El revisor educativo ofrece cambios individuales. Inter y JetBrains Mono mantienen sus licencias offline. La tipografía de títulos es del sistema. La navegación utiliza desenfoque condicional y fondo sólido de respaldo. Paleta y foco proceden de los tokens de V4, con roles adicionales de éxito, advertencia y error. [Referencias](APPLE_DESIGN_REFERENCES.md).

La auditoría del ZIP V4, generador, HTML, scripts del editor, catálogo, referencias, plantillas y QA confirmó una continuidad estática, contexto vacío, agentes solo documentales, ausencia de modo operativo, selector rígido, heurística básica y falta de descarga. El fondo blanco del logo procedía del CSS. Se conservaron roadmap, documentación, búsqueda y simulador. El generador V4.1 toma el HTML V4 congelado; los recursos nuevos viven en workspace/studio41. La lista de agentes se obtiene del frontmatter real y el router de SKILL.md. El paquete operativo tiene compilación independiente.

## AdeA Design Language 1.0 · Foundation
Exploración espacial y edición de precisión. El prototipo Spatial Intelligence concentra luz y profundidad en un objeto técnico; Precision Engineering reserva una barra lateral y superficies estables para leer y editar. Se eligió el primero para explicar el sistema y el segundo para operar. La regla derivada de la corrección de V4.1 es cambiar composición y recorrido cuando se presenta un producto nuevo. El editor conocido se conserva detrás de una acción directa.
La retícula utiliza un carril fijo de 176 px y margen fluido. A 740 px pasa a navegación superior. Fondo mineral #F4F5F2, señal #28547A y grafito #101217; la marca conserva el azul observado #1D3A77. El soporte compartido con OS protege el PNG original de 204 × 40. La búsqueda de archivos locales no identificó una variante oscura o vectorial autenticada. Inter para navegación y titulares, Georgia como contrapunto y JetBrains Mono para código. Espaciado base de 8 px, bordes finos, geometría SVG propia y superficies opacas de trabajo. La cabecera tiene fallback sólido y responde a prefers-reduced-transparency.
Fuentes en src; compilación con python scripts/build_adea_os.py. Los componentes del editor se recuperaron una vez de la edición comprobada y se separaron por responsabilidad. El generador de Foundation no lee un HTML de V4/V4.1. El catálogo de definiciones operativas procede del ZIP v3.1 y la visión de producto de foundation.json.
