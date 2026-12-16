# Datos e historial

Esta página explica los intervalos de muestreo, las unidades y la configuración del historial.

| Ajuste | Valores | Función |
| --- | --- | --- |
| Frecuencia de actualización | 0,5, 1 (predeterminada), 2 o 5 s | Muestreo en primer plano |
| Intervalo al minimizar | 0,5, 1, 2, 5 (predeterminado), 10 o 30 s | Muestreo con ventana minimizada |
| Liberar memoria al ocultar | 1, 10 (predeterminado), 30 min o nunca | Liberar cachés y memoria no usada |
| Unidad de bytes | Tradicional, IEC binaria o SI decimal | Unidades de memoria y almacenamiento |
| Unidad de red | Bytes/s (predeterminada) o bits/s | Unidad de velocidad de red |
| Registrar historial | Activado (predeterminado) o desactivado | Guardar lecturas de recursos |
| Qué registrar | Lecturas individuales; todas activadas al inicio | Datos y procesos incluidos |
| Límites de conservación | 30 días y 2 GB por defecto | Antigüedad y espacio máximos |
| Detalle de registros antiguos | Conservar; combinar desde 7 o 30 días | Reducir la precisión antigua |
| Ubicación | `%LOCALAPPDATA%\dev.argus.taskmanager\history` | Carpeta del historial |

## Intervalos de actualización

Hay intervalos para el primer plano, la ventana minimizada y los monitores.

### Ventana y muestreo

Una **Frecuencia de actualización** más corta refresca los datos más a menudo y aumenta el coste de muestreo.

El control de la barra de estado cambia el intervalo o pausa el refresco visual.

Durante la pausa, el historial y las reglas siguen muestreando cada 5 segundos.

**Intervalo al minimizar** se aplica mientras la ventana está minimizada.

La interfaz deja de dibujarse; el muestreo continúa. Un intervalo mayor reduce el trabajo en segundo plano.

Las reglas pueden tardar hasta un intervalo en aplicarse a programas nuevos.

Con intervalos mayores de 5 segundos, las muestras del historial también se espacian.

### Monitores activos

Mientras se muestra el monitor de escritorio o el de la barra de tareas, se usa **Frecuencia de actualización**.

En ese caso, **Intervalo al minimizar** no se aplica.

Si alguno de los monitores está activo y los intervalos difieren, el selector se atenúa, pero se puede cambiar.

El nuevo intervalo se aplica al cerrar el monitor. Una nota indica el monitor activo y el muestreo efectivo.

### Confirmación al reducir el intervalo

Si el intervalo minimizado o el de segundo plano baja de 5 segundos, NineArgus pide confirmación.

La nota explica que se muestrearán todos los procesos y dispositivos con mayor frecuencia.

El consumo de CPU y batería aumentará, sobre todo al usar batería. Cancelar conserva el valor anterior.

