// Respuestas reales del sistema de adeudos para tus pruebas. Vienen dadas.
const sobre = (cuerpo: string): string => `<?xml version="1.0" encoding="ISO-8859-1"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
  <soapenv:Body>${cuerpo}</soapenv:Body>
</soapenv:Envelope>`;

export const multa = (folio: string, monto: string): string => `<ade:multa folio="${folio}">
  <ade:concepto>Devolución tardía</ade:concepto>
  <ade:monto>${monto}</ade:monto>
  <ade:fecha>25/08/2026</ade:fecha>
</ade:multa>`;

export const adeudo = (total: string, ...multas: string[]): string =>
  sobre(`<ade:ConsultarAdeudoResponse xmlns:ade="http://biblioteca.uv.mx/adeudos">
  <ade:matricula>S24000002</ade:matricula>
  <ade:nombre>Carlos Méndez</ade:nombre>
  <ade:total moneda="MXN">${total}</ade:total>
  <ade:multas>${multas.join("")}</ade:multas>
</ade:ConsultarAdeudoResponse>`);

/** origen: «Client» si el error es de quien pregunta; «Server» si es del sistema. */
export const falla = (origen: "Client" | "Server", codigo: string): string =>
  sobre(`<soapenv:Fault>
  <faultcode>soapenv:${origen}</faultcode>
  <faultstring>ORA-12541: texto interno</faultstring>
  <detail><ade:codigo xmlns:ade="http://biblioteca.uv.mx/adeudos">${codigo}</ade:codigo></detail>
</soapenv:Fault>`);
