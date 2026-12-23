package mx.uv.dsr.prestamos;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.TreeMap;

/**
 * Proceso hijo: lee movimientos por su entrada estándar y escribe un resumen por su salida. Viene
 * dado: no lo cambies.
 *
 * <p>Cada línea es «PRESTAMO ejemplar» o «DEVOLUCION ejemplar». Al terminar la entrada escribe una
 * línea «tipo=cantidad» por tipo, en orden alfabético. Con una línea desconocida termina con código
 * 2.
 */
public final class Auditor {
  private Auditor() {}

  public static void main(String[] args) throws IOException {
    var conteo = new TreeMap<String, Integer>();
    var entrada = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
    for (String linea = entrada.readLine(); linea != null; linea = entrada.readLine()) {
      String tipo = linea.split(" ", 2)[0];
      if (!tipo.equals("PRESTAMO") && !tipo.equals("DEVOLUCION")) {
        System.err.println("línea desconocida: " + linea);
        System.exit(2);
      }
      conteo.merge(tipo, 1, Integer::sum);
    }
    conteo.forEach((tipo, cantidad) -> System.out.println(tipo + "=" + cantidad));
  }
}
