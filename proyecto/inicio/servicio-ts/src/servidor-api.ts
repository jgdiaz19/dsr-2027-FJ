// Publica la API pública.
import { crearApi } from "./api.ts";
import { conectar } from "./interno.ts";

// Falta el secreto: es mejor no arrancar que arrancar sin poder verificar identidades.
if (Buffer.byteLength(process.env["SECRETO"] ?? "") < 32) {
  console.error("SECRETO debe tener al menos 32 bytes: revisa el archivo .env");
  process.exit(1);
}

const interno = conectar(process.env["INTERNO"] ?? "localhost:50051");
const api = crearApi({ interno, plazoMs: Number(process.env["PLAZO_MS"] ?? 1000) });

await api.listen({ port: Number(process.env["PUERTO"] ?? 3000), host: "0.0.0.0" });
console.log("API en marcha");
process.on("SIGTERM", () => {
  interno.cerrar();
  void api.close();
});
