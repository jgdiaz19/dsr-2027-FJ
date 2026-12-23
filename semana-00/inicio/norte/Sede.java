// Sede Norte (Java). Responde lo mismo que las demás, aunque esté escrita en otro lenguaje.
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class Sede {
    public static void main(String[] args) throws IOException {
        int puerto = Integer.parseInt(System.getenv().getOrDefault("PUERTO", "8080"));
        HttpServer servidor = HttpServer.create(new InetSocketAddress("0.0.0.0", puerto), 0);
        servidor.createContext("/", peticion -> {
            boolean conocida = peticion.getRequestURI().getPath().equals("/salud");
            String json = conocida
                ? "{\"sede\":\"norte\",\"estado\":\"ok\"}\n"
                : "{\"error\":\"ruta desconocida\"}\n";
            byte[] cuerpo = json.getBytes(StandardCharsets.UTF_8);
            peticion.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
            peticion.sendResponseHeaders(conocida ? 200 : 404, cuerpo.length);
            try (var salida = peticion.getResponseBody()) {
                salida.write(cuerpo);
            }
        });
        servidor.start();
        System.out.println("Sede Norte escucha en el puerto " + puerto);
    }
}
