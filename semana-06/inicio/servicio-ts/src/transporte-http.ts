// Transporte por HTTP. Viene dado. El resguardo no sabe que los mensajes viajan por HTTP.
import type { Transporte } from "./rpc.ts";

export const porHttp =
  (url: string): Transporte =>
  async (texto, senal) => {
    const respuesta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: texto,
      signal: senal,
    });
    if (!respuesta.ok) throw new Error(`HTTP ${String(respuesta.status)}`);
    const cuerpo = await respuesta.text();
    return cuerpo === "" ? undefined : cuerpo;
  };
