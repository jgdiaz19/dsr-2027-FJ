# Evidencia · Práctica 10

## 1. Un aviso que se repite

Pega la salida de `node servicio-ts/src/avisar.ts msg_prueba` ejecutado dos veces y la de `curl localhost:3000/recibidos`. ¿Por qué el segundo envío recibe 204 si no se procesó?

## 2. Fallas y reintentos

Repite el envío con `FALLAS=2 npm run arriba` y después con el receptor detenido. Copia los intentos y el tiempo total de cada caso.

## 3. Un aviso falso

Envía con curl un aviso sin firma y otro con una firma inventada. ¿Qué podría hacer alguien si la sede aceptara avisos sin verificarlos?

## 4. ¿Qué tecnología usarías?

| Necesidad                                                          | SSE, WebSocket o webhook | Razón |
| ------------------------------------------------------------------ | ------------------------ | ----- |
| El navegador muestra el avance de una importación                  |                          |       |
| Una editorial avisa al sistema que llegó un pedido                 |                          |       |
| Dos bibliotecarios editan a la vez la misma lista de adquisiciones |                          |       |
