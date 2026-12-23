# Caso del curso · Biblioteca Universitaria

Todas las prácticas usan el mismo sistema: la biblioteca de una universidad que presta libros, organiza talleres y cobra servicios en su mostrador. Es el caso de Principios de Construcción de Software, ahora repartido en varias sedes. Aquí está lo que comparten las prácticas; si una guía y esta página difieren, vale la guía.

No necesitas haber trabajado antes con este caso. El modelo de datos de abajo es el de una sede.

## Descripción del sistema

| Módulo | Qué resuelve | Tablas |
| --- | --- | --- |
| **Circulación** | Presta ejemplares, registra devoluciones y cobra multas por retraso | `autores`, `libros`, `ejemplares`, `usuarios`, `prestamos`, `multas` |
| **Talleres** | Ofrece talleres, inscribe personas y devuelve pagos si cancelan | `talleres`, `horarios_taller`, `inscripciones` |
| **Mostrador** | Cobra copias, engargolados y papelería | `servicios`, `recibos`, `detalle_recibo` |

Lo usan tres tipos de persona: **estudiante**, **docente** y **administrativo**.

## Vocabulario

- Un **libro** es el título; un **ejemplar** es cada copia física. Se prestan ejemplares.
- Un préstamo está **abierto** mientras no se devuelve y **vencido** si ya pasó su fecha de devolución.
- El **adeudo** de una persona es la suma de sus multas menos lo que ya pagó.

## Las sedes en red

En este curso, la biblioteca tiene **varias sedes**. Cada una opera su propio servicio y se comunica con las demás por la red.

- Cada sede administra sus propios ejemplares. Ninguna lee la base de datos de otra: le pregunta por la red.
- Un estudiante de una sede puede pedir un ejemplar que está en otra.
- Una sede puede tardar, caerse o responder dos veces, y las demás deben seguir funcionando.
- Unas sedes están escritas en TypeScript y otras en Java. Lo único que comparten es el contrato: qué mensajes se envían y qué se responde.

