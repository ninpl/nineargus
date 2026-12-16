# Guía de contribución

**Español** · [繁體中文](/.github/contributing/CONTRIBUTING.zh-TW.md) · [English](/.github/contributing/CONTRIBUTING.en.md) · [Deutsch](/.github/contributing/CONTRIBUTING.de.md) · [日本語](/.github/contributing/CONTRIBUTING.ja.md) · [한국어](/.github/contributing/CONTRIBUTING.ko.md) · [Français](/.github/contributing/CONTRIBUTING.fr.md) · [Русский](/.github/contributing/CONTRIBUTING.ru.md) · [Türkçe](/.github/contributing/CONTRIBUTING.tr.md)

Gracias por su interés en NineArgus. Lea esta guía antes de abrir un issue o una solicitud de cambios.

## Informar de un problema

- Las plantillas de issue cubren errores, lecturas anómalas, sugerencias de funciones y problemas de traducción. Para dudas de uso, consulte los [issues del proyecto](https://github.com/ninpl/nineargus/issues). Cada issue debe describir un solo problema o solicitud.
- Los informes de errores y lecturas anómalas requieren datos de diagnóstico. En **Acerca de**, pulse **Copiar información de diagnóstico** y adjunte el resultado. Incluye la versión, el estado de ejecución, el hardware y la configuración de pantalla. Si la versión no dispone de ese botón o Argus no se inicia, indique la versión completa, la versión de Windows y el método de instalación.
- Adjunte el registro de diagnóstico a los informes de errores y lecturas anómalas. Los issues sin registro se cerrarán. Abra **Acerca de → Abrir carpeta de registros** o, si la aplicación no se inicia, use `%LOCALAPPDATA%\dev.argus.taskmanager\logs\diagnostics` en el Explorador de archivos. Adjunte el registro que cubre el incidente e indique la hora y la zona horaria. Para bloqueos del equipo o pantallas azules, use los registros existentes; no vuelva a provocar el incidente para completar el formulario.
- No publique vulnerabilidades en un issue. Use la [política de seguridad](/.github/SECURITY.md) para informar de ellas de forma privada.

## Solicitudes de cambios

- Para cambios grandes —funciones, arquitectura o dependencias—, abra primero un issue para debatir el enfoque.
- Cada solicitud de cambios debe centrarse en una sola tarea.
- Si una función requiere permisos de administrador o un controlador de kernel, describa primero en un issue su necesidad y sus límites de seguridad.

> [!IMPORTANT]
> Las solicitudes que modifican la interfaz deben incluir capturas y grabaciones de la aplicación en ejecución y una verificación suficiente. Los rediseños extensos deben mostrar el flujo completo. Las propuestas deben seguir los principios de [diseño](/docs/design/README.md); las interfaces de baja calidad se cerrarán.

### Descripción de la solicitud

- Use la [plantilla de solicitud de cambios](/.github/pull_request_template.md) para resumir los cambios, el motivo, el enfoque, los detalles, el impacto y la validación. Añada referencias, funciones nuevas u optimizaciones cuando corresponda. La descripción puede estar en español o inglés; mantenga breves los cambios sencillos.
- Para funciones nuevas, indique dónde se encuentran, cómo se usan, su estado predeterminado, alcance y resultado. Describa también qué ocurre si no hay datos, la acción no está disponible o ya se alcanzó el estado deseado. Si afecta a ajustes, historial, IPC o permisos, explique la compatibilidad y las consecuencias de actualizar. Si depende de otra solicitud, indique el orden de integración e incluya un enlace a la comparación de cambios independiente.
- Todo cambio de interfaz debe incluir capturas reales de la versión modificada: disposición, estilo, texto, interacción y visibilidad. Para ajustes de una pantalla existente, añada una comparación del estado anterior cuando esté disponible. Los cambios de interacción, animación, desplazamiento o rediseños grandes también requieren una grabación o una secuencia de fotogramas. Inserte las imágenes en la descripción e indique pantalla, estado, idioma, tema, tamaño y escala de ventana. Incluya casos de ventana pequeña, texto grande o traducciones largas cuando sean pertinentes. Limite la captura a la ventana o zona modificada. Identifique los datos simulados. Consulte [capturas y grabaciones](/docs/development/gpui/verification.md#截图与录制).
- La validación debe indicar la revisión o compilación, el entorno, el origen de los datos, los pasos o comandos, los resultados esperados y observados, las pruebas pendientes y sus motivos. Si la rama principal ya presenta un fallo, indique la revisión base y compárela con el mismo comando y entorno.

### Entorno de desarrollo

Consulte la [guía de desarrollo](/docs/development/README.md) para conocer el entorno, los comandos y la validación. La [guía de arquitectura](/docs/architecture/README.md) describe la estructura del código.

### Revisiones antes de enviar

- Ejecute las comprobaciones adecuadas al alcance. Para documentación, siga la [guía de estilo](/docs/development/docs-style.md), ejecute `pnpm docs:lint` y compruebe el contenido y las referencias. Revise las diferencias de comentarios. Para textos localizados, compruebe el formato y ejecute `pnpm i18n`. Para cambios de Rust o scripts, ejecute las pruebas relacionadas y las comprobaciones de compilación necesarias. Revise la interfaz y la interacción cuando corresponda.
- Antes de una publicación, o ante cambios amplios de interfaces públicas, formatos de datos, dependencias o cadena de compilación, ejecute la comprobación completa con `start.bat check`. Incluye Biome, documentación, traducciones, código generado, scripts, rustfmt, Clippy con `-D warnings` y pruebas de Rust. GitHub Actions ejecuta estas comprobaciones para cada solicitud y también revisa los mensajes de commit, vulnerabilidades de dependencias y avisos de licencias de terceros.
- Para cambios que afecten al muestreo, dibujo, animaciones, cachés o planificación, adjunte mediciones comparables según la [guía de rendimiento](/docs/development/performance.md). Los cambios estáticos de disposición o texto requieren revisar las pantallas afectadas. Los bloqueos y regresiones de rendimiento se tratan como defectos.
- Si cambia el comportamiento —atajos, ajustes, valores predeterminados o responsabilidades de módulos—, actualice la documentación y las demostraciones web afectadas. Al cambiar dependencias, ejecute `node scripts/notices.mjs` y adjunte el `THIRD-PARTY-NOTICES.txt` actualizado.

### Mensajes de commit

Los mensajes de commit y los títulos de las solicitudes deben seguir [Conventional Commits](https://www.conventionalcommits.org/), con el formato `<type>(<scope>): <descripción>`. GitHub los valida automáticamente; localmente puede ejecutar:

```bash
pnpm commitlint origin/main..HEAD
```

Los tipos, ámbitos y ejemplos disponibles aparecen en [Commits y publicación](/docs/development/release.md#提交信息).

### Convenciones de código

- La interfaz admite los idiomas incluidos en `locales/`; el español es el idioma predeterminado de NineArgus. Siga la [guía de internacionalización y el glosario](/docs/development/i18n.md) al modificar textos. Los comentarios del código se escriben en inglés.
- La capa de recopilación usa interfaces NT nativas y Win32; no incorpore WMI. La aplicación debe funcionar con permisos estándar.
- Use finales de línea LF en archivos de texto y CRLF en archivos `.bat`.

## Contribuciones con ayuda de IA

Indique en la descripción de los issues y solicitudes de cambios redactados con ayuda de IA que se utilizó esa asistencia e identifique el modelo y su versión. Esto se aplica a la redacción y al código, comentarios y documentación; no basta con mencionar «IA» o el nombre de una herramienta.

Los issues generados únicamente por IA, sin contexto, revisión humana o una descripción clara de la situación, se cerrarán.

## Licencia

Las contribuciones a este repositorio se distribuyen bajo la misma licencia del proyecto: [GNU Affero General Public License, versión 3 o posterior](/LICENSE) (AGPL-3.0-or-later).
