// Un proceso que atiende señales. Uso:  java Senales.java
// En otra terminal:  kill -TERM <pid>   o   kill -KILL <pid>
void main() throws InterruptedException {
    long pid = ProcessHandle.current().pid();
    Runtime.getRuntime().addShutdownHook(new Thread(() -> {
        IO.println("Señal recibida: se guardan los préstamos pendientes y se termina");
    }));
    for (int turno = 1; ; turno++) {
        IO.println("Mostrador en servicio, proceso " + pid + ", turno " + turno);
        Thread.sleep(2000);
    }
}