El intervalo de segundo plano está en la [página de componentes](../resident-mode.md#组件页) y sigue la misma regla.

La configuración inicial no incluye ninguno de estos dos intervalos.

### Aviso al volver a un intervalo más rápido

Al restaurar la ventana, se muestra un aviso si el muestreo en segundo plano fue más lento.

El aviso aparece una vez e indica los intervalos anterior y actual.

**Ajustar intervalo** abre la opción correspondiente. **No volver a avisar** desactiva solo ese aviso.

Los avisos de minimización y de segundo plano se controlan por separado.

No se muestra el aviso si:

- La ventana estuvo fuera de primer plano menos de un ciclo de actualización.
- Se muestra la configuración inicial, un diálogo de actualización o un cuadro de confirmación.
- Tras actualizar, se muestran las novedades de la versión.

<a id="刷新间隔"></a>

## Liberar memoria al ocultar

Al minimizar u ocultar la ventana en la bandeja, NineArgus libera cachés del renderizador y reduce los iconos decodificados.

Tras el plazo elegido, libera también imágenes de gráficas, iconos, vistas previas y ventanas emergentes inactivas.

Windows recibe de vuelta la memoria no utilizada. **Nunca** conserva esas cachés.

El muestreo, el historial y las reglas continúan funcionando. Al volver a mostrar la ventana, se vuelven a dibujar las gráficas.

<a id="隐藏时释放内存"></a>

## Unidades de bytes y velocidades

**Unidad de bytes** cambia las unidades de memoria, capacidad y velocidades expresadas en bytes en toda la aplicación.

### Unidades de bytes

- **Tradicional**: 1 MB = 1024 KB, como en la notación de Windows.
- **IEC binaria**: 1 MiB = 1024 KiB.
- **SI decimal**: 1 MB = 1000 KB, como en la capacidad indicada para discos.

En unidades decimales, las cantidades calculadas en base 1024 se convierten a su valor real.

Por ejemplo, 16 GiB se muestran como 17,2 GB y el límite de 2 GB como 2,1 GB.

El tamaño de sectores y clústeres se muestra en bytes, por ejemplo, 4096 B.

Las velocidades en bits siempre avanzan en múltiplos de 1000.

### Unidades de red

**Unidad de velocidad de red** permite elegir bytes/s —igual que el disco— o bits/s.

Los bits/s corresponden a la velocidad del enlace de red y al ancho de banda contratado.

La vista de red de la página de rendimiento siempre muestra ambas unidades.

## Datos del historial

Con **Registrar historial** activo, se guardan lecturas cada 5 segundos.

### Lecturas y frecuencia

Se incluyen CPU, memoria, discos, red, GPU, batería y los procesos con mayor uso.

Si el muestreo en segundo plano supera 5 segundos, se registra con ese intervalo.

### Opciones de registro

Al desactivar el historial, **Qué registrar** se oculta.

Los registros existentes siguen sujetos a los límites y al nivel de detalle elegidos.

Las lecturas totales del sistema siempre se guardan.

Se pueden desactivar por separado las lecturas extra de CPU, sensores, memoria detallada y contadores del sistema.

También se pueden desactivar los datos individuales de cada disco, adaptador de red, GPU y batería.

Las lecturas de disco, red y memoria de vídeo por proceso son opcionales.

Las opciones que requieren el servicio privilegiado muestran un escudo.

Empiezan a guardarse cuando el servicio está disponible.

### Cantidad de procesos

Por fotograma se pueden registrar unos 20 procesos —predeterminado—, unos 40 o todos los activos.

La tarjeta muestra el espacio estimado para un día de registro con las opciones actuales.

Consulte la descripción de la [página Historial](../README.md#历史).

## Límites de conservación y precisión

Se pueden limitar tanto la antigüedad como el espacio usado por el historial.

### Límites de conservación

- **Tiempo**: 7, 14, 30 (predeterminado), 90 o 180 días, un año o sin límite.
- **Espacio**: 256 MB, 512 MB, 1, 2 (predeterminado), 5 o 10 GB, o sin límite.

Si ambos tienen límite, se aplica el que se alcance primero.

Se eliminan primero los registros más antiguos; siempre se conserva el día actual.

Reducir un límite requiere confirmación. Si ambos carecen de límite, el historial seguirá creciendo y la tarjeta lo indicará en rojo.

> [!CAUTION]
> Tras combinar registros antiguos, no se pueden recuperar las muestras de 5 segundos.

### Detalle de registros antiguos

**Detalle de registros antiguos** permite conservar todas las muestras o combinarlas cada minuto.

La combinación comienza a los 7 o 30 días, según la opción seleccionada.

Cada minuto conserva el promedio, el máximo y los procesos con más uso.

El resultado ocupa aproximadamente una cuarta parte; si se guardan todos los procesos, ocupa cerca de dos quintas partes.

Combinar registros más recientes requiere confirmación.

## Ubicación de almacenamiento

El historial se guarda en `%LOCALAPPDATA%\dev.argus.taskmanager\history` por defecto.

### Elegir una carpeta

La página de ajustes muestra la ruta activa. **Abrir** la muestra en el Explorador de archivos.

**Cambiar** permite elegir una carpeta vacía o una marcada con `.argus-history`.

Si contiene otros archivos, NineArgus usa una subcarpeta `Argus History`.

Si esa subcarpeta ya contiene archivos y no tiene la marca, se debe elegir otra ubicación.

Al ejecutar NineArgus como administrador, la cuenta actual también debe poder escribir con permisos estándar.

La ubicación se comparte entre ambos niveles de permisos.

No se admiten carpetas de `Program Files` que solo pueda modificar un administrador.

### Trasladar el historial

Al cambiar la ubicación, se puede trasladar el historial y las observaciones existentes.

Si no se trasladan, el registro empieza de nuevo en la ubicación nueva.

El traslado sigue estas reglas:

- Las carpetas nueva y anterior no pueden contenerse entre sí.
- El registro se pausa y cada fecha debe copiarse completa.
- Si ya existe el mismo día o una observación homónima, se conserva en la ubicación anterior.
- Se borran los originales solo cuando la copia está lista y los ajustes se guardaron.
- Los archivos que no se puedan borrar se conservan; el aviso indica cuántos son y dónde están.

Al usar otra ubicación, **Restaurar valores predeterminados** vuelve a la carpeta original.

### Problemas de escritura

Si no se puede escribir —por permisos o falta de espacio—, aparece un aviso con **Cambiar ubicación**.

La página explica el motivo y retira el aviso cuando se reanuda el registro.

**Historial guardado** muestra el espacio usado, el registro más antiguo y el tamaño de datos del sistema, procesos y observaciones.

**Borrar** elimina todos los registros tras pedir confirmación.
