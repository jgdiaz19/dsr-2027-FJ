// Compara una consulta local con una remota. Viene dado.
// Uso, desde la carpeta servicio-ts:  node src/medir.ts [url] [repeticiones]
const [url = "http://localhost:4001/libros/978000000014", veces = "50"] = process.argv.slice(2);
const LOCAL = new Map([["978000000014", 2]]);

async function medir(nombre: string, consulta: () => unknown): Promise<void> {
  const tiempos: number[] = [];
  for (let i = 0; i < Number(veces); i++) {
    const inicio = performance.now();
    await consulta();
    tiempos.push(performance.now() - inicio);
  }
  tiempos.sort((a, b) => a - b);
  const mediana = tiempos[Math.floor(tiempos.length / 2)] ?? 0;
  const maximo = tiempos.at(-1) ?? 0;
  console.log(`${nombre}: mediana ${mediana.toFixed(4)} ms, máximo ${maximo.toFixed(4)} ms`);
}

await medir("local ", () => LOCAL.get("978000000014"));
await medir("remota", async () => (await fetch(url)).text());
