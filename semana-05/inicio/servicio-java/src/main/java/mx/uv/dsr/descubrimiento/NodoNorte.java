package mx.uv.dsr.descubrimiento;

import java.io.IOException;
import java.net.DatagramPacket;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.MulticastSocket;
import java.net.NetworkInterface;
import java.nio.charset.StandardCharsets;
import java.time.Instant;

/**
 * La sede Norte, escrita en Java, participa en el mismo grupo que las sedes en TypeScript. Viene
 * dada.
 *
 * <p>Muestra que el contrato es el formato del datagrama y no el lenguaje. Al recibir SIGTERM
 * (docker compose stop) se despide; con SIGKILL (docker compose kill) desaparece sin avisar.
 */
public final class NodoNorte {
  private static final long ARRANQUE = Instant.now().getEpochSecond();

  private final MulticastSocket socket;
  private final InetSocketAddress grupo;
  private long secuencia;

  private NodoNorte(MulticastSocket socket, InetSocketAddress grupo) {
    this.socket = socket;
    this.grupo = grupo;
  }

  private synchronized void anunciar(String tipo) throws IOException {
    secuencia++;
    String texto = "SEDES/1 %s norte 7070 %d %d".formatted(tipo, ARRANQUE, secuencia);
    byte[] datos = texto.getBytes(StandardCharsets.UTF_8);
    socket.send(new DatagramPacket(datos, datos.length, grupo));
  }

  private void escuchar() {
    var paquete = new DatagramPacket(new byte[512], 512);
    try {
      while (true) {
        paquete.setLength(512);
        socket.receive(paquete);
        var texto = new String(paquete.getData(), 0, paquete.getLength(), StandardCharsets.UTF_8);
        System.out.println(paquete.getAddress().getHostAddress() + "  " + texto);
      }
    } catch (IOException e) {
      System.out.println("fin de la escucha: " + e.getMessage());
    }
  }

  /** Se une al grupo, escucha en un hilo virtual y se anuncia cada segundo. */
  public static void main(String[] args) throws IOException, InterruptedException {
    String[] destino = System.getenv().getOrDefault("GRUPO", "239.255.42.99:4299").split(":");
    var grupo =
        new InetSocketAddress(InetAddress.getByName(destino[0]), Integer.parseInt(destino[1]));
    try (var socket = new MulticastSocket(grupo.getPort())) {
      socket.setTimeToLive(1);
      socket.joinGroup(grupo, NetworkInterface.getByInetAddress(InetAddress.getLocalHost()));
      var nodo = new NodoNorte(socket, grupo);
      Runtime.getRuntime().addShutdownHook(new Thread(nodo::despedirse));
      Thread.startVirtualThread(nodo::escuchar);
      while (true) {
        nodo.anunciar("AQUI");
        Thread.sleep(1000);
      }
    }
  }

  private void despedirse() {
    try {
      anunciar("ADIOS");
    } catch (IOException e) {
      System.err.println("no se pudo enviar el ADIOS: " + e.getMessage());
    }
  }
}
