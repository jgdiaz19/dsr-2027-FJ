// Prueba manual de tu cliente: node servicio-ts/src/llamar.ts [url]
import { ClienteRpc, sedeRemota } from "./rpc-cliente.ts";
import { porHttp } from "./transporte-http.ts";

const url = process.argv[2] ?? "http://localhost:3000/rpc";
const cliente = new ClienteRpc(porHttp(url), { esperaMs: 1000 });
const norte = sedeRemota(cliente);

// Parecen llamadas locales. Cada una es un viaje por la red que puede fallar.
for (const isbn of ["978000000014", "978000000099"]) {
  console.log(isbn, (await norte.disponibles(isbn)) ?? "no registrado");
}
console.log("folio", await norte.prestar("978000000014", "S24000001"));
await cliente.avisar("sedes.avisar", { sede: "centro", evento: "inventario" });
