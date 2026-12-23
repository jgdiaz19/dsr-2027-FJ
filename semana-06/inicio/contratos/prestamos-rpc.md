# Contrato · Préstamos por JSON-RPC 2.0

La sede Norte ofrece sus operaciones como procedimientos remotos. Este documento es el acuerdo entre Norte y quien la llama. La forma de los mensajes es la de [JSON-RPC 2.0](https://www.jsonrpc.org/specification).

## Transporte

- Cada mensaje viaja en el cuerpo de `POST /rpc`, con `Content-Type: application/json`.
- La respuesta llega con estado 200. Si no hay nada que responder, el estado es 204 y el cuerpo está vacío.
- Un error del procedimiento también llega con estado 200: el error se expresa en el mensaje, no en HTTP.

## Mensajes

```json
{ "jsonrpc": "2.0", "id": 7, "method": "ejemplares.disponibles", "params": { "isbn": "978000000014" } }
{ "jsonrpc": "2.0", "id": 7, "result": { "disponibles": 2 } }
{ "jsonrpc": "2.0", "id": 7, "error": { "code": 1001, "message": "Libro no registrado" } }
```

- `id` es un texto o un número, y la respuesta repite el de la petición.
- Una petición **sin** `id` es una **notificación**: se ejecuta y nunca se responde, aunque falle.
- Un arreglo de peticiones es un **lote**. La respuesta es un arreglo con una respuesta por cada petición que tenga `id`. Si todas son notificaciones, no hay respuesta.

## Procedimientos

| Método                   | Parámetros                          | Resultado                         | Errores propios |
| ------------------------ | ----------------------------------- | --------------------------------- | --------------- |
| `ejemplares.disponibles` | `{ isbn: texto }`                   | `{ disponibles: entero }`         | 1001            |
| `prestamos.registrar`    | `{ isbn: texto, matricula: texto }` | `{ folio: texto }`                | 1001, 1002      |
| `sedes.avisar`           | `{ sede: texto, evento: texto }`    | ninguno: se usa como notificación |                 |

## Errores

| Código | Significado                                                                                | `id` de la respuesta |
| ------ | ------------------------------------------------------------------------------------------ | -------------------- |
| -32700 | El texto no es JSON                                                                        | `null`               |
| -32600 | El mensaje no es una petición válida, o el lote está vacío                                 | `null`               |
| -32601 | El método no existe                                                                        | el de la petición    |
| -32602 | Los parámetros no son los que el método espera                                             | el de la petición    |
| -32603 | Falla interna de la sede. El mensaje es siempre `Error interno`: los detalles no se envían | el de la petición    |
| 1001   | El libro no está registrado en esta sede                                                   | el de la petición    |
| 1002   | No quedan ejemplares disponibles                                                           | el de la petición    |
