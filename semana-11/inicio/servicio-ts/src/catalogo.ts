// Consulta el título en el servicio de catálogo. Viene dado.
const PLAZO_MS = 500;

/** Devuelve null si el catálogo no conoce el libro. Lanza un error si el catálogo falla o tarda. */
export async function consultarTitulo(base: string, isbn: string): Promise<string | null> {
  const respuesta = await fetch(`${base}/libros/${isbn}`, {
    signal: AbortSignal.timeout(PLAZO_MS),
  });
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(`el catálogo respondió ${String(respuesta.status)}`);
  const { titulo } = (await respuesta.json()) as { titulo: string };
  return titulo;
}
