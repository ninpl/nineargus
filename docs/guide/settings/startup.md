# Inicio y segundo plano

Esta página explica los ajustes de inicio, página inicial, bandeja y estado de la ventana.

## Ajustes

El grupo contiene tres áreas de configuración.

### Inicio de sesión

**Iniciar al iniciar sesión en Windows** está desactivado por defecto.

Al activarlo, NineArgus se inicia oculto mediante `--hidden`. El icono o el atajo global abre la ventana.

Al activarlo desde el Administrador de tareas sustituido, se busca la instalación.

Si no aparece, inicie NineArgus desde su carpeta y vuelva a activar la opción.

### Página predeterminada

La página se muestra al abrir la ventana por primera vez tras iniciar NineArgus.

Se puede elegir Procesos —por defecto—, Rendimiento, Servicios, Inicio, Conexiones o Historial.

Esta opción es independiente de la página abierta al salir.

Los inicios silenciosos en la bandeja y desde el Administrador de tareas también la respetan.

Tras una actualización, NineArgus restaura la página anterior.

### Bandeja y componentes

El icono, las tarjetas emergentes, el cierre hacia la bandeja y el intervalo de actualización se configuran en la [página de componentes](../resident-mode.md#组件页).

## Estado de la ventana

NineArgus recuerda el último estado de la ventana:

- Maximizada: vuelve a abrirse maximizada.
- Restaurada: conserva la posición y el tamaño anteriores.
- El tamaño en píxeles se mantiene aunque difiera la escala entre monitores.
- Minimizada: el inicio siguiente restaura el estado anterior a minimizar.
- Inicio oculto: la ventana espera hasta que se solicita abrirla.
- Monitor desconectado: Windows mueve la ventana a una pantalla disponible.
