// Conexión con una sede por gRPC. Viene dada: envuelve @grpc/grpc-js para tener promesas y tipos.
import { fileURLToPath } from "node:url";
import * as grpc from "@grpc/grpc-js";
import { loadSync } from "@grpc/proto-loader";

export interface Solicitud {
  idSolicitud: string;
  isbn: string;
  matricula: string;
}

export interface Prestamo {
  folio: string;
  vence: string;
}

export interface Disponibilidad {
  isbn: string;
  disponibles: number;
}

/** Toda falla de una llamada llega como FallaGrpc, con su código de estado. */
export class FallaGrpc extends Error {
  override readonly name = "FallaGrpc";
  readonly codigo: grpc.status;

  constructor(codigo: grpc.status, mensaje: string) {
    super(mensaje);
    this.codigo = codigo;
  }
}

export interface SedeGrpc {
  /** Una petición y una respuesta. `limite` es la hora en que vence el plazo. */
  prestar(solicitud: Solicitud, limite: Date): Promise<Prestamo>;
  /** Una petición y muchas respuestas. */
  listarInventario(limite: Date): AsyncIterable<Disponibilidad>;
  cerrar(): void;
}

const CONTRATO = fileURLToPath(new URL("../../contratos/prestamos.proto", import.meta.url));

/** Constructor del cliente que se genera a partir del contrato. */
export function cargarServicio(): grpc.ServiceClientConstructor {
  const paquete = grpc.loadPackageDefinition(loadSync(CONTRATO, { defaults: true })) as unknown as {
    biblioteca: { prestamos: { v1: { Prestamos: grpc.ServiceClientConstructor } } };
  };
  return paquete.biblioteca.prestamos.v1.Prestamos;
}

type Unaria = (
  peticion: unknown,
  opciones: grpc.CallOptions,
  fin: (error: grpc.ServiceError | null, respuesta: unknown) => void,
) => void;
type Flujo = (peticion: unknown, opciones: grpc.CallOptions) => AsyncIterable<unknown>;

const traducir = (error: unknown): FallaGrpc => {
  const { code, details } = error as grpc.ServiceError;
  return new FallaGrpc(code, details);
};

export function conectar(direccion: string): SedeGrpc {
  const cliente = new (cargarServicio())(direccion, grpc.credentials.createInsecure(), {
    // Los reintentos los decide tu código, no la biblioteca.
    "grpc.enable_retries": 0,
    "grpc.initial_reconnect_backoff_ms": 50,
    "grpc.max_reconnect_backoff_ms": 200,
  });
  const prestar = (cliente["Prestar"] as Unaria).bind(cliente);
  const listar = (cliente["ListarInventario"] as Flujo).bind(cliente);
  return {
    prestar: (solicitud, limite) =>
      new Promise((listo, falla) => {
        prestar(solicitud, { deadline: limite }, (error, respuesta) => {
          if (error) falla(traducir(error));
          else listo(respuesta as Prestamo);
        });
      }),
    async *listarInventario(limite) {
      try {
        yield* listar({}, { deadline: limite }) as AsyncIterable<Disponibilidad>;
      } catch (error) {
        throw traducir(error);
      }
    },
    cerrar: () => {
      cliente.close();
    },
  };
}
