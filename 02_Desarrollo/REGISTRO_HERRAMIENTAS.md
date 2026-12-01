# Registro de skills y herramientas

Alcance de las altas: `.agents/skills/` de este proyecto. Se consultaron las fuentes públicas. Los archivos, las capturas y las pruebas de AdeA permanecieron en el equipo.

| Componente | Fuente fijada y licencia | Resultado y alcance |
|---|---|---|
| Impeccable 4.12.0 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable/tree/89dd7ea1627fa5a68fc528212293fa9e46ee8972) · Apache-2.0 | Instalación local limitada a instrucciones, licencia y referencias de diseño. El repositorio completo ofrece scripts y un lanzador que puede descargar un binario. La crítica usó lectura directa de la rúbrica y capturas de Playwright. |
| Frontend Design | [anthropics/skills](https://github.com/anthropics/skills/tree/e4bb5d960d87126ff3b3a8af1a104b7db67560ba/skills/frontend-design) · Apache-2.0 en `LICENSE.txt` | Instalado con skill-installer desde el commit indicado. La skill carece de versión semántica publicada en su metadato. Carpeta de instrucciones y licencia, sin ejecutables. |
| Web Design Guidelines 1.1.0 | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines) · licencia no declarada en la subcarpeta ni identificada por la API del repositorio | Instalación local con skill-installer para consulta interna. El paquete contiene instrucciones y la guía de revisión. El SHA-256 del snapshot coincide con el registrado en `SKILL.md`: `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`. |
| Build Web Apps 0.1.2 | [openai/plugins](https://github.com/openai/plugins/tree/981b02c0c44058b595f3b4180002c3ae3c806d40/plugins/build-web-apps) · MIT declarado en el manifiesto | Evaluado. La distribución agrupa guías de frontend, imágenes, React, shadcn/ui, Stripe y Supabase. La cobertura necesaria para este HTML ya estaba disponible. |
| Playwright | [microsoft/playwright](https://github.com/microsoft/playwright) · Apache-2.0 | Se reutilizó la skill de usuario y el runtime local `playwright-core 1.66.0-alpha-1794252756000` desde la caché de npm. Se ejecutaron Chrome y Edge disponibles en Windows. Sin descarga de navegadores durante el trabajo. |

Codex CLI 0.166.0 informó `enabled: true` para `impeccable`, `frontend-design` y `web-design-guidelines` con alcance de repositorio mediante `skills/list` con recarga. Informó `playwright` con alcance de usuario. Las altas estarán disponibles en el siguiente turno. La configuración de hooks, servicios, permisos y dependencias de ejecución de la guía sigue libre de estos componentes.
