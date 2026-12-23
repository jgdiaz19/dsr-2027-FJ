# Evidencia · Práctica 8

## 1. El servicio heredado

Pega una petición y una respuesta SOAP. En el WSDL, localiza la operación, sus mensajes, el enlace y la dirección. ¿Qué estado HTTP recibiste con una matrícula que no existe y qué parte del mensaje explica la causa?

## 2. Traducción

| Dato           | En SOAP | En la pasarela | Qué se perdería si se copiara igual |
| -------------- | ------- | -------------- | ----------------------------------- |
| Importe        |         |                |                                     |
| Fecha          |         |                |                                     |
| Una sola multa |         |                |                                     |
| Acentos        |         |                |                                     |

## 3. Fallas

| Caso                          | Estado de la pasarela | Tiempo | ¿Puede reintentar el cliente? |
| ----------------------------- | --------------------- | ------ | ----------------------------- |
| Matrícula que no existe       |                       |        |                               |
| `S24000005`                   |                       |        |                               |
| `S24000009`                   |                       |        |                               |
| `docker compose stop adeudos` |                       |        |                               |

## 4. Seguimiento de una petición

Envía `X-Id-Peticion: prueba-1` y pega las líneas de `docker compose logs pasarela catalogo` donde aparece.
