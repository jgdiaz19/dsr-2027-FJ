// Publica la API. Viene dado. Sin BASE_DE_DATOS usa el almacén en memoria.
import { almacenEnMemoria } from "./almacen-memoria.ts";
import { almacenEnPostgres } from "./almacen-postgres.ts";
import { crearApi } from "./api.ts";

const url = process.env["BASE_DE_DATOS"];
const api = crearApi(url === undefined ? almacenEnMemoria() : almacenEnPostgres(url));
const puerto = Number(process.env["PUERTO"] ?? 3000);

await api.listen({ port: puerto, host: "0.0.0.0" });
console.log(`API de préstamos en http://localhost:${String(puerto)}/prestamos`);
process.on("SIGTERM", () => void api.close());
