# Entregable 1 · Diseño

Demuestra que el equipo sabe qué va a construir, cómo se comunican sus servicios y qué ocurre cuando uno falla. Se diseña antes de programar la lógica del tema.

| Dato | Valor |
| --- | --- |
| Entrega | Lunes 24 de mayo, antes de la sesión |
| Valor | 20 de los 100 puntos del proyecto |
| Sesiones | 18 y 20 de mayo |

## Qué se entrega

1. **[`docs/propuesta.md`](inicio/docs/propuesta.md)**: problema, flujo principal, alcance y acuerdo de equipo, en una página.
2. **[`docs/arquitectura.md`](inicio/docs/arquitectura.md)**: diagrama de servicios con el protocolo de cada flecha, diagrama de secuencia del flujo principal, tabla de permisos y tabla de fallas.
3. **Dos decisiones o más** en `docs/decisiones/`, con el [formato](inicio/docs/decisiones/000-formato.md) del curso. Una de ellas explica por qué se eligió ese canal de avisos.
4. **Contratos** en `contratos/`: la API en OpenAPI 3.1, con al menos cuatro operaciones y sus errores; el servicio interno en un archivo `.proto`, con los códigos de estado en comentarios, y el canal de avisos.
5. **Repositorio en marcha**: los tres servicios se levantan con `npm run arriba`, la CI está en verde y `main` exige un pull request aprobado.

La lógica del tema no se pide todavía: basta con que los servicios se levanten y se comuniquen.

## Cómo se entrega

```bash
npm run verificar -- --entregable 1
git switch main && git pull
git tag -a e1 -m "Entregable 1" && git push origin e1
```

Una persona sube a Eminus el enlace del repositorio y el de la etiqueta. Lo que se agregue después de la etiqueta cuenta para el entregable 2.

## Rúbrica

| Criterio | Sobresaliente | Suficiente | Insuficiente | No presenta |
| --- | --- | --- | --- | --- |
| Problema y alcance | **4.** Una situación concreta que requiere varios servicios, un flujo principal de 4 a 6 pasos y límites explícitos | **3.** El flujo o los límites son generales | **1.** No se distingue por qué hace falta más de un servicio | **0** |
| Arquitectura y fallas | **6.** Cada servicio tiene una responsabilidad y sus datos; las decisiones comparan opciones, y la tabla de fallas cubre cada comunicación | **4.** Falta alguna falla o una decisión no compara opciones | **2.** Diagrama sin protocolos, o servicios que comparten una base de datos sin justificarlo | **0** |
| Contratos | **6.** Los tres contratos son consistentes entre sí y con el flujo; incluyen errores, identificadores para reintentar y permisos | **4.** Falta algún error o hay una inconsistencia menor | **2.** Solo describen el caso en que todo responde | **0** |
| Repositorio | **4.** Se levanta con un comando, CI en verde, `main` protegida y pull requests con revisión | **3.** Falta la protección o alguna revisión | **1.** Se levanta solo con pasos no documentados | **0** |

## Antes de entregar

- Otra persona del grupo lee la propuesta y puede decir, sin ayuda, quién usa el sistema y qué aviso recibe.
- Cada flecha del diagrama corresponde a una operación de algún contrato, y cada operación aparece en el diagrama.
- La tabla de fallas dice qué percibe la persona, no solo qué excepción se produce.
