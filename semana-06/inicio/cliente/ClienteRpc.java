import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse.BodyHandlers;
import java.time.Duration;

/** Llama a tu servidor desde otro lenguaje. Uso: java cliente/ClienteRpc.java */
void main(String[] args) throws Exception {
  var url = URI.create(args.length > 0 ? args[0] : "http://localhost:3000/rpc");
  var mensajes = new String[] {
    """
    {"jsonrpc":"2.0","id":"java-1","method":"ejemplares.disponibles","params":{"isbn":"978000000014"}}""",
    """
    {"jsonrpc":"2.0","id":"java-2","method":"ejemplares.renovar","params":{}}""",
    """
    {"jsonrpc":"2.0","method":"sedes.avisar","params":{"sede":"java","evento":"inicio"}}""",
    """
    [{"jsonrpc":"2.0","id":1,"method":"ejemplares.disponibles","params":{"isbn":"978000000008"}},
     {"jsonrpc":"2.0","id":2,"method":"ejemplares.disponibles","params":{"isbn":"978000000099"}}]"""
  };
  try (var cliente = HttpClient.newHttpClient()) {
    for (var mensaje : mensajes) {
      var peticion =
          HttpRequest.newBuilder(url)
              .timeout(Duration.ofSeconds(2))
              .header("Content-Type", "application/json")
              .POST(HttpRequest.BodyPublishers.ofString(mensaje))
              .build();
      var respuesta = cliente.send(peticion, BodyHandlers.ofString());
      IO.println(mensaje);
      IO.println("  " + respuesta.statusCode() + " " + respuesta.body());
    }
  }
}
