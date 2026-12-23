// Almacén en PostgreSQL, con el esquema del curso. Viene dado.
import pg from "pg";
import {
  DIAS_DE_PRESTAMO,
  MAXIMO_ABIERTOS,
  sumarDias,
  type Almacen,
  type Impedimento,
  type Prestamo,
} from "./almacen.ts";

const CONSULTA = `
  SELECT p.id_prestamo AS id, e.codigo AS ejemplar, l.titulo, p.id_usuario AS usuario,
         p.fecha_prestamo AS prestado, p.fecha_devolucion AS vence, p.fecha_devolucion_real AS devuelto
  FROM prestamos p JOIN ejemplares e USING (id_ejemplar) JOIN libros l USING (id_libro)`;

const EJEMPLAR_OCUPADO = "prestamo_abierto_por_ejemplar";

export function almacenEnPostgres(url: string): Almacen {
  const base = new pg.Pool({ connectionString: url });

  async function buscar(id: number): Promise<Prestamo | undefined> {
    const { rows } = await base.query<Prestamo>(`${CONSULTA} WHERE p.id_prestamo = $1`, [id]);
    return rows[0];
  }

  async function impedimento(ejemplar: string, usuario: number): Promise<Impedimento | undefined> {
    const { rows } = await base.query<{ ejemplar: boolean; usuario: boolean; abiertos: number }>(
      `SELECT EXISTS (SELECT 1 FROM ejemplares WHERE codigo = $1 AND estado = 'activo') AS ejemplar,
              EXISTS (SELECT 1 FROM usuarios WHERE id_usuario = $2 AND activo) AS usuario,
              (SELECT count(*)::int FROM prestamos
               WHERE id_usuario = $2 AND fecha_devolucion_real IS NULL) AS abiertos`,
      [ejemplar, usuario],
    );
    if (!rows[0]?.ejemplar) return "ejemplar-desconocido";
    if (!rows[0].usuario) return "usuario-desconocido";
    return rows[0].abiertos >= MAXIMO_ABIERTOS ? "limite-de-prestamos" : undefined;
  }

  return {
    buscar,
    async listar({ usuario, estado, antesDe, limite }) {
      const { rows } = await base.query<Prestamo>(
        `${CONSULTA}
         WHERE ($1::int IS NULL OR p.id_usuario = $1)
           AND ($2::text IS NULL OR (p.fecha_devolucion_real IS NULL) = ($2 = 'abierto'))
           AND ($3::int IS NULL OR p.id_prestamo < $3)
         ORDER BY p.id_prestamo DESC LIMIT $4`,
        [usuario ?? null, estado ?? null, antesDe ?? null, limite],
      );
      return rows;
    },
    async registrar(ejemplar, usuario, ahora) {
      const motivo = await impedimento(ejemplar, usuario);
      if (motivo) return motivo;
      try {
        const { rows } = await base.query<{ id: number }>(
          `INSERT INTO prestamos (id_ejemplar, id_usuario, fecha_prestamo, fecha_devolucion)
           SELECT id_ejemplar, $2, $3, $4 FROM ejemplares WHERE codigo = $1
           RETURNING id_prestamo AS id`,
          [ejemplar, usuario, ahora, sumarDias(ahora, DIAS_DE_PRESTAMO)],
        );
        const nuevo = await buscar(rows[0]?.id ?? 0);
        return nuevo ?? "ejemplar-desconocido";
      } catch (error) {
        // La base decide: dos peticiones simultáneas no pueden prestar el mismo ejemplar.
        if (error instanceof pg.DatabaseError && error.constraint === EJEMPLAR_OCUPADO) {
          return "ejemplar-ocupado";
        }
        throw error;
      }
    },
    async renovar(leido, vence) {
      const { rowCount } = await base.query(
        `UPDATE prestamos SET fecha_devolucion = $2
         WHERE id_prestamo = $1 AND fecha_devolucion = $3 AND fecha_devolucion_real IS NULL`,
        [leido.id, vence, leido.vence],
      );
      return rowCount === 1 ? buscar(leido.id) : undefined;
    },
    async devolver(id, ahora) {
      await base.query(
        `UPDATE prestamos SET fecha_devolucion_real = $2
         WHERE id_prestamo = $1 AND fecha_devolucion_real IS NULL`,
        [id, ahora],
      );
      return buscar(id);
    },
  };
}
