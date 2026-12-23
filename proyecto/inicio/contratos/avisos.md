# Contrato del canal de avisos

PENDIENTE: completa cada sección. El mecanismo que trae el código de inicio es SSE.

## Mecanismo

SSE, webhook o WebSocket, y la razón de la elección en una frase.

## Avisos

| Tipo        | Cuándo se envía          | Datos |
| ----------- | ------------------------ | ----- |
| `conectado` | Al abrir la conexión SSE | `{}`  |

## Identidad

Quién puede recibir cada aviso y cómo se comprueba.

## Fallas

- Qué hace el receptor si el mismo aviso llega dos veces.
- Qué ocurre con los avisos emitidos mientras el receptor no está conectado.
