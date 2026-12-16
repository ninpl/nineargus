# Idioma y apariencia

Esta página reúne los ajustes de idioma, formato, tema y visualización.

## Ajustes disponibles

| Ajuste | Valores | Función |
| --- | --- | --- |
| Idioma | Español nuevo, sistema u otro idioma | Idioma de la interfaz |
| Tema | Sistema, claro u oscuro | Apariencia de ventana y paneles |
| Navegación | Superior o lateral | Posición de las páginas |
| Escala | 80–150%, predeterminado 100% | Tamaño de texto, iconos y controles |
| Tamaño de letra | 11–20 px, predeterminado 13 px | Tamaño base del texto |
| Fuentes | Interfaz y monoespaciada | Fuente de textos y datos técnicos |
| Resumen | Automático, visible u oculto | Banda de la página de procesos |
| Reglas de procesos | Mostrar u ocultar procesos | Filtros para procesos y conexiones |
| Agrupación | Automática, siempre o nunca | Agrupación por usuario |
| Ordenación | Pausa al señalar, activada o no | Mantiene las filas bajo el puntero |
| Confirmación | Activada o desactivada | Confirmación al finalizar procesos |
| Fugas de recursos | Avisos activados o desactivados | Señala procesos que acumulan recursos |

## Idioma de la interfaz

La interfaz está disponible en catorce idiomas, incluido el español.

Cada idioma aparece con su nombre propio. El cambio se aplica a la ventana, la bandeja y los mensajes.

Al elegir **Seguir al sistema**, se usa primero el idioma de Windows. Después se prueban los idiomas preferidos. El inglés es la opción de reserva.

Las configuraciones nuevas usan español. Las preferencias ya guardadas se respetan.

Las variantes regionales comparten traducción. Por ejemplo, el español de México usa la traducción española.

Para el chino, el sistema de escritura explícito tiene prioridad sobre la región.

- El chino tradicional se usa en Taiwán, Hong Kong y Macao.
- El chino simplificado se usa en las demás regiones.

El servicio privilegiado y sus asistentes usan el idioma de Windows. Los cuadros del sistema conservan su propio idioma.

## Formato regional

Los números y las fechas completas siguen el formato regional de Windows.

La zona horaria sigue el sistema y no depende del idioma de la interfaz.

El nuevo formato numérico se aplica al reiniciar NineArgus.

Las gráficas usan fechas traducidas y un eje de 24 horas.

El desplazamiento UTC distingue horas repetidas al atrasar el reloj.

## Tema y fondo de ventana

**Tema** sigue el modo de las aplicaciones de Windows por defecto.

También se puede elegir en el primer paso de la configuración inicial.

**Claro** y **Oscuro** fijan el contenido, la barra de título y el fondo.

Las tarjetas de bandeja y el panel rápido también cambian de tema.

Los menús del sistema y el instalador siguen el tema de Windows.

Windows 11 22H2 y posteriores conservan el fondo Mica.

Windows 11 21H2 y Windows 10 usan un fondo sólido.

El modo `argus.exe --opaque-window` fuerza un fondo sólido. Se mantienen los colores y las animaciones de las gráficas.

## Posición de navegación

El ajuste se guarda y se conserva al reiniciar.

- **Superior**: las páginas se muestran como pestañas bajo el título.
- **Lateral**: los iconos aparecen a la izquierda de la ventana.

El botón ☰ despliega los nombres de las páginas. El borde permite ajustar el ancho; un doble clic lo restaura.

## Escala y tamaño de letra

**Escala de interfaz** ajusta el texto, los iconos y los controles.

**Tamaño de letra** modifica la base tipográfica y el tamaño proporcional de títulos.

Ambos ajustes son independientes y se guardan automáticamente.

Los valores se pueden escribir o cambiar con ↑ y ↓. Las flechas del campo permiten repetir el cambio al mantenerlas pulsadas.

El campo admite el separador decimal regional, el punto y dígitos de ancho completo.

## Fuentes de interfaz y monoespaciada

**Fuente de interfaz** se aplica a los textos y números de la ventana.

**Fuente monoespaciada** se usa en rutas, comandos, direcciones y puertos.

### Selección y vista previa

El selector lista las fuentes instaladas. La búsqueda admite nombres en inglés y localizados.

La lista monoespaciada excluye fuentes de símbolos y fuentes sin caracteres latinos.

La vista previa indica si faltan caracteres o si los números tienen anchuras distintas.

Se puede usar el teclado para elegir y aplicar una fuente.

Las fuentes instaladas mientras NineArgus se ejecuta aparecen al abrir de nuevo el selector.

### Compatibilidad

Los caracteres ausentes usan fuentes alternativas. Las medidas de columnas se recalculan.

Si una fuente guardada no existe, se usa la fuente del tema y se conserva la preferencia.

El monitor de la barra de tareas tiene una fuente propia en la página de componentes.
Consulte [Fuente del monitor de la barra de tareas](../resident-mode.md#任务栏监控的字体).

<a id="interface-font-and-monospaced-font"></a>
<a id="界面字体与等宽字体"></a>

## Visualización de procesos

Las reglas de procesos también se aplican a la página de conexiones.

- **Banda de resumen**: el modo automático la oculta si falta espacio.
- **Reglas del sistema**: las listas se comparten entre procesos y conexiones.
- **Agrupación**: el modo automático agrupa varias sesiones de usuario.
- **Pausa de ordenación**: mantiene las filas bajo el puntero y sigue actualizando datos.
- **Confirmación**: pregunta antes de finalizar un proceso o su árbol.
- **Avisos de fugas**: señala aplicaciones que podrían acumular recursos.

Más detalles: [ocultar procesos del sistema](../processes.md#隐藏系统进程), [agrupar por usuario](../processes.md#按用户分组), [pausar la ordenación](../processes.md#排序暂停) y [avisos de fugas](../processes.md#资源泄漏提示).

<a id="interface-scale-and-font-size"></a>
<a id="界面缩放与字体大小"></a>
