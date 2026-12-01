# Aplicación de skills · V4

Instalación de proyecto en `.agents/skills`. Las dos nuevas instrucciones se leyeron directamente en esta ejecución. Codex podrá descubrirlas en el siguiente turno. Referencias locales utilizadas por lectura directa, sin ejecutar scripts de proveedores ni detectores binarios. Versiones anteriores y licencias en [el registro](SKILLS_REGISTRY.md).

| Skill y revisión | Instrucción aplicada | Problema y cambio | Evidencia |
|---|---|---|---|
| [OpenAI Frontend Skill](https://github.com/openai/skills/tree/82d2c5b44ac234ec0f204f647562a4349d90ef43/skills/.curated/frontend-skill), commit 82d2c5b | Una idea dominante por superficie | El hero V3 precedía al trabajo. El editor ocupa una lámina azul y la consulta inmediata ocupa la primera fila. | [Inicio](output/studio-v4/inicio.png) |
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/968fb3156775cd86f2b2be8652fa25971b9ecacd), commit 968fb31, MIT | Teclado, foco visible, etiquetas, salida por Escape | La búsqueda abre un diálogo nativo con selección directa y el glosario conserva la actividad. Instalación documental local de licencia, instrucciones, referencia y tres índices CSV. | [Búsqueda](output/studio-v4/busqueda.png) · [Glosario](output/studio-v4/glosario.png) |
| Anthropic Frontend Design, e4bb5d9 | Material visual propio del dominio | El gráfico genérico dio paso al despiece isométrico del editor. | [Portada](output/studio-v4/inicio.png) |
| Impeccable 4.12.0 | Critique, distill y shape | La revisión de capturas y del inventario V3 llevó a eliminar los formularios de estado y agrupar la consulta en tres destinos. Dos bocetos precedieron a la implementación. | [Comparación](output/studio-v4/comparativa-1440.png) |
| Impeccable 4.12.0 | Bolder y animate | Un acento azul continuo identifica el editor. La conexión del roadmap responde a la selección. | [Roadmap](output/studio-v4/roadmap.png), comportamiento reproducible en HTML |
| Impeccable 4.12.0 | Polish y audit | Segunda pasada de escala del dibujo, foco del contenido principal, contraste de entradas y encuadre del editor. | [Editor](output/studio-v4/editor.png) · [Móvil](output/studio-v4/movil.png) |
| Web Design Guidelines 1.1.0 | Controles con nombre, enlaces reales, foco visible, movimiento reducido | Enlaces SVG navegables, botón visible para el glosario, modales con cierre y opción de movimiento reducido. | [Agentes](output/studio-v4/agentes.png) |
| Playwright Core 1.63.0 | Ejecutar el flujo y capturar el resultado real | Matriz de dos navegadores y cinco anchos con red deshabilitada. | [Regresión](FUNCTIONAL_REGRESSION.md) |

La sintaxis documentada en Impeccable 4.12.0 es `$impeccable <subcomando> [target]` (shape utiliza feature). Se aplicaron sus playbooks mediante revisión local en modo ECO. No se ejecutó su lanzador. La skill OpenAI corresponde a la revisión oficial histórica enlazada en [el artículo](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4). El catálogo main la retiró en 11c6438. Skill Installer instaló la revisión fijada, que contiene Markdown, licencia y metadatos YAML.

## V4.1 · Instalación y aplicación local

| Recurso | Instalación, permisos y decisión | Evidencia |
|---|---|---|
| fareslaggoun7/apple-hig-skill, 395f50ce78ae5e8dc0e4b895f9e63218347594fa, MIT | Se revisó tools/install.py (biblioteca estándar, copia a un directorio elegido y rehúsa conflictos). Instalación real con --target codex --skills-dir .agents/skills. Galería local con servidor temporal limitado a 127.0.0.1. Instrucciones y ejemplos de toolbar, búsqueda, segmentos, sheets, modo oscuro y motion. | design-references/estudio.jpg, output/studio-v41/instalar.png |
| emilkowalski/skills, cdc447ac47ade70daa931b5134a56f9ba0b26e95, MIT | apple-design contiene SKILL.md. Se instaló con el helper local de Codex a revisión fija. Se aplicaron respuesta inmediata, interrupción y reducción de movimiento al segmento y asistente. | output/studio-v41/modos.png y extensión JS |
| Frontend Design de Anthropic y OpenAI Frontend Skill | Versiones fijadas en el registro V4. Se mantuvo un foco editorial dominante. | inicio.png |
| UI/UX Pro Max y Web Design Guidelines | Versiones del registro V4. Etiquetas nativas, estados accesibles, foco de teclado y superficies funcionales. | referencias.png, continuidad.png |
| Impeccable 4.12.0 | Playbooks de audit y polish, revisión local de capturas. Segunda pasada movió configuración a la introducción y contexto sugerido junto al objetivo. | antes.png, inicio.png, editor.png |
| Playwright Core 1.63.0 | Runtime local, Chrome y Edge instalados. | qa41.cjs y regression.cjs |

La galería es comunitaria. Se revisaron además ejemplos visuales originales de las HIG de Apple de toolbar, layout, color y dark mode. Ninguna skill de diseño ni recursos propietarios de Apple forman parte del ZIP operativo.

## Foundation · aplicación por fase
Se verificaron en disco las ocho skills previas. Se instalaron nueve complementos de [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/cdc447ac47ade70daa931b5134a56f9ba0b26e95) a revisión cdc447ac47ade70daa931b5134a56f9ba0b26e95, MIT. Sus carpetas contienen instrucciones y recetas Markdown. El helper de Codex descargó únicamente los directorios elegidos a .agents/skills. No se habilitaron hooks ni ejecutables del proveedor. Las nuevas skills podrán descubrirse en el siguiente turno.
| Fase | Instrucción y resultado | Evidencia |
|---|---|---|
| A · prototype, Frontend Design, OpenAI Frontend Skill, Impeccable | Contrastar composiciones antes de implementar. El puesto de edición y el ensamble espacial se compararon en navegador. | output/foundation/prototypes/comparacion.jpg |
| B · Apple HIG, apple-design, UI/UX Pro Max | Separar navegación, contenido e inspector. Mantener nombres, foco y contraste en el modo móvil. | os-agentes.png y movil.png |
| C · find-animation-opportunities, animate, choreograph, emil-design-eng | Ensamblar solo las cinco capas significativas, escalonar levemente y mantener el CTA interactivo. | entrada-navegacion.webm |
| D · improve-animations, review-animations | Revisar propósito y origen. Se retiró el fundido global que competía con la lectura y se conservó entrada lateral de ficha. | catalogo-arquitectura.webm |
| E · animation-performance, Web Design Guidelines, Playwright | Preferir transformaciones y opacidad; observar animaciones normales y reducidas; probar diez combinaciones. | motion-observations.json, regression.cjs, foundation.cjs |
| F · learn-taste | Registrar en DESIGN.md la preferencia explícita por una composición nueva y un editor estable. | comparación V4.1 y Foundation |
Los detectores externos no se ejecutaron. Las evaluaciones de aspecto son internas.
