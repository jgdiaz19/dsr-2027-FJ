package mx.uv.dsr.disponibilidad;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Map;

/**
 * Servidor de DISP/1. Esta versión responde bien a un cliente, pero atiende uno a la vez, espera
 * sin límite y acepta líneas de cualquier tamaño. Tu tarea es corregir las tres cosas.
 */
public final class ServidorDisponibilidad {
  /** Tamaño máximo de una línea, en bytes, sin contar el fin de línea. */
  static final int MAXIMO_LINEA = 1024;

  private final Protocolo protocolo;
  private final Duration inactividad;

  ServidorDisponibilidad(Protocolo protocolo, Duration inactividad) {
    this.protocolo = protocolo;
    this.inactividad = inactividad;
  }

  public static void main(String[] args) throws IOException {
    int puerto = Integer.parseInt(variable("PUERTO", "7070"));
    var inactividad = Duration.ofMillis(Long.parseLong(variable("INACTIVIDAD_MS", "30000")));
    var ejemplares = Map.of("978000000008", 1, "978000000014", 2, "978000000024", 0);
    var protocolo = new Protocolo(variable("SEDE", "norte"), ejemplares);
    try (var escucha = new ServerSocket(puerto)) {
      IO.println("Disponibilidad en el puerto " + puerto);
      new ServidorDisponibilidad(protocolo, inactividad).aceptar(escucha);
    }
  }

  /** Acepta clientes mientras el socket de escucha esté abierto. */
  void aceptar(ServerSocket escucha) throws IOException {
    while (!escucha.isClosed()) {
      Socket cliente = escucha.accept();
      conversar(cliente);
    }
  }

  /** Atiende una conexión completa y la cierra. */
  private void conversar(Socket cliente) {
    try (cliente) {
      var utf8 = StandardCharsets.UTF_8;
      var entrada = new BufferedReader(new InputStreamReader(cliente.getInputStream(), utf8));
      var salida = cliente.getOutputStream();
      for (String linea = entrada.readLine(); linea != null; linea = entrada.readLine()) {
        var respuesta = protocolo.atender(linea);
        salida.write(respuesta.texto().getBytes(utf8));
        if (respuesta.cerrar()) {
          return;
        }
      }
    } catch (IOException e) {
      IO.println("Conexión interrumpida: " + e.getMessage() + " (límite: " + inactividad + ")");
    }
  }

  private static String variable(String nombre, String porOmision) {
    return System.getenv().getOrDefault(nombre, porOmision);
  }
}
