<div align="center">

```ocaml
NINEARGUS · HERRAMIENTA PERSONAL PARA WINDOWS
```

</div>

<h1 align="center">
  <a href="https://github.com/ninpl/nineargus"><img src="./resources/logo.svg" alt="NineArgus" width="96"></a>
  <br>NineArgus
</h1>

<p align="center"><em>Procesos, rendimiento e historial del equipo, en una herramienta personal en español.</em></p>

<p align="center">
  <!-- insignias:inicio · imágenes locales, sin consultas a servicios de insignias -->
<a href="#descargar"><img src="./resources/personal/estado.svg" alt="En desarrollo" title="En desarrollo"></a>&nbsp;<a href="./LICENSE"><img src="./resources/personal/licencia.svg" alt="AGPL-3.0-or-later" title="Licencia original conservada"></a>
<!-- insignias:fin -->
<a href="#configuracion"><img src="./resources/personal/plataforma.svg" alt="Windows 10 y 11" title="Windows 10 y 11"></a>&nbsp;<a href="#dependencias"><img src="./resources/personal/tecnologia.svg" alt="Rust y GPUI" title="Rust y GPUI"></a>
</p>

<pre align="center">
<a href="#configuracion">CONFIGURACIÓN</a> • <a href="#dependencias">DEPENDENCIAS</a> • <a href="#descargar">DESCARGAR</a> • <a href="#colaboradores">COLABORADORES</a> • <a href="#licencia">LICENCIA</a>
</pre>

<p align="center">
  <!-- idiomas:inicio · español principal y documentación histórica de Argus -->
  <a href="#nineargus"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/languages/es-active-dark.svg"><img src="./docs/images/languages/es-active-light.svg" alt="Español" height="32"></picture></a>
  <a href="./readme/README.en.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/languages/en-inactive-dark.svg"><img src="./docs/images/languages/en-inactive-light.svg" alt="Documentación original en inglés" height="32"></picture></a>
  <a href="./readme/README.es.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/images/languages/es-inactive-dark.svg"><img src="./docs/images/languages/es-inactive-light.svg" alt="Notas históricas en español" height="32"></picture></a>
<!-- idiomas:fin -->
</p>

<p align="center">
  <img src="./docs/images/screenshot-light.png" width="600" alt="Interfaz de procesos de Argus, base de NineArgus">
</p>

<p align="center">
  <em>Captura histórica de Argus. La adaptación visual y documental al español se realiza por etapas.</em>
</p>

## :octocat: ‎ <sup><sub><samp>¡HOLA! ¡GRACIAS POR VENIR!</samp></sub></sup>

<img src="./resources/logo.svg" align="right"
     alt="Emblema del proyecto original Argus" width="160">

