# Evidencia · Práctica 7

## 1. El contrato en marcha

Pega la salida de `grpcurl` para `list`, `describe` y una llamada a `Consultar`. ¿Qué respondió `Prestar` antes de que lo escribieras?

## 2. Reintento sin duplicados

Pega la salida de `node servicio-ts/src/pedir.ts`. ¿Cuántos ejemplares se descontaron después de dos llamadas con el mismo `id_solicitud`?

## 3. Una sede detenida y una congelada

| Falla                        | Código de estado | Tiempo total | ¿Se sabe si el préstamo quedó registrado? |
| ---------------------------- | ---------------- | ------------ | ----------------------------------------- |
| `docker compose stop norte`  |                  |              |                                           |
| `docker compose pause norte` |                  |              |                                           |

## 4. Evolución del contrato

Agrega `string sede = 4;` a `Prestamo`, solo en el servidor, y ejecuta el cliente sin actualizar su contrato. ¿Qué ocurrió? ¿Qué pasaría si en lugar de agregar un campo cambiaras el número de `folio`? Deshaz el cambio al terminar.
