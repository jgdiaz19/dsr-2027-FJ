// Compara JSON y Protocol Buffers con los mismos datos. Uso: node servicio-ts/src/comparar.ts [libros] [vueltas]
import protobuf from "protobufjs";

const libros = Number(process.argv[2] ?? 1);
const vueltas = Number(process.argv[3] ?? 2000);

const raiz = await protobuf.load(
  new URL("../../contratos/disponibilidad.proto", import.meta.url).pathname.replace(
    /^\/([A-Za-z]:)/,
    "$1",
  ),
);
const Inventario = raiz.lookupType("biblioteca.v1.Inventario");
const inventario = {
  sede: "norte",
  libros: Array.from({ length: libros }, (_, i) => ({
    isbn: String(978000000001 + i),
    titulo: `Título de ejemplo número ${String(i + 1)}`,
    disponibles: i % 4,
    enReparacion: i % 10 === 0,
  })),
};

/** Mediana de microsegundos por operación, en 9 series. */
function medir(accion: () => unknown): number {
  for (let i = 0; i < vueltas; i++) accion(); // calentamiento
  const series = Array.from({ length: 9 }, () => {
    const inicio = performance.now();
    for (let i = 0; i < vueltas; i++) accion();
    return ((performance.now() - inicio) * 1000) / vueltas;
  });
  return series.sort((a, b) => a - b)[4] ?? 0;
}

const texto = JSON.stringify(inventario);
const enJson = Buffer.from(texto, "utf8");
const enProto = Buffer.from(Inventario.encode(Inventario.fromObject(inventario)).finish());

if (libros <= 2) {
  console.log("JSON    ", texto);
  console.log("Protobuf", enProto.toString("hex").replace(/(..)/g, "$1 "), "\n");
}
const fila = (nombre: string, bytes: number, escribir: number, leer: number): void => {
  console.log(
    nombre.padEnd(10),
    String(bytes).padStart(9),
    escribir.toFixed(1).padStart(14),
    leer.toFixed(1).padStart(10),
  );
};
console.log("formato        bytes  escribir (µs)  leer (µs)");
fila(
  "JSON",
  enJson.length,
  medir(() => Buffer.from(JSON.stringify(inventario), "utf8")),
  medir(() => JSON.parse(enJson.toString("utf8")) as unknown),
);
fila(
  "Protobuf",
  enProto.length,
  medir(() => Inventario.encode(Inventario.fromObject(inventario)).finish()),
  medir(() => Inventario.toObject(Inventario.decode(enProto))),
);
