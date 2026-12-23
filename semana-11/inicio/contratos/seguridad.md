# Contrato de seguridad y resiliencia de la API

## Identidad

Toda petición lleva `Authorization: Bearer <token>`. El token es un JWT firmado con HS256 y se acepta solo si:

- la firma corresponde al secreto de la API y el algoritmo es HS256;
- `iss` es `https://identidad.biblioteca.example` y `aud` es `api-prestamos`;
- tiene `exp` y no ha vencido;
- `sub` es el id de la persona, un entero positivo, y `rol` es `estudiante` o `bibliotecario`.

En cualquier otro caso la respuesta es **401** con `WWW-Authenticate: Bearer` y no explica el motivo.

> El laboratorio usa un secreto compartido para simplificar. En producción se usan llaves asimétricas (por ejemplo, ES256): la API solo conoce la llave pública y no puede crear tokens.

## Autorización

| Operación                       | Estudiante                                   | Bibliotecario |
| ------------------------------- | -------------------------------------------- | ------------- |
| `GET /prestamos/{id}`           | Solo los suyos. Los ajenos responden **404** | Todos         |
| `PATCH /perfil`                 | Solo el suyo y solo el campo `telefono`      | Igual         |
| `POST /multas/{id}/condonacion` | **403**                                      | Permitido     |

Un préstamo ajeno responde 404, igual que uno inexistente, para no revelar qué ids existen. La condonación responde 403 porque la operación es pública y solo falta el permiso.

`PATCH /perfil` con cualquier otro campo responde **400** y no cambia nada.

## Límite de consumo

Cada persona tiene un número máximo de peticiones por ventana. Al rebasarlo, la respuesta es **429** con `Retry-After` en segundos. El límite de una persona no afecta a las demás. Una petición sin identidad válida responde 401 y no consume el límite de nadie.

## Dependencia del catálogo

`GET /prestamos/{id}` completa el título con el servicio de catálogo.

- Si el catálogo falla, la respuesta es **200** con `titulo: null` y `degradado: true`: el préstamo se puede consultar sin el título.
- Si el catálogo responde que no conoce el libro, `titulo` es `null` y `degradado` es `false`.

El cortacircuitos protege esa llamada:

| Estado        | Qué hace                                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `cerrado`     | Deja pasar las llamadas. Después de `fallas` fallas **consecutivas**, se abre. Un éxito reinicia la cuenta                            |
| `abierto`     | Rechaza de inmediato con `CircuitoAbierto`, sin llamar. Después de `pausaMs`, pasa a `semiabierto`                                    |
| `semiabierto` | Deja pasar **una** llamada de prueba y rechaza las demás. Si tiene éxito, se cierra; si falla, se abre otra vez con la pausa completa |

## Errores

Todos los errores usan `application/problem+json` con `title` y `status`.
