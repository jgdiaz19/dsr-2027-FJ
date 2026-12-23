// Cliente gRPC del servicio interno: agrega aquí las llamadas de tu contrato.
import { fileURLToPath } from "node:url";
import * as grpc from "@grpc/grpc-js";
import { loadSync } from "@grpc/proto-loader";

export interface Interno {
  /** Comprueba que el servicio interno responde antes de `limite`. */
  revisar(limite: Date): Promise<{ servicio: string }>;
  cerrar(): void;
}

type Unaria = (
  peticion: unknown,
  opciones: grpc.CallOptions,
  fin: (error: grpc.ServiceError | null, respuesta: unknown) => void,
) => void;

const CONTRATO = fileURLToPath(new URL("../../contratos/interno.proto", import.meta.url));

export function conectar(direccion: string): Interno {
  const paquete = grpc.loadPackageDefinition(loadSync(CONTRATO, { defaults: true })) as unknown as {
    proyecto: { interno: { v1: { Interno: grpc.ServiceClientConstructor } } };
  };
  const cliente = new paquete.proyecto.interno.v1.Interno(
    direccion,
    // Red privada de Compose. En producción se usa TLS.
    grpc.credentials.createInsecure(),
    { "grpc.max_reconnect_backoff_ms": 1000 },
  );

  /** Toda llamada lleva un plazo: sin él, una falla de la red se convierte en una espera sin fin. */
  const llamar = <T>(metodo: string, peticion: unknown, limite: Date): Promise<T> =>
    new Promise((listo, falla) => {
      (cliente[metodo] as Unaria).call(cliente, peticion, { deadline: limite }, (error, r) => {
        if (error) falla(error);
        else listo(r as T);
      });
    });

  return {
    revisar: (limite) => llamar("Revisar", {}, limite),
    cerrar: () => {
      cliente.close();
    },
  };
}
