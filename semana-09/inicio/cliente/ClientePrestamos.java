import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;
import java.net.http.HttpResponse.BodyHandlers;
import java.time.Duration;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.regex.Pattern;

/**
 * Usa la API desde otro lenguaje, solo con lo que dice el contrato. Uso: java cliente/ClientePrestamos.java
 */
static final URI BASE = URI.create(System.getenv().getOrDefault("API", "http://localhost:3000"));

static final HttpClient CLIENTE = HttpClient.newHttpClient();

void main() throws Exception {
  var creado = enviar("POST", "/prestamos", "{\"ejemplar\":\"E-014-1\",\"usuario\":3}");
  String ruta = creado.headers().firstValue("Location").orElse("/prestamos/1");
  String etiqueta = creado.headers().firstValue("ETag").orElse("");

  // La fecha llega como texto: cada lenguaje la convierte a su tipo.
  String vence = campo(creado.body(), "vence");
  if (vence != null) {
    IO.println("  faltan " + ChronoUnit.DAYS.between(Instant.now(), Instant.parse(vence)) + " días");
  }

  enviar("GET", ruta, null, "If-None-Match", etiqueta);
  String nueva = "{\"vence\":\"" + Instant.now().plus(Duration.ofDays(20)) + "\"}";
  enviar("PATCH", ruta, nueva, "If-Match", etiqueta);
  enviar("PATCH", ruta, nueva, "If-Match", etiqueta); // con la versión anterior
  enviar("PUT", ruta + "/devolucion", null);
  enviar("PUT", ruta + "/devolucion", null); // repetir no cambia el resultado

  String cursor = null;
  int paginas = 0;
  do {
    var pagina = enviar("GET", "/prestamos?limite=5" + (cursor == null ? "" : "&cursor=" + cursor), null);
    cursor = campo(pagina.body(), "siguiente");
    paginas++;
  } while (cursor != null && paginas < 10);
  IO.println("páginas: " + paginas);
}

static HttpResponse<String> enviar(String metodo, String ruta, String cuerpo, String... encabezados)
    throws Exception {
  var peticion =
      HttpRequest.newBuilder(BASE.resolve(ruta))
          .timeout(Duration.ofSeconds(3))
          .method(metodo, cuerpo == null ? BodyPublishers.noBody() : BodyPublishers.ofString(cuerpo));
  if (cuerpo != null) peticion.header("Content-Type", "application/json");
  if (encabezados.length > 0) peticion.headers(encabezados);
  var respuesta = CLIENTE.send(peticion.build(), BodyHandlers.ofString());
  String texto = respuesta.body();
  IO.println(metodo + " " + ruta + " → " + respuesta.statusCode());
  IO.println("  " + (texto.length() > 150 ? texto.substring(0, 150) + "…" : texto));
  return respuesta;
}

/** Valor de un campo de texto, o null. En un proyecto real se usa una biblioteca de JSON. */
static String campo(String json, String nombre) {
  var m = Pattern.compile("\"" + nombre + "\":\"([^\"]*)\"").matcher(json);
  return m.find() ? m.group(1) : null;
}
