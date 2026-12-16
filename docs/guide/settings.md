# Ajustes

Esta página explica la organización de los ajustes y sus opciones generales.

Cada grupo se detalla en su página. Los sensores de kernel y la sustitución del Administrador de tareas tienen guías propias.

La columna izquierda muestra los grupos y un buscador. Se pueden filtrar los ajustes mientras se escribe.

Ctrl+F lleva el foco al buscador; Esc borra la búsqueda. Al seleccionar un grupo, la página salta a esa sección.

En ventanas anchas, el contenido crece hasta 960 px. En ventanas estrechas, ocupa todo el espacio disponible.

<picture>
<source media="(prefers-color-scheme: dark)" srcset="../images/guide/settings-dark.png">
<img src="../images/guide/settings-light.png" alt="Página de ajustes: grupos en la columna izquierda y opciones de idioma y apariencia a la derecha">
</picture>

## Organización y comportamiento

Los ajustes que dependen de una función se ocultan cuando esta se desactiva.

**Acceso de IA** oculta sus opciones al desactivarse. **Registrar historial** oculta las opciones de grabación.

**Aceleración por hardware** oculta el selector de GPU cuando está desactivada.

### Transiciones y búsqueda

Al activarlas, las opciones aparecen con una transición. La página conserva su posición cuando cambia la altura del contenido.

La búsqueda también muestra ajustes ocultos temporalmente. Al desactivar **Animaciones de interfaz**, los cambios aparecen sin transición.

### Guardado y recuperación

Las listas de procesos, servicios, aplicaciones de inicio y conexiones recuerdan su ordenación.

También se guardan las vistas, los filtros frecuentes, la navegación y el intervalo de actualización.

Si otro programa mantiene abierto el archivo de ajustes, NineArgus conserva el archivo y usa los valores predeterminados.

Cuando se libere el archivo, se pueden recuperar los ajustes al reiniciar. Consulte [Problemas conocidos](../known-issues.md).

## Sensores de kernel

El ajuste **Sensores de kernel** del grupo **Permisos** empieza desactivado y solo está disponible en x64.

Al activarlo, NineArgus instala PawnIO para leer sensores internos del procesador, la placa y algunas GPU integradas.

La guía de [sensores de kernel](settings/kernel-sensors.md) explica los requisitos, la instalación, las actualizaciones y la solución de problemas.

<a id="内核传感器"></a>

## Acceso de IA

El ajuste **Permitir acceso a clientes de IA** empieza desactivado.

Clientes de IA del mismo usuario de Windows pueden consultar procesos, rendimiento, historial, servicios e inicio mediante MCP.

El acceso es de solo lectura. No permite finalizar procesos ni cambiar ajustes.

**Copiar instrucciones** facilita la configuración del cliente.

La guía de [acceso de IA](settings/ai-access.md) detalla los clientes y datos disponibles.

<a id="AI 访问"></a>

## Actualizaciones

El actualizador integrado está desactivado en NineArgus. No comprueba versiones, no descarga paquetes y no instala actualizaciones.

La guía de [actualizaciones](settings/updates.md) explica las opciones de esta bifurcación y los avisos que continúan disponibles.

<a id="更新"></a>

## Importar y exportar

**Configuración → Importar y exportar → Archivo de configuración** guarda los ajustes en un archivo `.json`.

### Contenido del archivo

El archivo incluye los ajustes modificados, las opciones de monitor y bandeja y las reglas de procesos.

También incluye preferencias de columnas, ordenación, filtros, navegación, escala y fuentes.

Estos datos locales o sensibles no se exportan. Al importar, se conservan los valores del equipo:

- Historial y carpeta del historial.
- Inicio de sesión, ejecución como administrador y sensores de kernel.
- Acceso de clientes de IA.
- Aceleración por hardware y GPU de renderizado.
- Posición de la ventana y del monitor de escritorio.

### Importar una configuración

Al seleccionar **Importar**, NineArgus valida el archivo y muestra la versión y la fecha de exportación.

**Importar y reiniciar** reemplaza los ajustes actuales. Los valores ausentes vuelven a sus valores predeterminados.

No se aceptan archivos de más de 4 MiB, formatos ajenos ni archivos exportados por una versión posterior.

<a id="导入与导出"></a>
