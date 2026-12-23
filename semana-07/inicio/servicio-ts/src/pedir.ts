// Prueba manual: node servicio-ts/src/pedir.ts [isbn] [direccion]
import { randomUUID } from "node:crypto";
import { leerInventario, pedirPrestamo } from "./pedir-prestamo.ts";
import { conectar } from "./sede-grpc.ts";

const isbn = process.argv[2] ?? "978000000014";
const norte = conectar(process.argv[3] ?? "localhost:50051");
const solicitud = { idSolicitud: randomUUID(), isbn, matricula: "S24000001" };
const opciones = { plazoMs: 500, intentos: 3, pausaMs: 100 };

console.log("primera vez", await pedirPrestamo(norte, solicitud, opciones));
console.log("repetida   ", await pedirPrestamo(norte, solicitud, opciones));
try {
  console.log("inventario ", await leerInventario(norte, 1000));
} catch (error) {
  console.log("inventario ", String(error));
}
norte.cerrar();
