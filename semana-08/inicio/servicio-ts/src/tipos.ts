// Tipos de la pasarela. Vienen dados.

export interface Multa {
  folio: string;
  concepto: string;
  monto: number;
  /** AAAA-MM-DD */
  fecha: string;
}

export interface Adeudo {
  matricula: string;
  nombre: string;
  total: number;
  multas: Multa[];
}

/** El sistema de adeudos respondió con un elemento Fault. */
export class FallaSoap extends Error {
  override readonly name = "FallaSoap";
  /** El texto del elemento «codigo»: MATRICULA_NO_EXISTE, INTERNO… */
  readonly codigo: string;

  constructor(codigo: string, mensaje: string) {
    super(mensaje);
    this.codigo = codigo;
  }
}

export interface Credencial {
  sistema: string;
  clave: string;
}

export interface Configuracion {
  /** Dirección del sistema SOAP, por ejemplo http://localhost:8090/adeudos */
  adeudos: string;
  /** Dirección del catálogo, por ejemplo http://localhost:3001 */
  catalogo: string;
  credencial: Credencial;
  esperaMs: number;
}

export interface Peticion {
  metodo: string;
  ruta: string;
  /** Valor de X-Id-Peticion, si el cliente lo envió. */
  id?: string | undefined;
}

export interface Respuesta {
  estado: number;
  encabezados: Record<string, string>;
  cuerpo: string;
}
