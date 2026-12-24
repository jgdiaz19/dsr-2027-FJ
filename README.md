# Desarrollo de Sistemas en Red · febrero – julio 2027

Licenciatura en Ingeniería de Software · Universidad Veracruzana
Mtro. Jorge E. González Díaz · Grupo 601 · Sesiones: lunes, martes y jueves

Este repositorio reúne las guías de práctica, el caso y las referencias del curso. Las entregas se realizan en **Eminus** y los exámenes son escritos, en papel.

**[Página del curso](https://jgdiaz19.github.io/dsr-curso/)** · **[Temario](TEMARIO.md)** · **[Plantilla de prácticas](https://github.com/jgdiaz19/dsr-plantilla)**

## Unidades

| Unidad | Semanas | Temas |
| --- | --- | --- |
| U1 · Redes y sistemas distribuidos | 0 a 2 | Entorno de red · HTTP y servicios de red · transparencia y falla parcial |
| U2 · Procesos, hilos y sockets | 3 a 5 | Concurrencia · sockets TCP · UDP y multicast · examen parcial 1 |
| U3 · Llamada a procedimientos remotos | 6 y 7 | RPC y serialización · gRPC |
| U4 · Servicios web | 8 a 11 | Arquitectura orientada a servicios · REST y OpenAPI · GraphQL y tiempo real · seguridad |
| Proyecto integrador | 12 a 14 | Examen parcial 2 · diseño · construcción · exposición y defensa |

## Evaluación y acreditación

| Evidencia | Peso |
| --- | --- |
| Actividades (prácticas y reportes) | 35 % |
| Examen escrito (parciales: 1 de abril y 17 de mayo) | 30 % |
| Proyecto integrador | 25 % |
| Exposición del proyecto | 10 % |

La calificación de actividades es el promedio de todas las prácticas y los reportes: cada uno vale lo mismo. La calificación del examen escrito es el promedio de los dos parciales, que se resuelven en papel en 90 minutos.

> **Mínimo de 6 en cada evidencia.** Cada evidencia se acredita por separado, aunque el promedio ponderado sea aprobatorio. Ejemplo: 5 en la exposición y 10 en todo lo demás da 9.5, y el estudiante presenta el examen ordinario.

- Quien acredita las actividades y los exámenes parciales tiene derecho a presentar el proyecto integrador y puede aprobar el curso sin examen ordinario.
- Quien no alcanza 6 en alguna evidencia presenta el **examen ordinario**. Su calificación sustituye la de la evidencia no acreditada, y la calificación final se calcula con las mismas ponderaciones. En el ejemplo anterior, con 8 en el ordinario la exposición queda en 8 y la calificación final es 9.8.
- Quien no acredita las actividades o los parciales no presenta el proyecto. En ese caso, el ordinario sustituye también las calificaciones de proyecto y exposición. Ejemplo: con 8 en actividades, 5 en el examen escrito y 7 en el ordinario, la calificación final es 7.35.
- Quien no aprueba el ordinario presenta el **extraordinario** y, en su caso, el examen a **título de suficiencia**. Los tres comprenden todo el curso.
- La asistencia mínima es de 80 % para ordinario, 65 % para extraordinario y 50 % para título de suficiencia.

## Requisitos de software

Trabajas en tu propia laptop con Git, Node.js 26 LTS, un JDK 25 y Docker Desktop. El [README de la plantilla](https://github.com/jgdiaz19/dsr-plantilla#requisitos) dice cómo comprobar cada uno. La [guía de instalación](semana-00/instalacion.md) explica cada paso por sistema operativo.

## Inicio de una práctica

1. Abre [dsr-plantilla](https://github.com/jgdiaz19/dsr-plantilla) y pulsa **Use this template → Create a new repository**.
2. Nombra el repositorio como indica la guía (por ejemplo `dsr-p01`) y déjalo **público**. No uses tu nombre ni tu matrícula en el nombre.
3. Trabaja en una rama, abre un pull request y llena la plantilla, incluida la sección «Uso de IA».
4. Entrega en Eminus solo el enlace a tu pull request.

**Fecha límite:** cada práctica se entrega antes de la siguiente sesión. Cuando las sesiones son en días consecutivos (lunes y martes), se entrega al tercer día. La guía de cada práctica indica la fecha.

## Calificación de las prácticas

- **Automática (9 de 12 puntos):** tu servicio se levanta en contenedores y se le envían mensajes por la red; también se revisan la calidad del código y si tus pruebas detectan servicios defectuosos.
- **Asistida (3 de 12 puntos):** proceso y honestidad (PR, commits, «Uso de IA» y reflexión), propuesto con rúbrica a partir de una copia anónima y revisado por el docente.
- Puedes solicitar la revisión de cualquier calificación.

## Material

| Carpeta | Contenido |
| --- | --- |
| [biblioteca/](biblioteca/README.md) | El caso del curso: la Biblioteca Universitaria con varias sedes en red |
| [semana-00/](semana-00/README.md), [semana-01/](semana-01/README.md), [semana-02/](semana-02/README.md), [semana-03/](semana-03/README.md), [semana-04/](semana-04/README.md), [semana-05/](semana-05/README.md), [semana-06/](semana-06/README.md), [semana-07/](semana-07/README.md), [semana-08/](semana-08/README.md), [semana-09/](semana-09/README.md), [semana-10/](semana-10/README.md), [semana-11/](semana-11/README.md) | Archivos de inicio y material de cada semana |
| [practicas/](practicas/README.md) | Guías de práctica, publicadas semana a semana |
| [proyecto/](proyecto/README.md) | Proyecto integrador (semanas 12 a 14): guía, entregables, rúbricas y código de inicio |
| [reportes/](reportes/README.md) | Instrucciones y rúbrica de los cuatro reportes |
| [referencias/](referencias/README.md) | Bibliografía y especificaciones |
