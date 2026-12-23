package mx.uv.dsr.grpc;

import io.grpc.Grpc;
import io.grpc.InsecureServerCredentials;
import io.grpc.Server;
import io.grpc.protobuf.services.ProtoReflectionServiceV1;
import java.io.IOException;
import java.time.Clock;
import java.util.Map;
import java.util.concurrent.Executors;

/** Publica el servicio de préstamos. Viene dado. */
public final class ServidorPrestamos {
  private ServidorPrestamos() {}

  public static void main(String[] args) throws IOException, InterruptedException {
    int puerto = Integer.parseInt(System.getenv().getOrDefault("PUERTO", "50051"));
    var inventario =
        new Inventario(
            Map.of("978000000008", 1, "978000000014", 2, "978000000024", 0),
            Clock.systemDefaultZone());
    // Sin cifrado: es una red de laboratorio. En producción se usa TLS.
    Server servidor =
        Grpc.newServerBuilderForPort(puerto, InsecureServerCredentials.create())
            .executor(Executors.newVirtualThreadPerTaskExecutor())
            .addService(new ServicioPrestamos(inventario))
            // Permite que herramientas como grpcurl descubran el contrato.
            .addService(ProtoReflectionServiceV1.newInstance())
            .build()
            .start();
    IO.println("Sede Norte atiende gRPC en el puerto " + puerto);
    Runtime.getRuntime().addShutdownHook(new Thread(servidor::shutdown));
    servidor.awaitTermination();
  }
}
