# Política de seguridad de NineArgus

## Uso personal

NineArgus es una adaptación personal en un repositorio público. El código, los commits y los archivos subidos son visibles para cualquiera. No se deben incluir credenciales, claves privadas, datos del equipo ni registros de diagnóstico sin revisar.

## Información sensible

Los informes de fallos deben conservarse localmente. Antes de compartirlos, deben eliminarse rutas personales, nombres de usuario, líneas de comandos, direcciones de red, credenciales y contenido de archivos. No deben enviarse automáticamente al proyecto original ni publicarse como incidencias.

## Límites actuales

Las configuraciones nuevas usan español y no comprueban actualizaciones automáticamente. El actualizador integrado está desactivado por completo, incluidos los paquetes pendientes. El acceso de IA y los sensores de kernel empiezan desactivados. Los enlaces externos y la instalación opcional de PawnIO pueden conectar con terceros; véase [privacidad](../PRIVACY.md#español).

Los flujos heredados de publicación, despliegue web, WinGet, ejecución nocturna y clasificación de incidencias se restringen al repositorio original. La comprobación de código sigue disponible. Esto no sustituye los permisos del repositorio ni los controles del equipo.

## Versiones compatibles

NineArgus aún no publica binarios propios. Los cambios se mantienen en el repositorio público; no se ofrecen correcciones para versiones antiguas.

## Informar de una vulnerabilidad

Para un fallo de seguridad, use un [aviso privado de GitHub](https://github.com/ninpl/nineargus/security/advisories/new). No incluya detalles sensibles en una incidencia pública.

Incluya la revisión o versión afectada, la versión de Windows, los requisitos del ataque, los pasos de reproducción y el impacto posible.

Mantenga la información privada hasta coordinar una solución. No se garantiza un plazo de respuesta ni una publicación de avisos.

## Componentes sensibles

Estos componentes atraviesan límites de seguridad y merecen atención especial:

- **Servicio privilegiado** (`crates/argus-service`): ejecuta operaciones administrativas autorizadas mediante una canalización local.
- **Sustitución del Administrador de tareas** (`crates/argus-service/src/taskmgr`): modifica la entrada IFEO de `taskmgr.exe` e instala un lanzador y una herramienta de recuperación.
- **Asistentes elevados**: realizan tareas de instalación, mantenimiento y desinstalación con autorización de administrador.
- **Sensores de hardware**: PawnIO es un controlador opcional que requiere autorización explícita.
- **Actualizador heredado**: está desactivado en NineArgus. Si se vuelve a habilitar, debe conservar la verificación de firma y de versión.
- **Instalador y desinstalador** (`packaging/windows/installer-hooks.nsh`).

Se considera vulnerabilidad que un usuario no autorizado o un proceso de baja integridad eluda permisos, ejecute código arbitrario o escriba archivos sin autorización.

## Fuera del alcance

- Ataques que requieren acceso físico o permisos de administrador previos.
- Operaciones previstas del servicio realizadas por una cuenta autorizada, como finalizar procesos o controlar servicios.
- Disponibilidad y privacidad de servicios de terceros abiertos expresamente por el usuario.
