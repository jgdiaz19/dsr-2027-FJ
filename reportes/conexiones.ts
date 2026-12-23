// Abre N conexiones con el servidor de la práctica 4 y mide el tiempo de una consulta en cada una.
// Uso:  node conexiones.ts [conexiones] [host] [puerto]
import { connect } from "node:net";

const [cuantas = "100", host = "localhost", puerto = "7070"] = process.argv.slice(2);

/** Abre una conexión, espera a que todas estén listas y mide su consulta, en milisegundos. */
function consultar(listas: Promise<void>, avisar: () => void): Promise<number> {
  return new Promise((resolver, rechazar) => {
    const socket = connect(Number(puerto), host, () => {
      avisar();
      void listas.then(() => {
        const inicio = performance.now();
        socket.once("data", () => {
          socket.destroy();
          resolver(performance.now() - inicio);
        });
        socket.write("DISPONIBLE 978000000014\n");
      });
    });
    socket.once("error", rechazar);
  });
}

const total = Number(cuantas);
let abiertas = 0;
let soltar: () => void = () => undefined;
const listas = new Promise<void>((resolver) => (soltar = resolver));
const avisar = (): void => {
  abiertas += 1;
  if (abiertas === total) soltar();
};
const tiempos = await Promise.all(Array.from({ length: total }, () => consultar(listas, avisar)));
tiempos.sort((a, b) => a - b);
const percentil = (p: number): string =>
  (tiempos[Math.ceil((p / 100) * total) - 1] ?? 0).toFixed(1);
console.log(`${cuantas} conexiones: mediana ${percentil(50)} ms, percentil 95 ${percentil(95)} ms`);
