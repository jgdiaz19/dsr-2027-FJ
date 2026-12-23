// Revisa los requisitos mínimos que se pueden comprobar de forma automática.
// Uso: npm run verificar -- --entregable 1|2|3
// Un resultado sin pendientes no es una calificación: la rúbrica evalúa el contenido.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { parse } from "yaml";

interface Servicio {
  build?: unknown;
  healthcheck?: unknown;
  environment?: Record<string, unknown> | string[];
}
interface Operacion {
  responses?: Record<string, unknown>;
}

const { values } = parseArgs({ options: { entregable: { type: "string", default: "1" } } });
const entregable = Number(values.entregable);
if (![1, 2, 3].includes(entregable)) {
  console.error("Uso: npm run verificar -- --entregable 1|2|3");
  process.exit(2);
}

const leer = (ruta: string): string => (existsSync(ruta) ? readFileSync(ruta, "utf8") : "");
const archivos = execFileSync("git", ["ls-files"], { encoding: "utf8" }).split("\n");

const compose = parse(leer("compose.yaml")) as { services?: Record<string, Servicio> } | null;
const propios = Object.entries(compose?.services ?? {}).filter(([, s]) => s.build !== undefined);

const LENGUAJES: Record<string, string> = {
  ts: "TypeScript",
  js: "JavaScript",
  java: "Java",
  kt: "Kotlin",
  py: "Python",
  go: "Go",
  cs: "C#",
  rs: "Rust",
};
const lenguajes = new Set(
  archivos
    .filter((a) => /^servicio[^/]*\//.test(a) && !/test/i.test(a))
    .map((a) => LENGUAJES[a.split(".").at(-1) ?? ""])
    .filter((l) => l !== undefined),
);

const api = parse(leer("contratos/api.openapi.yaml")) as {
  paths?: Record<string, Record<string, Operacion>>;
} | null;
const METODOS = ["get", "post", "put", "patch", "delete"];
const operaciones = Object.entries(api?.paths ?? {})
  .filter(([ruta]) => ruta !== "/v1/estado")
  .flatMap(([ruta, metodos]) =>
    Object.entries(metodos)
      .filter(([m]) => METODOS.includes(m))
      .map(([m, o]) => ({ nombre: `${m.toUpperCase()} ${ruta}`, estados: o.responses ?? {} })),
  );
const sinErrores = operaciones.filter((o) => !Object.keys(o.estados).some((e) => /^4/.test(e)));

const llamadas = [
  ...archivos
    .filter((a) => a.endsWith(".proto"))
    .map(leer)
    .join("\n")
    .matchAll(/^\s*rpc\s+(\w+)/gm),
]
  .map((m) => m[1])
  .filter((n) => n !== "Revisar");

/** Variables con nombre de secreto cuyo valor está escrito en compose.yaml en lugar de venir de .env. */
const secretosEscritos = Object.entries(compose?.services ?? {}).flatMap(([nombre, s]) => {
  const pares = Array.isArray(s.environment)
    ? s.environment.map((v) => v.split(/=(.*)/s))
    : Object.entries(s.environment ?? {});
  return pares
    .filter(([k, v]) => /SECRE|CLAVE|PASS|TOKEN|KEY/i.test(k) && !String(v).includes("${"))
    .map(([k]) => `${nombre}.${k}`);
});

const completo = (ruta: string): [boolean, string] => {
  const texto = leer(ruta);
  if (!texto) return [false, "no existe"];
  const faltan = texto.split("PENDIENTE").length - 1;
  return [faltan === 0, faltan === 0 ? "completo" : `${String(faltan)} partes marcadas PENDIENTE`];
};
const decisiones = archivos.filter(
  (a) => /^docs\/decisiones\/\d.*\.md$/.test(a) && completo(a)[0],
).length;

// [desde qué entregable se pide, requisito, cumple, detalle]
type Revision = [number, string, boolean, string];
const documento = (desde: number, ruta: string): Revision => [desde, ruta, ...completo(ruta)];
const lista = (xs: string[]): string => (xs.length > 0 ? xs.join(", ") : "ninguno");

const revisiones: Revision[] = [
  [
    1,
    "Tres servicios propios en compose.yaml",
    propios.length >= 3,
    lista(propios.map(([n]) => n)),
  ],
  [1, "Dos lenguajes en carpetas servicio-*", lenguajes.size >= 2, lista([...lenguajes])],
  [
    1,
    "Cada servicio propio tiene healthcheck",
    propios.length > 0 && propios.every(([, s]) => s.healthcheck !== undefined),
    `faltan: ${lista(propios.filter(([, s]) => s.healthcheck === undefined).map(([n]) => n))}`,
  ],
  [
    1,
    "OpenAPI con 4 operaciones o más, además del estado",
    operaciones.length >= 4,
    `${String(operaciones.length)} operaciones`,
  ],
  [
    1,
    "Cada operación describe algún error 4xx",
    operaciones.length > 0 && sinErrores.length === 0,
    `faltan: ${lista(sinErrores.map((o) => o.nombre))}`,
  ],
  [
    1,
    "Una llamada gRPC propia",
    llamadas.length >= 1,
    lista(llamadas.filter((n) => n !== undefined)),
  ],
  [
    1,
    "Integración continua",
    archivos.some((a) => a.startsWith(".github/workflows/")),
    ".github/workflows/",
  ],
  [1, "El archivo .env no está en Git", !archivos.includes(".env"), "ver .gitignore"],
  [
    1,
    "Ningún secreto escrito en compose.yaml",
    secretosEscritos.length === 0,
    lista(secretosEscritos),
  ],
  documento(1, "docs/propuesta.md"),
  documento(1, "docs/arquitectura.md"),
  documento(1, "contratos/avisos.md"),
  [
    1,
    "Dos decisiones de arquitectura o más",
    decisiones >= 2,
    `${String(decisiones)} completas en docs/decisiones/`,
  ],
  documento(2, "docs/prueba-cruzada.md"),
  documento(3, "docs/fallas.md"),
  documento(3, "docs/reporte.md"),
  documento(3, "docs/bitacora-ia.md"),
  documento(3, "README.md"),
];

const pedidas = revisiones.filter(([desde]) => desde <= entregable);
for (const [, nombre, cumple, detalle] of pedidas) {
  console.log(`${cumple ? "cumple   " : "pendiente"}  ${nombre} (${detalle})`);
}
const cumplidas = pedidas.filter(([, , cumple]) => cumple).length;
console.log(
  `\nEntregable ${String(entregable)}: ${String(cumplidas)} de ${String(pedidas.length)}`,
);
process.exitCode = cumplidas === pedidas.length ? 0 : 1;
