# PENDIENTE: nombre del sistema

PENDIENTE: qué problema resuelve y para quién, en dos frases.

Proyecto integrador de Desarrollo de Sistemas en Red, Licenciatura en Ingeniería de Software, Universidad Veracruzana.

## Levantar el sistema

Requisitos: Docker con Compose v2 y Node.js 24 o posterior.

```bash
cp ejemplo.env .env     # cambia los valores
npm install
npm run arriba          # construye y levanta todos los servicios
curl http://localhost:3000/v1/estado
npm run abajo           # al terminar
```

## Arquitectura

PENDIENTE: el diagrama de `docs/arquitectura.md` y una frase por servicio.

| Servicio  | Lenguaje   | Responsabilidad | Se comunica por    |
| --------- | ---------- | --------------- | ------------------ |
| `api`     | TypeScript | PENDIENTE       | HTTP (puerto 3000) |
| `interno` | Java       | PENDIENTE       | gRPC (red privada) |
| `avisos`  | TypeScript | PENDIENTE       | SSE (puerto 3001)  |

## Uso

PENDIENTE: el flujo principal con curl, incluida la forma de obtener un token de laboratorio.

## Comandos

| Comando                                                    | Qué hace                                    |
| ---------------------------------------------------------- | ------------------------------------------- |
| `npm run check`                                            | Tipos, linter, formato y pruebas de unidad  |
| `npm run test:red`                                         | Pruebas de contrato contra los contenedores |
| `npm run falla -- interno http://localhost:3000/v1/estado` | Apaga un servicio y mide la respuesta       |
| `npm run verificar -- --entregable 1`                      | Revisa los requisitos de un entregable      |
| `./mvnw verify` (en `servicio-java/`)                      | Compila y prueba el servicio en Java        |

## Documentos

[Propuesta](docs/propuesta.md) · [Arquitectura](docs/arquitectura.md) · [Decisiones](docs/decisiones/) · [Prueba cruzada](docs/prueba-cruzada.md) · [Fallas](docs/fallas.md) · [Reporte técnico](docs/reporte.md) · [Bitácora de IA](docs/bitacora-ia.md)
