// La sede Norte, en Java, consulta el catálogo de Centro. Viene dado: no lo cambies.
// Uso:  java cliente/ClienteCatalogo.java [http://localhost:8080]
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse.BodyHandlers;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

public class ClienteCatalogo {
    public static void main(String[] args) throws Exception {
        String base = args.length > 0 ? args[0] : "http://localhost:8080";
        var cliente = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();
        for (String ruta : new String[] {"/salud", "/libros/9780307474728", "/libros/0000000000000"}) {
            var peticion = HttpRequest.newBuilder(URI.create(base + ruta)).timeout(Duration.ofSeconds(3)).build();
            var respuesta = cliente.send(peticion, BodyHandlers.ofByteArray());
            System.out.println(respuesta.statusCode() + " " + ruta);
            System.out.println("    " + new String(respuesta.body(), StandardCharsets.UTF_8));
        }
    }
}
