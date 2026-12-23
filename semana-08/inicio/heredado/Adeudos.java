import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.concurrent.Executors;
import java.util.regex.Pattern;

/**
 * Sistema de adeudos de la biblioteca, en servicio desde 2009. No se puede modificar: solo se consume. Responde
 * SOAP 1.1 en ISO-8859-1.
 */
static final Charset LATIN1 = StandardCharsets.ISO_8859_1;

static final String CLAVE = System.getenv().getOrDefault("CLAVE", "clave-de-laboratorio");

record Multa(String folio, String concepto, String monto, String fecha) {}

record Persona(String nombre, String total, List<Multa> multas) {}

static final Map<String, Persona> PERSONAS =
    Map.of(
        "S24000001", new Persona("Andrea López", "0.00", List.of()),
        "S24000002",
            new Persona(
                "Carlos Méndez",
                "5.00",
                List.of(new Multa("M-1", "Devolución tardía", "5.00", "25/08/2026"))),
        "S24000003",
            new Persona(
                "Fernanda Ruiz",
                "87.50",
                List.of(
                    new Multa("M-7", "Devolución tardía", "15.00", "03/09/2026"),
                    new Multa("M-9", "Daño a «Clean Code» & forro", "72.50", "11/09/2026"))));

void main() throws IOException {
  int puerto = Integer.parseInt(System.getenv().getOrDefault("PUERTO", "8090"));
  var servidor = HttpServer.create(new InetSocketAddress(puerto), 0);
  servidor.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
  servidor.createContext("/adeudos", this::atender);
  servidor.start();
  IO.println("Sistema de adeudos (SOAP) en el puerto " + puerto);
}

void atender(HttpExchange peticion) throws IOException {
  try (peticion) {
    if ("wsdl".equalsIgnoreCase(peticion.getRequestURI().getQuery())) {
      enviar(peticion, 200, new String(getClass().getResourceAsStream("/adeudos.wsdl").readAllBytes(), StandardCharsets.UTF_8));
      return;
    }
    String sobre = new String(peticion.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
    if (!CLAVE.equals(texto(sobre, "clave"))) {
      falla(peticion, "Client", "Credencial no valida", "CREDENCIAL");
      return;
    }
    String matricula = texto(sobre, "matricula");
    if (matricula == null || !matricula.matches("S\\d{8}")) {
      falla(peticion, "Client", "La matricula no tiene el formato esperado", "MATRICULA_INVALIDA");
      return;
    }
    if (matricula.equals("S24000005")) {
      falla(peticion, "Server", "ORA-12541: sin conexion con la base de datos", "INTERNO");
      return;
    }
    if (matricula.equals("S24000009")) {
      dormir(6000);
    }
    Persona persona = PERSONAS.get(matricula);
    if (persona == null) {
      falla(peticion, "Client", "No existe la matricula", "MATRICULA_NO_EXISTE");
      return;
    }
    enviar(peticion, 200, sobre(respuesta(matricula, persona)));
  }
}

static String respuesta(String matricula, Persona persona) {
  var multas = new StringBuilder();
  for (Multa m : persona.multas()) {
    multas.append(
        """
              <ade:multa folio="%s">
                <ade:concepto>%s</ade:concepto>
                <ade:monto>%s</ade:monto>
                <ade:fecha>%s</ade:fecha>
              </ade:multa>
        """
            .formatted(m.folio(), m.concepto().replace("&", "&amp;"), m.monto(), m.fecha()));
  }
  return """
      <ade:ConsultarAdeudoResponse xmlns:ade="http://biblioteca.uv.mx/adeudos">
            <ade:matricula>%s</ade:matricula>
            <ade:nombre>%s</ade:nombre>
            <ade:total moneda="MXN">%s</ade:total>
            <ade:multas>
      %s      </ade:multas>
          </ade:ConsultarAdeudoResponse>"""
      .formatted(matricula, persona.nombre(), persona.total(), multas);
}

static String sobre(String cuerpo) {
  return """
      <?xml version="1.0" encoding="ISO-8859-1"?>
      <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
        <soapenv:Body>
          %s
        </soapenv:Body>
      </soapenv:Envelope>
      """
      .formatted(cuerpo.strip());
}

/** En SOAP 1.1 toda falla viaja con estado 500, aunque el error sea de quien pregunta. */
static void falla(HttpExchange p, String origen, String texto, String codigo) throws IOException {
  enviar(
      p,
      500,
      sobre(
          """
          <soapenv:Fault>
                <faultcode>soapenv:%s</faultcode>
                <faultstring>%s</faultstring>
                <detail>
                  <ade:codigo xmlns:ade="http://biblioteca.uv.mx/adeudos">%s</ade:codigo>
                </detail>
              </soapenv:Fault>"""
              .formatted(origen, texto, codigo)));
}

static void enviar(HttpExchange p, int estado, String xml) throws IOException {
  byte[] cuerpo = xml.getBytes(LATIN1);
  p.getResponseHeaders().set("Content-Type", "text/xml; charset=ISO-8859-1");
  p.sendResponseHeaders(estado, cuerpo.length);
  p.getResponseBody().write(cuerpo);
}

/** Texto de un elemento, sin importar su prefijo. */
static String texto(String xml, String elemento) {
  var m = Pattern.compile("<(?:\\w+:)?" + elemento + "\\b[^>]*>([^<]*)</").matcher(xml);
  return m.find() ? m.group(1).strip() : null;
}

static void dormir(long ms) {
  try {
    Thread.sleep(ms);
  } catch (InterruptedException e) {
    Thread.currentThread().interrupt();
  }
}
