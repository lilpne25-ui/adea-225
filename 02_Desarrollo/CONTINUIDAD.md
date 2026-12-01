# Reanudar el desarrollo en otro equipo

Foundation 0.1 es el punto de partida. La demostración congelada para Roberto está en la carpeta hermana 01_Presentacion. Trabaja en esta carpeta 02_Desarrollo y conserva la demostración para comparar.

## Primera reconstrucción

Abre esta carpeta en Codex o en tu editor. En PowerShell, desde 02_Desarrollo:

    python scripts/build_adea_os.py

Abre AdeA_OS_Foundation_0.1.html. Python usa la biblioteca estándar. El equipo de origen ejecutó Python 3.14.3, Node 22.22.0 y Git 2.53.0. Para comparar con la entrega inicial, ejecuta:

    (Get-FileHash .\AdeA_OS_Foundation_0.1.html).Hash -eq (Get-FileHash .._Presentacion\AdeA_OS_Foundation_0.1.html).Hash

## Dónde cambiar cada cosa

- src/content/foundation.json controla propuestas, metodología, horizontes y presentación.
- src/content/studio.json conserva lecciones, escenarios y glosario. src/components contiene plantillas, navegación y lógica del editor.
- src/styles, src/motion y src/assets contienen estilos, animaciones, ilustración, fuentes con licencia y paquete de migración fijado.
- scripts/build_adea_os.py valida el ZIP de migración antes de construir. scripts/package_foundation.py recrea los ZIP Foundation y verifica la compilación desde otra carpeta temporal. Al preparar una edición nueva, actualiza sus nombres y versión para conservar la entrega inicial.
- output/foundation contiene las pruebas visuales y grabaciones. history contiene la edición anterior. Los informes documentan decisiones y pendientes.
- .agents/skills incluye los recursos locales de diseño con licencia identificada. Web Design Guidelines se referencia por revisión en REGISTRO_HERRAMIENTAS.md. Si se necesita, recupérala del repositorio indicado conforme al procedimiento del equipo. Codex y su configuración de cuenta pertenecen al equipo destino.

## QA de navegador

Utiliza Chrome y Edge instalados y autorizados. Para preparar la dependencia local con npm en un equipo con acceso autorizado al registro:

    npm ci --ignore-scripts
    $env:ADEA_PLAYWRIGHT = (Resolve-Path ./node_modules/playwright-core).Path
    node src/tests/regression.cjs
    node src/tests/migration.cjs
    node src/tests/foundation.cjs

Si Infra ya proporciona playwright-core 1.63.0, apunta ADEA_PLAYWRIGHT a esa instalación. La grabación opcional con node src/tests/record.cjs requiere el FFmpeg compatible de Playwright; si falta, el comando de aprovisionamiento en un entorno autorizado es node node_modules/playwright-core/cli.js install ffmpeg. El producto y su compilación siguen funcionando offline.

## Si vas a cambiar la skill

En la carpeta hermana 03_Migration_Factory están las fuentes distribuibles v3.1 y dos utilidades. Desde esa carpeta ejecuta python scripts/build_package31.py y python scripts/verify_package31.py. El verificador usa archivos sintéticos y requiere Git. El archivo base para probar la integración de Studio está en 02_Desarrollo/src/assets. Para una versión nueva actualiza versión, nombre, manifiesto y huella de integración en src/content/migration.json, y comprueba de nuevo descarga e instalación.

## Punto de reanudación

El HTML y el paquete v3.1 se validaron localmente. Siguen pendientes los escenarios autenticados con Claude Code y las aprobaciones operativas. Una primera petición para Codex puede ser: «Lee AGENTS.md y CONTINUIDAD.md. Reconstruye Foundation, compara su huella con la presentación y resume los pendientes antes de cambiar el producto».
