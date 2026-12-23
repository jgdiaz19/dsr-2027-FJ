// Envía un aviso a la sede receptora. Viene dado. Uso: node servicio-ts/src/avisar.ts [id] [ejemplar]
import { randomUUID } from "node:crypto";
import { entregar } from "./emisor.ts";

const [id = `msg_${randomUUID()}`, ejemplar = "E-014-1"] = process.argv.slice(2);
const inicio = performance.now();
const entrega = await entregar(
  id,
  {
    type: "ejemplar.disponible",
    timestamp: new Date().toISOString(),
    data: { ejemplar, isbn: "978000000014", sede: "norte" },
  },
  {
    url: process.env["DESTINO"] ?? "http://localhost:3000/avisos",
    secretos: [process.env["SECRETO"] ?? "whsec_c2VjcmV0by1kZS1sYWJvcmF0b3Jpbw=="],
    esperas: [500, 1000, 2000],
    plazoMs: 2000,
  },
);
console.log(`${id}: ${entrega.resultado} en ${String(entrega.intentos)} intento(s)`);
console.log(`${(performance.now() - inicio).toFixed(0)} ms`);
