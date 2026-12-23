package mx.uv.dsr.interno;

import io.grpc.Grpc;
import io.grpc.InsecureServerCredentials;
import io.grpc.Server;
import io.grpc.protobuf.services.ProtoReflectionServiceV1;
import java.io.IOException;
import java.util.concurrent.Executors;

/** Publica el servicio interno por gRPC. */
public final class ServidorInterno {
  private ServidorInterno() {}

  public static void main(String[] args) throws IOException, InterruptedException {
    int puerto = Integer.parseInt(System.getenv().getOrDefault("PUERTO", "50051"));
    // Sin cifrado: es la red privada de Compose. En producción se usa TLS.
    Server servidor =
        Grpc.newServerBuilderForPort(puerto, InsecureServerCredentials.create())
            .executor(Executors.newVirtualThreadPerTaskExecutor())
            .addService(new ServicioInterno())
            .addService(ProtoReflectionServiceV1.newInstance())
            .build()
            .start();
    IO.println("Servicio interno en marcha");
    Runtime.getRuntime().addShutdownHook(new Thread(servidor::shutdown));
    servidor.awaitTermination();
  }
}
