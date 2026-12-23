// Datos de laboratorio en memoria. Vienen dados y son ficticios.
export type Rol = "estudiante" | "bibliotecario";

export interface Persona {
  id: number;
  rol: Rol;
}
export interface Prestamo {
  id: number;
  persona: number;
  isbn: string;
  vence: string;
}
export interface Multa {
  id: number;
  persona: number;
  monto: number;
  condonada: boolean;
}
export interface Perfil {
  id: number;
  telefono: string;
  rol: Rol;
}
export interface Datos {
  prestamos: Map<number, Prestamo>;
  multas: Map<number, Multa>;
  perfiles: Map<number, Perfil>;
}

const porId = <T extends { id: number }>(filas: T[]): Map<number, T> =>
  new Map(filas.map((fila) => [fila.id, fila]));

export const crearDatos = (): Datos => ({
  prestamos: porId([
    { id: 1, persona: 1, isbn: "978000000014", vence: "2027-05-20T00:00:00.000Z" },
    { id: 2, persona: 2, isbn: "978000000006", vence: "2027-05-21T00:00:00.000Z" },
    { id: 3, persona: 1, isbn: "978000000099", vence: "2027-05-22T00:00:00.000Z" },
  ]),
  multas: porId([
    { id: 1, persona: 1, monto: 45, condonada: false },
    { id: 2, persona: 2, monto: 30, condonada: false },
  ]),
  perfiles: porId<Perfil>([
    { id: 1, telefono: "2280000001", rol: "estudiante" },
    { id: 2, telefono: "2280000002", rol: "estudiante" },
    { id: 9, telefono: "2280000009", rol: "bibliotecario" },
  ]),
});
