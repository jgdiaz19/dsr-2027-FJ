package mx.uv.dsr.grpc;

import java.time.Clock;
import java.time.LocalDate;
import java.util.Map;
import java.util.OptionalInt;
import java.util.SortedMap;
import java.util.TreeMap;

/**
 * Ejemplares de la sede. Viene dado: úsalo sin cambiarlo.
 *
 * <p>No protege sus datos: quien lo comparte entre hilos debe coordinar el acceso.
 */
public final class Inventario {
  private static final int DIAS_DE_PRESTAMO = 14;

  private final SortedMap<String, Integer> disponibles;
  private final Clock reloj;
  private int ultimoFolio;

  public Inventario(Map<String, Integer> ejemplares, Clock reloj) {
    this.disponibles = new TreeMap<>(ejemplares);
    this.reloj = reloj;
  }

  /** Ejemplares disponibles, o vacío si el libro no está registrado. */
  public OptionalInt consultar(String isbn) {
    Integer cantidad = disponibles.get(isbn);
    return cantidad == null ? OptionalInt.empty() : OptionalInt.of(cantidad);
  }

  /**
   * Descuenta un ejemplar y devuelve el folio. Antes comprueba con {@link #consultar} que haya uno.
   */
  public String descontar(String isbn) {
    int cantidad = disponibles.getOrDefault(isbn, 0);
    int folio = ultimoFolio + 1;
    esperarAlDisco();
    disponibles.put(isbn, cantidad - 1);
    ultimoFolio = folio;
    return "N-" + folio;
  }

  /** Fecha límite de un préstamo que se registra hoy. */
  public LocalDate vencimiento() {
    return LocalDate.now(reloj).plusDays(DIAS_DE_PRESTAMO);
  }

  /** Copia de los ejemplares, ordenada por isbn. */
  public SortedMap<String, Integer> todos() {
    return new TreeMap<>(disponibles);
  }

  /** Escribir en una base de datos toma tiempo, y durante ese tiempo otro hilo puede entrar. */
  private static void esperarAlDisco() {
    try {
      Thread.sleep(3);
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
  }
}
