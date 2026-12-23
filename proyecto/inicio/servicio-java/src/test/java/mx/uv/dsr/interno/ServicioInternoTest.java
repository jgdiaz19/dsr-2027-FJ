package mx.uv.dsr.interno;

import static org.junit.jupiter.api.Assertions.assertEquals;

import io.grpc.ManagedChannel;
import io.grpc.Server;
import io.grpc.inprocess.InProcessChannelBuilder;
import io.grpc.inprocess.InProcessServerBuilder;
import java.io.IOException;
import mx.uv.dsr.interno.v1.InternoGrpc;
import mx.uv.dsr.interno.v1.RevisarRequest;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

/** Pruebas con un servidor dentro del mismo proceso: pasan por gRPC, sin abrir puertos. */
class ServicioInternoTest {
  private Server servidor;
  private ManagedChannel canal;

  @BeforeEach
  void levantar() throws IOException {
    String nombre = InProcessServerBuilder.generateName();
    servidor =
        InProcessServerBuilder.forName(nombre).addService(new ServicioInterno()).build().start();
    canal = InProcessChannelBuilder.forName(nombre).build();
  }

  @AfterEach
  void apagar() {
    canal.shutdownNow();
    servidor.shutdownNow();
  }

  @Test
  @DisplayName("responde a la revisión de la API")
  void responde() {
    var interno = InternoGrpc.newBlockingStub(canal);
    assertEquals("interno", interno.revisar(RevisarRequest.getDefaultInstance()).getServicio());
  }
}
