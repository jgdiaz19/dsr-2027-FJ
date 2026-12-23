// Catálogo que se observa en la sesión 2. Usa node:http, que ya sabe hablar HTTP por ti.
import { createServer } from "node:http";

const LIBROS = [
  { isbn: "9780307474728", titulo: "Cien años de soledad", autor: "Gabriel García Márquez", ejemplares: 4 },
  { isbn: "9786071604262", titulo: "Pedro Páramo", autor: "Juan Rulfo", ejemplares: 2 },
];

createServer((peticion, respuesta) => {
  const libro = LIBROS.find(({ isbn }) => peticion.url === `/libros/${isbn}`);
  const cuerpo = peticion.url === "/libros" ? LIBROS : (libro ?? { error: "no encontrado" });
  const texto = JSON.stringify(cuerpo);
  respuesta.writeHead("error" in cuerpo ? 404 : 200, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(texto),
  });
  respuesta.end(texto);
}).listen(8080, () => console.log("Catálogo en el puerto 8080"));
