// Una sede vecina con fallas a petición. Es material de observación: no se copia a tu repositorio.
//   GET  /libros/{isbn}   ejemplares disponibles en esta sede
//   POST /falla/{modo}    normal | lenta | muda | error | intermitente | ilegible
import { createServer, type ServerResponse } from "node:http";

const SEDE = process.env.SEDE ?? "norte";
const EJEMPLARES = new Map(
  (process.env.EJEMPLARES ?? "978000000014=2").split(",").map((par) => {
    const [isbn = "", cantidad = "0"] = par.split("=");
    return [isbn, Number(cantidad)] as const;
  }),
);
const MODOS = ["normal", "lenta", "muda", "error", "intermitente", "ilegible"];
let modo = "normal";
let consultas = 0;

function enviar(res: ServerResponse, estado: number, dato: unknown): void {
  res.writeHead(estado, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(dato));
}

function atenderLibro(res: ServerResponse, isbn: string): void {
  consultas += 1;
  if (modo === "muda") return; // acepta la conexión y nunca contesta
  if (modo === "error" || (modo === "intermitente" && consultas % 2 === 1)) {
    enviar(res, 503, { error: "sede en mantenimiento" });
    return;
  }
  if (modo === "ilegible") {
    enviar(res, 200, { isbn, disponibles: "muchos" });
    return;
  }
  const disponibles = EJEMPLARES.get(isbn);
  const contestar = (): void => {
    if (disponibles === undefined) enviar(res, 404, { error: "libro no registrado" });
    else enviar(res, 200, { sede: SEDE, isbn, disponibles });
  };
  setTimeout(contestar, modo === "lenta" ? 3000 : 0);
}

const servidor = createServer((req, res) => {
  const [, recurso, valor = ""] = (req.url ?? "/").split("/");
  console.log(`${new Date().toISOString()} ${SEDE} [${modo}] ${req.method ?? ""} ${req.url ?? ""}`);
  if (req.method === "POST" && recurso === "falla" && MODOS.includes(valor)) {
    modo = valor;
    consultas = 0;
    enviar(res, 200, { sede: SEDE, modo });
  } else if (req.method === "GET" && recurso === "salud") {
    enviar(res, 200, { sede: SEDE, estado: "activa" });
  } else if (req.method === "GET" && recurso === "libros" && valor !== "") {
    atenderLibro(res, decodeURIComponent(valor));
  } else {
    enviar(res, 404, { error: "ruta desconocida" });
  }
});

servidor.listen(Number(process.env.PUERTO ?? "3000"), () => {
  console.log(`Sede ${SEDE} en marcha`);
});
process.on("SIGTERM", () => process.exit(0));
