# AdeA Agent Engine · arquitectura conceptual

Se leyó Claude_Agent_SDK_AdeA.md en Descargas. El archivo con sufijo (2) no apareció en la búsqueda. Su ejemplo se estudió como texto.

La propuesta conecta AdeA OS, MSA, un motor programático, agentes y herramientas autorizadas. Claude Code ofrece una sesión dirigida por la ingeniera. La API ofrece acceso al modelo desde una aplicación. El SDK facilita integrar el ciclo de uso de herramientas y sesiones. Una skill distribuye procedimientos, un subagente recibe una tarea acotada, MCP expone recursos y un hook responde a eventos. RAG recupera contexto de fuentes aprobadas. Un modelo local requiere inferencia local propia.

En la alternativa híbrida, aplicación, documentos e índice podrían mantenerse en infraestructura propia. Usar Claude remoto implica revisar los fragmentos transmitidos al proveedor. Los modelos locales son una alternativa pendiente de evaluación. La preautorización mediante allowed_tools requiere controles adicionales de sistema operativo, red y aislamiento. En Foundation solo se representan estos conceptos.

Fuentes oficiales consultadas para la entrega del 30/11/2026: [repositorio](https://github.com/anthropics/claude-agent-sdk-python), [introducción](https://platform.claude.com/docs/en/agent-sdk/overview), [Python](https://platform.claude.com/docs/en/agent-sdk/python), [permisos](https://platform.claude.com/docs/en/agent-sdk/permissions) y [hooks](https://platform.claude.com/docs/en/agent-sdk/hooks).
