# Consulta local y consulta remota

Sustituye cada `(pendiente)` con lo que mediste en tu equipo.

## 1. Tiempo de una consulta

| Consulta                    | Mediana (ms) | Máximo (ms) |
| --------------------------- | ------------ | ----------- |
| Local, en memoria           | (pendiente)  | (pendiente) |
| Remota, sede en `localhost` | (pendiente)  | (pendiente) |
| Remota, `https://www.uv.mx` | (pendiente)  | (pendiente) |

- **Cuántas veces más tarda la consulta remota que la local:** (pendiente)

## 2. Fallas observadas con `curl`

| Falla provocada                 | Qué muestra `curl` | Cuánto tarda en saberse | ¿Se sabe si la sede recibió la petición? |
| ------------------------------- | ------------------ | ----------------------- | ---------------------------------------- |
| Sede detenida (`stop`)          | (pendiente)        | (pendiente)             | (pendiente)                              |
| Sede congelada (`pause`)        | (pendiente)        | (pendiente)             | (pendiente)                              |
| Sede con error (`/falla/error`) | (pendiente)        | (pendiente)             | (pendiente)                              |
| Sede lenta (`/falla/lenta`)     | (pendiente)        | (pendiente)             | (pendiente)                              |

## 3. Tu servicio con las mismas fallas

- **Tiempo de `/disponibilidad/978000000014` con las tres sedes en marcha:** (pendiente)
- **Tiempo y resultado con la sede Sur congelada:** (pendiente)
- **Tiempo máximo teórico con `ESPERA_MS=500`, `INTENTOS=3` y `PAUSA_MS=100`:** (pendiente)

## 4. Transparencia

- **Qué tipo de transparencia ofrece tu servicio a quien lo usa y cuál decidiste no ofrecer:** (pendiente)
