# Evidencia · Práctica 6

## 1. Un mensaje a mano

Pega la petición y la respuesta de un procedimiento que termina bien, de uno que falla y de una notificación. Indica el estado HTTP de cada caso.

## 2. Los bytes de Protocol Buffers

Pega los bytes de `node servicio-ts/src/comparar.ts 1` y señala dónde están el número de campo, la longitud y el valor de `sede`. ¿Dónde aparece la palabra «sede»? ¿Qué ocurre con `disponibles` cuando vale 0?

## 3. Medición

Equipo y versión de Node.js:

| Libros | JSON (bytes) | Protobuf (bytes) | JSON: escribir y leer (µs) | Protobuf: escribir y leer (µs) |
| ------ | ------------ | ---------------- | -------------------------- | ------------------------------ |
| 1      |              |                  |                            |                                |
| 100    |              |                  |                            |                                |
| 10 000 |              |                  |                            |                                |

¿En qué caso no conviene Protocol Buffers? Usa tus datos. Consérvalos: los necesitas en el reporte 3.

## 4. Interoperabilidad

Pega la salida de `java cliente/ClienteRpc.java`. ¿Qué tuvo que saber el cliente en Java sobre tu código?
