package mx.uv.dsr.prestamos;

import java.time.Duration;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.ThreadLocalRandom;
import java.util.concurrent.atomic.AtomicInteger;

/** Demostración: varios mostradores prestan el mismo ejemplar a la vez. Viene dada. */
public final class Mostradores {
  private Mostradores() {}

  /** Uso: Mostradores [mostradores] [rondas]. */
  public static void main(String[] args) throws InterruptedException {
    int mostradores = args.length > 0 ? Integer.parseInt(args[0]) : 8;
    int rondas = args.length > 1 ? Integer.parseInt(args[1]) : 20;
    int fallidas = 0;
    for (int ronda = 1; ronda <= rondas; ronda++) {
      int entregas = competir(mostradores);
      if (entregas != 1) {
        fallidas++;
        IO.println("Ronda %d: %d entregas de E-014-1".formatted(ronda, entregas));
      }
    }
    IO.println("Rondas con error: %d de %d".formatted(fallidas, rondas));
  }

  /** Todos piden el mismo ejemplar; devuelve cuántos lo recibieron. */
  static int competir(int mostradores) throws InterruptedException {
    var registro = new RegistroPrestamos(Mostradores::consultar);
    var salida = new CountDownLatch(1);
    var entregas = new AtomicInteger();
    try (var hilos = Executors.newVirtualThreadPerTaskExecutor()) {
      for (int i = 0; i < mostradores; i++) {
        String matricula = "S2400000" + i;
        hilos.submit(() -> {
          salida.await();
          if (registro.prestar("E-014-1", matricula)) {
            entregas.incrementAndGet();
          }
          return null;
        });
      }
      salida.countDown();
    }
    return entregas.get();
  }

  /** A veces la respuesta ya se conoce y a veces hay que esperar 1 ms: el resultado varía. */
  private static void consultar() {
    if (ThreadLocalRandom.current().nextInt(4) > 0) {
      return;
    }
    try {
      Thread.sleep(Duration.ofMillis(1));
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
  }
}
