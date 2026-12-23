// Tipos y errores de JSON-RPC 2.0. Vienen dados: úsalos, pero no los cambies.

export type Id = string | number | null;

/** Error que viaja en el mensaje: { code, message, data? }. */
export class ErrorRpc extends Error {
  override readonly name = "ErrorRpc";
  readonly codigo: number;
  readonly datos: unknown;

  constructor(codigo: number, mensaje: string, datos?: unknown) {
    super(mensaje);
    this.codigo = codigo;
    this.datos = datos;
  }
}

/** No llegó una respuesta: no se sabe si el procedimiento se ejecutó. */
export class SinRespuesta extends Error {
  override readonly name = "SinRespuesta";
}

export const TEXTO_INVALIDO = -32700;
export const PETICION_INVALIDA = -32600;
export const METODO_DESCONOCIDO = -32601;
export const PARAMETROS_INVALIDOS = -32602;
export const ERROR_INTERNO = -32603;

/** Un procedimiento recibe los parámetros sin validar y devuelve su resultado. */
export type Procedimiento = (params: unknown) => unknown;
export type Procedimientos = ReadonlyMap<string, Procedimiento>;

/** Envía un texto y devuelve la respuesta, o undefined si llegó vacía. Lanza un error si la red falla. */
export type Transporte = (texto: string, senal: AbortSignal) => Promise<string | undefined>;

export const esObjeto = (dato: unknown): dato is Record<string, unknown> =>
  typeof dato === "object" && dato !== null && !Array.isArray(dato);
