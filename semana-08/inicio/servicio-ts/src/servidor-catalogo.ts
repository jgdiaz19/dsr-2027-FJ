// Servicio de catálogo, detrás de la pasarela. Viene dado.
import { createServer } from "node:http";

const LIBROS: Record<string, string> = {
  "978000000006": "Clean Code",
  "978000000014": "Redes de computadoras",
};

const servidor = createServer((peticion, respuesta) => {
  const isbn = /^\/libros\/(\d+)$/.exec(peticion.url ?? "")?.[1] ?? "";
  const titulo = LIBROS[isbn];
  console.log(peticion.headers["x-id-peticion"], peticion.url, titulo ? 200 : 404);
  if (titulo === undefined) {
    respuesta.writeHead(404, { "Content-Type": "application/problem+json" });
    respuesta.end(JSON.stringify({ title: "Libro no registrado", status: 404 }));
    return;
  }
  respuesta.writeHead(200, { "Content-Type": "application/json" });
  respuesta.end(JSON.stringify({ isbn, titulo }));
});

servidor.listen(Number(process.env["PUERTO"] ?? 3001));
process.on("SIGTERM", () => servidor.close());
