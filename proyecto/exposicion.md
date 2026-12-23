# Exposición y defensa

Vale 10 % del curso y se califica aparte del proyecto, con mínimo de 6.

| Dato | Valor |
| --- | --- |
| Fechas | Martes 1 y jueves 3 de junio; el orden se sortea el jueves 27 de mayo |
| Duración | 15 minutos por equipo: 8 de exposición con demostración y 7 de preguntas |
| Participan | Todas las personas del equipo exponen y responden |
| Uso de IA | Permitido para preparar el material. No se permite al responder |

## Estructura sugerida

| Minutos | Contenido |
| --- | --- |
| 0 a 1 | El problema y para quién se resuelve |
| 1 a 3 | Arquitectura: el diagrama y una decisión que el equipo discutió |
| 3 a 5 | Demostración del flujo principal, incluido el aviso |
| 5 a 7 | Falla en vivo: se apaga un servicio, se muestra la respuesta y se restablece |
| 7 a 8 | Qué cambiarían y qué aprendieron |
| 8 a 15 | Preguntas individuales |

Con cinco diapositivas es suficiente: la demostración ocupa la mitad del tiempo.

## Demostración

- El sistema está levantado antes de iniciar el turno, en una laptop con el cargador conectado.
- Los comandos están escritos en un archivo, en orden, para copiarlos.
- Hay un video de respaldo de dos minutos o menos. Si la demostración falla, se usa el video y se explica qué ocurrió: diagnosticar en voz alta también demuestra dominio.
- El docente elige qué servicio se apaga, entre los que el equipo documentó en `fallas.md`.

## Preguntas

Cada persona recibe una pregunta y una repregunta. La primera puede referirse a cualquier parte del sistema, no solo a la que escribió. Hay tres tipos:

- **Sobre una decisión:** por qué se eligió una opción y qué se perdió con ella.
- **Sobre el código:** qué hace una parte y qué ocurriría si se quitara una línea.
- **Sobre un cambio:** cómo respondería el sistema ante una condición distinta.

Se puede consultar el repositorio y pensar unos segundos. Reconocer que algo no se sabe y explicar cómo se averiguaría vale más que improvisar una respuesta.

## Rúbrica (20 puntos)

La calificación es puntos ÷ 2.

| Criterio | Sobresaliente | Suficiente | Insuficiente | No presenta |
| --- | --- | --- | --- | --- |
| **Del equipo (8)** | | | | |
| Claridad y estructura | **3.** Se entiende el problema y la arquitectura; respeta el tiempo | **2.** Alguna parte es confusa o excede un minuto | **1.** Sin orden reconocible | **0** |
| Demostración | **3.** El flujo principal y el aviso funcionan en vivo, o se diagnostica la falla | **2.** Solo el flujo principal, o solo el video | **1.** Se muestran partes aisladas | **0** |
| Falla en vivo | **2.** Se provoca, se explica la respuesta y el sistema se recupera | **1.** Se provoca sin explicar la respuesta | **0.5.** Solo se describe | **0** |
| **Individual (12)** | | | | |
| Exposición oral | **4.** Explica su parte con vocabulario preciso y sin leer | **3.** Lee partes o hay imprecisiones menores | **1.** Lee todo o no domina su parte | **0** |
| Respuesta a la pregunta | **4.** Correcta y apoyada en el código, el contrato o una medición | **3.** Correcta, con apoyo general | **1.** Incompleta o con errores | **0** |
| Argumentación | **4.** Ante la repregunta, reconoce límites y compara alternativas | **3.** Sostiene su respuesta sin comparar | **1.** Repite lo dicho | **0** |

Quien no puede asistir por una causa justificada lo comunica antes de la sesión para acordar otra fecha.

## Durante las demás exposiciones

Cada equipo hace una pregunta a otro equipo durante las sesiones. Escuchar con atención y preguntar con respeto forma parte del saber axiológico del curso.
