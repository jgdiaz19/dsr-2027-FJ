// Procedimientos de la sede Norte. Vienen dados: son código común, sin nada de red.
import {
  ErrorRpc,
  esObjeto,
  PARAMETROS_INVALIDOS,
  type Procedimiento,
  type Procedimientos,
} from "./rpc.ts";

/** Lee un campo de texto de los parámetros o informa que no son válidos. */
function texto(params: unknown, campo: string): string {
  const valor = esObjeto(params) ? params[campo] : undefined;
  if (typeof valor !== "string" || valor === "") {
    throw new ErrorRpc(PARAMETROS_INVALIDOS, `Falta el texto «${campo}»`);
  }
  return valor;
}

export function crearProcedimientos(avisos: string[] = []): Procedimientos {
  const ejemplares = new Map([
    ["978000000008", 1],
    ["978000000014", 2],
    ["978000000024", 0],
  ]);
  let folio = 0;

  const consultar = (isbn: string): number => {
    const disponibles = ejemplares.get(isbn);
    if (disponibles === undefined) throw new ErrorRpc(1001, "Libro no registrado");
    return disponibles;
  };

  return new Map<string, Procedimiento>([
    ["ejemplares.disponibles", (p: unknown) => ({ disponibles: consultar(texto(p, "isbn")) })],
    [
      "prestamos.registrar",
      (p: unknown) => {
        const isbn = texto(p, "isbn");
        texto(p, "matricula");
        const disponibles = consultar(isbn);
        if (disponibles === 0) throw new ErrorRpc(1002, "Sin ejemplares disponibles");
        ejemplares.set(isbn, disponibles - 1);
        folio += 1;
        return { folio: `N-${String(folio)}` };
      },
    ],
    [
      "sedes.avisar",
      (p: unknown) => {
        avisos.push(`${texto(p, "sede")}: ${texto(p, "evento")}`);
        return null;
      },
    ],
  ]);
}
