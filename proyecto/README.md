# Proyecto integrador

En equipo, construyes un sistema distribuido pequeño que resuelve un problema distinto al de la biblioteca. Integra lo que ya hiciste por separado en las prácticas: una API con contrato, una llamada por gRPC, un canal de avisos, control de acceso y una respuesta controlada cuando un servicio falla.

| Dato | Valor |
| --- | --- |
| Semanas | 12 a 14, desde el martes 18 de mayo hasta el jueves 3 de junio |
| Equipos | 3 a 4 integrantes |
| Valor en el curso | Proyecto, 25 %. Exposición y defensa, 10 %. Mínimo de 6 en cada una |
| Quién lo presenta | Quien acredita con 6 o más las actividades y el promedio de los dos parciales |
| Entrega | Eminus, una por equipo: enlace al repositorio y a la etiqueta de Git de cada entregable |
| Uso de IA | Permitido, con [bitácora](inicio/docs/bitacora-ia.md). No se permite al responder en la defensa |

## Calendario

| Fecha | Sesión | Entrega |
| --- | --- | --- |
| Lunes 17 de mayo | Examen parcial 2 | Práctica 11 |
| Martes 18 de mayo | Inicio del proyecto: tema, equipo y servicios | |
| Jueves 20 de mayo | Arquitectura y contratos; asesoría por equipo | |
| Lunes 24 de mayo | Revisión del diseño y plan de construcción | **[Entregable 1](entregable-1.md)**, etiqueta `e1` |
| Martes 25 de mayo | Construcción y revisión de código | |
| Jueves 27 de mayo | Prueba cruzada entre equipos | |
| Lunes 31 de mayo | Pruebas de falla y ensayo | **[Entregable 2](entregable-2.md)**, etiqueta `e2` |
| Martes 1 de junio | Exposición y defensa, primera parte | |
| Jueves 3 de junio | Exposición y defensa, segunda parte; cierre del curso | **[Entregable 3](entregable-3.md)**, etiqueta `e3`, y [coevaluación](coevaluacion.md) |

Todo se entrega antes de la sesión de ese día.

## Requisitos mínimos

1. **Tres servicios propios y dos lenguajes**, que se levantan con un solo comando de Docker Compose. Una base de datos no cuenta como servicio propio.
2. **Una API pública orientada a recursos**, con contrato OpenAPI 3.1 y al menos cuatro operaciones.
3. **Una llamada interna por gRPC**, con plazo y manejo de errores.
4. **Un canal de avisos:** webhook firmado, SSE o WebSocket.
5. **Control de acceso:** autenticación, autorización por recurso, límite de peticiones y ningún secreto en el repositorio.
6. **Una falla demostrada:** se apaga un servicio y el sistema responde de forma controlada.
7. **Pruebas de contrato en GitHub Actions**, README con la arquitectura y bitácora de uso de IA.

Un sistema pequeño y completo obtiene mejor calificación que uno grande a medias. No se evalúa la interfaz gráfica: basta con curl o una página sencilla.

## Elección del tema

El tema es libre, con tres condiciones: necesita al menos dos servicios que se comuniquen, tiene un recurso que pertenece a una persona y ocurre algo que otra persona debe saber en ese momento.

| Tema sugerido | Recurso con dueño | Llamada interna | Aviso |
| --- | --- | --- | --- |
| Reservación de laboratorios entre facultades | La reservación | Consultar y apartar el horario en la otra facultad | Se liberó un horario |
| Boletaje de eventos | El boleto | Apartar un asiento sin venderlo dos veces | La función cambió de sala |
| Tutorías | La cita | Consultar la agenda de la persona que da la tutoría | La cita fue aceptada o cancelada |
| Monitoreo de sensores | El sensor y sus umbrales | Registrar y consultar lecturas | Una lectura rebasó el umbral |

Dos equipos pueden elegir el mismo tema, pero no compartir código. Usa datos ficticios: ningún nombre, matrícula ni correo real.

## Primeros pasos

Una persona del equipo crea el repositorio y agrega a las demás en **Settings → Collaborators**.

