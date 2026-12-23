// Usa tu cliente desde la terminal. Viene dado.
// Uso, desde la carpeta servicio-ts:  node src/consultar.ts [host] [puerto]
import { conectar } from "./cliente.ts";

const [host = "localhost", puerto = "7070"] = process.argv.slice(2);
const cliente = await conectar({ host, puerto: Number(puerto), esperaMs: 1000 });
const isbns = ["978000000014", "978000000024", "978000000099"];
const respuestas = await Promise.all(isbns.map((isbn) => cliente.disponible(isbn)));
isbns.forEach((isbn, i) => {
  console.log(`${isbn}: ${String(respuestas[i] ?? "no registrado")}`);
});
console.log(await cliente.listar());
await cliente.cerrar();
