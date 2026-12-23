-- Caso del curso: Biblioteca Universitaria (PostgreSQL 14 o posterior)
-- Amplía el caso de la EE Base de Datos: conserva sus cuatro tablas y agrega ocho.
-- Se ejecuta conectado a la base biblioteca_universitaria. Puede repetirse: borra y vuelve a crear.

DROP TABLE IF EXISTS detalle_recibo, recibos, servicios,
  inscripciones, horarios_taller, talleres,
  multas, prestamos, ejemplares, libros, usuarios, autores CASCADE;

-- Circulación ---------------------------------------------------------------

CREATE TABLE autores (
  id_autor INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  nacionalidad VARCHAR(60)
);

-- Sin la columna «disponible» del caso original: la disponibilidad se calcula con los préstamos abiertos.
CREATE TABLE libros (
  id_libro INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  titulo VARCHAR(180) NOT NULL,
  isbn VARCHAR(20) NOT NULL UNIQUE,
  anio_publicacion INTEGER NOT NULL,
  categoria VARCHAR(80) NOT NULL,
  editorial VARCHAR(100),
  numero_paginas INTEGER NOT NULL CHECK (numero_paginas > 0),
  precio NUMERIC(8,2) NOT NULL CHECK (precio >= 0),
  id_autor INTEGER NOT NULL REFERENCES autores (id_autor)
);

CREATE TABLE ejemplares (
  id_ejemplar INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_libro INTEGER NOT NULL REFERENCES libros (id_libro),
  codigo VARCHAR(12) NOT NULL UNIQUE,
  estado VARCHAR(12) NOT NULL DEFAULT 'activo'
    CHECK (estado IN ('activo', 'reparacion', 'baja'))
);

CREATE TABLE usuarios (
  id_usuario INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  matricula CHAR(9) UNIQUE CHECK (matricula ~ '^S[0-9]{8}$'),
  nombre VARCHAR(120) NOT NULL,
  tipo_usuario VARCHAR(30) NOT NULL
    CHECK (tipo_usuario IN ('Estudiante', 'Docente', 'Administrativo')),
  carrera VARCHAR(100),
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  CHECK (tipo_usuario <> 'Estudiante' OR matricula IS NOT NULL)
);

-- Con hora, porque la multa se cuenta por día o fracción (el caso original guardaba solo la fecha).
CREATE TABLE prestamos (
  id_prestamo INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_ejemplar INTEGER NOT NULL REFERENCES ejemplares (id_ejemplar),
  id_usuario INTEGER NOT NULL REFERENCES usuarios (id_usuario),
  fecha_prestamo TIMESTAMP NOT NULL,
  fecha_devolucion TIMESTAMP NOT NULL,
  fecha_devolucion_real TIMESTAMP,
  CHECK (fecha_devolucion >= fecha_prestamo),
  CHECK (fecha_devolucion_real IS NULL OR fecha_devolucion_real >= fecha_prestamo)
);

-- Un ejemplar no puede tener dos préstamos abiertos.
CREATE UNIQUE INDEX prestamo_abierto_por_ejemplar
  ON prestamos (id_ejemplar) WHERE fecha_devolucion_real IS NULL;

CREATE TABLE multas (
  id_multa INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  id_prestamo INTEGER NOT NULL UNIQUE REFERENCES prestamos (id_prestamo),
  dias_retraso INTEGER NOT NULL CHECK (dias_retraso > 0),
  monto NUMERIC(8,2) NOT NULL CHECK (monto > 0),
  pagada BOOLEAN NOT NULL DEFAULT FALSE
);

-- Talleres ------------------------------------------------------------------

CREATE TABLE talleres (
  id_taller INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  clave VARCHAR(10) NOT NULL UNIQUE,
  tema VARCHAR(120) NOT NULL,
  horas INTEGER NOT NULL CHECK (horas > 0),
  cupo INTEGER NOT NULL CHECK (cupo > 0),
  costo NUMERIC(8,2) NOT NULL CHECK (costo > 0)
);

CREATE TABLE horarios_taller (
  id_taller INTEGER NOT NULL REFERENCES talleres (id_taller),
  dia CHAR(3) NOT NULL CHECK (dia IN ('lun', 'mar', 'mie', 'jue', 'vie')),
  hora_inicio INTEGER NOT NULL,
  hora_fin INTEGER NOT NULL,
  PRIMARY KEY (id_taller, dia, hora_inicio),
  CHECK (hora_inicio >= 7 AND hora_inicio < hora_fin AND hora_fin <= 21)
);

CREATE TABLE inscripciones (
  folio VARCHAR(10) PRIMARY KEY,
  id_taller INTEGER NOT NULL REFERENCES talleres (id_taller),
  id_usuario INTEGER NOT NULL REFERENCES usuarios (id_usuario),
  pagado NUMERIC(8,2) NOT NULL CHECK (pagado > 0),
  beca BOOLEAN NOT NULL DEFAULT FALSE,
  cancelada BOOLEAN NOT NULL DEFAULT FALSE,
  reembolso NUMERIC(8,2) CHECK (reembolso >= 0),
  UNIQUE (id_taller, id_usuario)
);

-- Mostrador -----------------------------------------------------------------

CREATE TABLE servicios (
  id_servicio INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL UNIQUE,
  categoria VARCHAR(12) NOT NULL
    CHECK (categoria IN ('copias', 'engargolado', 'papeleria')),
  precio NUMERIC(8,2) NOT NULL CHECK (precio >= 0)
);

CREATE TABLE recibos (
  folio VARCHAR(10) PRIMARY KEY,
  id_usuario INTEGER NOT NULL REFERENCES usuarios (id_usuario),
  fecha DATE NOT NULL,
  hora INTEGER NOT NULL CHECK (hora BETWEEN 7 AND 20),
  total NUMERIC(8,2) NOT NULL CHECK (total >= 0)
);

CREATE TABLE detalle_recibo (
  folio VARCHAR(10) NOT NULL REFERENCES recibos (folio),
  id_servicio INTEGER NOT NULL REFERENCES servicios (id_servicio),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  importe NUMERIC(8,2) NOT NULL CHECK (importe >= 0),
  PRIMARY KEY (folio, id_servicio)
);
