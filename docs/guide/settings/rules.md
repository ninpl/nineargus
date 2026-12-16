# Reglas

Las reglas ajustan la prioridad o el modo de eficiencia al iniciar un programa.

Esta página explica cómo crearlas, cómo se aplican y qué resultados muestran.

## Crear y configurar reglas

Escriba el nombre del programa, como `chrome.exe`, y seleccione **Añadir**.

También se puede crear una regla desde el menú contextual de un proceso. La regla toma su prioridad y modo de eficiencia actuales.

Cada regla incluye:

- **Nombre del programa**: no distingue mayúsculas. Se aplica a todos los procesos con ese nombre. Si está en ejecución, se muestra su icono.
- **Prioridad**: conservar el valor actual o elegir tiempo real, alta, superior a normal, normal, inferior a normal o baja.
- **Modo de eficiencia**: conservar el valor actual, activar o desactivar.
- **Activación**: determina si se aplica la regla. Al desactivarla, la configuración se conserva.

## Aplicación y resultados

Las reglas se evalúan para los procesos en ejecución y al iniciar nuevos procesos.

### Inicio y ejecución

Al guardar una regla, se aplica primero a los procesos coincidentes que ya existen.

La regla también se aplica al iniciar el programa. Un proceso en segundo plano gestiona estas tareas, incluso desde la bandeja.

Si una operación tarda, se conserva la lista de procesos más reciente.

### Coincidencias y permisos

Las reglas coinciden con el nombre del archivo ejecutable.

Si varias aplicaciones comparten un proceso anfitrión o hay programas homónimos, NineArgus indica el alcance de la regla.

Debajo de cada regla se muestra cuántos procesos se actualizaron, no tenían permisos o dieron error.

El recuento se actualiza al guardar una regla o cambiar el origen de permisos.

Después de instalar, detener o reiniciar el servicio privilegiado, se vuelven a comprobar los procesos existentes.

Si una respuesta se pierde después de enviar una operación, NineArgus no la repite automáticamente.

Compruebe el estado del servicio y vuelva a guardar la regla para reintentarla.

<a id="规则"></a>