1. Abre [dsr-plantilla](https://github.com/jgdiaz19/dsr-plantilla), pulsa **Use this template → Create a new repository**, nómbralo `dsr-proyecto-<tema>` y déjalo **público**.
2. Reemplaza el ejemplo de la plantilla por el [código de inicio](inicio/):

   ```bash
   cd dsr-2027-FJ && git pull && cd ..
   git clone https://github.com/<usuario>/dsr-proyecto-<tema>.git
   cd dsr-proyecto-<tema>
   git rm -rq servicio-ts/src servicio-java/src contratos/sede.openapi.yaml
   cp -r ../dsr-2027-FJ/proyecto/inicio/. .
   cp ejemplo.env .env
   npm install
   ```

3. Cambia el valor de `SECRETO` en `.env`, levanta el sistema y comprueba que los tres servicios se comunican:

   ```bash
   npm run arriba
   npm run test:red
   curl http://localhost:3000/v1/estado
   ```

   La respuesta esperada es `{"api":"activa","interno":"activo","degradado":false}`.

4. Guarda los cambios y espera la CI en verde:

   ```bash
   git add . && git commit -m "chore: agregar código de inicio" && git push
   ```

5. Protege `main` en **Settings → Rules → Rulesets**: exige un pull request con una aprobación y que la CI termine en verde.

El código de inicio comunica tres servicios y no resuelve nada de tu tema. Puedes cambiar sus nombres, sus lenguajes y su organización mientras se cumplan los requisitos. Puedes reutilizar lo que escribiste en tus prácticas; indícalo en el pull request.

## Forma de trabajo

- Cada persona se hace cargo de un servicio y revisa el código de otro. Todas deben poder explicar el sistema completo.
- Todo cambio llega por un pull request con la aprobación de otra persona. Quien lo escribe no lo aprueba.
- El contrato cambia antes que el código, en un pull request propio, y se avisa a quien lo usa.
- Los avances se guardan durante todo el proyecto. El historial de Git es evidencia de la participación de cada persona.
- Si dos personas programan juntas, agreguen `Co-authored-by:` al commit para que se registre el trabajo de ambas.

Comprueba los requisitos que se pueden revisar de forma automática:

```bash
npm run verificar -- --entregable 1
```

El resultado orienta al equipo y no es una calificación: la rúbrica evalúa el contenido.

## Evaluación del proyecto (100 puntos)

| Entregable | Contenido | Puntos |
| --- | --- | --- |
| [1. Diseño](entregable-1.md) | Problema, arquitectura, contratos y repositorio con integración continua | 20 |
| [2. Incremento](entregable-2.md) | Flujo principal entre servicios, revisión de código y prueba cruzada | 30 |
| [3. Producto](entregable-3.md) | Sistema completo, pruebas de falla y reporte técnico | 50 |

**Calificación individual.** Los puntos del equipo se dividen entre 10 y se multiplican por un factor de participación, que decide el docente:

| Factor | Participación |
| --- | --- |
| 1.0 | Contribuyó en cada etapa y puede explicar su trabajo |
| 0.9 | Contribuyó con menor constancia que el resto |
| 0.75 | Su contribución se limita a una etapa o a partes menores |
| 0.5 | Su contribución es mínima |
| 0 | No hay evidencia de participación |

El factor se apoya en tres evidencias: el historial de Git (commits, pull requests y revisiones), la [coevaluación](coevaluacion.md) y la defensa. Ninguna decide por sí sola, y la cantidad de líneas o de commits no se usa como medida. Antes de aplicar un factor menor a 1.0, el docente conversa con la persona. Ejemplo: 88 puntos del equipo y un factor de 0.9 dan 7.9.

La [exposición y defensa](exposicion.md) se califica aparte. Puedes solicitar la revisión de cualquier calificación.

## Honestidad académica

- Cita el código ajeno, de una persona o de una IA, y respeta su licencia.
- Declara cada uso relevante de IA en la bitácora y en el pull request. Quien entrega debe poder explicar cada línea.
- Provoca fallas y ataques solo en los contenedores de tu equipo o en tu copia local del sistema de otro equipo.

## Problemas frecuentes

| Síntoma | Qué revisar |
| --- | --- |
| `copia ejemplo.env como .env` al levantar | Falta el archivo `.env`: `cp ejemplo.env .env` |
| La API termina al iniciar | `SECRETO` tiene menos de 32 bytes |
| `UNIMPLEMENTED` en una llamada gRPC | El contrato cambió y la imagen de Java es anterior: `npm run arriba` la reconstruye |
| Un servicio no encuentra a otro | Dentro de Compose se usa el nombre del servicio, no `localhost` |
| Un cambio en `.env` no se aplica | Vuelve a crear los contenedores con `npm run arriba` |
| `port is already allocated` | Otra práctica sigue en marcha: `docker compose down` en esa carpeta |
| La CI falla y en la laptop funciona | Falta subir un archivo, o la prueba depende de un dato local |
