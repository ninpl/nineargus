# Documentación de NineArgus

Este índice reúne la documentación disponible. Para empezar, consulte la [guía rápida](start/quick-start.md).

Las [guías de uso](guide/README.md) cubren la aplicación. La [guía de desarrollo](development/README.md) está dirigida a quienes contribuyen al código.

Presentación y descargas: [简体中文](../README.md) · [繁體中文](../readme/README.zh-TW.md) · [English](../readme/README.en.md) · [Español](../readme/README.es.md) · [Deutsch](../readme/README.de.md).

[日本語](../readme/README.ja.md) · [한국어](../readme/README.ko.md) · [Français](../readme/README.fr.md) · [Русский](../readme/README.ru.md) · [Türkçe](../readme/README.tr.md) · [Português (Brasil)](../readme/README.pt-BR.md).

La [documentación en inglés](../docs-en/README.md) está disponible por separado.

## Primeros pasos

- [Guía rápida](start/quick-start.md): instalación, primer inicio y operaciones básicas de las páginas de procesos, rendimiento e historial.
- [Qué es Argus](start/README.md): propósito, funciones principales, funcionamiento y licencia.
- [Instalación y actualizaciones](start/install.md): requisitos, versiones, instalación, actualización, desinstalación y ubicación de datos.
- [Comparación con el Administrador de tareas](start/comparison.md): funciones compartidas, diferencias y casos de uso.

## Guías de uso

- [Interfaz y operaciones](guide/README.md): distribución de la ventana, páginas, operaciones comunes, teclado y permisos.
- [Procesos](guide/processes.md): vistas, agrupación, columnas, detalles y operaciones con procesos.
- [Rendimiento](guide/performance.md): lecturas y gráficas de los dispositivos, además de detalles de discos.
- [Servicios e inicio](guide/services.md): administración de servicios y aplicaciones de inicio.
- [Conexiones](guide/connections.md): extremos TCP y UDP, desconexión y agrupación por aplicación.
- [Historial](guide/history.md): datos registrados, gráficas, conservación y observación de procesos.
- [Bandeja, monitores y atajos](guide/resident-mode.md): bandeja, tarjetas emergentes y monitores de escritorio y barra de tareas.
- [Ajustes](guide/settings.md): organización y comportamiento general de la página de ajustes.
  - [Idioma y apariencia](guide/settings/appearance.md): idioma, formato regional, tema, navegación, escala y procesos.
  - [Inicio y segundo plano](guide/settings/startup.md): inicio de sesión, página inicial, bandeja y componentes.
  - [Atajos de teclado](guide/settings/shortcuts.md): atajo global, combinaciones y conflictos.
  - [Permisos](guide/settings/permissions.md): permisos de administrador, carpeta del programa y servicio privilegiado.
  - [Sensores de kernel](guide/settings/kernel-sensors.md): PawnIO, instalación, solución de problemas y lecturas.
  - [Sustitución del Administrador de tareas](guide/settings/task-manager.md): activación, restauración, bloqueo por seguridad y desinstalación.
  - [Animación](guide/settings/animation.md): transiciones, gráficas, aceleración por hardware y GPU de renderizado.
  - [Datos e historial](guide/settings/data.md): intervalos, unidades, registros, límites y ubicación.
  - [Acceso de IA](guide/settings/ai-access.md): consultas MCP, configuración del cliente y datos disponibles.
  - [Reglas](guide/settings/rules.md): prioridad y modo de eficiencia al iniciar programas.
  - [Actualizaciones](guide/settings/updates.md): estado del actualizador y recordatorios disponibles.
- [Solución de problemas](guide/troubleshooting.md): permisos de carpetas, servicio privilegiado y ejecución como administrador.
- [Criterios de medición](guide/metrics.md): memoria, GPU, contadores de disco y consumo eléctrico.
- [Origen y límites de los datos de hardware](guide/hardware-data.md): sensores, compatibilidad del sistema y dispositivos.

## Desarrollo

