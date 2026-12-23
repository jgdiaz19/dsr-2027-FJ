# Contrato de los avisos entre sedes, versión 1

Cuando se devuelve un ejemplar con reservaciones, la sede lo avisa a la sede donde está la primera persona de la lista. El aviso es un _webhook_: una petición `POST` que envía quien tiene el dato, sin que nadie la pida.

El formato sigue la especificación abierta [Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md).

## Petición

```http
POST /avisos HTTP/1.1
Content-Type: application/json
webhook-id: msg_7f3a
webhook-timestamp: 1809874800
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"ejemplar.disponible","timestamp":"2027-05-04T15:00:00.000Z","data":{"ejemplar":"E-014-1","isbn":"978000000014","sede":"norte"}}
```

| Encabezado          | Contenido                                                                       |
| ------------------- | ------------------------------------------------------------------------------- |
| `webhook-id`        | Identifica el aviso. Es el mismo en todos los intentos de entrega               |
| `webhook-timestamp` | Segundos desde 1970 en que se hizo este intento                                 |
| `webhook-signature` | Una o varias firmas separadas por un espacio. Cada una lleva su versión: `v1,…` |

## Firma

1. El secreto se comparte como `whsec_` seguido de la clave en base64. La clave son los bytes que resultan de decodificar esa parte.
2. Se firma el texto `id.timestamp.cuerpo`, donde `cuerpo` son los **bytes exactos** que se envían.
3. La firma es HMAC-SHA256 en base64, precedida por `v1,`.

Quien recibe acepta el aviso si **al menos una** de las firmas `v1` coincide. Así se puede cambiar de secreto sin perder avisos: durante el cambio se firma con los dos. Las versiones que no conoce se ignoran. La comparación se hace en tiempo constante.

Un aviso cuyo `webhook-timestamp` difiere más de **300 segundos** del reloj de quien recibe se rechaza, aunque la firma sea correcta.

## Respuestas de quien recibe

| Estado | Cuándo                                                                        |
| ------ | ----------------------------------------------------------------------------- |
| 204    | El aviso se procesó, o ya se había procesado antes con ese `webhook-id`       |
| 401    | Falta un encabezado, la firma no coincide o la fecha está fuera de tolerancia |
| 400    | La firma es correcta y el cuerpo no es un aviso válido                        |
| 500    | No se pudo procesar. El mismo aviso debe poder procesarse en otro intento     |

## Reintentos de quien envía

- La entrega termina con cualquier estado 2xx.
- Con 410 se abandona de inmediato: quien recibe ya no quiere avisos.
- Con cualquier otro estado, sin conexión o sin respuesta en el plazo, se reintenta después de cada espera de la lista que recibe el emisor. Cuando la lista se agota, se abandona.
- Cada intento conserva el `webhook-id` y el cuerpo, y lleva su propia fecha y su propia firma.
