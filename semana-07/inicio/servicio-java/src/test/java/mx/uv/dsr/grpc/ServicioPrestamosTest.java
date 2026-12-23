package mx.uv.dsr.grpc;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import io.grpc.ManagedChannel;
import io.grpc.Server;
import io.grpc.Status;
import io.grpc.StatusRuntimeException;
import io.grpc.inprocess.InProcessChannelBuilder;
import io.grpc.inprocess.InProcessServerBuilder;
import java.io.IOException;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.Map;
import java.util.concurrent.Executors;
import mx.uv.dsr.grpc.v1.ConsultarRequest;
import mx.uv.dsr.grpc.v1.PrestamosGrpc;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

/**
 * Pruebas del servicio con un servidor dentro del mismo proceso: pasan por gRPC, sin abrir puertos.
 */
class ServicioPrestamosTest {
  private static final Clock HOY =
      Clock.fixed(Instant.parse("2027-04-13T15:00:00Z"), ZoneOffset.UTC);

  private Server servidor;
  private ManagedChannel canal;
  private PrestamosGrpc.PrestamosBlockingStub sede;

  @BeforeEach
  void levantar() throws IOException {
    var inventario = new Inventario(Map.of("8", 1, "14", 2, "24", 0), HOY);
    String nombre = InProcessServerBuilder.generateName();
    servidor =
        InProcessServerBuilder.forName(nombre)
            .executor(Executors.newVirtualThreadPerTaskExecutor())
            .addService(new ServicioPrestamos(inventario))
            .build()
            .start();
    canal = InProcessChannelBuilder.forName(nombre).build();
    sede = PrestamosGrpc.newBlockingStub(canal);
  }

  @AfterEach
  void apagar() {
    canal.shutdownNow();
    servidor.shutdownNow();
  }

  // Estos dos casos sirven de ejemplo y cuentan. Agrega los tuyos.
  @Test
  @DisplayName("informa los ejemplares disponibles")
  void informaDisponibles() {
    assertEquals(2, sede.consultar(consulta("14")).getDisponibles());
  }

  @Test
  @DisplayName("distingue un libro no registrado")
  void distingueNoRegistrado() {
    assertEquals(Status.Code.NOT_FOUND, codigo(() -> sede.consultar(consulta("99"))));
  }

  private static ConsultarRequest consulta(String isbn) {
    return ConsultarRequest.newBuilder().setIsbn(isbn).build();
  }

  /** Código de estado con el que termina una llamada que debe fallar. */
  private static Status.Code codigo(Runnable llamada) {
    return assertThrows(StatusRuntimeException.class, llamada::run).getStatus().getCode();
  }
}
