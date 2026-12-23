// Traducción entre SOAP y los tipos de la pasarela. Aquí va tu código.
import type { Adeudo, Credencial } from "./tipos.ts";

/** Sobre SOAP 1.1 para ConsultarAdeudo. Los textos se escapan: vienen de fuera. */
export function crearSobre(matricula: string, credencial: Credencial): string {
  throw new Error(`pendiente: sobre para ${matricula} de ${credencial.sistema}`);
}

/**
 * Interpreta la respuesta del sistema. Lanza FallaSoap si trae un Fault, y Error si el texto no es el
 * que describe el WSDL.
 */
export function leerRespuesta(xml: string): Adeudo {
  throw new Error(`pendiente: leer ${String(xml.length)} caracteres`);
}
