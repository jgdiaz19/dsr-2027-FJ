# Contrato · Pasarela de la biblioteca

Única puerta de entrada para las aplicaciones. Quien la usa no sabe que detrás hay un catálogo en TypeScript y un sistema SOAP de 2009.

## `GET /adeudos/{matricula}`

La pasarela consulta el sistema de adeudos y traduce su respuesta:

```json
{
  "matricula": "S24000002",
  "nombre": "Carlos Méndez",
  "total": 5,
  "multas": [{ "folio": "M-1", "concepto": "Devolución tardía", "monto": 5, "fecha": "2026-08-25" }]
}
```

- `total` y `monto` son números, en pesos. `fecha` usa el formato AAAA-MM-DD.
- `multas` siempre es un arreglo, también con una sola multa o con ninguna.

| Qué ocurre                                                                            | Estado |
| ------------------------------------------------------------------------------------- | ------ |
| El sistema responde con el adeudo                                                     | 200    |
| Falla `MATRICULA_INVALIDA`                                                            | 400    |
| Falla `MATRICULA_NO_EXISTE`                                                           | 404    |
| Cualquier otra falla, una respuesta que no se entiende o una conexión que no se logra | 502    |
| El sistema no contesta a tiempo                                                       | 504    |

## `GET /libros/{isbn}`

Se reenvía al catálogo y se devuelve su estado, su `Content-Type` y su cuerpo sin cambios. Si el catálogo no contesta, 502 o 504 con el mismo criterio.

## Reglas comunes

- Otra ruta: 404. Otro método en una ruta conocida: 405 con `Allow: GET`.
- Todo error de la pasarela usa `application/problem+json` ([RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html)) con `title` y `status`. Nunca incluye los textos internos del sistema de adeudos.
- Toda respuesta lleva `X-Id-Peticion`: el que envió el cliente o, si no lo envió, uno nuevo. El mismo valor se envía al servicio interno, para seguir una petición en los registros.
