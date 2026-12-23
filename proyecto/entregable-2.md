# Entregable 2 · Incremento

Demuestra que el flujo principal funciona entre los servicios y que otro equipo puede usar tu API solo con su contrato.

| Dato | Valor |
| --- | --- |
| Entrega | Lunes 31 de mayo, antes de la sesión |
| Valor | 30 de los 100 puntos del proyecto |
| Sesiones | 24, 25 y 27 de mayo |

## Qué se entrega

1. **Flujo principal completo**: una petición entra por la API, llama al servicio interno por gRPC y produce un aviso.
2. **Pruebas**: de unidad en cada servicio y de contrato por la red, ejecutadas en la CI. Incluyen al menos dos errores del contrato.
3. **Pull requests revisados**: cada integrante escribió al menos uno y revisó al menos otro, con un comentario que propone o pregunta algo concreto.
4. **[`docs/prueba-cruzada.md`](inicio/docs/prueba-cruzada.md)**: lo que encontró tu equipo en la API de otro y la respuesta a lo que otro equipo encontró en la tuya.

La seguridad completa y las pruebas de falla se evalúan en el entregable 3, pero conviene comprobar la identidad desde ahora.

## Orden de construcción

Construye primero un recorrido delgado que atraviese todos los servicios, aunque cada uno haga poco. Después agrega comportamiento.

1. Una operación de la API llama al servicio interno y devuelve un dato fijo.
2. El servicio interno aplica la regla del tema y devuelve sus errores.
3. La API traduce esos errores a los códigos HTTP de su contrato.
4. El cambio produce un aviso.
5. Se agregan las demás operaciones.

## Prueba cruzada (jueves 27 de mayo)

Cada equipo prueba el sistema de otro, en su propia laptop y sin ayuda de quienes lo construyeron.

1. **Preparar (15 min).** Clona el repositorio asignado y levántalo solo con su README. Anota cuánto tardas en obtener la primera respuesta correcta.
2. **Consumir (35 min).** Escribe un cliente breve, en el lenguaje que prefieras, a partir del contrato y sin leer el código. Prueba el flujo principal, dos errores que el contrato promete y el recurso de otra persona.
3. **Reportar (15 min).** Abre un issue por cada diferencia entre el contrato y la respuesta, con la petición, lo esperado y lo obtenido. Si no hay diferencias, abre uno con la lista de lo que comprobaste.
4. **Responder.** El equipo dueño corrige el código o el contrato, o explica por qué no lo cambia, antes de la entrega.

Los hallazgos no bajan la calificación del equipo que los recibe: se evalúa cómo los atiende.

## Cómo se entrega

```bash
npm run verificar -- --entregable 2
git switch main && git pull
git tag -a e2 -m "Entregable 2" && git push origin e2
```

Una persona sube a Eminus el enlace del repositorio y el de la etiqueta.

## Rúbrica

| Criterio | Sobresaliente | Suficiente | Insuficiente | No presenta |
| --- | --- | --- | --- | --- |
| Flujo principal | **10.** Funciona de principio a fin con un solo comando y aplica las reglas del tema | **7.** Funciona, con una parte simulada y declarada | **3.** Los servicios funcionan por separado | **0** |
| Conformidad con el contrato | **6.** Las respuestas y los errores coinciden con los contratos; la CI lo comprueba, con al menos dos errores | **4.** Diferencias menores o pruebas solo del caso correcto | **2.** El código y el contrato describen sistemas distintos | **0** |
| Revisión de código | **6.** Cada integrante escribió y revisó pull requests pequeños; los comentarios produjeron cambios o respuestas razonadas | **4.** Todas las personas participan, con comentarios generales | **2.** Aprobaciones sin comentarios o trabajo concentrado en una persona | **0** |
| Prueba cruzada | **8.** Hallazgos reproducibles en la API ajena, y cada hallazgo recibido tiene corrección o respuesta | **5.** Hallazgos poco precisos o alguno sin atender | **2.** Solo una de las dos partes | **0** |
