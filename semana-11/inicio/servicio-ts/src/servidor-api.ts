// Une las piezas y publica la API. Viene dado.
import { crearApi } from "./api.ts";
import { consultarTitulo } from "./catalogo.ts";
import { Cortacircuitos } from "./cortacircuitos.ts";
import { crearDatos } from "./datos.ts";
import { identificar } from "./identidad.ts";
import { Limitador } from "./limitador.ts";

const secreto = new TextEncoder().encode(process.env["SECRETO"]);
const catalogo = process.env["CATALOGO"] ?? "http://localhost:3001";
const circuito = new Cortacircuitos({ fallas: 3, pausaMs: 5000 });

const api = crearApi({
  datos: crearDatos(),
  identificar: (autorizacion) => identificar(autorizacion, secreto),
  titulo: (isbn) => circuito.ejecutar(() => consultarTitulo(catalogo, isbn)),
  limitador: new Limitador(Number(process.env["LIMITE"] ?? 20), 10_000),
});
api.addHook("onResponse", (peticion, respuesta, listo) => {
  const ms = respuesta.elapsedTime.toFixed(0);
  console.log(
    `${peticion.method} ${peticion.url} → ${String(respuesta.statusCode)} en ${ms} ms, circuito ${circuito.estado}`,
  );
  listo();
});

await api.listen({ port: Number(process.env["PUERTO"] ?? 3000), host: "0.0.0.0" });
process.on("SIGTERM", () => void api.close());
