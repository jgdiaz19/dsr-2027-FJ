package mx.uv.dsr.prestamos;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.Map;

/** Envía movimientos a otro proceso por un pipe y recoge su resumen por otro. */
public final class Auditoria {
  /** El proceso hijo falló, no terminó a tiempo o escribió algo que no se entiende. */
  public static final class AuditoriaFallida extends IOException {
    private static final long serialVersionUID = 1L;

    public AuditoriaFallida(String mensaje) {
      super(mensaje);
    }
  }

  private final List<String> comando;
  private final Duration limite;

  /** Usa el proceso {@link Auditor}, con cinco segundos de límite. */
  public Auditoria() {
    this(comandoAuditor(), Duration.ofSeconds(5));
  }

  /** Permite indicar otro comando y otro límite; lo usan las pruebas. */
  public Auditoria(List<String> comando, Duration limite) {
    this.comando = List.copyOf(comando);
    this.limite = limite;
  }

  /**
   * Inicia el proceso, le escribe los movimientos (uno por línea), cierra su entrada, lee el
   * resumen y espera a que termine.
   *
   * @return cantidad por tipo de movimiento, por ejemplo {PRESTAMO=2, DEVOLUCION=1}
   * @throws AuditoriaFallida si el código de salida no es 0 o si se rebasa el límite; en ese caso
   *     el proceso hijo no debe quedar en ejecución
   */
  public Map<String, Integer> auditar(List<String> movimientos)
      throws IOException, InterruptedException {
    throw new UnsupportedOperationException(
        "pendiente: %d movimientos, %s, %s".formatted(movimientos.size(), comando, limite));
  }

  /**
   * Comando que ejecuta {@link Auditor} con el mismo Java y las mismas clases que este programa.
   */
  static List<String> comandoAuditor() {
    try {
      var clases =
          Path.of(Auditor.class.getProtectionDomain().getCodeSource().getLocation().toURI());
      var java = Path.of(System.getProperty("java.home"), "bin", "java");
      return List.of(java.toString(), "-cp", clases.toString(), Auditor.class.getName());
    } catch (URISyntaxException e) {
      throw new IllegalStateException(e);
    }
  }
}