La [plantilla del curso](https://github.com/jgdiaz19/dsr-plantilla) trae dos sedes que ya se comunican. Cada práctica agrega una forma distinta de hacerlo; su guía dice qué cambia en el modelo de datos. Las prácticas no dependen de que hayas terminado la anterior, y el proyecto integrador (semanas 12 a 14) usa **otro tema**, que elige tu equipo.

## Reglamento 2027: reglas de negocio del sistema

Una **regla de negocio** es una condición que la biblioteca establece y que el software debe cumplir: define qué se permite, qué se cobra y cuánto. Estas son las reglas de negocio de los préstamos y las multas. Se llaman «reglamento 2027» porque la biblioteca puede cambiarlas, y el código debe facilitar ese cambio.

| Regla | Estudiante | Docente | Administrativo |
| --- | --- | --- | --- |
| Plazo del préstamo | 14 días | 14 días | 14 días |
| Préstamos abiertos a la vez | hasta 3 | hasta 3 | hasta 3 |
| Tolerancia sin multa | 2 horas | 2 horas | 2 horas |
| Multa por día o fracción, en el semestre | $5 | $8 | $6 |
| Multa por día o fracción, en julio y diciembre | $3 | $8 | $4 |
| Tope por préstamo | $100 | $160 | $120 |

Quien se retrasa por primera vez en el semestre paga la mitad. 

## Modelo de datos

```mermaid
erDiagram
  autores ||--o{ libros : escribe
  libros ||--o{ ejemplares : tiene
  ejemplares ||--o{ prestamos : "se presta en"
  usuarios ||--o{ prestamos : pide
  prestamos ||--o| multas : genera
  talleres ||--|{ horarios_taller : "se imparte en"
  talleres ||--o{ inscripciones : recibe
  usuarios ||--o{ inscripciones : hace
  usuarios ||--o{ recibos : paga
  recibos ||--|{ detalle_recibo : incluye
  servicios ||--o{ detalle_recibo : "se cobra en"
```

La tabla `libros` no guarda si un libro está disponible: se calcula con sus ejemplares y sus préstamos abiertos. Guardarlo aparte permite que los dos datos se contradigan.

## Diccionario de datos

Describe cada columna de [`01-esquema.sql`](01-esquema.sql). **PK** es la llave primaria (identifica cada fila) y **FK**, una llave foránea (apunta a otra tabla). «Obligatoria» indica que la columna no admite valores vacíos (`NULL`).

### Circulación

#### `autores`

Personas que escribieron los libros del catálogo.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_autor` | `INTEGER` | PK | Sí | Identificador del autor | Se genera automáticamente |
| `nombre` | `VARCHAR(120)` | — | Sí | Nombre completo | — |
| `nacionalidad` | `VARCHAR(60)` | — | No | País de origen | — |

#### `libros`

Títulos del catálogo. Las copias físicas están en `ejemplares`.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_libro` | `INTEGER` | PK | Sí | Identificador del libro | Se genera automáticamente |
| `titulo` | `VARCHAR(180)` | — | Sí | Título | — |
| `isbn` | `VARCHAR(20)` | — | Sí | Código ISBN del título | No se repite |
| `anio_publicacion` | `INTEGER` | — | Sí | Año de publicación | — |
| `categoria` | `VARCHAR(80)` | — | Sí | Área temática, por ejemplo «Bases de datos» | — |
| `editorial` | `VARCHAR(100)` | — | No | Editorial | — |
| `numero_paginas` | `INTEGER` | — | Sí | Número de páginas | Mayor que 0 |
| `precio` | `NUMERIC(8,2)` | — | Sí | Precio del libro, en pesos | 0 o más |
| `id_autor` | `INTEGER` | FK a `autores` | Sí | Autor del libro | — |

#### `ejemplares`

Copias físicas de cada libro. Es lo que se presta.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_ejemplar` | `INTEGER` | PK | Sí | Identificador del ejemplar | Se genera automáticamente |
| `id_libro` | `INTEGER` | FK a `libros` | Sí | Libro al que pertenece la copia | — |
| `codigo` | `VARCHAR(12)` | — | Sí | Etiqueta de la copia, por ejemplo `E-001-2` | No se repite |
| `estado` | `VARCHAR(12)` | — | Sí | Situación física de la copia; no indica si está prestada | `activo` (predeterminado), `reparacion` o `baja` |

#### `usuarios`

Personas que usan la biblioteca. Los tres módulos la consultan.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_usuario` | `INTEGER` | PK | Sí | Identificador de la persona | Se genera automáticamente |
| `matricula` | `CHAR(9)` | — | No | Matrícula, por ejemplo `S24000001` | `S` y 8 dígitos; obligatoria para estudiantes; no se repite |
| `nombre` | `VARCHAR(120)` | — | Sí | Nombre completo | — |
| `tipo_usuario` | `VARCHAR(30)` | — | Sí | Tipo de persona; define cuotas y descuentos | `Estudiante`, `Docente` o `Administrativo` |
| `carrera` | `VARCHAR(100)` | — | No | Programa que estudia | — |
| `activo` | `BOOLEAN` | — | Sí | Indica si la cuenta está vigente | Verdadero (predeterminado) o falso |

#### `prestamos`

Cada vez que una persona se lleva un ejemplar. Un ejemplar no puede tener dos préstamos abiertos a la vez.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_prestamo` | `INTEGER` | PK | Sí | Identificador del préstamo | Se genera automáticamente |
| `id_ejemplar` | `INTEGER` | FK a `ejemplares` | Sí | Ejemplar prestado | — |
| `id_usuario` | `INTEGER` | FK a `usuarios` | Sí | Persona que lo pidió | — |
| `fecha_prestamo` | `TIMESTAMP` | — | Sí | Fecha y hora de entrega del ejemplar | — |
| `fecha_devolucion` | `TIMESTAMP` | — | Sí | Fecha y hora límite para devolverlo | Igual o posterior a `fecha_prestamo` |
| `fecha_devolucion_real` | `TIMESTAMP` | — | No | Fecha y hora en que se devolvió; vacía si el préstamo sigue abierto | Igual o posterior a `fecha_prestamo` |

#### `multas`

Cobros por devolver tarde. Cada préstamo genera una multa como máximo.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_multa` | `INTEGER` | PK | Sí | Identificador de la multa | Se genera automáticamente |
| `id_prestamo` | `INTEGER` | FK a `prestamos` | Sí | Préstamo que la generó | No se repite |
| `dias_retraso` | `INTEGER` | — | Sí | Días de retraso; la fracción cuenta como día completo | Mayor que 0 |
| `monto` | `NUMERIC(8,2)` | — | Sí | Importe de la multa, en pesos | Mayor que 0 |
| `pagada` | `BOOLEAN` | — | Sí | Indica si ya se pagó | Verdadero o falso (predeterminado) |

### Talleres

#### `talleres`

Talleres que ofrece la biblioteca.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_taller` | `INTEGER` | PK | Sí | Identificador del taller | Se genera automáticamente |
| `clave` | `VARCHAR(10)` | — | Sí | Clave pública, por ejemplo `T-101` | No se repite |
| `tema` | `VARCHAR(120)` | — | Sí | Tema; puede repetirse en varios talleres con distinto horario | — |
| `horas` | `INTEGER` | — | Sí | Duración total en horas | Mayor que 0 |
| `cupo` | `INTEGER` | — | Sí | Número máximo de personas inscritas | Mayor que 0 |
| `costo` | `NUMERIC(8,2)` | — | Sí | Costo de la inscripción, en pesos | Mayor que 0 |

#### `horarios_taller`

Bloques de horario de cada taller. La llave primaria combina `id_taller`, `dia` y `hora_inicio`.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_taller` | `INTEGER` | PK y FK a `talleres` | Sí | Taller al que pertenece el bloque | — |
| `dia` | `CHAR(3)` | PK | Sí | Día de la semana, de lunes a viernes | `lun`, `mar`, `mie`, `jue` o `vie` |
| `hora_inicio` | `INTEGER` | PK | Sí | Hora de inicio, en formato de 24 horas | De 7 en adelante y menor que `hora_fin` |
| `hora_fin` | `INTEGER` | — | Sí | Hora de término, en formato de 24 horas | Hasta 21 |

#### `inscripciones`

Inscripciones de personas en talleres, con su pago y su reembolso. Una persona no puede inscribirse dos veces en el mismo taller.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `folio` | `VARCHAR(10)` | PK | Sí | Folio de la inscripción, por ejemplo `R-1` | — |
| `id_taller` | `INTEGER` | FK a `talleres` | Sí | Taller elegido | — |
| `id_usuario` | `INTEGER` | FK a `usuarios` | Sí | Persona inscrita | — |
| `pagado` | `NUMERIC(8,2)` | — | Sí | Cantidad pagada, en pesos | Mayor que 0 |
| `beca` | `BOOLEAN` | — | Sí | Indica si la persona tiene beca; cambia el reembolso | Verdadero o falso (predeterminado) |
| `cancelada` | `BOOLEAN` | — | Sí | Indica si la inscripción se canceló | Verdadero o falso (predeterminado) |
| `reembolso` | `NUMERIC(8,2)` | — | No | Cantidad devuelta al cancelar, en pesos; vacía si no se ha registrado un reembolso | 0 o más |

### Mostrador

#### `servicios`

Productos y servicios que se cobran en el mostrador.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `id_servicio` | `INTEGER` | PK | Sí | Identificador del servicio | Se genera automáticamente |
| `nombre` | `VARCHAR(60)` | — | Sí | Nombre, por ejemplo «Engargolado» | No se repite |
| `categoria` | `VARCHAR(12)` | — | Sí | Grupo al que pertenece; define qué descuentos aplican | `copias`, `engargolado` o `papeleria` |
| `precio` | `NUMERIC(8,2)` | — | Sí | Precio por unidad, en pesos | 0 o más |

#### `recibos`

Cobros realizados en el mostrador.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `folio` | `VARCHAR(10)` | PK | Sí | Folio del recibo, por ejemplo `A-1` | — |
| `id_usuario` | `INTEGER` | FK a `usuarios` | Sí | Persona que paga | — |
| `fecha` | `DATE` | — | Sí | Fecha del cobro | — |
| `hora` | `INTEGER` | — | Sí | Hora del cobro, sin minutos | De 7 a 20 |
| `total` | `NUMERIC(8,2)` | — | Sí | Cantidad cobrada con los descuentos aplicados, en pesos | 0 o más |

#### `detalle_recibo`

Renglones de cada recibo: qué se cobró y cuánto. La llave primaria combina `folio` e `id_servicio`.

| Columna | Tipo | Llave | Obligatoria | Descripción | Valores permitidos |
| --- | --- | --- | --- | --- | --- |
| `folio` | `VARCHAR(10)` | PK y FK a `recibos` | Sí | Recibo al que pertenece el renglón | — |
| `id_servicio` | `INTEGER` | PK y FK a `servicios` | Sí | Servicio cobrado | — |
| `cantidad` | `INTEGER` | — | Sí | Unidades cobradas | Mayor que 0 |
| `importe` | `NUMERIC(8,2)` | — | Sí | Importe del renglón antes de descuentos, en pesos | 0 o más |

## Cargar la base (opcional)

Con PostgreSQL 14 o posterior, desde esta carpeta:

```bash
createdb biblioteca_universitaria
psql -d biblioteca_universitaria -f 01-esquema.sql -f 02-datos.sql
```

[`01-esquema.sql`](01-esquema.sql) borra y vuelve a crear las tablas, así que puedes repetirlo para restablecer los datos iniciales. Todas las personas y matrículas de [`02-datos.sql`](02-datos.sql) son ficticias. Para tus consultas, toma el **13 de septiembre de 2026** como la fecha de hoy.

El caso amplía el de la experiencia educativa Base de Datos ([esquema original](https://gist.github.com/jgdiaz19/af0426289725f559646fec9654253a5f)), que tenía cuatro tablas.
