# Evidencia · Práctica 9

## 1. El contrato

Elige dos operaciones del contrato y explica por qué usan ese método y esos estados. ¿Cuáles son seguras y cuáles idempotentes?

## 2. Una conversación con curl

Pega con `curl -i` el registro de un préstamo, una consulta con `If-None-Match` y dos renovaciones con el mismo `If-Match`. Señala qué encabezado decidió cada respuesta.

## 3. Dos personas, un ejemplar

Registra a la vez dos préstamos del mismo ejemplar con `npm run arriba` en marcha. Pega las dos respuestas. ¿Quién impidió el doble préstamo: tu API o la base de datos?

## 4. Otro lenguaje

Pega la salida de `java cliente/ClientePrestamos.java`. Si tuviste que cambiar tu API para que funcionara, indica qué parte del contrato no cumplías.
