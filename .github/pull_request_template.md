<!-- Mantenga el resumen breve y elimine las secciones opcionales que no correspondan.
Describa el resultado final e incluya capturas y validaciones de los cambios entregados. -->

## Resumen

<!-- En 1–3 frases, describa el problema y el comportamiento resultante. -->

## Motivo

<!--
Describa el escenario, el problema o la necesidad y por qué conviene este cambio.
Para una corrección, incluya pasos de reproducción y el resultado esperado.
Use Refs #123 para issues relacionados y Closes #123 para issues que se resuelven por completo.
-->

## Enfoque

<!-- Explique la causa raíz o el diseño clave, por qué se eligió este enfoque y sus principales compromisos. -->

## Cambios

<!-- Enumere los cambios principales por función o módulo y explique sus efectos más allá del resumen. -->

## Referencias (opcional)

<!-- Enlace debates, documentación técnica o implementaciones de referencia y explique qué conclusiones o prácticas se aplicaron. -->

## Funciones nuevas (opcional)

<!--
Indique la entrada a la función, cómo se usa, sus valores predeterminados, alcance, límites y resultado visible.
Describa qué sucede si no hay datos, la acción no está disponible o ya se alcanzó el estado deseado.
-->

## Optimizaciones (opcional)

<!--
Describa el objetivo y el resultado observado. Para cambios de interacción o disposición, incluya comparativas visuales.
Para mejoras de rendimiento, indique revisiones, método, entorno y mediciones con cargas equivalentes;
incluya el coste de muestreo, CPU, GPU, memoria o frecuencia de fotogramas presentada según corresponda.
-->

## Impacto y dependencias

<!--
Escriba «Ninguno» si no hay impactos ni dependencias relevantes.
Explique la compatibilidad y las consecuencias de actualizar si cambia la configuración, el historial, IPC o los permisos.
Declare los cambios incompatibles según la guía de contribución.
Si depende de otra solicitud, indique el orden de integración y enlace la comparación con los cambios propios de esta solicitud.
-->

- Comportamiento afectado:
- Compatibilidad y permisos:
- Solicitudes dependientes y orden de integración:

## Capturas de la interfaz

**Todo cambio de disposición, estilo, texto, interacción o visibilidad debe incluir capturas de la interfaz resultante en ejecución.**

<!--
Adjunte capturas de una compilación de esta solicitud. Para cambios de una pantalla existente, añada una vista anterior cuando esté disponible; una pantalla nueva solo requiere la vista posterior.
Indique pantalla, estado, idioma, tema, tamaño y escala de ventana. Incluya casos de ventana pequeña, texto grande o traducciones largas cuando sean pertinentes. Centre la captura en la ventana o zona afectada.
Identifique los datos simulados. Añada una grabación o secuencia de fotogramas para problemas de interacción, animación o desplazamiento.
Si no hay cambios de interfaz, escriba «Sin cambios de interfaz».
-->

## Validación

<!--
Enumere las comprobaciones y los pasos ejecutados de acuerdo con el alcance del cambio.
Identifique datos reales o simulados, comandos sustituidos (mock) y pruebas en máquinas virtuales.
Para correcciones, cubra la reproducción original y los límites pertinentes. Si solo ejecutó parte de las comprobaciones, indique los comandos exactos.
Si la rama principal ya falla, aporte la revisión base y los resultados con el mismo entorno y comando.
Consulte la guía de contribución para conocer el alcance de validación y cómo reutilizar resultados previos.
-->

- Revisión o compilación probada:
- Entorno y origen de datos:

| Comando o pasos | Resultado esperado | Resultado observado y evidencia |
| --- | --- | --- |
| | | |

- Escenarios no verificados y motivos:

## Lista de comprobación

<!-- Marque los puntos completados y escriba N/A para los que no correspondan. -->

- [ ] El título de la solicitud y los mensajes de commit siguen Conventional Commits.
- [ ] Se completó la validación adecuada al alcance y se registraron los resultados reales.
- [ ] Los cambios de interfaz incluyen capturas posteriores que se pueden consultar directamente, también para correcciones de interacción y visibilidad.
- [ ] Los cambios que afectan al consumo continuo incluyen mediciones comparativas.
- [ ] Los textos nuevos o modificados cubren los idiomas compatibles, siguen el glosario y pasan `pnpm i18n`.
- [ ] Los cambios de comportamiento se reflejan en la documentación y en las demostraciones web afectadas.
- [ ] Los cambios de dependencias incluyen un `THIRD-PARTY-NOTICES.txt` actualizado.

<!-- Guía de contribución: https://github.com/ninpl/nineargus/blob/main/.github/CONTRIBUTING.md -->
