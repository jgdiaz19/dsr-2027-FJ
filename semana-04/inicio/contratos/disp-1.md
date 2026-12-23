# Protocolo DISP/1

Consulta de disponibilidad entre sedes, sobre TCP. Es un protocolo de texto: petición y respuesta en líneas.

## Formato

- Texto en UTF-8. Cada mensaje es una línea que termina en `\n`; el servidor también acepta `\r\n`.
- Una línea mide como máximo 1024 bytes, sin contar el fin de línea.
- TCP no conserva los límites entre mensajes: una línea puede llegar en varios pedazos y un pedazo puede traer varias líneas.

## Peticiones y respuestas

| Petición            | Respuesta correcta                                          | Error                             |
| ------------------- | ----------------------------------------------------------- | --------------------------------- |
| `HOLA <sede>`       | `OK DISP/1 <nombre de quien responde>`                      | `ERROR 400 ...` si falta la sede  |
| `DISPONIBLE <isbn>` | `OK <cantidad>`                                             | `ERROR 404 ...` si no se registró |
| `LISTA`             | `OK <n>` y después `n` líneas `<isbn> <cantidad>`, por isbn | ninguno                           |
| `ADIOS`             | `OK hasta luego`, y el servidor cierra la conexión          | ninguno                           |
| Cualquier otra      | ninguna                                                     | `ERROR 400 ...`                   |

## Orden y acciones

- El cliente habla primero. Puede enviar varias peticiones sin esperar; las respuestas llegan **en el mismo orden**.
- Después de `ERROR 400` y `ERROR 404` la conexión sigue abierta.
- Si una línea rebasa el máximo, el servidor responde `ERROR 413 ...` y cierra la conexión.
- Si pasa el tiempo de inactividad sin recibir datos, el servidor responde `ERROR 408 ...` y cierra la conexión.
- El servidor atiende a muchos clientes a la vez: uno inactivo no retrasa a los demás.
