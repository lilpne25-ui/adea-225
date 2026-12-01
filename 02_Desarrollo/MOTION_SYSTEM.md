# Movimiento en AdeA Studio

| Acción | Tratamiento | Duración |
|---|---|---|
| Pulsación y cambios del prompt | Desplazamiento de 1 px al pulsar y acento de tinta en los encabezados regenerados | Inmediato y 140 ms |
| Selección de gate | Trazo corto hacia el nodo elegido y contorno transitorio | 240–270 ms |
| Abrir una vista, búsqueda o definición | Entrada vertical de 4 px con transición de opacidad | 260 ms |
| Explorar la lámina del editor | La ilustración se desplaza al apuntar al enlace | 320 ms |

Las revelaciones nativas mantienen el recorrido de teclado. Los cambios de contenido persisten después de terminar el efecto. La regla de movimiento reducido desactiva animaciones y transiciones, incluidos los pseudo-elementos del roadmap. No hay bucles de animación. La interacción funciona con CSS y JavaScript nativo.

## V4.1

El cambio de paso y de modo confirma la selección de inmediato. La transición de opacidad de 160 ms se cancela al recibir otra interacción. CSS responde a pulsaciones y selección. Añadir contexto enfoca el campo nuevo. La descarga y la copia tienen confirmación textual. El movimiento reducido evita las animaciones de entrada y conserva estados, etiquetas y mensajes. No se fuerza animación en operaciones repetitivas.

## Foundation · lenguaje de movimiento
Cinco capas del ensamble entran en 650 ms, con 32 ms de diferencia y control inmediato. El catálogo cambia la ficha lateral en 195 ms. MSA resalta conexiones y desplaza la explicación 6 px en 180 ms. Insertar un bloque confirma la posición en 150 ms. Los paneles nativos retienen la gestión del foco. El cambio de tema utiliza View Transitions cuando está disponible, con fallback inmediato. Los efectos Web Animations cancelan el movimiento previo. prefers-reduced-motion elimina trayectorias y animaciones.
En la segunda revisión, se eliminó la aparición heredada de toda la sección y se activó font-display:swap para mostrar el texto desde el primer instante. Las grabaciones de entrada, catálogo/arquitectura y modos/paneles están en output/foundation/motion. El JSON motion-observations.json registra muestras rAF del navegador local y capas con animación CSS activa. No mide fotogramas presentados en la máquina de la audiencia.
