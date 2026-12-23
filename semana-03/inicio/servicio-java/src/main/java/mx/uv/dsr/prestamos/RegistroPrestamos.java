package mx.uv.dsr.prestamos;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * Préstamos abiertos de una sede. Funciona con un solo hilo; con varios, presta dos veces el mismo
 * ejemplar. Tu tarea es corregirlo sin cambiar las firmas públicas.
 */
public final class RegistroPrestamos {
  /** Préstamos abiertos que admite el reglamento por persona. */
  public static final int MAXIMO_ABIERTOS = 3;

  private final Map<String, String> abiertos = new HashMap<>();
  private final Runnable consultaReglamento;
  private int realizados;

  /**
   * Crea un registro vacío.
   *
   * @param consultaReglamento consulta que se hace entre la revisión y el registro. En la
   *     biblioteca tarda unos milisegundos; en las pruebas permite reproducir la condición de
   *     carrera.
   */
  public RegistroPrestamos(Runnable consultaReglamento) {
    this.consultaReglamento = consultaReglamento;
  }

  /** Presta el ejemplar si está libre y la persona tiene menos de tres préstamos abiertos. */
  public boolean prestar(String ejemplar, String matricula) {
    if (abiertos.containsKey(ejemplar) || abiertosDe(matricula) >= MAXIMO_ABIERTOS) {
      return false;
    }
    consultaReglamento.run();
    abiertos.put(ejemplar, matricula);
    realizados = realizados + 1;
    return true;
  }

  /** Cierra el préstamo. Solo procede si quien devuelve es quien tiene el ejemplar. */
  public boolean devolver(String ejemplar, String matricula) {
    if (!matricula.equals(abiertos.get(ejemplar))) {
      return false;
    }
    abiertos.remove(ejemplar);
    return true;
  }

  /** Persona que tiene el ejemplar, si está prestado. */
  public Optional<String> quienTiene(String ejemplar) {
    return Optional.ofNullable(abiertos.get(ejemplar));
  }

  /** Número de préstamos abiertos de una persona. */
  public int abiertosDe(String matricula) {
    return (int) abiertos.values().stream().filter(matricula::equals).count();
  }

  /** Préstamos concedidos desde que se creó el registro, abiertos o ya devueltos. */
  public int realizados() {
    return realizados;
  }
}