**NineArgus** es la adaptación personal de [Argus](https://github.com/Ray-lea/Argus), mantenida por [ninpl](https://github.com/ninpl). Permite consultar procesos, CPU, memoria, discos, red, GPU, servicios y programas de inicio mediante una interfaz nativa escrita en Rust y GPUI.

Las configuraciones nuevas seleccionan español, desactivan la comprobación automática de actualizaciones y usan conexión directa sin proxy. Las configuraciones guardadas conservan las preferencias elegidas anteriormente. El historial es local; el acceso de IA y los sensores de kernel son opcionales y empiezan desactivados.

> [!IMPORTANT]
> Requiere Windows 10 22H2 o posterior, x64 o ARM64 y DirectX 11. El repositorio de GitHub es público. Esta adaptación no tiene actualizador propio; no se deben instalar paquetes de Argus sobre NineArgus.

<!--
> [!NOTE]
> Información que conviene conocer durante el uso.

> [!TIP]
> Consejos opcionales para aprovechar la herramienta.

> [!IMPORTANT]
> Requisitos necesarios para completar una tarea.

> [!WARNING]
> Riesgos que requieren atención antes de continuar.

> [!CAUTION]
> Consecuencias negativas de una acción.
-->

<div align="center">

```ocaml
CLIC O TOQUE ❲☰❳ PARA CONSULTAR LA DOCUMENTACIÓN
```

</div>
<p align="right">
  [<a href="./docs/README.md">índice de documentación disponible</a>]
</p>

## <samp>Configuracion</samp>

El proyecto está publicado en un repositorio público. La aplicación consulta el equipo localmente y no necesita un servidor para mostrar sus datos.

```powershell
git clone https://github.com/ninpl/nineargus.git
cd nineargus
.\start.bat
```

La clonación requiere que el repositorio contenga el código. Si ya existe una copia local, basta con ejecutar `start.bat` desde ella. El modo de desarrollo compila y abre la aplicación; no es una comprobación de seguridad aislada.

Las configuraciones nuevas empiezan en español. Las existentes conservan el idioma elegido y se pueden cambiar desde los ajustes. El historial permanece local y puede desactivarse. Los enlaces externos se abren tras una acción explícita; véase [privacidad](./PRIVACY.md#español).

La documentación heredada conserva los detalles de [arquitectura](./docs-en/architecture/README.md), [desarrollo](./docs-en/development/README.md), [atajos y uso](./docs-en/guide/README.md) y [limitaciones conocidas](./docs-en/known-issues.md), en inglés. No describe todavía todos los cambios personales.

## <samp>Dependencias</samp>

| Nombre | Versión | Licencia |
| --- | --- | --- |
| Rust con destino MSVC | 1.100.0 o posterior, según `Cargo.toml` | MIT / Apache-2.0 |
| GPUI Kit | 0.12.0, fijada en `src-gpui/Cargo.toml` | Consultar [avisos de terceros](./THIRD-PARTY-NOTICES.txt) |
| Node.js | 24.24.0+ de la rama 24 o 26.15.0+ de la rama 26 | MIT y avisos de sus componentes |
| pnpm | 12.29.0 | MIT |
| Visual Studio Build Tools con herramientas de C++ | Compatible con MSVC | Términos de Microsoft |

Las versiones exactas de las bibliotecas se conservan en `Cargo.lock` y `pnpm-lock.yaml`. No se han sustituido los avisos ni las licencias de sus componentes.

## <samp>Descargar</samp>

Esta adaptación no ofrece todavía un instalador personal publicado. Los lanzamientos de Argus pertenecen al proyecto original y no contienen estos cambios. Para generar una copia local, con las dependencias disponibles:

```powershell
.\start.bat build
```

El ejecutable se genera en `target\release\argus.exe`; el nombre técnico se conserva durante el refactor. El desarrollo, la compilación y el empaquetado no publican automáticamente una versión.

## <samp>Colaboradores</samp>

1. Trabajar en una copia propia y revisar los cambios.
2. Crear una rama para cada bloque: `git checkout -b codex/refactor-personal`.
3. Revisar y comprobar los archivos modificados.
4. Crear un commit local con una descripción concreta del cambio.
5. Publicar los cambios revisados en el repositorio.

Adaptación mantenida por [N9+](https://github.com/ninpl). La autoría original de Argus y de sus dependencias se conserva en sus archivos y avisos.

<a href="https://github.com/ninpl">
  <img src="./resources/personal/estado.svg" alt="Mantenimiento personal, sin servicio externo de avatares" />
</a>

## <samp>Agradecimientos</samp>

| Componente | Número | Inspiración y recursos | Uso | Licencia |
| --- | --- | --- | --- | --- |
| Argus | 1 | [Ray-lea y colaboradores](https://github.com/Ray-lea/Argus) | Código, interfaz y recursos de origen | [AGPL-3.0-or-later](./LICENSE) |
| README-Template | 2 | [Plantilla de ninpl](https://github.com/ninpl/README-Template) | Estructura de este documento | MIT; aviso conservado en [atribución](./readme/ATRIBUCION-PLANTILLA.md) |
| Bibliotecas y herramientas | 3 | GPUI Kit, windows-rs, serde, reqwest, NSIS y PawnIO | Interfaz, sistema y compilación | [Avisos de terceros](./THIRD-PARTY-NOTICES.txt) |

## <samp>Politica de seguridad</samp>

[Consultar la política de seguridad](./.github/SECURITY.md) y [las condiciones de privacidad](./PRIVACY.md#español). Las funciones privilegiadas, el controlador opcional y el acceso de IA necesitan una revisión específica antes de utilizarlos.

<a id="code-signing-policy"></a>
Esta adaptación no hereda la aprobación ni la firma de los mantenedores de Argus. No se han generado claves nuevas ni cambiado las claves de verificación existentes. La validación actual solo permite confiar en publicaciones firmadas con las claves incluidas en el código original.

## <samp>Licencia</samp>

El código de Argus conserva la licencia **AGPL-3.0-or-later** y sus avisos de autoría. La licencia MIT de la plantilla del README corresponde a esa plantilla, no sustituye la licencia del programa.

<pre align="center">
  <a href="./LICENSE">AGPL-3.0-or-later</a> • <a href="https://ninpl.com">ninpl.com</a> • <a href="https://github.com/ninpl">@ninpl</a>
</pre>

<pre align="center">
  <a href="#nineargus">VOLVER ARRIBA</a>
</pre>
