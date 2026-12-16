# Acceso de IA

Esta página explica el acceso MCP de solo lectura y su configuración en clientes de IA.

## Activación y estado

**Permitir clientes de IA** está desactivado por defecto.

### Canalización local

Al activarlo, NineArgus crea una canalización local accesible solo por el usuario actual de Windows.

La canalización no acepta conexiones de otros equipos. Al desactivar el acceso, se elimina de inmediato.

Los clientes pueden leer datos, pero no finalizar procesos ni cambiar servicios, aplicaciones de inicio o ajustes.

Los procesos y lecturas de rendimiento proceden de la muestra más reciente.

Las consultas de historial leen los datos guardados; servicios e inicio se consultan en el momento.

Las consultas no fuerzan una nueva muestra de datos.

### Estado de las consultas

Al desactivar el acceso, las tarjetas de estado y configuración se ocultan.

La tarjeta **Estado del acceso** indica si el ajuste está activo y cuándo se recibió la última consulta.

También muestra el cliente que la inició. Si no se crea la canalización, aparece el código de error.

Desactivar y volver a activar el acceso reintenta la creación.

## Añadir NineArgus a un cliente de IA

El cliente inicia `argus.exe --mcp` mediante stdio.

Ese proceso no muestra una ventana ni solicita permisos de administrador.

Se comunica con el cliente mediante la entrada y salida estándar. Después consulta la instancia activa de NineArgus.

NineArgus debe seguir ejecutándose durante las consultas; puede permanecer en la bandeja.

### Configuración por medio del cliente

Los clientes que pueden ejecutar comandos o editar archivos pueden configurarse por sí mismos:

1. Active **Permitir clientes de IA** en el grupo **Acceso de IA**.
2. Seleccione **Copiar instrucción** en la tarjeta **Configuración por el cliente de IA**.
3. Envíe las instrucciones al cliente de IA y pídale que vuelva a cargar el servidor MCP.

Las instrucciones identifican el servidor `argus`, el transporte stdio, la ruta del programa y el argumento.

### Configuración manual

Si el cliente no puede editar su configuración, añádala manualmente:

### Pasos de configuración

1. Active **Permitir clientes de IA** en el grupo **Acceso de IA**.
2. Copie la configuración de la tarjeta **Configuración del cliente** y combínela con el archivo MCP.
3. Si el cliente solo pide el comando, seleccione **Copiar comando**.
4. Reinicie el cliente o vuelva a cargar el servidor MCP.

### Ruta del programa

El fragmento es similar a este ejemplo. Use la ruta que muestra NineArgus:

```json
{
  "mcpServers": {
    "argus": {
      "command": "C:\\Program Files\\Argus\\argus.exe",
      "args": ["--mcp"]
    }
  }
}
```

En la versión portátil, la ruta es la carpeta del ejecutable.

Si se mueve el programa, copie de nuevo la configuración.

Al ejecutarse como administrador, la configuración usa el programa de origen registrado en la autorización.

Al abrirse desde el acceso sustituido del [Administrador de tareas](task-manager.md), usa la aplicación instalada.

En ambos casos, se usa la ruta del proceso actual si falta el programa registrado.

## Datos disponibles

El protocolo ofrece estas herramientas de consulta:

### Herramientas

| Herramienta | Datos |
| --- | --- |
| `get_overview` | Lecturas actuales, procesos, fugas y cobertura del historial |
| `list_processes` | Procesos ordenados por carga; filtro por nombre o agrupación por programa |
| `get_process` | Ruta, editor, versión, procesos padre e hijos, título de ventana y recursos |
| `list_history_metrics` | Lecturas registradas durante un intervalo |
| `get_history_series` | Promedio y máximo de hasta 8 lecturas y 200 puntos |
| `find_history_events` | Picos de recursos y temperatura; programas con mayor actividad |
| `get_history_processes` | CPU media o máxima, pico de memoria, totales de disco/red y media GPU |
| `get_history_moment` | Lecturas del sistema y procesos con mayor uso de CPU en un instante |
| `list_services` | Estado, tipo de inicio e ID de proceso; permite filtrar por estado o nombre |
| `list_startup_items` | Nombre, editor, ubicación, estado, permiso de administrador al cambiarlo y ruta |

### Datos de procesos

`get_process` también indica si el proceso se ejecuta como administrador, está suspendido o usa el modo de eficiencia.

El título de ventana de `get_process` es el que aparece en la barra de tareas.

El resumen incluye CPU, memoria, discos, adaptadores de red, GPU y batería.

Los procesos se ordenan por uso de CPU, memoria, disco, red o GPU.

Los eventos de historial pueden ser de CPU, memoria, GPU, disco, red o temperatura de CPU.

### Historial y permisos

Los datos de historial proceden de los registros guardados en [Datos e historial](data.md).

Desactivar **Registrar historial** no borra los registros existentes; se pueden seguir consultando.

Si NineArgus se ejecuta como administrador, las respuestas incluyen los datos visibles para esa cuenta.

Esto puede incluir tareas programadas que no sean visibles con permisos estándar.

## Datos excluidos

El acceso de IA no proporciona:

### Campos no compartidos

- Líneas de comandos ni cuentas de usuario de los procesos.
- Conexiones de red, direcciones IP ni direcciones MAC.
- Números de serie de hardware ni datos SMART o registros de salud del disco.
- Identificadores de archivos abiertos ni información de archivos ocupados.
- Parámetros de comandos o cuentas de inicio de sesión de servicios y aplicaciones de inicio.

### Privacidad de las rutas

El resumen del sistema sí muestra modelo, capacidad, volúmenes y tipo de medio de los discos.

La cantidad de identificadores abiertos también aparece en los datos de procesos.

En las rutas, las carpetas del usuario actual se sustituyen por variables de entorno.

Por ejemplo, `%LOCALAPPDATA%\Microsoft\OneDrive\OneDrive.exe`.

Las carpetas de otros usuarios se muestran como `<user>`.

En las rutas compartidas, el nombre o la dirección del servidor se sustituyen por `<host>`.

### Información visible para el modelo

Los nombres y rutas de procesos, servicios e inicio pueden revelar el software instalado.

El cliente de IA podría enviar los resultados a su servicio de modelos. Revise sus condiciones de privacidad antes de activarlo.

## Errores de consulta

Cuando `argus.exe --mcp` no puede obtener una respuesta, comunica el motivo al cliente en inglés.

<!-- markdownlint-disable argus-table-cell-length -- los mensajes son literales del protocolo MCP -->
| Mensaje | Causa | Solución |
| --- | --- | --- |
| `Argus is not running.` | NineArgus no está abierto | Inicie NineArgus |
| `AI access is turned off in Argus.` | El acceso de IA está desactivado | Actívelo en Ajustes |
| `Argus is busy answering another request.` | Otro cliente está consultando | Vuelva a intentarlo más tarde |
| `Argus did not answer: it answers only programs of the same Windows user that are not sandboxed.` | Otro usuario, un entorno aislado o baja integridad | Use la misma cuenta fuera del entorno aislado |
| `Argus answered in a form this program cannot read.` | El proceso MCP y NineArgus usan versiones distintas | Reinicie NineArgus |
| `Argus has not taken its first sample yet.` | NineArgus aún no tiene una muestra | Vuelva a intentarlo más tarde |
<!-- markdownlint-enable argus-table-cell-length -->
