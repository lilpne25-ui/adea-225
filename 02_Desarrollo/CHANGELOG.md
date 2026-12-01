# Cambios de Engineering Workspace

## V3.0 · 29 de noviembre de 2026

- Portada operativa, nueve secciones y navegación contextual. Apariencia clara, oscura y automática. Se mantiene el PNG corporativo de V2.1.
- Estado y checkpoint por importación explícita, continuidad, tres modos de Prompt Studio, cuatro prompts históricos, escenarios y aprendizaje local.
- Catálogo de archivos, comandos, doce lecciones y glosario. Controles, roadmap y simulador preservados.
- Importador de eventos y dashboard integrado, esquema v1, cola local, exportación y pruebas con fixtures. Configuraciones OTLP y hooks separadas y desactivadas.
- Actualiza README y agrega importación breve AGENTS.md para Claude. Mantiene los gates y límites existentes.
- Conserva guía inicial, V2 y V2.1. El ZIP final excluye registros de operación, Concord, credenciales, transcripciones, settings, archivo de datos legado y cachés.

La validación local figura en QA_REPORT.md. Los escenarios Claude preparados y la recepción corporativa de telemetría siguen sin ejecutarse.

## 4.1 · 2026-11-29

Nuevo asistente offline de instalación y paquete operativo 3.1. Selección de agentes, límites por modo, contexto sugerido, rutas clasificadas, continuidad editable, rúbrica con recomendaciones aplicables y revisión opcional en Claude. Se incorpora un protocolo de incertidumbres al procedimiento y a los agentes. Se mantienen los binarios históricos V4. Construcción: python scripts/build_studio41.py. Verificación local: python scripts/verify_package31.py.

## Foundation 0.1 · 2026-11-30
Nueva plataforma AdeA OS con cinco destinos, Agent Studio, metodología MSA, arquitectura conceptual, horizontes editables, Academy agrupada y presentación navegable. Se conserva el paquete de migración 3.1 sin cambios. Fuentes separadas en src, ensamblaje en scripts/build_adea_os.py y empaquetado en scripts/package_foundation.py. V4.1 permanece como baseline archivada. No se desplegaron motores, agentes nuevos, integraciones ni telemetría.
