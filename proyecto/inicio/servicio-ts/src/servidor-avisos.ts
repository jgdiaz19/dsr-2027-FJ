// Publica el canal de avisos.
import { crearAvisos } from "./avisos.ts";

const { servidor } = crearAvisos();

await servidor.listen({ port: Number(process.env["PUERTO"] ?? 3001), host: "0.0.0.0" });
console.log("Canal de avisos en marcha");
process.on("SIGTERM", () => void servidor.close());
