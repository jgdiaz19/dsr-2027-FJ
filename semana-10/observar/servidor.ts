// SSE, WebSocket y GraphQL en un solo servidor. Uso: npm install && node servidor.ts, y abre http://localhost:3000
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { buildSchema, graphql } from "graphql";
import { WebSocketServer } from "ws";

const LIBROS = [
  { isbn: "978000000006", titulo: "Clean Code", autor: 1 },
  { isbn: "978000000008", titulo: "Refactoring", autor: 2 },
  { isbn: "978000000014", titulo: "Redes de computadoras", autor: 3 },
];
const AUTORES = new Map([
  [1, "Robert C. Martin"],
  [2, "Martin Fowler"],
  [3, "Andrew S. Tanenbaum"],
]);

// --- SSE: el servidor envía eventos por una respuesta HTTP que no termina.
let ultimo = 0;
const oyentes = new Set<(id: number) => void>();
setInterval(() => {
  ultimo++;
  for (const avisar of oyentes) avisar(ultimo);
}, 2000);

const pagina = await readFile(new URL("pagina.html", import.meta.url));

// --- GraphQL: un esquema, un punto de acceso, y quien consulta elige los campos.
const esquema = buildSchema(`
  type Query { libros: [Libro!]! }
  type Libro { isbn: ID!  titulo: String!  autor: Autor! }
  type Autor { nombre: String! }
`);

// AGRUPAR=1 reúne las consultas de un mismo turno en una sola, como hace la biblioteca DataLoader.
function crearRaiz(registrar: (consulta: string) => void) {
  let pendientes: { id: number; listo: (nombre: string) => void }[] = [];
  const agrupada = (id: number): Promise<{ nombre: string }> =>
    new Promise((resolver) => {
      pendientes.push({ id, listo: (nombre) => resolver({ nombre }) });
      if (pendientes.length > 1) return;
      setImmediate(() => {
        const grupo = pendientes;
        pendientes = [];
        registrar(`SELECT … FROM autores WHERE id IN (${grupo.map((p) => p.id).join(", ")})`);
        for (const { id: uno, listo } of grupo) listo(AUTORES.get(uno) ?? "");
      });
    });
  const separada = (id: number): Promise<{ nombre: string }> => {
    registrar(`SELECT … FROM autores WHERE id = ${id}`);
    return Promise.resolve({ nombre: AUTORES.get(id) ?? "" });
  };
  const autor = process.env["AGRUPAR"] ? agrupada : separada;
  return {
    libros: () => {
      registrar("SELECT … FROM libros");
      return LIBROS.map((libro) => ({ ...libro, autor: () => autor(libro.autor) }));
    },
  };
}

const servidor = createServer(async (peticion, respuesta) => {
  if (peticion.url === "/eventos") {
    respuesta.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
    // Al reconectar, el navegador indica el último id que recibió.
    const desde = Number(peticion.headers["last-event-id"] ?? ultimo);
    const enviar = (id: number): void => {
      respuesta.write(`id: ${id}\nevent: avance\ndata: {"libros":${id * 10}}\n\n`);
    };
    for (let id = desde + 1; id <= ultimo; id++) enviar(id);
    oyentes.add(enviar);
    peticion.on("close", () => oyentes.delete(enviar));
    return;
  }
  if (peticion.url === "/graphql" && peticion.method === "POST") {
    let texto = "";
    for await (const pedazo of peticion.setEncoding("utf8")) texto += pedazo;
    const consultas: string[] = [];
    const resultado = await graphql({
      schema: esquema,
      source: JSON.parse(texto).query,
      rootValue: crearRaiz((consulta) => consultas.push(consulta)),
    });
    console.log(`${consultas.length} consultas a la base:\n  ${consultas.join("\n  ")}`);
    respuesta.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(resultado));
    return;
  }
  respuesta.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(pagina);
});

// --- WebSocket: después del saludo HTTP, los dos lados envían mensajes cuando quieran.
const sala = new WebSocketServer({ server: servidor, path: "/sala", maxPayload: 1024 });
sala.on("connection", (conexion) => {
  conexion.on("message", (mensaje) => {
    for (const cliente of sala.clients) cliente.send(String(mensaje));
  });
});

servidor.listen(3000, () => console.log("Abre http://localhost:3000 en dos ventanas"));
