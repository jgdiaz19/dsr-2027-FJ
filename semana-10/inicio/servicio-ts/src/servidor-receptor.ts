// Publica el receptor. Viene dado. GET /recibidos muestra los avisos que se procesaron.
import { setTimeout as esperar } from "node:timers/promises";
import { crearReceptor } from "./receptor.ts";

const recibidos: { id: string; ejemplar: string }[] = [];
// Con FALLAS=2, los dos primeros intentos de procesar fallan.
let fallas = Number(process.env["FALLAS"] ?? 0);

const receptor = crearReceptor({
  secreto: process.env["SECRETO"] ?? "",
  procesar: async (aviso, id) => {
    await esperar(50);
    if (fallas-- > 0) throw new Error("falla simulada");
    recibidos.push({ id, ejemplar: aviso.data.ejemplar });
    console.log(`procesado ${id}: ${aviso.data.ejemplar} disponible en ${aviso.data.sede}`);
  },
});
receptor.get("/recibidos", () => recibidos);
receptor.addHook("onResponse", (peticion, respuesta, listo) => {
  console.log(`${peticion.method} ${peticion.url} → ${String(respuesta.statusCode)}`);
  listo();
});

await receptor.listen({ port: Number(process.env["PUERTO"] ?? 3000), host: "0.0.0.0" });
process.on("SIGTERM", () => void receptor.close());
