# Arquitectura

## Servicios

PENDIENTE: cambia el diagrama por el de tu sistema. Cada flecha indica el protocolo.

```mermaid
flowchart LR
  persona([Persona]) -- HTTP --> api[api · TypeScript]
  api -- gRPC, plazo de 1 s --> interno[interno · Java]
  api -. aviso .-> avisos[avisos · TypeScript]
  avisos -- SSE --> persona
```

| Servicio  | Responsabilidad | Datos que administra |
| --------- | --------------- | -------------------- |
| PENDIENTE | PENDIENTE       | PENDIENTE            |

## Flujo principal

PENDIENTE: diagrama de secuencia (`sequenceDiagram`) con los mensajes entre servicios.

## Permisos

| Operación | Quién puede | Respuesta si no puede |
| --------- | ----------- | --------------------- |
| PENDIENTE | PENDIENTE   | PENDIENTE             |

## Qué ocurre cuando algo falla

Una fila por cada flecha del diagrama. Se completa antes de programar y se comprueba en el entregable 3.

| Falla     | Qué percibe la persona | Qué hace el sistema |
| --------- | ---------------------- | ------------------- |
| PENDIENTE | PENDIENTE              | PENDIENTE           |
