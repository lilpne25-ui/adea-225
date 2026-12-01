# Adaptación futura a Claude Artifacts

Studio se entrega como HTML autónomo con SVG, estilos, tipografía y paquete ZIP incorporados. El manifiesto de construcción está en workspace/studio41/manifest.json. Para una prueba de portabilidad debe crearse una copia sintética aparte y utilizar un entorno corporativo autorizado.

| Capacidad | Evidencia en Chrome y Edge locales | Al adaptar a Artifacts |
|---|---|---|
| HTML, SVG y navegación por fragmento | Probados desde file:// | Comprobar sandbox, foco y navegación con un prototipo público sintético. |
| Descargar ZIP con Blob | Descarga y bytes verificados | Si se bloquea la descarga, distribuir el ZIP por el canal corporativo aprobado. Comparar SHA-256. |
| Portapapeles | Copia verificada en ambos navegadores | Seleccionar texto manualmente si el marco rechaza el permiso. |
| Preferencias y borrador | Apariencia persistente y borrador explícito en el navegador | Comprobar el aislamiento por persona y sesión. Mantener exportación explícita si no hay almacenamiento apropiado. |
| Tamaño y fuentes | HTML autocontenido medido en el ZIP de entrega | Probar el tamaño real en el plan y cliente concretos; no se presupone una cuota. |
| Distribución | Archivos locales | Antes de compartir, revisar ámbito, ajustes de organización, adjuntos asociados y política de IA. Mantener fuera datos, prompts, rutas corporativas y anexos internos. |

Estado de Artifacts: NOT_RUN. La validación local no verifica Blob, JavaScript, almacenamiento ni permisos en el sandbox de Artifacts. El acceso a un artifact compartido puede extenderse a archivos asociados según la modalidad. Requiere revisión humana antes de adjuntar o compartir. Fuentes oficiales consultadas el 29/11/2026: [uso](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them), [compartir](https://support.claude.com/en/articles/9547008-share-artifacts) y [administración](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans).

## Foundation · ensayo preparado
AdeA_OS_Artifacts_Sintetico.html contiene una muestra independiente con SVG abstracto, panel modal, copia y descarga Blob de texto ficticio. Omite la marca corporativa, catálogo interno, rutas, código de negocio, documentos, agentes y ZIP de migración. El ensayo sirve para comprobar capacidades dentro de un workspace aprobado. Su ejecución en Claude Artifacts y las políticas de distribución de la cuenta siguen NOT_RUN. Para Sistemas, el archivo autónomo de presentación es la versión completa local. Antes de compartir archivos revisa destinatarios, configuración de la organización y alcance de los adjuntos.
