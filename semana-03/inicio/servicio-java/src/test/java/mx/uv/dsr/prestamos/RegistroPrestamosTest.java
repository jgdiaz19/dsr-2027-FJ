package mx.uv.dsr.prestamos;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.Optional;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class RegistroPrestamosTest {
  /** Espera entre la revisión y el registro: hace visible la condición de carrera. */
  static void consultaLenta() {
    try {
      Thread.sleep(Duration.ofMillis(20));
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
  }

  // Este caso sirve de ejemplo y cuenta como el primero. Agrega los tuyos.
  @Test
  @DisplayName("presta un ejemplar libre")
  void prestaUnEjemplarLibre() {
    var registro = new RegistroPrestamos(() -> {});
    assertTrue(registro.prestar("E-014-1", "S24000001"));
    assertEquals(Optional.of("S24000001"), registro.quienTiene("E-014-1"));
  }
}
