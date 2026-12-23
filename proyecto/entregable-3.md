# Entregable 3 · Producto

Demuestra que el sistema está completo, que conserva un comportamiento controlado cuando algo falla y que otra persona podría mantenerlo.

| Dato | Valor |
| --- | --- |
| Entrega | Jueves 3 de junio, antes de la sesión |
| Valor | 50 de los 100 puntos del proyecto |
| Sesiones | 31 de mayo, 1 y 3 de junio |

Los equipos que exponen el martes 1 de junio muestran la versión que tengan ese día y pueden incorporar la retroalimentación antes de la entrega.

## Qué se entrega

1. **Sistema completo**: todas las operaciones del contrato y todos los [requisitos mínimos](README.md#requisitos-mínimos).
2. **[`docs/fallas.md`](inicio/docs/fallas.md)**: tres fallas provocadas, con lo que se esperaba, lo que se midió y lo que se cambió.
3. **[`docs/reporte.md`](inicio/docs/reporte.md)**: reporte técnico de 3 a 4 páginas.
4. **[`docs/bitacora-ia.md`](inicio/docs/bitacora-ia.md)** y README completos.
5. **[Coevaluación](coevaluacion.md)**: individual, en Eminus.

## Pruebas de falla

Escribe primero lo que esperas. Después provoca la falla y mide:

```bash
npm run falla -- interno http://localhost:3000/v1/estado
npm run falla -- interno http://localhost:3000/v1/estado --modo congelar
```

Cambia la dirección por la de una operación de tu tema. Si requiere identidad, guarda el token en la variable de entorno `TOKEN`.

Con el código de inicio, la API contesta alrededor de 1 segundo en cada consulta mientras el servicio interno está detenido: el plazo evita una espera indefinida, pero cada persona lo paga completo. Un cortacircuitos, como el de la práctica 11, reduce ese tiempo a partir de la primera serie de fallas.

La tercera prueba consiste en enviar dos veces la misma solicitud con el mismo identificador: el resultado debe registrarse una sola vez.

## Cómo se entrega

```bash
npm run verificar -- --entregable 3
git switch main && git pull
git tag -a e3 -m "Entregable 3" && git push origin e3
```

Una persona sube a Eminus el enlace del repositorio y el de la etiqueta. Cada integrante sube su coevaluación.

## Rúbrica

| Criterio | Sobresaliente | Suficiente | Insuficiente | No presenta |
| --- | --- | --- | --- | --- |
| Funcionalidad | **12.** Todas las operaciones del contrato cumplen las reglas del tema, y los avisos llegan a quien corresponde | **8.** Falta una operación secundaria o el aviso falla en un caso | **4.** Solo funciona el flujo principal | **0** |
| Respuesta ante fallas | **10.** Tres fallas medidas; el sistema responde en un tiempo acotado, informa qué falta, no duplica operaciones y se recupera sin intervención | **7.** Dos fallas controladas y la tercera documentada con su causa | **3.** El sistema deja de responder o solo se describe la falla | **0** |
| Seguridad | **10.** Verifica la identidad, el permiso sobre cada recurso y el límite de peticiones, con una prueba para cada uno; no hay secretos en el historial | **7.** Los controles existen y a uno le falta prueba | **3.** Falta la autorización por recurso o hay un secreto en el repositorio | **0** |
| Pruebas e integración continua | **8.** Pruebas de unidad en ambos lenguajes y de contrato por la red, con errores; CI en verde en la etiqueta | **5.** Falta un lenguaje o los errores | **2.** Pruebas que no comprueban el resultado, o CI en rojo | **0** |
| Reporte técnico y README | **6.** Otra persona levanta y entiende el sistema; las afirmaciones se apoyan en mediciones, enlaces o fuentes, y las limitaciones son honestas | **4.** Falta una sección o alguna evidencia | **2.** Descripción general sin evidencia | **0** |
| Proceso y bitácora de IA | **4.** Trabajo constante de todo el equipo y bitácora específica, con al menos una propuesta de la IA corregida o descartada; o declaración de que no se usó | **3.** Bitácora completa, con entradas generales | **1.** Trabajo concentrado en los últimos días o bitácora incompleta | **0**, también si no se declara el uso |

Un secreto que llegó a GitHub se considera expuesto aunque se borre después: se reemplaza por otro y se explica en el reporte. Si se atendió de esa forma, no afecta la calificación.
