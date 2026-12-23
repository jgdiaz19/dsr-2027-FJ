// Sede Sur (TypeScript). Solo responde si está disponible.
import { createServer } from "node:http";

const PUERTO = Number(process.env.PUERTO ?? "8080");

const servidor = createServer((peticion, respuesta) => {
  respuesta.setHeader("Content-Type", "application/json; charset=utf-8");
  if (peticion.url === "/salud") {
    respuesta.end(JSON.stringify({ sede: "sur", estado: "ok" }) + "\n");
  } else {
    respuesta.statusCode = 404;
    respuesta.end(JSON.stringify({ error: "ruta desconocida" }) + "\n");
  }
});

servidor.listen(PUERTO, "127.0.0.1", () => console.log(`Sede Sur escucha en el puerto ${PUERTO}`));