- [Entorno y comandos](development/README.md): requisitos, comandos, compilación de desarrollo, datos de captura y volcados.
- [Compilación y caché](development/build.md): herramientas, scripts y caché de compilación.
- [Desarrollo con GPUI](development/gpui.md): estructura del código y límites de plataforma.
  - [Verificación de interfaz](development/gpui/verification.md): argumentos, datos simulados, comprobaciones y capturas.
  - [Controles de prueba](development/gpui/test-controls.md): controles disponibles y comprobaciones de diseño.
  - [Comandos y pruebas del explorador de ventanas](development/gpui/probe.md): comandos, rutas de interfaz y utilidades.
  - [Parches y actualizaciones de GPUI vendorizado](development/gpui/vendor.md): organización de parches y actualización del código incorporado.
- [Medición del rendimiento](development/performance.md): condiciones, explorador de ventanas y comparación de compilaciones.
  - [Comparación del tiempo de interacción](development/performance/vm.md): Argus frente al Administrador de tareas.
  - [Pruebas de recursos y carga](development/performance/stress.md): relojes acelerados, fallos y presión de recursos.
  - [Trazas de fotogramas y recursos](development/performance/frame-trace.md): formato de resultados y campos de diagnóstico.
  - [Escenarios de comparación visual](development/performance/scenarios.md): parámetros de `ui-smoke.mjs` y rutas de dibujo.
- [Variables de entorno](development/environment.md): diagnóstico de renderizado, ventanas de prueba y variables `ARGUS_*`.
- [Internacionalización](development/i18n.md): catálogos, uso, validación, idiomas y glosario.
- [Commits y publicaciones](development/release.md): integración continua, commits, versiones, publicaciones y actualizaciones.
- [Sitio y distribución](development/website.md): sitio web, espejo de descargas, despliegue y manifiestos.
- [Firma de código para Windows](development/signing.md): SignPath y flujos de firma.
- [Dependencias y seguridad](development/security.md): herramientas, límites de seguridad y dependencias sin mantenimiento.
- [Estilo de documentación](development/docs-style.md): organización, estructura, redacción y validación.

## Arquitectura

- [Resumen](architecture/README.md): módulos, flujo de datos, operaciones del sistema y permisos.
- [Tecnologías](architecture/tech-stack.md): lenguajes, bibliotecas, dependencias e interfaces de plataforma.
- [Capa de captura `argus-core`](architecture/core.md): módulos, diagnósticos, textos y programas de ejemplo.
  - [Procesos y sistema](architecture/core/process.md): instantáneas, CPU, memoria, nombres, iconos y recursos.
  - [Operaciones del sistema](architecture/core/operations.md): procesos, servicios, inicio, sesiones y archivos ocupados.
  - [Historial y observación de procesos](architecture/core/history.md): formato, escritura, mantenimiento y consultas.
  - [Captura de hardware](architecture/core/hardware.md): CPU, sensores, discos, GPU y NPU.
  - [Interfaces para detalles de disco](architecture/core/disk-details.md): consultas NVMe y ATA y evaluación del estado.
- [Host nativo](architecture/host.md): inicio, muestreo, ventana, bandeja y monitores.
- [Interfaz nativa](architecture/frontend.md): datos, preferencias, tablas, dibujo, diálogos y accesibilidad.
- [Servicio privilegiado](architecture/privileged-service.md): instalación, autorización, IPC y validación.
- [Inicio como administrador](architecture/administrator-startup.md): inicio, cambio de permisos y migración.
- [Sustitución del Administrador de tareas](architecture/task-manager.md): inicio, activación, restauración, actualización y desinstalación.

## Diseño

- [Principios de diseño](design/README.md): criterios de interfaz e interacción.
- [Gráficas y eje temporal](design/charts.md): muestreo, visualización, caché y dibujo parcial.
- [Apariencia de ventana](design/window.md): materiales, barra de título, tamaño y ventanas emergentes.
- [Atajo global](design/hotkey.md): grabación, registro y comportamiento medido de `RegisterHotKey`.

## Otros temas

- [Hoja de ruta](roadmap.md): funciones previstas y mantenimiento.
- [Problemas conocidos](known-issues.md): limitaciones actuales.
