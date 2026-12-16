# Animación

Esta página explica las transiciones, las gráficas, la aceleración y la GPU de renderizado.

| Ajuste | Valor inicial | Función |
| --- | --- | --- |
| Transiciones de ventana | Según Windows | Animaciones al mostrar, ocultar, minimizar o restaurar |
| Animaciones de interfaz | Según Windows | Transiciones, marcas seleccionadas e iconos |
| Animación de gráficas | Fluida; desactivada si Windows desactiva animaciones | Nivel de movimiento de las gráficas |
| Aceleración por hardware | Activada | GPU para dibujar la interfaz |
| GPU de renderizado | Automática | Adaptador usado para dibujar |

Las tres opciones de animación son independientes. Los cambios se guardan y aplican al instante.

La aceleración y la GPU no modifican las opciones de animación.

## Transiciones de ventana y animaciones de interfaz

**Transiciones de ventana** controla los fundidos al mostrar, ocultar, minimizar o restaurar NineArgus.

Windows conserva las animaciones de maximización y restauración desde maximizado.

Al desactivar esta opción, Windows u otro gestor de ventanas controla las transiciones.

Si se usa otro gestor, se pueden desactivar las transiciones de ventana y mantener las demás animaciones.

**Animaciones de interfaz** controla los cambios de página, los diálogos y las marcas de selección.

También controla la apertura de opciones y los efectos de puntos e iconos.

- Los iconos de botones, navegación y grupos reproducen un efecto breve al señalarlos.
- Al cambiar un icono, como Pausa por Continuar, el nuevo icono aparece con una animación.

## Animación de gráficas

La animación de gráficas ofrece cuatro niveles: Fluida, Equilibrada, Ahorro de energía y Desactivada.

El ajuste también controla la transición al cambiar la escala y la aparición de su etiqueta.

Desactivarla aplica los cambios de inmediato. Consulte [Animación de gráficas](../../design/charts.md).

## Aceleración por hardware

NineArgus puede probar el adaptador y pasar al renderizado por software si falla.

### Prueba y recuperación

Si el controlador activa NVIDIA Smooth Motion para NineArgus, se comprueba la GPU en otro proceso.

Si la prueba funciona, la ventana usa fondo sólido y continúa dibujándose con la GPU NVIDIA.

El controlador decide si genera fotogramas intermedios.

Si la prueba falla o supera el tiempo límite, NineArgus prueba otros adaptadores y termina usando la CPU.

La configuración de renderizado se conserva. No es necesario cambiar los ajustes de NVIDIA App.

Si el último inicio se interrumpió mientras dibujaba la interfaz, el siguiente inicio usa la CPU temporalmente.

Los ajustes guardados de aceleración y GPU se restauran en el inicio posterior.

### Renderizado por software

Con la aceleración activada, la GPU dibuja la interfaz. Al desactivarla, WARP usa la CPU.

Esto incluye las tarjetas de la bandeja y el panel rápido. El cambio se aplica sin reiniciar.

Si la GPU está al máximo y la interfaz se ralentiza, se puede probar el modo por software.

También puede reducir el uso de GPU durante juegos, renderizado o entrenamiento.

El renderizado por software suele aumentar el uso de CPU. Reducir la animación de gráficas puede ayudar.

### Composición y monitores

Windows sigue componiendo la imagen final de la ventana y puede usar la GPU.

Las gráficas en movimiento también pueden componerse en Windows. La CPU las vuelve a dibujar al actualizar muestras.

La ventana deja de dibujarse al minimizarla u ocultarla en la bandeja.

Los monitores de escritorio y de la barra de tareas siguen actualizándose.

En equipos sin una GPU disponible, la CPU dibuja siempre. El interruptor no cambia ese modo.

<a id="硬件加速"></a>

## GPU de renderizado

En equipos con varias GPU, **GPU de renderizado** permite elegir qué adaptador dibuja la interfaz.

### Seleccionar un adaptador

El cambio se aplica al instante. Si se desactiva la aceleración, el ajuste se oculta y conserva la selección.

Al volver a activarla, se restaura la GPU seleccionada.

Al abrir la página o desplegar de nuevo la lista, NineArgus vuelve a detectar los adaptadores disponibles.

Las GPU conectadas mientras la aplicación está abierta se pueden elegir tras actualizar la lista.

Las opciones son:

- **Automática**: sigue el orden de Windows y la configuración gráfica del sistema.
- **GPU específica**: mantiene el adaptador elegido aunque cambie el orden por suspensión o pantallas externas.

### Desconexión de la GPU

En portátiles híbridos, elegir la GPU integrada puede evitar que la interfaz active la GPU discreta.

Elegir la GPU discreta puede mantenerla activa con pantallas conectadas directamente a ella.

Si la GPU elegida se desconecta o no está disponible, se marca como tal y se usa otra GPU.

La selección se conserva mientras la aceleración está desactivada y vuelve a usarse al reactivarla.
