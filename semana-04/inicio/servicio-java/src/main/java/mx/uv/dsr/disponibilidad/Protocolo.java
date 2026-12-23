package mx.uv.dsr.disponibilidad;

import java.util.Map;
import java.util.TreeMap;

/** Reglas de DISP/1 para una línea ya completa. Viene dado: no lo cambies. */
public final class Protocolo {
  /** Texto que se envía (con sus saltos de línea) y si después se cierra la conexión. */
  public record Respuesta(String texto, boolean cerrar) {}

  private final String sede;
  private final Map<String, Integer> ejemplares;

  public Protocolo(String sede, Map<String, Integer> ejemplares) {
    this.sede = sede;
    this.ejemplares = new TreeMap<>(ejemplares);
  }

  public Respuesta atender(String linea) {
    String[] partes = linea.strip().split(" +");
    String orden = partes.length + " " + partes[0];
    return switch (orden) {
      case "2 HOLA" -> sigue("OK DISP/1 " + sede);
      case "2 DISPONIBLE" -> disponible(partes[1]);
      case "1 LISTA" -> lista();
      case "1 ADIOS" -> new Respuesta("OK hasta luego\n", true);
      default -> sigue("ERROR 400 petición desconocida");
    };
  }

  public Respuesta lineaDemasiadoLarga() {
    return new Respuesta("ERROR 413 línea demasiado larga\n", true);
  }

  public Respuesta inactividad() {
    return new Respuesta("ERROR 408 tiempo de inactividad agotado\n", true);
  }

  private Respuesta disponible(String isbn) {
    Integer cantidad = ejemplares.get(isbn);
    return sigue(cantidad == null ? "ERROR 404 libro no registrado" : "OK " + cantidad);
  }

  private Respuesta lista() {
    var texto = new StringBuilder("OK " + ejemplares.size());
    ejemplares.forEach((isbn, n) -> texto.append('\n').append(isbn).append(' ').append(n));
    return sigue(texto.toString());
  }

  private static Respuesta sigue(String texto) {
    return new Respuesta(texto + "\n", false);
  }
}
